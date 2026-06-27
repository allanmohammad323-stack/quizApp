const questionList = [
    {
        question: "What is the capital of France?",
        answers: [
            "Paris",
            "London",
            "Berlin",
            "Madrid"
        ],
        correct: 0
    },
    {
        question: "What is the capital of Germany?",
        answers: [
            "Paris",
            "London",
            "Berlin",
            "Madrid"
        ],
        correct: 2
    },
    {
        question: "What is the capital of Spain?",
        answers: [
            "Paris",
            "London",
            "Berlin",
            "Madrid"
        ],
        correct: 3
    }
];

const questionElement = document.getElementById("question");
const answersElement = document.getElementsByClassName("answer");
const nextButton = document.getElementById("next");
const previousButton = document.getElementById("previous");
const messageElement = document.getElementById("message");

if (!questionElement || !nextButton || !previousButton || !messageElement) {
    throw new Error(
        "Required DOM elements missing: " +
        [
            !questionElement && "#question",
            !nextButton && "#next",
            !previousButton && "#previous",
            !messageElement && "#message",
        ].filter(Boolean).join(", ")
    );
}

if (answersElement.length === 0) {
    throw new Error("No .answer buttons found in the DOM");
}

let selectedAnswers = [], selected = -1, index = 0;

function showMessage(text) {
    messageElement.textContent = text;
    messageElement.style.visibility = "visible";
    messageElement.style.animation = "none";
    // Force reflow so the animation restarts
    void messageElement.offsetWidth;
    messageElement.style.animation = "appear 1s ease-in-out forwards";
}

function hideMessage() {
    messageElement.style.visibility = "hidden";
    messageElement.textContent = "";
}

function renderQuestion(questionIndex) {
    if (questionIndex < 0 || questionIndex >= questionList.length) {
        showMessage("Error: question index " + questionIndex + " is out of range");
        return;
    }
    const q = questionList[questionIndex];
    questionElement.textContent = q.question;
    Array.from(answersElement).forEach((element, i) => {
        if (i < q.answers.length) {
            element.textContent = q.answers[i];
            element.style.display = "block";
        } else {
            element.style.display = "none";
        }
    });
}

Array.from(answersElement).forEach(element => {
    element.addEventListener("click", () => {
        element.classList.add("selected");
        Array.from(answersElement).forEach(otherElement => {
            if (otherElement !== element) {
                otherElement.classList.remove("selected");
            }
        });
        selected = Number(element.id);
        if (Number.isNaN(selected)) {
            console.error("Answer button has non-numeric id:", element.id);
            selected = -1;
        }
    });
});

nextButton.addEventListener("click", () => {
    if (index >= questionList.length) {
        showMessage("Quiz completed!");
        return;
    }
    if (selected === -1) {
        showMessage("Please select an answer");
        return;
    }

    selectedAnswers.push(selected);
    index++;

    if (index >= questionList.length) {
        showMessage("Quiz completed!");
        return;
    }

    hideMessage();
    renderQuestion(index);
    selected = -1;
    Array.from(answersElement).forEach(e => e.classList.remove("selected"));
});

previousButton.addEventListener("click", () => {
    if (index <= 0) {
        showMessage("Already at the first question");
        return;
    }

    index--;
    hideMessage();
    renderQuestion(index);

    selected = selectedAnswers.length > 0 ? selectedAnswers.pop() : -1;
    Array.from(answersElement).forEach(e => e.classList.remove("selected"));
    if (selected >= 0 && selected < answersElement.length) {
        answersElement[selected].classList.add("selected");
    }
});

window.onload = () => {
    if (questionList.length === 0) {
        showMessage("Error: no questions available");
        return;
    }
    renderQuestion(0);
};
