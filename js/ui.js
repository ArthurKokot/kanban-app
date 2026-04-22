import { state, saveState } from "./state.js";

export function update() {
    saveState();
    render();
}

export function render() {
    const todoList = document.querySelector("[data-todo-tasks]");
    const inProgress = document.querySelector("[data-inProgress-tasks]");
    const done = document.querySelector("[data-done-tasks]");

    todoList.innerHTML = "";
    inProgress.innerHTML = "";
    done.innerHTML = "";

    state.tasks.forEach(task => {
        const el = createTask(task);

        if (task.status === "todo") todoList.append(el);
        if (task.status === "inProgress") inProgress.append(el);
        if (task.status === "done") done.append(el);
    });
}

function createTask(task) {
    const taskContainer = document.createElement("div");
    taskContainer.className = "task";
    taskContainer.dataset.id = task.id;
    taskContainer.draggable = true;

    taskContainer.addEventListener("dragstart", (e) => {
        e.dataTransfer.setData("text/plain", task.id);
        taskContainer.classList.add("dragging");
    });

    taskContainer.addEventListener("dragend", () => {
        taskContainer.classList.remove("dragging");
    });

    const header = document.createElement("div");
    header.className = `header ${task.status}`;

    const title = document.createElement("span");
    title.textContent = task.title;

    const btnDelete = document.createElement("button");
    btnDelete.className = "delete";
    btnDelete.textContent = "Delete";

    header.append(title, btnDelete);

    const desc = document.createElement("p");
    desc.textContent = task.description;

    taskContainer.append(header, desc);

    return taskContainer;
}