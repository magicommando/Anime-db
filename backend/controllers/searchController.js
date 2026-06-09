import { pool } from "../db/pool.js";

export async function search(req, res) {
  const q = (req.query.q || "").toLowerCase();

  if (!q) return res.json({ films: [], characters: [] });

  try {
    const films = (
      await pool.query(
        "SELECT * FROM films WHERE LOWER(title) LIKE $1 ORDER BY release_date;",
        [`%${q}%`]
      )
    ).rows;

    const characters = (
      await pool.query(
        "SELECT * FROM characters WHERE LOWER(name) LIKE $1 ORDER BY name;",
        [`%${q}%`]
      )
    ).rows;

    res.json({ films, characters });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Search failed" });
  }
}
