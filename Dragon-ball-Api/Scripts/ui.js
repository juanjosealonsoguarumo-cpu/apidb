import { getState, setState } from "./states.js";
import { loadCharacters } from "./service.js";

export async function startApp() {
    document.getElementById("prevBtn").addEventListener("click", handlePrev);
    document.getElementById("nextBtn").addEventListener("click", handleNext);
    document.getElementById("limitSelect").addEventListener("change", handleLimitChange);
    await loadCharacters();
    render();
}


async function goToPage(newPage) {
    setState("page", newPage);
    await loadCharacters();
    render();
}

async function handlePrev() {
    const page = getState("page");
    if (page > 1) {
        goToPage(page - 1);
    }
}

async function handleNext() {
    const page = getState("page");
    const totalPages = getState("totalPages");
    if (page < totalPages) {
        goToPage(page + 1);
    }
}

async function handleLimitChange(e) {
    setState("limit", parseInt(e.target.value));
    goToPage(1);
}

function getCharacterCard(character) {
    return `
    <article class="character-card">
        <img src="${character.image || ''}" alt="${character.name}" onerror="this.src='https://placehold.co/200x200?text=Sin+imagen'">
        <div class="character-info">
            <h2>${character.name}</h2>
            <p><strong>Raza:</strong> ${character.race}</p>
            <p><strong>Genero:</strong> ${character.gender}</p>
            <p><strong>Ki:</strong> ${character.ki}</p>
            <p><strong>Ki Maximo:</strong> ${character.maxKi}</p>
        </div>
    </article>`;
}

function renderPagination(page, totalPages) {
    const pagination = document.getElementById("pagination");
    pagination.innerHTML = "";

    document.getElementById("pageInfo").textContent = `Pagina ${page} de ${totalPages}`;

    function crearBtn(label, targetPage) {
        const btn = document.createElement("button");
        btn.textContent = label;
        btn.className = "page-btn";
        btn.disabled = targetPage < 1 || targetPage > totalPages || targetPage === page;
        if (targetPage === page && !isNaN(Number(label))) {
            btn.classList.add("active");
        }
        btn.addEventListener("click", () => {
            document.getElementById("container").innerHTML = "";
            goToPage(targetPage);
        });
        return btn;
    }

    pagination.appendChild(crearBtn("Primera", 1));
    pagination.appendChild(crearBtn("<<", page - 5));
    pagination.appendChild(crearBtn("<", page - 1));

    let start = page - 2;
    let end = page + 2;
    if (start < 1) start = 1;
    if (end > totalPages) end = totalPages;

    for (let p = start; p <= end; p++) {
        pagination.appendChild(crearBtn(String(p), p));
    }

    pagination.appendChild(crearBtn(">", page + 1));
    pagination.appendChild(crearBtn(">>", page + 5));
    pagination.appendChild(crearBtn("Ultima", totalPages));
}

export function render() {
    const characters = getState("characters");
    const page = getState("page");
    const totalPages = getState("totalPages");

    const container = document.getElementById("container");
    container.innerHTML = "";
    characters.forEach(character => {
        container.innerHTML += getCharacterCard(character);
    });

    renderPagination(page, totalPages);

    document.getElementById("prevBtn").disabled = page <= 1;
    document.getElementById("nextBtn").disabled = page >= totalPages;
}
