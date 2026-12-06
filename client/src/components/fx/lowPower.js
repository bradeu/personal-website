/* phones / touch devices: cut GPU-heavy effects. Evaluated once at load. */
export const LOW_POWER =
    typeof window !== "undefined" &&
    !!window.matchMedia?.("(pointer: coarse), (max-width: 768px)").matches;
