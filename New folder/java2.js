const mathQuiz = [
    { question: "5 + 7 = ?", options: ["10", "11", "12", "13"], answer: 2 },
    { question: "9 × 3 = ?", options: ["18", "27", "21", "30"], answer: 1 },
    { question: "15 − 6 = ?", options: ["11", "9", "10", "13"], answer: 1 },
    { question: "8 × 7 = ?", options: ["48", "54", "56", "64"], answer: 2 },
    { question: "25 ÷ 5 = ?", options: ["4", "5", "6", "3"], answer: 1 }
];

let index = 0, score = 0, selected = -1;

function loadQuestion(){
    document.getElementById("question").textContent = mathQuiz[index].question;
    
    const opt = document.getElementsByClassName("option");

    for(let i = 0; i < 4; i++){
        opt[i].textContent = mathQuiz[index].options[i];  // <--- This shows quiz options
        opt[i].classList.remove("selected");
    }

    selected = -1;
}

function selectOption(i){
    selected = i;
    const opt = document.getElementsByClassName("option");
    for(let j = 0; j < 4; j++){
        opt[j].classList.remove("selected");
    }
    opt[i].classList.add("selected");
}

function nextQuestion(){
    if(selected === mathQuiz[index].answer) score++;

    index++;

    if(index < mathQuiz.length){
        loadQuestion();
    }else{
        document.getElementById("quiz-box").style.display = "none";
        document.getElementById("result").textContent =
        "Your Score: " + score + " / " + mathQuiz.length;
    }
}

window.onload = loadQuestion;
