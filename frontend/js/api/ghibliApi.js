const API_BASE = "https://ghibliapi.herokuapp.com";

export async function getFilms() {
    const res = await fetch(`${API_BASE}/films`);
    return res.json();
}

export async function getFilm(id) {
    const res = await fetch(`${API_BASE}/films/${id}`);
    return res.json();
}

export async function getPeople() {
    const res = await fetch(`${API_BASE}/people`);
    return res.json();
}
