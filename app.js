
const startQuizBtn = document.querySelector("#start-btn");
const startScreen = document.querySelector("#start-screen");
const quizScreen = document.querySelector("#quiz-screen");
const currentQuestion = document.querySelector("#current-question");
const currentQuestionText = document.querySelector("#question-text")
const totalQuestion = document.querySelector("#total-questions");
const scoreDisplay = document.querySelector('#score');
const answerContainer = document.querySelector("#answers-container");
const pregress = document.querySelector("#progress");
const resultScreen = document.querySelector("#result-screen");
const finalScore = document.querySelector("#final-score");
const maxScore = document.querySelector("#max-score");
const resetBtn = document.querySelector("#restart-btn");
const resultMessage = document.querySelector("#result-message");

// All questions 
const quizQuestions =[
    {
        question : "Which HTML tag is used to define the largest heading?",
        answer : [
            {text : "<h6>", correct : false},
            {text : "<h1>" , correct: true},
            {text: "<heading>", correct: false},
            {text :"<head>" , correct:false}
        ]
    },

    {
        question: "Which CSS property is used to change the text color of an element?",
        answer : [
            {text:"background-color", correct:false},
            {text:"font-style", correct:false},
            {text:"color", correct:true},
            {text:"text-align", correct:false}
        ]
    },

    {
        question:"Which of the following is NOT a JavaScript data type?",
        answer: [
            {text:"String", correct:false},
            {text:"Number", correct:false},
            {text:"Boolean", correct:false},
            {text:"Character", correct:true}
        ]
    },
    {
        question : "In responsive web design, what does “media queries” do?",
        answer:[
            {text:"Defines the font type", correct:false},
            {text:"Changes layout based on screen size", correct:true},
            {text:"Adds animations to elements", correct:false},
            {text:"Creates database connections", correct:false}
        ]
    },
    {
        question:"Which of the following is a NoSQL database commonly used in web development?",
        answer : [
            {text:"MySQL",correct:false},
            {text:"Oracle",correct:false},
            {text:"MongoDB",correct:true},
            {text:"PostgreSQL",correct:false}
        ]
    }
];

    let questionIndex =0;
    let score =0;
    let answerDisabled = false;

    startQuizBtn.addEventListener("click",startQuiz);
    resetBtn.addEventListener("click",restartQuiz);

    
    maxScore.textContent = quizQuestions.length;

    function startQuiz(){
        questionIndex =0;
        score =0;

        startScreen.style.display = "none";
        quizScreen.style.display = "block";

        displayQuestion();
    };


    function displayQuestion(){

        answerDisabled = false;

        currentQuestion.textContent = questionIndex+1;
        totalQuestion.textContent = quizQuestions.length;


        const currentQuestionValue = quizQuestions[questionIndex];
        currentQuestionText.textContent = currentQuestionValue.question;
        

        answerContainer.innerHTML = "";

        currentQuestionValue.answer.forEach(element => {
            const answerList = document.createElement("button");
            answerList.textContent = element.text;
            answerList.classList.add("answer-btn");

            answerList.dataset.correct = element.correct;  // store in dataset

            answerContainer.append(answerList);

            answerList.addEventListener("click",selectAnswer);
        });

    }


    function selectAnswer(element)
    {
        if(answerDisabled)
            return;
        answerDisabled = true;

        const selectedButton = element.target;
        const isCorrect = selectedButton.dataset.correct === "true";

      
        if(isCorrect)
        {
            selectedButton.classList.add("correct");
            score++;
            scoreDisplay.textContent = score;
        }
        else{
            selectedButton.classList.add("incorrect");
        answerContainer.querySelectorAll("button").forEach(btn => {
            if (btn.dataset.correct === "true") {
                btn.classList.add("correct");
        }
    });
        }

       const progressPercent = ((questionIndex + 1) / quizQuestions.length) * 100;
        pregress.style.width = `${progressPercent}%`;
        setTimeout(()=>{
            questionIndex++;

            if(questionIndex < quizQuestions.length)
            {
                displayQuestion();
            }
            else
            {
                showResult();
            }
        },1000);

        

    }
    

    function showResult()
    {
        quizScreen.style.display ="none";
        resultScreen.style.display ="block";

        finalScore.textContent = `${score}`;

        const percentage = ((questionIndex + 1) / quizQuestions.length) * 100;
        if (percentage === 100) {
            resultMessage.textContent = "Perfect! You're a genius!";
        } else if (percentage >= 80) {
            resultMessage.textContent = "Great job! You know your stuff!";
        } else if (percentage >= 60) {
            resultMessage.textContent = "Good effort! Keep learning!";
        } else if (percentage >= 40) {
            resultMessage.textContent = "Not bad! Try again to improve!";
        } else {
            resultMessage.textContent = "Keep studying! You'll get better!";
        }
}

    


    function restartQuiz()
    {
        resultScreen.style.display = "none";
        pregress.style.width = "0%";
        scoreDisplay.textContent = 0;
        questionIndex = 0;
        score = 0;
        startQuiz();
    }
    


    










