let taskCount = 0;

function addTask() {
  let task = document.getElementById("taskInput").value;

  if (task === "") {
    alert("⚠️ Please enter a task!");
    return;
  }

  taskCount++;

  let list = document.getElementById("taskList");
  let newTask = document.createElement("li");
  newTask.id = "task-" + taskCount;

  newTask.innerHTML = `
    <span onclick="toggleDone('task-${taskCount}')">${task}</span>
    <div class="actions">
      <button class="done-btn" 
        onclick="toggleDone('task-${taskCount}')">✅ Done</button>
      <button class="delete-btn" 
        onclick="deleteTask('task-${taskCount}')">🗑️ Delete</button>
    </div>
  `;

  list.appendChild(newTask);
  document.getElementById("taskInput").value = "";
  updateCount();
}

function toggleDone(id) {
  let task = document.getElementById(id);
  task.classList.toggle("done");
}

function deleteTask(id) {
  let task = document.getElementById(id);
  task.remove();
  updateCount();
}

function clearAll() {
  document.getElementById("taskList").innerHTML = "";
  taskCount = 0;
  updateCount();
}

function updateCount() {
  let tasks = document.getElementById("taskList").children.length;
  document.getElementById("taskCount").innerHTML = "Total Tasks: " + tasks;
}