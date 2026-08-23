// ==========================
// Get Logged In User
// ==========================

let user = JSON.parse(localStorage.getItem("currentUser"));

if (!user) {
    window.location.href = "index.html";
}


// ==========================
// Welcome User
// ==========================

document.getElementById("welcome").innerHTML =
    "Welcome back, " + user.name + " 👋";


// ==========================
// Profile Initial
// ==========================

let profileInitial =
    document.getElementById("profileInitial");

if (profileInitial) {
    profileInitial.innerHTML =
        user.name.charAt(0).toUpperCase();
}


// ==========================
// User-Specific Task Key
// ==========================

let taskKey = "tasks_" + user.email;


// ==========================
// Get This User's Tasks
// ==========================

let tasks =
    JSON.parse(localStorage.getItem(taskKey)) || [];


// ==========================
// Task Statistics
// ==========================

let totalTasks = tasks.length;

let completedTasks = tasks.filter(function(task) {

    return task.status === "Completed";

}).length;


// ==========================
// Overall Progress
// ==========================

let progress = 0;

if (totalTasks > 0) {

    progress = Math.round(
        (completedTasks / totalTasks) * 100
    );

}


// Display overall progress

document.getElementById("progress").innerHTML =
    progress + "%";


// Progress bar

document.getElementById("progressBar").style.width =
    progress + "%";


// Completed tasks

document.getElementById("completedTasks").innerHTML =
    completedTasks;


// ==========================
// Placement Readiness
// ==========================

let readiness = "Beginner";

if (progress >= 76) {

    readiness = "Interview Ready";

}
else if (progress >= 51) {

    readiness = "Advanced";

}
else if (progress >= 26) {

    readiness = "Intermediate";

}
else {

    readiness = "Beginner";

}

document.getElementById("readiness").innerHTML =
    readiness;


// ==========================
// Category Progress Function
// ==========================

function getCategoryProgress(keywords) {

    let categoryTasks = tasks.filter(function(task) {

        let category =
            task.category.toLowerCase();

        return keywords.some(function(keyword) {

            return category.includes(keyword);

        });

    });

    if (categoryTasks.length === 0) {
        return 0;
    }

    let completed =
        categoryTasks.filter(function(task) {

            return task.status === "Completed";

        }).length;

    return Math.round(
        (completed / categoryTasks.length) * 100
    );
}


// ==========================
// Technical Skills
// ==========================

let technicalProgress =
    getCategoryProgress([
        "technical",
        "programming",
        "java",
        "python",
        "c",
        "dsa",
        "coding",
        "technical skills"
    ]);


// ==========================
// Aptitude
// ==========================

let aptitudeProgress =
    getCategoryProgress([
        "aptitude",
        "quantitative",
        "logical",
        "reasoning",
        "verbal"
    ]);


// ==========================
// Projects
// ==========================

let projectProgress =
    getCategoryProgress([
        "project",
        "projects"
    ]);


// ==========================
// Communication
// ==========================

let communicationProgress =
    getCategoryProgress([
        "communication",
        "english",
        "speaking",
        "soft skills",
        "interview"
    ]);


// ==========================
// Update Preparation Overview
// ==========================

let technicalValue =
    document.getElementById("technicalProgress");

let technicalBar =
    document.getElementById("technicalBar");

if (technicalValue) {
    technicalValue.innerHTML =
        technicalProgress + "%";
}

if (technicalBar) {
    technicalBar.style.width =
        technicalProgress + "%";
}


let aptitudeValue =
    document.getElementById("aptitudeProgress");

let aptitudeBar =
    document.getElementById("aptitudeBar");

if (aptitudeValue) {
    aptitudeValue.innerHTML =
        aptitudeProgress + "%";
}

if (aptitudeBar) {
    aptitudeBar.style.width =
        aptitudeProgress + "%";
}


let projectValue =
    document.getElementById("projectProgress");

let projectBar =
    document.getElementById("projectBar");

if (projectValue) {
    projectValue.innerHTML =
        projectProgress + "%";
}

if (projectBar) {
    projectBar.style.width =
        projectProgress + "%";
}


let communicationValue =
    document.getElementById("communicationProgress");

let communicationBar =
    document.getElementById("communicationBar");

if (communicationValue) {
    communicationValue.innerHTML =
        communicationProgress + "%";
}

if (communicationBar) {
    communicationBar.style.width =
        communicationProgress + "%";
}


// ==========================
// Current Streak
// ==========================

// Temporary streak
document.getElementById("streak").innerHTML =
    "1 Day";


// ==========================
// Logout
// ==========================

function logout() {

    localStorage.removeItem("currentUser");

    alert("Logged Out Successfully");

    window.location.href = "index.html";
}