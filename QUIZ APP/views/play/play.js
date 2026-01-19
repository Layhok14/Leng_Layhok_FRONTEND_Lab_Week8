
const dom_quiz = document.querySelector("#quiz");
const dom_question = document.querySelector("#question");
const dom_choiceA = document.querySelector("#A");
const dom_choiceB = document.querySelector("#B");
const dom_choiceC = document.querySelector("#C");
const dom_choiceD = document.querySelector("#D");
const dom_score = document.querySelector("#scoreContainer");
const dom_start = document.querySelector("#start");
const dom_progressBar = document.querySelector("#progressBar");
dom_start.addEventListener("click", onStart);

let questions = [
  {
    title: "What does HTML stand for?",
    choiceA: "Hi Thierry More Laught",
    choiceB: "How To move Left",
    choiceC: "Ho Theary Missed the Laundry !",
    choiceD: "Hypertext Markup Language",
    correct: "D",
  },
  {
    title: "What does CSS stand for?",
    choiceA: "Cisco and Super Start",
    choiceB: "Ci So Sa",
    choiceC: "Cascading Style Sheets ",
    choiceD: "I don't know !",
    correct: "C",
  },
  {
    title: "What does JS stand for?",
    choiceA: "Junior stars",
    choiceB: "Justing Star",
    choiceC: "Javascript",
    choiceD: "RonanScript",
    correct: "C",
  },
];
const saved = localStorage.getItem("quizQuestions");
if (saved) {
  questions = JSON.parse(saved);
}
let runningQuestionIndex = 0;
let score = 0;

// FUNCTIONS ---------------------------------------------------------
// Hide a given element
function hide(element) {
  // TODO
  element.style.display = "none" 
}
function show(element) {
  element.style.display = "block"
}
function onStart() {
  hide(dom_start)
  show(dom_quiz)
  renderQuestion()
}
function renderQuestion() {
  dom_question.textContent = questions[runningQuestionIndex].title
  dom_choiceA.textContent = questions[runningQuestionIndex].choiceA
  dom_choiceB.textContent = questions[runningQuestionIndex].choiceB
  dom_choiceC.textContent = questions[runningQuestionIndex].choiceC
  dom_choiceD.textContent = questions[runningQuestionIndex].choiceD
  const progress = ((runningQuestionIndex + 1) / questions.length) * 100;
  dom_progressBar.style.width = progress + "%";
}
function onPlayerSubmit(answer) {
  if(answer===questions[runningQuestionIndex].correct){
    score++
  }
  runningQuestionIndex++;
  if(questions.length==runningQuestionIndex){    
    hide(dom_quiz)
    show(dom_score)
    renderScore()
  }else{
    renderQuestion()
  }
}
function renderScore() {
  let result = score*100/questions.length
  const emoji = document.createElement("img")
  const text = document.createElement("div")
  text.textContent = `HUMM!: ${result.toFixed(2)}`
  if(result<20){
    emoji.src ="../../img/less20.png"
  }else if(result>=20 && result<40){
    emoji.src ="../../img/20_40.png"
  }else if(result>=40 && result<60){
    emoji.src ="../../img/40_60.png"
  }else if(result>=60 && result<80){
    emoji.src ="../../img/60_80.png"
  }else{
    emoji.src = "../../img/more80.png"
  }
  dom_score.appendChild(emoji)
  dom_score.appendChild(text)
}
show(dom_start);
hide(dom_quiz);
hide(dom_score);
