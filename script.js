/* ============================================
   QUIZ APPLICATION - JAVASCRIPT
   Beginner Friendly Code
   ============================================ */

// ============================================
// QUIZ DATA - Sample Questions
// ============================================
// You can easily add more questions here!
const quizData = [
    {
        question: "What is the capital of France?",
        options: ["London", "Berlin", "Paris", "Madrid"],
        correct: 2 // Index of correct answer (0-indexed)
    },
    {
        question: "Which planet is known as the Red Planet?",
        options: ["Venus", "Mars", "Jupiter", "Saturn"],
        correct: 1
    },
    {
        question: "What is 5 + 3?",
        options: ["7", "8", "9", "10"],
        correct: 1
    },
    {
        question: "Who wrote 'Romeo and Juliet'?",
        options: ["Mark Twain", "William Shakespeare", "Jane Austen", "Charles Dickens"],
        correct: 1
    },
    {
        question: "What is the largest ocean on Earth?",
        options: ["Atlantic", "Indian", "Arctic", "Pacific"],
        correct: 3
    },
    {
        question: "Which country is home to the Eiffel Tower?",
        options: ["Germany", "Italy", "France", "Spain"],
        correct: 2
    },
    {
        question: "What is the chemical symbol for Gold?",
        options: ["Gd", "Au", "Ag", "Gl"],
        correct: 1
    },
    {
        question: "How many continents are there?",
        options: ["5", "6", "7", "8"],
        correct: 2
    },
    {
        question: "What year did the Titanic sink?",
        options: ["1912", "1920", "1905", "1898"],
        correct: 0
    },
    {
        question: "What is the smallest prime number?",
        options: ["0", "1", "2", "3"],
        correct: 2
    }
];

// ============================================
// GLOBAL VARIABLES
// ============================================
let currentQuestion = 0; // Track which question we're on
let score = 0; // Track total score
let selectedAnswers = []; // Store user's answers
let timeLeft = 30; // Time for each question
let timerInterval; // For the timer
let quizActive = false; // Is quiz currently running?

// ============================================
// GET HTML ELEMENTS
// ============================================
const welcomeScreen = document.querySelector('.welcome-screen');
const quizScreen = document.querySelector('.quiz-screen');
const resultScreen = document.querySelector('.result-screen');

const startBtn = document.getElementById('startBtn');
const nextBtn = document.getElementById('nextBtn');
const prevBtn = document.getElementById('prevBtn');
const restartBtn = document.getElementById('restartBtn');

const questionText = document.getElementById('questionText');
const optionsContainer = document.getElementById('optionsContainer');
const currentQuestionDisplay = document.getElementById('currentQuestion');
const totalQuestionsDisplay = document.getElementById('totalQuestions');
const timerDisplay = document.getElementById('timeLeft');

const finalScoreDisplay = document.getElementById('finalScore');
const maxScoreDisplay = document.getElementById('maxScore');
const scorePercentage = document.getElementById('scorePercentage');
const scoreMessage = document.getElementById('scoreMessage');

// ============================================
// FUNCTION: Start Quiz
// ============================================
function startQuiz() {
    // Reset all variables
    currentQuestion = 0;
    score = 0;
    selectedAnswers = new Array(quizData.length).fill(null);
    quizActive = true;

    // Update display
    totalQuestionsDisplay.textContent = quizData.length;

    // Switch screens
    hideAllScreens();
    quizScreen.classList.add('active');

    // Show first question
    loadQuestion();
    startTimer();
}

// ============================================
// FUNCTION: Load Question
// ============================================
function loadQuestion() {
    // Get current question data
    const question = quizData[currentQuestion];

    // Update question text
    questionText.textContent = question.question;

    // Update progress display
    currentQuestionDisplay.textContent = currentQuestion + 1;

    // Clear previous options
    optionsContainer.innerHTML = '';

    // Create option buttons
    question.options.forEach((option, index) => {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'option';

        // If user already selected this answer, show it as selected
        if (selectedAnswers[currentQuestion] === index) {
            optionDiv.classList.add('selected');
        }

        optionDiv.textContent = option;
        optionDiv.onclick = () => selectAnswer(index);
        optionsContainer.appendChild(optionDiv);
    });

    // Update button states
    updateButtons();

    // Reset timer for this question
    timeLeft = 30;
    timerDisplay.textContent = timeLeft;
}

