import { getFilms } from "../api/ghibliApi.js";
import { createFilmCard } from "../components/filmCard.js";

export async function loadFilmsPage() {
    const container = document.querySelector("#film-list");
    const films = await getFilms();

    films.forEach(film => {
        const card = createFilmCard(film);
        container.appendChild(card);
    });
}
