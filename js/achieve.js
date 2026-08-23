let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let completed = tasks.filter(task => task.status === "Completed").length;

let total = tasks.length;

let output = "";

// Achievement 1
if(completed >= 1){

output += `
<div class="card">
<h2>🥇 First Step</h2>
<p>You completed your first placement task.</p>
</div>
`;

}

// Achievement 2
if(completed >= 5){

output += `
<div class="card">
<h2>🔥 Consistency Badge</h2>
<p>You completed 5 tasks successfully.</p>
</div>
`;

}

// Achievement 3
if(completed >= 10){

output += `
<div class="card">
<h2>⭐ Skill Master</h2>
<p>You completed 10 preparation tasks.</p>
</div>
`;

}

// Achievement 4
if(total>0 && completed==total){

output += `
<div class="card">
<h2>🎯 Interview Ready</h2>
<p>Congratulations! You completed every task.</p>
</div>
`;

}

if(output==""){

output=`
<div class="card">

<h2>No Achievements Yet</h2>

<p>Complete tasks to unlock achievements.</p>

</div>
`;

}

document.getElementById("achievementList").innerHTML=output;