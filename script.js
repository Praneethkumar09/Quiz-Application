const questions = [
    {
        question: "Which language is used for web page structure?",
        options: ["Python", "HTML", "Java", "C++"],
        answer: "HTML"
    },
    {
        question: "Which language is used for styling web pages?",
        options: ["CSS", "Java", "Python", "SQL"],
        answer: "CSS"
    },
    {
        question: "Which language adds interactivity to websites?",
        options: ["HTML", "SQL", "JavaScript", "C"],
        answer: "JavaScript"
    },
    {
        question: "Which company developed Java?",
        options: ["Microsoft", "Google", "Sun Microsystems", "Apple"],
        answer: "Sun Microsystems"
    },
    {
        question: "What does CPU stand for?",
        options: [
            "Central Processing Unit",
            "Computer Personal Unit",
            "Central Program Utility",
            "Control Processing User"
        ],
        answer: "Central Processing Unit"
    },
    {
        question: "Which data structure follows FIFO?",
        options: ["Stack", "Queue", "Tree", "Graph"],
        answer: "Queue"
    },
    {
        question: "Which keyword defines a function in Python?",
        options: ["function", "define", "def", "fun"],
        answer: "def"
    },
    {
        question: "Which database language retrieves data?",
        options: ["HTML", "SQL", "CSS", "XML"],
        answer: "SQL"
    },
    {
        question: "What is the full form of RAM?",
        options: [
            "Read Access Memory",
            "Random Access Memory",
            "Run Access Module",
            "Rapid Action Memory"
        ],
        answer: "Random Access Memory"
    },
    {
        question: "Which symbol is used for comments in Python?",
        options: ["//", "#", "/*", "<!--"],
        answer: "#"
    }
];

let currentQuestion = 0;
let score = 0;
let answered = false;

function loadQuestion() {
    answered = false;

    const q = questions[currentQuestion];

    document.getElementById("question-number").textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    document.getElementById("score").textContent = "Score: " + score;
    document.getElementById("question").textContent = q.question;
    document.getElementById("feedback").textContent = "";

    const options = document.getElementById("options");
    options.innerHTML = "";

    q.options.forEach(option => {
        const button = document.createElement("button");

        button.textContent = option;
        button.className = "option";
        button.onclick = () => checkAnswer(button, option);

        options.appendChild(button);
    });

    document.getElementById("next-btn").disabled = true;
}

function checkAnswer(button, selected) {
    if (answered) return;

    answered = true;

    const correct = questions[currentQuestion].answer;
    const buttons = document.querySelectorAll(".option");

    buttons.forEach(btn => {
        btn.disabled = true;

        if (btn.textContent === correct) {
            btn.classList.add("correct");
        }
    });

    if (selected === correct) {
        score++;
        document.getElementById("feedback").textContent =
            "Correct answer! 🎉";
    } else {
        button.classList.add("wrong");

        document.getElementById("feedback").textContent =
            "Wrong answer! Correct answer: " + correct;
    }

    document.getElementById("score").textContent = "Score: " + score;
    document.getElementById("next-btn").disabled = false;
}

function nextQuestion() {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    document.getElementById("quiz").classList.add("hidden");
    document.getElementById("result").classList.remove("hidden");

    const percentage = (score / questions.length) * 100;

    document.getElementById("final-score").textContent =
        `Your Score: ${score}/${questions.length}`;

    document.getElementById("percentage").textContent =
        `Percentage: ${percentage}%`;
}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;

    document.getElementById("quiz").classList.remove("hidden");
    document.getElementById("result").classList.add("hidden");

    loadQuestion();
}

loadQuestion();
