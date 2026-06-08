import { pool } from "../db/pool.js";

export async function getAllCharacters() {
  const { rows } = await pool.query("SELECT * FROM characters ORDER BY name;");
  return rows;
}

export async function getCharacterById(id) {
  const { rows } = await pool.query("SELECT * FROM characters WHERE id = $1;", [id]);
  return rows[0] || null;
}

export async function getCharacterFilms(charId) {
  const { rows } = await pool.query(
    `SELECT f.*
     FROM films f
     JOIN film_characters fc ON f.id = fc.film_id
     WHERE fc.character_id = $1;`,
    [charId]
  );
  return rows;
}
