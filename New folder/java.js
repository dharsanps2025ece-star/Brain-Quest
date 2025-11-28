// ------------------- QUIZ DATA -------------------
let quizData = [
    {
        question: "Who invented JavaScript?",
        options: ["Brendan Eich", "James Gosling", "Dennis Ritchie", "Guido Van Rossum"],
        answer: 0
    },
    {
        question: "HTML stands for?",
        options: ["Hyper Text Makeup Language", "High Text Machine Language", "Hyper Text Markup Language", "Home Tool Marking Language"],
        answer: 2
    },
    {
        question: "Which one is a CSS property?",
        options: ["border", "printf()", "scanf()", "integer"],
        answer: 0
    },
    
];

// ------------------- VARIABLES -------------------
let index = 0;
let score = 0;
let selected = null;

// ------------------- ELEMENTS -------------------
const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("next-btn");
const resultBox = document.getElementById("result-box");
const scoreEl = document.getElementById("score");
const quizBox = document.getElementById("quiz-box");

// ------------------- LOAD QUESTION -------------------
function loadQuestion(){
    if(index >= quizData.length){
        showResult();
        return;
    }

    selected = null; // reset previous selection
    let current = quizData[index];

    questionEl.innerText = current.question;
    optionsEl.innerHTML = ""; // clear previous buttons

    current.options.forEach((opt, i) => {
        const btn = document.createElement("button");
        btn.innerText = opt;
        btn.onclick = () => selectOption(i, btn);
        optionsEl.appendChild(btn);
    });
}

// ------------------- OPTION SELECT -------------------
function selectOption(i, btn) {
    selected = i;

    // highlight selected option
    let allBtns = optionsEl.querySelectorAll("button");
    allBtns.forEach(b => b.style.background = "#444");
    btn.style.background = "#008000";
}

// ------------------- NEXT BUTTON -------------------
nextBtn.addEventListener("click", () => {
    if(selected === null){
        alert("Please select an answer first!");
        return;
    }

    if(selected === quizData[index].answer){
        score++;
    }

    index++;
    loadQuestion();
});

// ------------------- SHOW RESULT -------------------
function showResult(){
    quizBox.style.display = "none";
    resultBox.style.display = "block";

    scoreEl.innerText = `You Scored: ${score} / ${quizData.length}`;
}
 

loadQuestion();
