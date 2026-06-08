export function createCharacterCard(character) {
    const card = document.createElement("div");
    card.className = "character-card";

    card.innerHTML = `
        <h4>${character.name}</h4>
        <p>Age: ${character.age}</p>
        <p>Gender: ${character.gender}</p>
    `;

    return card;
}
export function createCharacterCard(character) {
    const card = document.createElement("div");
    card.className = "character-card pixel-hover vhs-pop";

    card.innerHTML = `
        <div class="character-name">${character.name}</div>
        <div class="character-attrs">
            <p>Age: ${character.age || "Unknown"}</p>
            <p>Gender: ${character.gender || "Unknown"}</p>
        </div>
    `;

    card.addEventListener("click", () => {
        window.location.href = `character.html?id=${character.id}`;
    });

    return card;
}
