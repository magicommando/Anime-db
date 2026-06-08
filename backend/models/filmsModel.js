import { pool } from "../db/pool.js";

export async function getAllFilms() {
  const { rows } = await pool.query("SELECT * FROM films ORDER BY release_year;");
  return rows;
}

export async function getFilmById(id) {
  const { rows } = await pool.query("SELECT * FROM films WHERE id = $1;", [id]);
  return rows[0] || null;
}

export async function getFilmCharacters(filmId) {
  const { rows } = await pool.query(
    `SELECT c.*
     FROM characters c
     JOIN film_characters fc ON c.id = fc.character_id
     WHERE fc.film_id = $1;`,
    [filmId]
  );
  return rows;
}
