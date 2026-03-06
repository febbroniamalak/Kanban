// DOM
const saveBtn = document.getElementById("save-task");
const titleInput = document.getElementById("task-title");
const priorityInput = document.getElementById("task-priority");
const dateInput = document.getElementById("task-date");
const descInput = document.getElementById("task-description");
// DATA
let tasks = {
    todo: [],
    progress: [],
    completed: [],
};
// STORAGE
function save() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}
function load() {
    const data = localStorage.getItem("tasks");
    if (data) {
        const parsed = JSON.parse(data);
        tasks = {
            todo: parsed.todo || [],
            progress: parsed.progress || [],
            completed: parsed.completed || [],
        };
    }
}
// ADD TASKS
saveBtn.addEventListener("click", () => {
    if (!titleInput.value.trim())
        return;
    tasks.todo.push({
        id: Date.now(),
        title: titleInput.value,
        priority: priorityInput.value,
        description: descInput.value,
        date: dateInput.value,
    });
    console.log(tasks.todo);
    display();
    save();
    clearForm();
    // Close Modal Bootstrap
    const modalEl = document.getElementById("taskModal");
    const modal = bootstrap.Modal.getOrCreateInstance(modalEl);
    modal.hide();
});
// Function to Clear
function clearForm() {
    titleInput.value = "";
    priorityInput.value = "";
    dateInput.value = "";
    descInput.value = "";
}
//  HELPERS
function formatDate(date) {
    if (!date)
        return "No Date";
    return new Date(date).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
    });
}
function priorityClass(p) {
    return p === "High" ? "high" : p === "Low" ? "low" : "medium";
}
function label(count) {
    return `${count} task${count !== 1 ? "s" : ""}`;
}
// CREATE CARD
function createCard(task, status) {
    var _a, _b, _c;
    const card = document.createElement("div");
    card.className = "task-card p-4 mb-3 shadow rounded-3";
    card.innerHTML = `
  <div class="d-flex justify-content-between align-items-center mb-2">
    <span class="task-id">#${task.id.toString().slice(-3)}</span>
    <i class="fa-solid fa-trash delete"></i>
  </div>

  <h5 class="task-title">${task.title}</h5>

  <p class="task-desc text-muted">${task.description || ""}</p>

  <span class="priority ${priorityClass(task.priority)}">${task.priority.toUpperCase()}</span>

  <div class="d-flex justify-content-between align-items-center mt-3">
    <small class="task-date"><i class="bi bi-clock"></i> ${formatDate(task.date)}</small>
    <div class="task-buttons">
      ${status === "todo" ? `<button class="btn btn-start start">Start</button>` : ""}
      ${status !== "completed" ? `<button class="btn btn-complete complete">Complete</button>` : ""}
    </div>
  </div>
`;
    (_a = card.querySelector(".delete")) === null || _a === void 0 ? void 0 : _a.addEventListener("click", () => {
        deleteTask(task.id, status);
    });
    (_b = card.querySelector(".start")) === null || _b === void 0 ? void 0 : _b.addEventListener("click", () => {
        move(task.id, "todo", "progress");
    });
    (_c = card.querySelector(".complete")) === null || _c === void 0 ? void 0 : _c.addEventListener("click", () => {
        move(task.id, status, "completed");
    });
    return card;
}
// DISPLAY
function display() {
    const todo = document.getElementById("todo");
    const progress = document.getElementById("progress");
    const done = document.getElementById("done");
    todo.innerHTML = "";
    progress.innerHTML = "";
    done.innerHTML = "";
    tasks.todo.forEach((t) => todo.appendChild(createCard(t, "todo")));
    tasks.progress.forEach((t) => progress.appendChild(createCard(t, "progress")));
    tasks.completed.forEach((t) => done.appendChild(createCard(t, "completed")));
    updateCounts();
}
//  COUNTS
function updateCounts() {
    document.querySelector('[data-status="todo"] .task-count').textContent =
        label(tasks.todo.length);
    document.querySelector('[data-status="progress"] .task-count').textContent =
        label(tasks.progress.length);
    document.querySelector('[data-status="completed"] .task-count').textContent =
        label(tasks.completed.length);
}
// MOVE
function move(id, from, to) {
    let moved;
    tasks[from] = tasks[from].filter((t) => {
        if (t.id === id) {
            moved = t;
            return false;
        }
        return true;
    });
    tasks[to].push(moved);
    save();
    display();
}
// DELETE
function deleteTask(id, status) {
    tasks[status] = tasks[status].filter((t) => t.id !== id);
    save();
    display();
}
load();
display();
export {};
