import { getAllCharacters, getCharacterById, getCharacterFilms } from "../models/charactersModel.js";

export async function getCharacters(req, res) {
  try {
    const chars = await getAllCharacters();
    res.json(chars);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch characters" });
  }
}

export async function getCharacter(req, res) {
  try {
    const char = await getCharacterById(req.params.id);
    if (!char) return res.status(404).json({ error: "Character not found" });

    const films = await getCharacterFilms(req.params.id);
    res.json({ ...char, films });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch character" });
  }
}
