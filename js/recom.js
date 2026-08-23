let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let output = "";

tasks.forEach(function(task){

    if(task.status == "Pending"){

        output += `
        <div class="card">

            <h2>${task.taskName}</h2>

            <p><b>Category:</b> ${task.category}</p>

            <p><b>Priority:</b> ${task.priority}</p>

            <p style="color:red;">
                Recommendation:
                Complete this task to improve your placement readiness.
            </p>

        </div>
        `;

    }

});

if(output == ""){

    output = `
    <div class="card">
        <h2>🎉 Congratulations!</h2>
        <p>You have completed all your tasks.</p>
        <p>No recommendations available.</p>
    </div>
    `;

}

document.getElementById("recommendationList").innerHTML = output;