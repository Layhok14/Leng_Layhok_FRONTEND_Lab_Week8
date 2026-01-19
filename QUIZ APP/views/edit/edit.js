const dom_addBtn = document.querySelector("#addBtn");
const dom_questionsList = document.querySelector("#questionsList");
const dom_dialog = document.querySelector("#dialog");
const dom_dialogTitle = document.querySelector("#dialogTitle");
const dom_choiceA = document.querySelector("#answerA");
const dom_choiceB = document.querySelector("#answerB");
const dom_choiceC = document.querySelector("#answerC");
const dom_choiceD = document.querySelector("#answerD");
const dom_cancelBtn = document.querySelector("#cancelBtn");
const dom_saveBtn = document.querySelector("#saveBtn");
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
    choiceC: "Cascading Style Sheets",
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
let editIndex = null
let correctAnswer = null
function showQuestionContent(index =null){ // for showing the choice of each question
  editIndex = index
  correctAnswer = null
  if(index!==null){
    dom_dialogTitle.value = questions[index].title
    dom_choiceA.value = questions[index].choiceA
    dom_choiceB.value = questions[index].choiceB
    dom_choiceC.value = questions[index].choiceC
    dom_choiceD.value = questions[index].choiceD
    correctAnswer = questions[index].correct
    
  }else{
    dom_dialogTitle.value = ""
    dom_choiceA.value = ""
    dom_choiceB.value = ""
    dom_choiceC.value = ""
    dom_choiceD.value = ""
  }
  applyStyles()
  dom_dialog.style.display = "flex"
}
function applyStyles(index){// for applying flex
  [dom_choiceA,dom_choiceB,dom_choiceC,dom_choiceD].forEach((input,ind)=>{
    let answerInChar = String.fromCharCode(65+ind)
    if(answerInChar==correctAnswer){
      input.style.borderColor = "green"
      input.style.borderWidth = "3px"
    }
    else{
      input.style.borderColor = "#bbbbbb"
      input.style.borderWidth = "1px"
    }
  }) 
}

function hideContent(){  
  dom_dialog.style.display = "none"
}

function setupAnswerSelection(){
  const answer = [
    {input: dom_choiceA, letter:"A"},
    {input: dom_choiceB, letter:"B"},
    {input: dom_choiceC, letter:"C"},
    {input: dom_choiceD, letter:"D"},
  ]
  answer.forEach(({input,letter}) => {
    input.onclick = (e)=>{
      e.stopPropagation()
      correctAnswer = letter
      applyStyles();  
    }
  });

}
function renderQuestions(){
  dom_questionsList.innerHTML = "";
  questions.forEach((q,index)=>{
    const questionDiv = document.createElement("div");
    questionDiv.className = "question-item";
    const titleDiv = document.createElement("div");
    titleDiv.className = "question-title";
    titleDiv.textContent = q.title;
    const buttonsDiv = document.createElement("div");
    buttonsDiv.className = "question-buttons";
    const editBtn = document.createElement("button");
    editBtn.className = "btn-edit";
    editBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
  <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />
</svg>
`;
    editBtn.onclick=()=>showQuestionContent(index);
    const deleteBtn= document.createElement("button");
    deleteBtn.className= "btn-delete";
    deleteBtn.innerHTML= `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
  <path stroke-linecap="round" stroke-linejoin="round" d="m20.25 7.5-.625 10.632a2.25 2.25 0 0 1-2.247 2.118H6.622a2.25 2.25 0 0 1-2.247-2.118L3.75 7.5m6 4.125 2.25 2.25m0 0 2.25 2.25M12 13.875l2.25-2.25M12 13.875l-2.25 2.25M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125Z" />
</svg>
`;
    deleteBtn.onclick=()=>deleteQuestion(index);
    buttonsDiv.appendChild(editBtn);
    buttonsDiv.appendChild(deleteBtn);
    questionDiv.appendChild(titleDiv);
    questionDiv.appendChild(buttonsDiv);
    dom_questionsList.appendChild(questionDiv);
  });
}

function deleteQuestion(index){
  questions.splice(index,1)
  renderQuestions()
  localStorage.setItem("QuizQuestions",JSON.stringify(questions))
}
function saveQuestion(){
  if(!dom_dialogTitle.value|| !dom_choiceA.value || !dom_choiceB.value || !dom_choiceC.value || !dom_choiceD.value || !correctAnswer){
    alert("Please fill in questions in all fields and  select the correct answer too")
    return
  }
  const newQuestion = {
    title: dom_dialogTitle.value,
    choiceA: dom_choiceA.value,
    choiceB: dom_choiceB.value,
    choiceC: dom_choiceC.value,
    choiceD: dom_choiceD.value,
    correct: correctAnswer
  }
  if(editIndex !==null){
    questions[editIndex]=newQuestion
  }else{
    questions.push(newQuestion)
  }
  hideContent()
  renderQuestions()
  localStorage.setItem("quizQuestions",JSON.stringify(questions))
}
dom_addBtn.addEventListener("click",()=>showQuestionContent())
dom_cancelBtn.addEventListener("click", hideContent);
dom_saveBtn.addEventListener("click", saveQuestion);
setupAnswerSelection();
const saved = localStorage.getItem("quizQuestions");
if (saved) {
  questions = JSON.parse(saved);
}
renderQuestions();