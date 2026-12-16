import { saveState, getCollectionKey, getAutoRemoveKey, getDrawRoles } from "./store.js";
import { renderList } from "./render.js";
import { openResultDialog } from "./dialog.js";

export function executeDraw(state) {
    const roles = getDrawRoles(state.drawMode);
    const pools = roles.map((role) => state[getCollectionKey(role)]);
    if (pools.some((pool) => pool.length === 0)) {
        return;
    }

    const picks = roles.map((role, i) => ({ role, name: pickRandom(pools[i]) }));

    openResultDialog(picks);

    const removedRoles = [];
    for (const { role, name } of picks) {
        if (!state[getAutoRemoveKey(role)]) continue;
        const key = getCollectionKey(role);
        state[key] = state[key].filter((n) => n !== name);
        removedRoles.push(role);
    }

    if (removedRoles.length > 0) {
        saveState(state);
        for (const role of removedRoles) {
            renderList(state, role);
        }
    }
}

function pickRandom(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}
