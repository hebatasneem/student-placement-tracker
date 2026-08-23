let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let total = tasks.length;

let completed = tasks.filter(task => task.status == "Completed").length;

let pending = total - completed;

let progress = 0;

if(total > 0){

    progress = Math.round((completed / total) * 100);

}

document.getElementById("totalTasks").innerHTML = total;

document.getElementById("completedTasks").innerHTML = completed;

document.getElementById("pendingTasks").innerHTML = pending;

document.getElementById("progress").innerHTML = progress + "%";

// Category Count

let categoryCount = {};

tasks.forEach(function(task){

    if(categoryCount[task.category]){

        categoryCount[task.category]++;

    }
    else{

        categoryCount[task.category] = 1;

    }

});

let topCategory = "No Tasks";

let max = 0;

for(let category in categoryCount){

    if(categoryCount[category] > max){

        max = categoryCount[category];

        topCategory = category;

    }

}

document.getElementById("topCategory").innerHTML = topCategory;