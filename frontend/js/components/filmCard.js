export function createFilmCard(film) {
    const card = document.createElement("div");
    card.className = "film-card";

    card.innerHTML = `
        <img src="${film.image}" class="poster" />
        <h3>${film.title}</h3>
        <p>${film.release_date}</p>
    `;

    card.addEventListener("click", () => {
        window.location.href = `film.html?id=${film.id}`;
    });

    return card;
}
export function createFilmCard(film) {
    const card = document.createElement("div");
    card.className = "film-card pixel-hover";

    card.innerHTML = `
        <img src="${film.image}" class="film-poster" />
        <div class="film-info">
            <h3 class="film-title">${film.title}</h3>
            <p class="film-year">${film.release_date}</p>
        </div>
    `;

    card.addEventListener("click", () => {
        window.location.href = `film.html?id=${film.id}`;
    });

    return card;
}
export function createFilmCard(film) {
    const card = document.createElement("div");
    card.className = "film-card pixel-hover vhs-pop";

    card.innerHTML = `
        <img src="${film.image}" class="film-poster" />
        <div class="film-info">
            <h3 class="film-title">${film.title}</h3>
            <p class="film-year">${film.release_date}</p>
        </div>
    `;

    card.addEventListener("click", () => {
        window.location.href = `film.html?id=${film.id}`;
    });

    return card;
}
