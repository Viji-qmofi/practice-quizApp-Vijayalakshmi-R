const questions = [
    {
        question: "What does DOM stand for?",
        choices: [
          "Document Object Model",
          "Data Object Management",
          "Digital Ordinance Model",
          "Desktop Oriented Mode"
        ],
        correctAnswer: 0
    },
    {
        question: "Which HTML tag is used to create a hyperlink?",
        choices: ["<link>", "<a>", "<href>", "<url>"],
        correctAnswer: 1
    },
    {
        question: "Which method is used to add an element at the end of an array in JavaScript?",
        choices: ["push()", "pop()", "append()", "add()"],
        correctAnswer: 0
    },
    {
        question: "Which method is used to add an element at the beginning of an array in JavaScript?",
        choices: ["push()", "pop()", "append()", "add()"],
        correctAnswer: 1
    }
];

// Cache DOM elements
const question =document.getElementById("question-id");
const answerButtons =document.querySelectorAll(".buttons");
const feedBack = document.getElementById("feed-back");
const nextQuestion = document.getElementById("next-question");
const totalScore = document.getElementById("score");
let currentQuestionIndex = 0;
let score = 0;

//Dispaly questions
function displayQuestion(currentQuestionIndex){

    let currentQuestion = questions[currentQuestionIndex];
    question.textContent=currentQuestion.question;
    answerButtons.forEach((btn ,i )=>{
        btn.textContent = currentQuestion.choices[i];
    });
    feedBack.innerHTML = "";
};

//Validate if the selected button is a corrrect answer
function answerQuestion(index){
    
    let currentQuestion = questions[currentQuestionIndex];
                
    if (index === currentQuestion.correctAnswer){
                    
        feedBack.textContent =`Your answer is CORRECT`;
        score += 1;
    }
    else{
    feedBack.textContent ="Your answer is INCORRECT";       
    }            
};

//choosing answer; button click should call for validation answerQusetion();
answerButtons.forEach((btn ,index )=>{
    btn.addEventListener("click",()=> answerQuestion(index));
});

// Clicking Next should display next question
nextQuestion.addEventListener("click",()=>{
    currentQuestionIndex++;

    if(currentQuestionIndex < questions.length){
    displayQuestion(currentQuestionIndex);
    }
    //End of questions
    else{
        question.textContent ="Quiz Completed";
        answerButtons.forEach(btn => (btn.style.display = "none"));
        feedBack.style.display ="none";
        nextQuestion.style.display = "none";
        totalScore.innerHTML = `Your total score is <b>${score}</b> out of <b>${questions.length}</b>`;
    }
        
});

// Load the app
displayQuestion(currentQuestionIndex);
