const questions = [
{question:"Which language is used for web structure?",options:["Python","HTML","Java","C++"],answer:"HTML"},
{question:"Which language is used for styling?",options:["CSS","Java","Python","SQL"],answer:"CSS"},
{question:"Which language makes websites interactive?",options:["HTML","SQL","JavaScript","C"],answer:"JavaScript"},
{question:"Who developed Java?",options:["Google","Microsoft","Sun Microsystems","Apple"],answer:"Sun Microsystems"},
{question:"What does CPU stand for?",options:["Central Processing Unit","Computer Personal Unit","Central Program Utility","Control Processing Unit"],answer:"Central Processing Unit"},
{question:"Which data structure follows FIFO?",options:["Stack","Queue","Tree","Graph"],answer:"Queue"},
{question:"Which keyword defines a function in Python?",options:["function","define","def","fun"],answer:"def"},
{question:"Which language is used to retrieve database data?",options:["HTML","SQL","CSS","XML"],answer:"SQL"},
{question:"What does RAM stand for?",options:["Read Access Memory","Random Access Memory","Run Access Module","Rapid Action Memory"],answer:"Random Access Memory"},
{question:"Which symbol represents comments in Python?",options:["//","#","/*","<!--"],answer:"#"},
{question:"Which company developed Python?",options:["Microsoft","Google","Python Software Foundation","None of these"],answer:"Python Software Foundation"},
{question:"What is the extension of Python files?",options:[".java",".py",".html",".js"],answer:".py"},
{question:"Which operator is used for multiplication?",options:["+","-","*","/"],answer:"*"},
{question:"Which loop executes while a condition is true?",options:["for","while","switch","if"],answer:"while"},
{question:"Which keyword is used to create a class in Python?",options:["class","object","define","struct"],answer:"class"},
{question:"What is the full form of HTML?",options:["Hyper Text Markup Language","High Text Machine Language","Hyper Transfer Markup Language","Home Tool Markup Language"],answer:"Hyper Text Markup Language"},
{question:"Which company developed JavaScript originally?",options:["Microsoft","Netscape","Google","Apple"],answer:"Netscape"},
{question:"Which database is relational?",options:["MySQL","MongoDB","Redis","Neo4j"],answer:"MySQL"},
{question:"Which data structure follows LIFO?",options:["Queue","Stack","Array","Graph"],answer:"Stack"},
{question:"What is the brain of a computer?",options:["RAM","CPU","Monitor","Keyboard"],answer:"CPU"},
{question:"Which protocol is used for secure web browsing?",options:["HTTP","FTP","HTTPS","SMTP"],answer:"HTTPS"},
{question:"What does URL stand for?",options:["Uniform Resource Locator","Universal Reference Link","Unified Resource Language","User Record Location"],answer:"Uniform Resource Locator"},
{question:"Which keyword is used to inherit a class in Java?",options:["implements","extends","inherits","super"],answer:"extends"},
{question:"Which method adds an element to a Python list?",options:["add()","insert()","append()","push()"],answer:"append()"},
{question:"Which of these is an operating system?",options:["Python","Linux","HTML","MySQL"],answer:"Linux"},
{question:"How many bits are in one byte?",options:["4","8","16","32"],answer:"8"},
{question:"Which symbol is used for equality comparison in Python?",options:["=","==","!=","<="],answer:"=="},
{question:"Which HTML tag creates a hyperlink?",options:["<link>","<a>","<href>","<url>"],answer:"<a>"},
{question:"Which CSS property changes text color?",options:["font-style","background","color","text-size"],answer:"color"},
{question:"Which JavaScript keyword declares a variable?",options:["var","int","string","define"],answer:"var"},
{question:"Which of these is an example of cloud computing?",options:["AWS","HTML","CSS","C++"],answer:"AWS"},
{question:"What does OOP stand for?",options:["Object Oriented Programming","Open Online Platform","Object Operating Process","Online Object Program"],answer:"Object Oriented Programming"},
{question:"Which sorting algorithm uses divide and conquer?",options:["Bubble Sort","Merge Sort","Selection Sort","Linear Search"],answer:"Merge Sort"},
{question:"Which keyword handles exceptions in Python?",options:["catch","error","try","throw"],answer:"try"},
{question:"Which command initializes a Git repository?",options:["git start","git init","git create","git new"],answer:"git init"},
{question:"Which company owns GitHub?",options:["Google","Microsoft","Amazon","Meta"],answer:"Microsoft"},
{question:"What does API stand for?",options:["Application Programming Interface","Advanced Program Integration","Application Process Internet","Automated Programming Input"],answer:"Application Programming Interface"},
{question:"Which HTTP method is commonly used to retrieve data?",options:["POST","PUT","GET","DELETE"],answer:"GET"},
{question:"Which machine learning type uses labeled data?",options:["Unsupervised Learning","Supervised Learning","Reinforcement Learning","Deep Learning"],answer:"Supervised Learning"},
{question:"Which library is commonly used for Python data analysis?",options:["Pandas","Flask","Django","Tkinter"],answer:"Pandas"},
{question:"What does AI stand for?",options:["Automated Internet","Artificial Intelligence","Advanced Integration","Applied Information"],answer:"Artificial Intelligence"},
{question:"Which of these is a NoSQL database?",options:["MySQL","Oracle","MongoDB","PostgreSQL"],answer:"MongoDB"},
{question:"Which search algorithm requires sorted data?",options:["Linear Search","Binary Search","Random Search","None"],answer:"Binary Search"},
{question:"Which keyword stops a loop in Python?",options:["stop","exit","break","return"],answer:"break"},
{question:"Which number system uses only 0 and 1?",options:["Decimal","Octal","Binary","Hexadecimal"],answer:"Binary"},
{question:"What does DBMS stand for?",options:["Database Management System","Data Backup Management Software","Digital Base Management System","Database Machine Software"],answer:"Database Management System"},
{question:"Which HTML tag is used for the largest heading?",options:["<h6>","<head>","<h1>","<header>"],answer:"<h1>"},
{question:"Which Git command uploads local commits to a remote repository?",options:["git pull","git push","git clone","git status"],answer:"git push"},
{question:"Which data type stores True or False?",options:["Integer","String","Boolean","Float"],answer:"Boolean"},
{question:"What does SQL stand for?",options:["Structured Query Language","Simple Question Language","System Query Logic","Standard Queue Language"],answer:"Structured Query Language"}
];

