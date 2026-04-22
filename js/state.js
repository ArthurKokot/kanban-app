export const state = {
    tasks: JSON.parse(localStorage.getItem("tasks")) || []
};

export function saveState() {
    localStorage.setItem("tasks", JSON.stringify(state.tasks));
}