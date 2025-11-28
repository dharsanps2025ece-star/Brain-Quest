// ================= Science Quiz Questions ================= //
const scienceQuiz = [
    { question: "What is the chemical formula of water?", options: ["CO2", "H2O", "O2", "NaCl"], answer: 1 },
    { question: "Which planet is known as the Red Planet?", options: ["Venus", "Mars", "Jupiter", "Earth"], answer: 1 },
    { question: "What gas do plants release during photosynthesis?", options: ["Nitrogen", "Oxygen", "Carbon dioxide", "Hydrogen"], answer: 1 },
    { question: "Which part of the cell contains genetic material?", options: ["Mitochondria", "Nucleus", "Cytoplasm", "Ribosome"], answer: 1 },
    { question: "What is the speed of light?", options: ["3×10⁸ m/s", "3×10⁵ m/s", "300 m/s", "150 m/s"], answer: 0 },
    { question: "Which vitamin is produced by the skin in sunlight?", options: ["Vitamin A", "Vitamin B", "Vitamin C", "Vitamin D"], answer: 3 },
    { question: "Which scientist proposed the theory of relativity?", options: ["Tesla", "Newton", "Einstein", "Edison"], answer: 2 },
    { question: "What is the boiling point of water?", options: ["50°C", "100°C", "150°C", "200°C"], answer: 1 },
    { question: "Which organ purifies blood in the human body?", options: ["Heart", "Lungs", "Kidney", "Liver"], answer: 2 },
    { question: "Which gas is most abundant in Earth's atmosphere?", options: ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"], answer: 1 }
];

// =========================================================== //

let index = 0, score = 0, selected = -1;

function loadQuestion(){
    document.getElementById("question").textContent = scienceQuiz[index].question;

    const opt = document.getElementsByClassName("option");
    for(let i = 0; i < 4; i++){
        opt[i].textContent = scienceQuiz[index].options[i];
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
    if(selected === scienceQuiz[index].answer) score++;
    index++;

    if(index < scienceQuiz.length){
        loadQuestion();
    }else{
        document.getElementById("quiz-box").style.display = "none";
        document.getElementById("result").textContent = 
        "Your Score: " + score + " / " + scienceQuiz.length + " 🌟";
    }
}

window.onload = loadQuestion;
