const taskInput = document.getElementById("taskInput");
const dueDate = document.getElementById("dueDate");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const filterBtns = document.querySelectorAll(".filter-btn");
const searchInput = document.getElementById("searchInput");
const taskCount = document.getElementById("taskCount");
const clearAll = document.getElementById("clearAll");
const themeToggle = document.getElementById("themeToggle");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateCount() {
  taskCount.textContent = tasks.length;
}

function renderTasks() {
  taskList.innerHTML = "";

  let filteredTasks = tasks.filter((task) => {
    let filterMatch = true;
    let searchMatch = true;

    if (currentFilter === "active") filterMatch = !task.completed;

    if (currentFilter === "completed") filterMatch = task.completed;

    searchMatch = task.text
      .toLowerCase()
      .includes(searchInput.value.toLowerCase());

    return filterMatch && searchMatch;
  });

  filteredTasks.forEach((task) => {
    const li = document.createElement("li");

    li.className = task.completed ? "task completed" : "task";

    li.dataset.id = task.id;

    li.innerHTML = `

<div class="task-details">
<span class="task-text">${task.text}</span>
<small>Due: ${task.date || "No Date"}</small>
</div>

<div class="actions">

<button class="complete">
${task.completed ? "Undo" : "Done"}
</button>

<button class="edit">
Edit
</button>

<button class="delete">
Delete
</button>

</div>

`;

    taskList.appendChild(li);
  });

  updateCount();
}

function addTask() {
  const text = taskInput.value.trim();

  if (text === "") {
    alert("Enter a task");
    return;
  }

  tasks.push({
    id: Date.now(),
    text: text,
    date: dueDate.value,
    completed: false,
  });

  saveTasks();
  renderTasks();

  taskInput.value = "";
  dueDate.value = "";
}

addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    addTask();
  }
});

taskList.addEventListener("click", (e) => {
  const parent = e.target.closest(".task");

  if (!parent) return;

  const id = Number(parent.dataset.id);

  const task = tasks.find((t) => t.id === id);

  if (e.target.classList.contains("delete")) {
    tasks = tasks.filter((t) => t.id !== id);
  }

  if (e.target.classList.contains("complete")) {
    task.completed = !task.completed;
  }

  if (e.target.classList.contains("edit")) {
    const newTask = prompt("Edit Task", task.text);

    if (newTask && newTask.trim() !== "") {
      task.text = newTask;
    }
  }

  saveTasks();
  renderTasks();
});

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));

    btn.classList.add("active");

    currentFilter = btn.dataset.filter;

    renderTasks();
  });
});

searchInput.addEventListener("input", renderTasks);

clearAll.addEventListener("click", () => {
  if (confirm("Delete all tasks?")) {
    tasks = [];

    saveTasks();

    renderTasks();
  }
});

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

renderTasks();
