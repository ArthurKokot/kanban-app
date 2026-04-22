import { state } from "./state.js";
import { update } from "./ui.js";


// ELEMENTS
const input = document.querySelector("[data-add-input]");
const btnAdd = document.querySelector("[data-add-button]");
const board = document.querySelector("[data-board]");

// modal
const modal = document.querySelector("[data-modal]");
const titleInput = document.querySelector("[data-modal-title]");
const descInput = document.querySelector("[data-modal-description]");
const saveBtn = document.querySelector("[data-save-modal-btn]");
const closeBtn = document.querySelector("[data-close-modal-btn]");
const overlay = document.querySelector("[data-close-modal]");
const deleteBtn = document.querySelector("[data-delete-modal-btn]");


// STATE
let currentTask = null;

const statuses = ["todo", "inProgress", "done"];


// ADD TASK
function addTask() {
    const value = input.value.trim();
    if (!value) return;

    state.tasks.push({
        id: Date.now(),
        title: value,
        status: "todo",
        description: "Please describe your task..."
    });

    input.value = "";
    update();
}

btnAdd.addEventListener("click", addTask);

input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") addTask();
});


// MODAL + DELETE + OPEN
board.addEventListener("click", (e) => {

    const deleteBtnEl = e.target.closest(".delete");
    const taskEl = e.target.closest(".task");

    // DELETE
    if (deleteBtnEl) {
        const id = +deleteBtnEl.closest(".task").dataset.id;
        state.tasks = state.tasks.filter(t => t.id !== id);
        update();
        return;
    }

    // OPEN MODAL
    if (!taskEl) return;

    currentTask = state.tasks.find(t => t.id === +taskEl.dataset.id);
    if (!currentTask) return;

    modal.classList.remove("hidden");

    titleInput.value = currentTask.title;
    descInput.value = currentTask.description;
});


// SAVE MODAL
saveBtn.addEventListener("click", () => {
    if (!currentTask) return;

    currentTask.title = titleInput.value;
    currentTask.description = descInput.value;

    closeModal();
    update();
});


// DELETE IN MODAL
deleteBtn.addEventListener("click", () => {
    if (!currentTask) return;

    state.tasks = state.tasks.filter(t => t.id !== currentTask.id);

    closeModal();
    update();
});


// CLOSE MODAL
function closeModal() {
    modal.classList.add("hidden");
    titleInput.value = "";
    descInput.value = "";
    currentTask = null;
}

closeBtn.addEventListener("click", closeModal);
overlay.addEventListener("click", closeModal);

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
});


// DRAG & DROP
const columns = document.querySelectorAll(".column");

columns.forEach(column => {
    column.addEventListener("dragover", (e) => e.preventDefault());

    column.addEventListener("drop", (e) => {
        e.preventDefault();

        const id = +e.dataTransfer.getData("text/plain");
        const task = state.tasks.find(t => t.id === id);
        if (!task) return;

        const type = column.querySelector(".tasks").dataset;

        if (type.todoTasks !== undefined) task.status = "todo";
        if (type.inprogressTasks !== undefined) task.status = "inProgress";
        if (type.doneTasks !== undefined) task.status = "done";

        update();
    });
});