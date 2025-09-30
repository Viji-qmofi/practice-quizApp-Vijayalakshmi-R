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
const question =document.getElementById("question-id");
const answerButtons =document.querySelectorAll(".buttons");
const feedBack = document.getElementById("feed-back");
const nextQuestion = document.getElementById("next-question");
const totalScore = document.getElementById("score");
let currentQuestionIndex = 0;
let score = 0;


function displayQuestion(currentQuestionIndex){

    let currentQuestion = questions[currentQuestionIndex];
    question.textContent=currentQuestion.question;
    answerButtons.forEach((btn ,i )=>{
        btn.textContent = currentQuestion.choices[i];
    });
    feedBack.textContent = "";
};

function answerQuestion(index){
    
         let currentQuestion = questions[currentQuestionIndex];
                
                if (index === currentQuestion.correctAnswer){
                    
                    feedBack.textContent =`Your answer is CORRECT`;
                    score += 1;
                    console.log(score);
                }
                else{
                    //console.log(score);
                    feedBack.textContent ="Your answer is INCORRECT";
                    
                }
                
           
    };
answerButtons.forEach((btn ,index )=>{

btn.addEventListener("click",()=> answerQuestion(index));
});

nextQuestion.addEventListener("click",()=>{
    currentQuestionIndex++;
    if(currentQuestionIndex < questions.length){
    displayQuestion(currentQuestionIndex);
    }
    else{
        question.textContent ="Quiz Completed";
        answerButtons.forEach(btn => (btn.style.display = "none"));
        feedBack.style.display ="none";
        nextQuestion.style.display = "none";
        totalScore.textContent = `Your total score is ${score}`;
    }
        
});
// Start the app
displayQuestion(currentQuestionIndex);
