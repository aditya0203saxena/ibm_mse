
// Array of questions, options and correct answers

const questions = [
    {
        question: "1. What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyper Tool Multi Language",
            "Home Text Markup Language"
        ],
        answer: 0
    },

    {
        question: "2. Which language is used for styling web pages?",
        options: [
            "Python",
            "CSS",
            "Java",
            "C++"
        ],
        answer: 1
    },

    {
        question: "3. Which keyword declares a variable in JavaScript?",
        options: [
            "int",
            "string",
            "let",
            "define"
        ],
        answer: 2
    },

    {
        question: "4. Which HTML tag is used to create a hyperlink?",
        options: [
            "<link>",
            "<a>",
            "<href>",
            "<url>"
        ],
        answer: 1
    },

    {
        question: "5. Which method displays a message in the browser console?",
        options: [
            "console.log()",
            "print()",
            "display()",
            "show()"
        ],
        answer: 0
    }
];


// Get HTML elements

const quizForm = document.getElementById("quizForm");
const quizQuestions = document.getElementById("quizQuestions");
const result = document.getElementById("result");
const scoreDisplay = document.getElementById("score");
const message = document.getElementById("message");
const review = document.getElementById("review");
const submitBtn = document.getElementById("submitBtn");
const restartBtn = document.getElementById("restartBtn");


// Function to display questions

function loadQuiz() {

    quizQuestions.innerHTML = "";

    questions.forEach((q, index) => {

        const questionDiv = document.createElement("div");
        questionDiv.className = "question";

        const heading = document.createElement("h3");
        heading.textContent = q.question;

        questionDiv.appendChild(heading);

        q.options.forEach((option, optionIndex) => {

            const label = document.createElement("label");
            label.className = "option";

            const input = document.createElement("input");
            input.type = "radio";
            input.name = "question" + index;
            input.value = optionIndex;
            input.required = true;

            label.appendChild(input);
            label.appendChild(document.createTextNode(option));

            questionDiv.appendChild(label);

        });

        quizQuestions.appendChild(questionDiv);

    });

}


// Function to check answers and calculate score

quizForm.addEventListener("submit", function(event) {

    event.preventDefault();

    let score = 0;

    review.innerHTML = "";

    questions.forEach((q, index) => {

        const selectedAnswer = quizForm.querySelector(
            'input[name="question' + index + '"]:checked'
        );

        const answerIndex = Number(selectedAnswer.value);

        const reviewItem = document.createElement("p");

        if (answerIndex === q.answer) {

            score++;

            reviewItem.textContent =
                "Question " + (index + 1) + ": Correct!";

        } else {

            reviewItem.textContent =
                "Question " + (index + 1) +
                ": Incorrect. Correct answer: " +
                q.options[q.answer];

        }

        review.appendChild(reviewItem);

    });


    // Display final score

    scoreDisplay.textContent =
        "Your Score: " + score + " / " + questions.length;

    let percentage = (score / questions.length) * 100;

    message.textContent =
        "Percentage: " + percentage + "%";

    result.hidden = false;


    // Disable options after submission

    quizForm.querySelectorAll("input").forEach(input => {
        input.disabled = true;
    });

    submitBtn.disabled = true;
    submitBtn.hidden = true;

    restartBtn.hidden = false;

});


// Function to restart the quiz

restartBtn.addEventListener("click", function() {

    quizForm.reset();

    quizForm.querySelectorAll("input").forEach(input => {
        input.disabled = false;
    });

    result.hidden = true;

    review.innerHTML = "";

    submitBtn.disabled = false;
    submitBtn.hidden = false;

    restartBtn.hidden = true;

});


// Start the quiz

loadQuiz();
