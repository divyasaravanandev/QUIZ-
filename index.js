let timeleft;
let interval;
let currentQuestion = 0;
let score=0

const time = document.getElementById("timer");
const questionEle = document.getElementById("question");
const optionEle = document.getElementById("options");
const nextBtn = document.getElementById("nxt-btn");


const quizContainer = document.querySelector(".container");
const resultContainer = document.getElementById("result");
const finalScore = document.getElementById("finalScore");

const quizData = [
  {
    question: "What does HTML stand for?",
    options: [
      "Hyper Text Multiple Language",
      "Hyper Text Markup Language",
      "Hyper Tool Multiple Language",
    ],
    correct: 1,
  },
  {
    question: "What does CSS stand for?",
    options: [
      "Computer Style Sheets",
      "Creative Style System",
      "Cascading Style Sheets",
    ],
    correct: 2,
  },
  {
    question:"what property change text color?",
    options:[
      "background-color",
      "color",
      "border",
    ],
    correct:1
  },
  {
    question:"unique selector?",
    options:[
       "class",
       "id",
       "tag",
    ],
     correct:1
  },
  {
    question:"How to print in console?",
    options:[
      "alert()",
      "print()",
      "console.log()",
    ], 
    correct:2

  }
 
];

function startTimer() {
  clearInterval(interval);
  timeleft = 10;
 

  time.innerHTML = `Timeleft:${timeleft}s`;

  interval = setInterval(() => {
    if (timeleft > 0) {
      timeleft--;
      time.innerHTML = `Timeleft:${timeleft}s`;
     
    } else {
      clearInterval(interval);
       nextBtn.style.display = "block";

      
    }
  }, 1000);
}
function displayQuestion() {
  const data = quizData[currentQuestion];
  questionEle.innerHTML = data.question;
  optionEle.innerHTML = "";
   nextBtn.style.display = "none";

  data.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.innerHTML = option;
    button.style.padding = "10px";
    button.style.backgroundColor = "lightblue";
    button.style.display = "block";
    button.style.width = "30%";
   
    button.style.textAlign = "left";
    button.style.fontSize = "20px";
    button.onclick = function () {
      checkAnswer(index, this);
    };
    optionEle.appendChild(button);
  });

  startTimer();
}
function checkAnswer(selectedIndex, btn) {
  const correctAnswer = quizData[currentQuestion].correct;

  if (selectedIndex === correctAnswer) {
    btn.style.backgroundColor = "green";
    score++
    // alert("Correct!");
   
  } else {
    // alert("Incorrect!");
    btn.style.backgroundColor = "red";
  }
  clearInterval(interval);
  nextBtn.style.display = "block";
 
  
 
}
function showNextQuestion() {
  if (currentQuestion < quizData.length - 1) {
    currentQuestion++;
    displayQuestion();
  } else {
   
    alert("`Quiz Finished! ");
      showResult()
    // clearInterval(interval);
  }
}
function showResult() {
  quizContainer.style.display = "none";
  resultContainer.style.display = "block";
  finalScore.innerHTML = `Your Total Score: ${score} / ${quizData.length}`;
}
function restartQuiz() {
  score = 0;
  currentQuestion = 0;
  resultContainer.style.display = "none";
  quizContainer.style.display = "block";
 
}
nextBtn.addEventListener("click", showNextQuestion);
displayQuestion();
