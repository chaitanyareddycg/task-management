let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const taskName = document.getElementById("taskName");
const taskDescription = document.getElementById("taskDescription");
const dueDate = document.getElementById("dueDate");
const priority = document.getElementById("priority");
const taskList = document.getElementById("taskList");
const addButton = document.querySelector("button");

addButton.addEventListener("click", addTask);

function addTask() {

    const task = {
        name: taskName.value,
        description: taskDescription.value,
        date: dueDate.value,
        priority: priority.value
    };

    localStorage.setItem("tasks", JSON.stringify(tasks));

    displayTasks();

    taskName.value = "";
    taskDescription.value = "";
    dueDate.value = "";
    priority.value = "High";
}

function displayTasks() {

    taskList.innerHTML = "";

    tasks.forEach(function(task, index) {

        taskList.innerHTML += `
            <div class="task">
                <h3>${task.name}</h3>
                <p>${task.description}</p>
                <p><strong>Due Date:</strong> ${task.date}</p>
                <p><strong>Priority:</strong> ${task.priority}</p>
                <button onclick="editTask(${index})">Edit</button>
<button onclick="deleteTask(${index})">Delete</button>
            </div>
        `;
    });
}

function deleteTask(index) {
    localStorage.setItem("tasks", JSON.stringify(tasks));
    displayTasks();
}
function editTask(index) {

    taskName.value = tasks[index].name;
    taskDescription.value = tasks[index].description;
    dueDate.value = tasks[index].date;
    priority.value = tasks[index].priority;

    localStorage.setItem("tasks", JSON.stringify(tasks));
    displayTasks();
}
displayTasks();