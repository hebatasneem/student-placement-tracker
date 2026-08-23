let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let output = "";

tasks.forEach(function(task){

output += `

<tr>

<td>${task.taskName}</td>

<td>${task.category}</td>

<td>${task.priority}</td>

<td>${task.status}</td>

</tr>

`;

});

document.getElementById("historyTable").innerHTML = output;


// Export CSV

function exportCSV(){

let csv = "Task,Category,Priority,Status\n";

tasks.forEach(function(task){

csv += task.taskName + "," +
task.category + "," +
task.priority + "," +
task.status + "\n";

});

let blob = new Blob([csv],{type:"text/csv"});

let link = document.createElement("a");

link.href = URL.createObjectURL(blob);

link.download = "Placement_Report.csv";

link.click();

}