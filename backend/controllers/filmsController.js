import { getAllFilms, getFilmById, getFilmCharacters } from "../models/filmsModel.js";

export async function getFilms(req, res) {
  try {
    const films = await getAllFilms();
    res.json(films);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch films" });
  }
}

export async function getFilm(req, res) {
  try {
    const film = await getFilmById(req.params.id);
    if (!film) return res.status(404).json({ error: "Film not found" });

    const characters = await getFilmCharacters(req.params.id);
    res.json({ ...film, characters });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch film" });
  }
}
