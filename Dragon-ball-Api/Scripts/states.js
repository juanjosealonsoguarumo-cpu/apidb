const state = {
    characters: [],
    page: 1,
    limit: 5,
    totalPages: 0,
};

export function getState(key) {
    return state[key];
}

export function setState(key, newValue) {
    state[key] = newValue;
}
