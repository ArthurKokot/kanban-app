# Kanban Board

A modern Kanban board application with drag & drop functionality, task management, and modal-based editing. Built with vanilla JavaScript and localStorage for persistence.

---

## 🚀 Live Demo
https://ArthurKokot.github.io/kanban-app/

---

## 📌 Features

- Create new tasks
- Edit tasks in modal window
- Delete tasks from board and modal
- Drag & drop between columns
- Three task states (To Do / In Progress / Done)
- Task description support
- Persistent storage with localStorage
- Keyboard support (Enter / Escape)
- Smooth UI animations

---

## 🛠 Tech Stack

- HTML5
- CSS3 (modern layout, variables, animations)
- JavaScript (ES Modules)
- Drag & Drop API
- localStorage

```

## 📁 Project Structure

js/
├── app.js      # Main logic (events, modal, drag & drop)
├── ui.js       # Rendering tasks + UI updates
├── state.js    # Global state + localStorage

index.html
style.css

```

## ⚙️ How It Works

- Tasks are stored in a global state object
- State is saved in localStorage
- UI is fully re-rendered after every change
- Drag & drop updates task status
- Modal handles editing and deleting tasks
- Each task contains title, description, and status

---

## 🧠 Key Concepts Practiced

- Modular JavaScript architecture
- DOM manipulation
- Event delegation
- Drag & Drop API
- State management without frameworks
- localStorage persistence
- UI re-rendering pattern (state → render)

---

## 🎯 Purpose of Project

This project was built to practice real-world frontend development concepts such as complex UI interactions, state management, modular architecture, and drag & drop functionality.

---

## 👨‍💻 Author

Arthur Kokot  
GitHub: https://github.com/ArthurKokot
