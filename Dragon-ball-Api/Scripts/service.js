import { getState, setState } from "./states.js";

const URL = "https://dragonball-api.com/api/characters";

export async function loadCharacters() {
    const page = getState("page");
    const limit = getState("limit");
    const queryParams = `?page=${page}&limit=${limit}`;

    const res = await fetch(URL + queryParams);
    const data = await res.json();

    const raw = Array.isArray(data.items) ? data.items : [];

    const characters = raw.map(character => ({
        id: character.id,
        name: character.name,
        ki: character.ki,
        maxKi: character.maxKi,
        race: character.race,
        gender: character.gender,
        image: character.image,
    }));

    setState("characters", characters);
    setState("totalPages", data.meta.totalPages);
}
