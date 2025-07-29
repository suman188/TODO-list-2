const tasks = [];
const tasksList = document.getElementById("list");
const addTaskInput = document.getElementById("add");
const tasksCounter = document.getElementById("tasks-counter");

console.log("Working");
// add tasks to the dom
function addTaskToDOM(task) {
  const li = document.createElement("li");

  li.innerHTML = `<input type="checkbox" id="${task.id}" ${
    task.done ? "checked" : ""
  }class="custom-checkbox">
          <label for="${task.id}">${task.text}</label>
          <i class="fa-solid fa-trash" class="delete" data-id="${
            task.id
          }" ></i>`;
  // <img src="bin.svg" class="delete" data-id="${task.id}" /> `;

  tasksList.append(li);
}
// Update the task
function renderList() {
  tasksList.innerHTML = "";

  for (let i = 0; i < tasks.length; i++) {
    addTaskToDOM(tasks[i]);
  }
  tasksCounter.innerHTML = tasks.length;
}

function toggleTask(taskId) {
  const task = tasks.filter(function (task) {
    return task.id === taskId;
  });

  if (task.length > 0) {
    const currentTask = task[0];

    currentTask.done = !currentTask.done;
    renderList();
    showNotification("Task toggled successfully");
    return;
  }

  showNotification("Could not toggle the task");
}
// third move.....
function deleteTask(taskId) {
  const newTask = tasks.filter(function (task) {
    return task.id !== taskId;
  });

  tasks = newTask;
  renderList();
  showNotification("Task deleted successfully");
}
// second move.....
function addTask(task) {
  if (task) {
    tasks.push(task);
    renderList();
    showNotification("Task added successfully");
    return;
  }
  showNotification("Task can not be added");
}

function showNotification(text) {
  alert(text);
}
// first move......
function handleInputKeypress(e) {
  if (e.key === "Enter") {
    const text = e.target.value;
    console.log("text", text);

    if (!text) {
      showNotification("Task text can not be empty");
      return;
    }

    const task = {
      text,
      id: Date.now().toString(),
      done: false,
    };

    e.target.value = "";
    addTask(task);
  }
}
// handling click listener for id(s)
function handleClickListener(e) {
  const target = e.target;
  console.log(target);

  if (target.className === "delete") {
    const taskId = target.dataset.id;
    deleteTask(taskId);
    return;
  } else if (target.className === "custom-checkbox") {
    const taskId = target.dataset.id;
    toggleTask(taskId);
    return;
  }
}

addTaskInput.addEventListener("keypress", handleInputKeypress);
document.addEventListener("click", handleClickListener);
