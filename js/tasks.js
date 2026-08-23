// ======================
// Get Current User
// ======================

let currentUser = JSON.parse(localStorage.getItem("currentUser"));

if (!currentUser) {
    window.location.href = "index.html";
}


// ======================
// Get User-Specific Key
// ======================

function getTaskKey() {
    return "tasks_" + currentUser.email;
}


// ======================
// Add Task
// ======================

function addTask() {

    let taskName = document.getElementById("taskName").value.trim();
    let category = document.getElementById("category").value;
    let priority = document.getElementById("priority").value;

    // Validation
    if (taskName === "" || category === "" || priority === "") {
        alert("Please fill all fields");
        return;
    }

    // Get this user's tasks
    let tasks = JSON.parse(localStorage.getItem(getTaskKey())) || [];

    // Create task
    let task = {
        id: Date.now(),
        taskName: taskName,
        category: category,
        priority: priority,
        status: "Pending"
    };

    // Add task
    tasks.push(task);

    // Save only for this user
    localStorage.setItem(getTaskKey(), JSON.stringify(tasks));

    alert("Task Added Successfully");

    // Clear inputs
    document.getElementById("taskName").value = "";
    document.getElementById("category").value = "";
    document.getElementById("priority").value = "";

    // Refresh
    displayTasks();
}


// ======================
// Display Tasks
// ======================

function displayTasks() {

    let tasks = JSON.parse(localStorage.getItem(getTaskKey())) || [];

    let output = "";

    if (tasks.length === 0) {

        output = `
            <div class="no-tasks">
                <h3>No tasks yet</h3>
                <p>Add your first placement preparation task.</p>
            </div>
        `;

    } else {

        tasks.forEach(function(task, index) {

            output += `
                <div class="task-card">

                    <h3>${task.taskName}</h3>

                    <p>
                        <strong>Category:</strong>
                        ${task.category}
                    </p>

                    <p>
                        <strong>Priority:</strong>
                        ${task.priority}
                    </p>

                    <p>
                        <strong>Status:</strong>
                        ${task.status}
                    </p>

                    <button
                        onclick="completeTask(${index})">
                        Complete
                    </button>

                    <button
                        onclick="editTask(${index})">
                        Edit
                    </button>

                    <button
                        onclick="deleteTask(${index})">
                        Delete
                    </button>

                </div>

                <hr>
            `;

        });

    }

    document.getElementById("taskList").innerHTML = output;
}


// ======================
// Complete Task
// ======================

function completeTask(index) {

    let tasks =
        JSON.parse(localStorage.getItem(getTaskKey())) || [];

    if (!tasks[index]) {
        return;
    }

    tasks[index].status = "Completed";

    localStorage.setItem(
        getTaskKey(),
        JSON.stringify(tasks)
    );

    displayTasks();
}


// ======================
// Delete Task
// ======================

function deleteTask(index) {

    let tasks =
        JSON.parse(localStorage.getItem(getTaskKey())) || [];

    if (!tasks[index]) {
        return;
    }

    let confirmDelete =
        confirm("Are you sure you want to delete this task?");

    if (!confirmDelete) {
        return;
    }

    tasks.splice(index, 1);

    localStorage.setItem(
        getTaskKey(),
        JSON.stringify(tasks)
    );

    displayTasks();
}


// ======================
// Edit Task
// ======================

function editTask(index) {

    let tasks =
        JSON.parse(localStorage.getItem(getTaskKey())) || [];

    if (!tasks[index]) {
        return;
    }

    let newTaskName =
        prompt(
            "Enter New Task Name",
            tasks[index].taskName
        );

    if (
        newTaskName === null ||
        newTaskName.trim() === ""
    ) {
        return;
    }

    let newCategory =
        prompt(
            "Enter New Category",
            tasks[index].category
        );

    if (
        newCategory === null ||
        newCategory.trim() === ""
    ) {
        return;
    }

    let newPriority =
        prompt(
            "Enter New Priority",
            tasks[index].priority
        );

    if (
        newPriority === null ||
        newPriority.trim() === ""
    ) {
        return;
    }

    tasks[index].taskName =
        newTaskName.trim();

    tasks[index].category =
        newCategory.trim();

    tasks[index].priority =
        newPriority.trim();

    localStorage.setItem(
        getTaskKey(),
        JSON.stringify(tasks)
    );

    displayTasks();
}
window.onload = function() {
    displayTasks();
};