// ============================================
// FUNCTION: Select Answer
// ============================================
function selectAnswer(index) {
    // Save user's answer
    selectedAnswers[currentQuestion] = index;

    // Update UI - remove all selected, add to clicked option
    const options = document.querySelectorAll('.option');
    options.forEach(opt => opt.classList.remove('selected'));
    options[index].classList.add('selected');
}

// ============================================
// FUNCTION: Move to Next Question
// ============================================
function nextQuestion() {
    if (currentQuestion < quizData.length - 1) {
        currentQuestion++;
        loadQuestion();
    } else {
        finishQuiz();
    }
}

// ============================================
// FUNCTION: Move to Previous Question
// ============================================
function previousQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        loadQuestion();
    }
}

// ============================================
// FUNCTION: Update Button States
// ============================================
function updateButtons() {
    // Disable previous button on first question
    prevBtn.disabled = currentQuestion === 0;

    // Change next button text on last question
    if (currentQuestion === quizData.length - 1) {
        nextBtn.textContent = 'Finish Quiz';
    } else {
        nextBtn.textContent = 'Next →';
    }
}

// ============================================
// FUNCTION: Start Timer for Each Question
// ============================================
function startTimer() {
    // Clear any existing timer
    clearInterval(timerInterval);

    timerInterval = setInterval(() => {
        timeLeft--;
        timerDisplay.textContent = timeLeft;

        // If time runs out, move to next question automatically
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            nextQuestion();
        }
    }, 1000); // Update every 1 second
}

// ============================================
// FUNCTION: Finish Quiz and Calculate Score
// ============================================
function finishQuiz() {
    clearInterval(timerInterval);
    quizActive = false;

    // Calculate score
    score = 0;
    for (let i = 0; i < quizData.length; i++) {
        if (selectedAnswers[i] === quizData[i].correct) {
            score++;
        }
    }

    // Calculate percentage
    const percentage = Math.round((score / quizData.length) * 100);

    // Show results
    showResults(score, percentage);
}

// ============================================
// FUNCTION: Show Results
// ============================================
function showResults(finalScore, percentage) {
    // Update result screen
    finalScoreDisplay.textContent = finalScore;
    maxScoreDisplay.textContent = quizData.length;
    scorePercentage.textContent = percentage + '%';

    // Show personalized message based on score
    let message = '';
    if (percentage === 100) {
        message = "🌟 Perfect Score! You're a quiz master!";
    } else if (percentage >= 80) {
        message = "🎉 Excellent work! You did great!";
    } else if (percentage >= 60) {
        message = "👍 Good job! Keep practicing!";
    } else if (percentage >= 40) {
        message = "📚 Nice try! Study more and try again!";
    } else {
        message = "💪 Don't give up! You'll do better next time!";
    }
    scoreMessage.textContent = message;

    // Switch to result screen
    hideAllScreens();
    resultScreen.classList.add('active');
}

// ============================================
// FUNCTION: Hide All Screens
// ============================================
function hideAllScreens() {
    welcomeScreen.classList.remove('active');
    quizScreen.classList.remove('active');
    resultScreen.classList.remove('active');
}

// ============================================
// FUNCTION: Restart Quiz
// ============================================
function restartQuiz() {
    hideAllScreens();
    welcomeScreen.classList.add('active');
}

// ============================================
// EVENT LISTENERS - Add Click Handlers
// ============================================
startBtn.addEventListener('click', startQuiz);
nextBtn.addEventListener('click', nextQuestion);
prevBtn.addEventListener('click', previousQuestion);
restartBtn.addEventListener('click', restartQuiz);

// Allow pressing Enter to go to next question
document.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && quizActive && currentQuestion === quizData.length - 1) {
        finishQuiz();
    } else if (e.key === 'Enter' && quizActive) {
        nextQuestion();
    }
});
