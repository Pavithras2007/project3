const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const pendingTasks = document.getElementById("pendingTasks");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

// Add Task
addBtn.addEventListener("click", () => {

    const text = taskInput.value.trim();

    if (text === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        text: text,
        completed: false
    });

    taskInput.value = "";

    saveTasks();
});

// Display Tasks
function displayTasks() {

    taskList.innerHTML = "";

    let filteredTasks = tasks.filter(task => {

        if (currentFilter === "active") {
            return !task.completed;
        }

        if (currentFilter === "completed") {
            return task.completed;
        }

        return true;

    });

    filteredTasks.forEach(task => {

        const index = tasks.indexOf(task);

        const li = document.createElement("li");
        li.className = "task";

        if (task.completed) {
            li.classList.add("completed");
        }

        li.innerHTML = `

            <span>📌 ${task.text}</span>

            <div class="actions">

                <button class="complete-btn" onclick="toggleTask(${index})">
                    ✔
                </button>

                <button class="edit-btn" onclick="editTask(${index})">
                    ✏️
                </button>

                <button class="delete-btn" onclick="deleteTask(${index})">
                    🗑️
                </button>

            </div>

        `;

        taskList.appendChild(li);

    });

    updateStats();
}

// Complete Task
function toggleTask(index) {

    tasks[index].completed = !tasks[index].completed;

    saveTasks();

}

// Edit Task
function editTask(index) {

    const newTask = prompt("Edit your task:", tasks[index].text);

    if (newTask && newTask.trim() !== "") {

        tasks[index].text = newTask.trim();

        saveTasks();

    }

}

// Delete Task
function deleteTask(index) {

    if (confirm("Delete this task?")) {

        tasks.splice(index, 1);

        saveTasks();

    }

}

// Save Local Storage
function saveTasks() {

    localStorage.setItem("tasks", JSON.stringify(tasks));

    displayTasks();

}

// Update Statistics
function updateStats() {

    totalTasks.textContent = tasks.length;

    const completed = tasks.filter(task => task.completed).length;

    completedTasks.textContent = completed;

    pendingTasks.textContent = tasks.length - completed;

}

// Filter Buttons
document.querySelectorAll(".filter-btn").forEach(button => {

    button.addEventListener("click", () => {

        document.querySelectorAll(".filter-btn").forEach(btn => {

            btn.classList.remove("active");

        });

        button.classList.add("active");

        currentFilter = button.dataset.filter;

        displayTasks();

    });

});


taskInput.addEventListener("keypress", function(event) {

    if (event.key === "Enter") {

        addBtn.click();

    }

});

displayTasks();