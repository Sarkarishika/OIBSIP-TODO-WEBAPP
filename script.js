const STORAGE_KEY = "daily-task-board-items";

const form = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const pendingList = document.getElementById("pending-list");
const completedList = document.getElementById("completed-list");
const pendingEmpty = document.getElementById("pending-empty");
const completedEmpty = document.getElementById("completed-empty");
const totalCount = document.getElementById("total-count");
const pendingCount = document.getElementById("pending-count");
const completedCount = document.getElementById("completed-count");
const pendingBadge = document.getElementById("pending-badge");
const completedBadge = document.getElementById("completed-badge");
const taskTemplate = document.getElementById("task-template");

let tasks = loadTasks();

function loadTasks() {
  try {
    const savedTasks = localStorage.getItem(STORAGE_KEY);
    return savedTasks ? JSON.parse(savedTasks) : [];
  } catch (error) {
    console.error("Unable to load saved tasks.", error);
    return [];
  }
}

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function formatDateTime(value) {
  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

function createTask(title) {
  return {
    id: crypto.randomUUID(),
    title,
    completed: false,
    createdAt: new Date().toISOString(),
    completedAt: null,
  };
}

function renderTasks() {
  pendingList.innerHTML = "";
  completedList.innerHTML = "";

  const pendingTasks = tasks.filter((task) => !task.completed);
  const doneTasks = tasks.filter((task) => task.completed);

  pendingTasks.forEach((task) => pendingList.appendChild(buildTaskElement(task)));
  doneTasks.forEach((task) => completedList.appendChild(buildTaskElement(task)));

  pendingEmpty.hidden = pendingTasks.length > 0;
  completedEmpty.hidden = doneTasks.length > 0;

  totalCount.textContent = String(tasks.length);
  pendingCount.textContent = String(pendingTasks.length);
  completedCount.textContent = String(doneTasks.length);
  pendingBadge.textContent = `${pendingTasks.length} item${pendingTasks.length === 1 ? "" : "s"}`;
  completedBadge.textContent = `${doneTasks.length} item${doneTasks.length === 1 ? "" : "s"}`;
}

function buildTaskElement(task) {
  const taskNode = taskTemplate.content.firstElementChild.cloneNode(true);
  const title = taskNode.querySelector(".task-title");
  const meta = taskNode.querySelector(".task-meta");
  const completeBtn = taskNode.querySelector(".complete-btn");
  const editBtn = taskNode.querySelector(".edit-btn");
  const deleteBtn = taskNode.querySelector(".delete-btn");

  title.textContent = task.title;
  taskNode.dataset.id = task.id;

  if (task.completed) {
    taskNode.classList.add("completed");
    completeBtn.textContent = "Mark Pending";
    meta.innerHTML = `
      Added: ${formatDateTime(task.createdAt)}<br>
      Completed: ${formatDateTime(task.completedAt)}
    `;
  } else {
    completeBtn.textContent = "Complete";
    meta.textContent = `Added: ${formatDateTime(task.createdAt)}`;
  }

  completeBtn.addEventListener("click", () => toggleTaskStatus(task.id));
  editBtn.addEventListener("click", () => editTask(task.id));
  deleteBtn.addEventListener("click", () => deleteTask(task.id));

  return taskNode;
}

function addTask(event) {
  event.preventDefault();

  const title = taskInput.value.trim();
  if (!title) {
    taskInput.focus();
    return;
  }

  tasks.unshift(createTask(title));
  saveTasks();
  renderTasks();
  form.reset();
  taskInput.focus();
}

function toggleTaskStatus(taskId) {
  tasks = tasks.map((task) => {
    if (task.id !== taskId) {
      return task;
    }

    const isCompleting = !task.completed;

    return {
      ...task,
      completed: isCompleting,
      completedAt: isCompleting ? new Date().toISOString() : null,
    };
  });

  saveTasks();
  renderTasks();
}

function editTask(taskId) {
  const taskToEdit = tasks.find((task) => task.id === taskId);
  if (!taskToEdit) {
    return;
  }

  const updatedTitle = window.prompt("Edit your task:", taskToEdit.title);
  if (updatedTitle === null) {
    return;
  }

  const trimmedTitle = updatedTitle.trim();
  if (!trimmedTitle) {
    window.alert("Task name cannot be empty.");
    return;
  }

  tasks = tasks.map((task) =>
    task.id === taskId
      ? {
          ...task,
          title: trimmedTitle,
        }
      : task
  );

  saveTasks();
  renderTasks();
}

function deleteTask(taskId) {
  tasks = tasks.filter((task) => task.id !== taskId);
  saveTasks();
  renderTasks();
}

form.addEventListener("submit", addTask);

renderTasks();
