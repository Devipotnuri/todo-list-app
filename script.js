// Step 1 — Get the HTML elements we need
var taskInput = document.getElementById('taskInput');
var addBtn    = document.getElementById('addBtn');
var taskList  = document.getElementById('taskList');

// Step 2 — Load any tasks saved from last time
var tasks = [];
var saved = localStorage.getItem('myTasks');
if (saved) {
  tasks = JSON.parse(saved);
}

// Step 3 — Show all loaded tasks on screen
renderAll();

// Step 4 — When "Add" button is clicked
addBtn.addEventListener('click', function() {
  addTask();
});

// Step 5 — Also add task when user presses Enter key
taskInput.addEventListener('keypress', function(e) {
  if (e.key === 'Enter') {
    addTask();
  }
});

// --- FUNCTIONS ---

function addTask() {
  var text = taskInput.value.trim();

  // If input is empty, do nothing
  if (text === '') {
    taskInput.focus();
    return;
  }

  // Create the task object
  var newTask = {
    text: text,
    done: false
  };

  // Add to our tasks array
  tasks.push(newTask);

  // Save to localStorage
  saveTasks();

  // Show it on the page
  showTask(newTask, tasks.length - 1);

  // Clear the input box
  taskInput.value = '';
  taskInput.focus();

  // Remove empty message if showing
  var emptyMsg = document.querySelector('.empty-msg');
  if (emptyMsg) emptyMsg.remove();
}

function showTask(task, index) {
  // Create the <li> element
  var li = document.createElement('li');
  if (task.done) {
    li.classList.add('completed');
  }

  // Create the task text
  var span = document.createElement('span');
  span.textContent = task.text;

  // Click text to mark as done / undone
  span.addEventListener('click', function() {
    task.done = !task.done;
    li.classList.toggle('completed');
    saveTasks();
  });

  // Create the delete button
  var delBtn = document.createElement('button');
  delBtn.textContent = '×';
  delBtn.className = 'delete-btn';
  delBtn.title = 'Delete task';

  delBtn.addEventListener('click', function() {
    // Remove from array
    var pos = tasks.indexOf(task);
    if (pos > -1) {
      tasks.splice(pos, 1);
    }
    // Remove from screen
    taskList.removeChild(li);
    saveTasks();

    // Show empty message if no tasks left
    if (tasks.length === 0) {
      showEmptyMessage();
    }
  });

  // Put span and button inside the li
  li.appendChild(span);
  li.appendChild(delBtn);

  // Add the li to the list on screen
  taskList.appendChild(li);
}

function renderAll() {
  taskList.innerHTML = '';
  if (tasks.length === 0) {
    showEmptyMessage();
    return;
  }
  for (var i = 0; i < tasks.length; i++) {
    showTask(tasks[i], i);
  }
}

function saveTasks() {
  localStorage.setItem('myTasks', JSON.stringify(tasks));
}

function showEmptyMessage() {
  var p = document.createElement('p');
  p.className = 'empty-msg';
  p.textContent = 'No tasks yet. Add one above!';
  taskList.appendChild(p);
}
