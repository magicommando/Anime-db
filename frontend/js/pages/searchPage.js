import { createFilmCard } from "../components/filmCard.js";
import { createCharacterCard } from "../components/characterCard.js";

export async function loadSearchPage() {
    const params = new URLSearchParams(window.location.search);
    const q = params.get("q") ?? "";

    const res = await fetch(`/api/search?q=${encodeURIComponent(q)}`);
    const data = await res.json();

    const filmContainer = document.querySelector("#search-results");
    const charContainer = document.querySelector("#character-results");

    // FILMS
    data.films.forEach(film => {
        filmContainer.appendChild(createFilmCard(film));
    });

    // CHARACTERS
    data.characters.forEach(char => {
        charContainer.appendChild(createCharacterCard(char));
    });
}