let quizQuestions=[];
let currentQuestion=0;
let score=0;
let answered=false;

function startQuiz(){
    quizQuestions=[...questions].sort(()=>Math.random()-0.5).slice(0,20);
    currentQuestion=0;
    score=0;

    document.getElementById("quiz").classList.remove("hidden");
    document.getElementById("result").classList.add("hidden");

    loadQuestion();
}

function loadQuestion(){
    answered=false;

    const q=quizQuestions[currentQuestion];

    document.getElementById("question-number").textContent=
        `Question ${currentQuestion+1} of ${quizQuestions.length}`;

    document.getElementById("score").textContent="Score: "+score;
    document.getElementById("question").textContent=q.question;
    document.getElementById("feedback").textContent="";

    const options=document.getElementById("options");
    options.innerHTML="";

    q.options.forEach(option=>{
        const button=document.createElement("button");
        button.textContent=option;
        button.className="option";
        button.onclick=()=>checkAnswer(button,option);
        options.appendChild(button);
    });

    document.getElementById("next-btn").disabled=true;
}

function checkAnswer(button,selected){
    if(answered)return;

    answered=true;

    const correct=quizQuestions[currentQuestion].answer;

    document.querySelectorAll(".option").forEach(btn=>{
        btn.disabled=true;

        if(btn.textContent===correct){
            btn.classList.add("correct");
        }
    });

    if(selected===correct){
        score++;
        document.getElementById("feedback").textContent="Correct Answer! 🎉";
    }else{
        button.classList.add("wrong");
        document.getElementById("feedback").textContent=
            "Wrong Answer! Correct answer: "+correct;
    }

    document.getElementById("score").textContent="Score: "+score;
    document.getElementById("next-btn").disabled=false;
}

function nextQuestion(){
    currentQuestion++;

    if(currentQuestion<quizQuestions.length){
        loadQuestion();
    }else{
        showResult();
    }
}

function showResult(){
    document.getElementById("quiz").classList.add("hidden");
    document.getElementById("result").classList.remove("hidden");

    const percentage=(score/quizQuestions.length)*100;

    document.getElementById("final-score").textContent=
        `Your Score: ${score}/${quizQuestions.length}`;

    document.getElementById("percentage").textContent=
        `Percentage: ${percentage}%`;
}

function restartQuiz(){
    startQuiz();
}

startQuiz();
