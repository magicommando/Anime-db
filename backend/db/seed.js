import fetch from "node-fetch";
import { pool } from "./pool.js";

const API = "https://ghibliapi.herokuapp.com";

async function seed() {
  try {
    console.log(" Starting Ghibli database seed...");

    await pool.query("DELETE FROM film_characters;");
    await pool.query("DELETE FROM characters;");
    await pool.query("DELETE FROM films;");

    console.log(" Tables cleared.");

    const filmsRes = await fetch(`${API}/films`);
    const films = await filmsRes.json();

    console.log(` Found ${films.length} films.`);

    for (const film of films) {
      await pool.query(
        `INSERT INTO films 
        (ghibli_id, title, original_title, original_title_romanised, description, director, producer, release_date, running_time, rt_score, poster_url)
        VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11);`,
        [
          film.id,
          film.title,
          film.original_title,
          film.original_title_romanised,
          film.description,
          film.director,
          film.producer,
          film.release_date,
          film.running_time,
          film.rt_score,
          film.image || null
        ]
      );
    }

    console.log(" Films inserted.");

    const peopleRes = await fetch(`${API}/people`);
    const people = await peopleRes.json();

    console.log(` Found ${people.length} characters.`);

    for (const person of people) {
      const charResult = await pool.query(
        `INSERT INTO characters 
        (ghibli_id, name, gender, age, eye_color, hair_color)
        VALUES ($1,$2,$3,$4,$5,$6)
        RETURNING id;`,
        [
          person.id,
          person.name,
          person.gender,
          person.age,
          person.eye_color,
          person.hair_color
        ]
      );

      const characterId = charResult.rows[0].id;

      for (const filmUrl of person.films) {
        const filmId = filmUrl.split("/").pop();

        const filmRow = await pool.query(
          "SELECT id FROM films WHERE ghibli_id = $1;",
          [filmId]
        );

        if (filmRow.rows.length > 0) {
          await pool.query(
            `INSERT INTO film_characters (film_id, character_id)
             VALUES ($1, $2)
             ON CONFLICT DO NOTHING;`,
            [filmRow.rows[0].id, characterId]
          );
        }
      }
    }

    console.log(" Characters + film relationships inserted.");

    console.log(" Seed completed successfully!");
    process.exit(0);

  } catch (err) {
    console.error(" Seed failed:", err);
    process.exit(1);
  }
}

seed();
