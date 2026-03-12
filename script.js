let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let goal = 0;

function displayTasks(){

const taskList=document.getElementById("taskList");
taskList.innerHTML="";

tasks.forEach((task,index)=>{

let li=document.createElement("li");

if(task.completed){
li.classList.add("completed");
}

li.innerHTML=`
${task.subject} - ${task.topic} (${task.date}) [${task.priority}]

<div>
<button onclick="completeTask(${index})">✔</button>
<button class="delete" onclick="deleteTask(${index})">🗑</button>
</div>
`;

taskList.appendChild(li);

});

localStorage.setItem("tasks",JSON.stringify(tasks));

updateProgress();

checkGoal();

}

function addTask(){

let subject=document.getElementById("subject").value;
let topic=document.getElementById("topic").value;
let date=document.getElementById("date").value;
let priority=document.getElementById("priority").value;

if(subject=="" || topic=="" || date==""){
alert("Please fill all fields");
return;
}

tasks.push({
subject,
topic,
date,
priority,
completed:false
});

displayTasks();

document.getElementById("subject").value="";
document.getElementById("topic").value="";
document.getElementById("date").value="";
}

function completeTask(index){

tasks[index].completed=!tasks[index].completed;

displayTasks();

}

function deleteTask(index){

tasks.splice(index,1);

displayTasks();

}

function updateProgress(){

let completed=tasks.filter(t=>t.completed).length;

let percent=tasks.length ? (completed/tasks.length)*100 : 0;

document.getElementById("progress").style.width=percent+"%";

}

function toggleDarkMode(){

document.body.classList.toggle("dark");

}

let time = 0;
let timerInterval;
let reminderShown = false;

function startTimer(){

let minutesInput = document.getElementById("studyTime").value;

if(minutesInput == ""){
alert("Please enter study time");
return;
}

time = minutesInput * 60;
reminderShown = false;

clearInterval(timerInterval);

timerInterval = setInterval(function(){

let minutes = Math.floor(time / 60);
let seconds = time % 60;

document.getElementById("timer").innerText =
minutes + ":" + (seconds < 10 ? "0" : "") + seconds;

/* Reminder when 5 minutes left */

if(time === 300 && !reminderShown){
alert("⏰ Only 5 minutes left! Wrap up your study.");
reminderShown = true;
}

time--;

if(time < 0){
clearInterval(timerInterval);
alert("🎉 Study session complete! Take a break.");
}

},1000);

}

function stopTimer(){
clearInterval(timerInterval);
}

function resetTimer(){

clearInterval(timerInterval);

document.getElementById("timer").innerText = "00:00";

document.getElementById("studyTime").value = "";

}

const quotes=[
"Success is the sum of small efforts repeated daily.",
"Study hard today, shine tomorrow.",
"Push yourself because no one else will.",
"Dream big and work hard.",
"Focus on your goals, not distractions."
];

function newQuote(){

let random=Math.floor(Math.random()*quotes.length);

document.getElementById("quote").innerText=quotes[random];

}

function setGoal(){

goal=document.getElementById("goal").value;

document.getElementById("goalStatus").innerText=
"Goal set: "+goal+" tasks today!";

}

function checkGoal(){

let completed=tasks.filter(t=>t.completed).length;

if(goal>0 && completed>=goal){

document.getElementById("goalStatus").innerText=
"🎉 Congratulations! Daily goal achieved.";

}

}

displayTasks();