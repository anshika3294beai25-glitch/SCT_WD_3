const quizzes = {
kids: [
{q:"What color is the sky?", options:["Blue","Green","Red","Yellow"], answer:0},
{q:"2 + 2 = ?", options:["3","4","5","6"], answer:1},
{q:"Dog is a?", options:["Animal","Plant","Bird","Fish"], answer:0},
{q:"Sun gives us?", options:["Light","Water","Food","Cold"], answer:0},
{q:"Cat has how many legs?", options:["2","4","6","8"], answer:1}
],

general: [
{q:"Capital of India?", options:["Mumbai","Delhi","Kolkata","Chennai"], answer:1},
{q:"National Animal?", options:["Tiger","Lion","Elephant","Leopard"], answer:0},
{q:"Earth is a?", options:["Planet","Star","Moon","Comet"], answer:0},
{q:"Water freezes at?", options:["0°C","100°C","50°C","-10°C"], answer:0},
{q:"Sun rises in?", options:["East","West","North","South"], answer:0}
],

tech: [
{q:"HTML stands for?", options:["Markup","Language","Hyper Text Markup Language","Style"], answer:2},
{q:"JS is used for?", options:["Web Development","Cooking","Driving","Music"], answer:0},
{q:"CSS is used for?", options:["Design","Database","Logic","AI"], answer:0},
{q:"React is a?", options:["Library","Car","Food","Game"], answer:0},
{q:"Git is used for?", options:["Version Control","Gaming","Design","Typing"], answer:0}
]
};

let currentQuiz = [];
let index = 0;
let score = 0;
let timer;
let timeLeft = 15;

/* SOUND (optional safe fallback) */
function clickSound(){
const audio = new Audio("https://actions.google.com/sounds/v1/cartoon/pop.ogg");
audio.volume = 0.2;
audio.play().catch(()=>{});
}

/* START QUIZ */
function startQuiz(type){

clickSound();

currentQuiz = quizzes[type];
index = 0;
score = 0;

document.getElementById("homeScreen").style.display="none";
document.getElementById("quizScreen").classList.remove("hidden");

loadQuestion();
}

/* TIMER */
function startTimer(){

clearInterval(timer);
timeLeft = 15;

timer = setInterval(()=>{

timeLeft--;

document.getElementById("progressText").innerText =
`Q${index+1}/${currentQuiz.length} | ⏱ ${timeLeft}s`;

if(timeLeft <= 0){
nextQuestion(true);
}

},1000);
}

/* LOAD QUESTION */
function loadQuestion(){

let q = currentQuiz[index];

document.getElementById("question").innerText = q.q;

let opt = document.getElementById("options");
opt.innerHTML = "";

q.options.forEach((o,i)=>{

let div = document.createElement("div");
div.className = "option";
div.innerText = o;

div.onclick = ()=>{

clickSound();

document.querySelectorAll(".option")
.forEach(e=>e.classList.remove("selected"));

div.classList.add("selected");
div.setAttribute("data",i);
};

opt.appendChild(div);
});

/* progress */
document.getElementById("barFill").style.width =
((index)/currentQuiz.length)*100 + "%";

/* start timer */
startTimer();
}

/* NEXT QUESTION */
function nextQuestion(timeout=false){

clearInterval(timer);

let selected = document.querySelector(".option.selected");

if(!selected && !timeout){
alert("Select an answer!");
startTimer();
return;
}

if(selected){
let ans = parseInt(selected.getAttribute("data"));
if(ans === currentQuiz[index].answer){
score++;
}
}

index++;

if(index < currentQuiz.length){
loadQuestion();
}else{
showResult();
}
}

/* RESULT SCREEN WITH ANIMATION */
function showResult(){

document.getElementById("quizScreen").classList.add("hidden");
document.getElementById("resultScreen").classList.remove("hidden");

let percent = (score/currentQuiz.length)*100;

let msg = percent===100 ? "🔥 Perfect!" :
percent>=70 ? "🎉 Great Job!" :
percent>=40 ? "🙂 Good Effort!" :
"💪 Try Again!";

/* CONFETTI */
launchConfetti();

/* animated score */
let current = 0;
document.getElementById("resultScreen").innerHTML = `
<div class="resultBox">
<h1>Quiz Completed 🎊</h1>
<div class="score" id="scoreAnim">0</div>
<p class="msg">${msg}</p>
<button class="btn" onclick="location.reload()">Play Again</button>
</div>
`;

let counter = setInterval(()=>{
if(current <= score){
document.getElementById("scoreAnim").innerText =
`${current} / ${currentQuiz.length}`;
current++;
}
else clearInterval(counter);
},200);
}

/* SIMPLE CONFETTI */
function launchConfetti(){

for(let i=0;i<40;i++){
let c = document.createElement("div");

c.style.position="fixed";
c.style.width="6px";
c.style.height="6px";
c.style.background=["#38bdf8","#22c55e","#facc15","#ef4444"][Math.floor(Math.random()*4)];
c.style.left=Math.random()*100+"vw";
c.style.top="-10px";
c.style.opacity=0.8;
c.style.zIndex=9999;

document.body.appendChild(c);

let fall = setInterval(()=>{

c.style.top = (parseFloat(c.style.top)+Math.random()*5+3)+"px";

if(parseFloat(c.style.top) > window.innerHeight){
c.remove();
clearInterval(fall);
}

},20);
}
}