import { loadFilmsPage } from "./pages/filmsPage.js";
import { loadFilmDetails } from "./pages/filmDetailsPage.js";
import { loadSearchPage } from "./pages/searchPage.js";

const path = window.location.pathname;

if (path.endsWith("index.html")) loadFilmsPage();
if (path.endsWith("film.html")) loadFilmDetails();
if (path.endsWith("search.html")) loadSearchPage();

const modal = document.getElementById("modal");
const modalOk = document.getElementById("modal-ok");
const modalCancel = document.getElementById("modal-cancel");

function openModal() {
    if (modal) modal.style.display = "flex";
}

function closeModal() {
    if (modal) modal.style.display = "none";
}

if (modalOk) modalOk.onclick = closeModal;
if (modalCancel) modalCancel.onclick = closeModal;
