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

const questionElement = document.getElementById("question"),
answerButtons = Array.from(document.getElementsByClassName("answer")),
nextButton = document.getElementById("next"),
previousButton = document.getElementById("previous"),
messageElement = document.getElementById("message");
let selectedAnswers = [], selected = -1, index = 0;

function renderQuestion(qi) {
    questionElement.textContent = questionList[qi].question;
    answerButtons.forEach((element, i) => {
        element.textContent = questionList[qi].answers[i];
    });
}

function clearSelection() {
    answerButtons.forEach(e => e.classList.remove("selected"));
}

function showMessage(text) {
    messageElement.textContent = text;
    document.body.appendChild(messageElement);
    messageElement.style.visibility = "visible";
}

answerButtons.forEach(element => {
    element.addEventListener("click", () => {
        element.classList.add("selected");
        answerButtons.forEach(otherElement => {
            if (otherElement !== element) {
                otherElement.classList.remove("selected");
            }
        });
        selected = element.id;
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
    renderQuestion(index);
    index++;
    selected = -1;
    clearSelection();
    console.log(selectedAnswers);
});

previousButton.addEventListener("click", () => {
    if (index === 0) {
        return;
    }
    index--;
    renderQuestion(index);
    selected = selectedAnswers.pop();
    clearSelection();
    if (selected !== -1) {
        answerButtons[selected].classList.add("selected");
    }
    console.log(selectedAnswers);
});

window.onload = () => {
    renderQuestion(0);
};
