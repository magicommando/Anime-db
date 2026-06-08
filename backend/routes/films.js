import express from "express";
import { getFilms, getFilm } from "../controllers/filmsController.js";

const router = express.Router();

router.get("/", getFilms);
router.get("/:id", getFilm);

export default router;
