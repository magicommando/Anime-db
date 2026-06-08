import { getFilm } from "../api/ghibliApi.js";

export async function loadFilmDetails() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");

    const film = await getFilm(id);

    document.querySelector("#title").textContent = film.title;
    document.querySelector("#description").textContent = film.description;
    document.querySelector("#poster").src = film.image;
}
