// In a Node.js/test environment, quizLogic is required via module.exports.
// In the browser, quizLogic.js is loaded via a <script> tag before this file,
// making its globals (questionList, createQuizState, etc.) available directly.

const _quiz = (typeof require !== "undefined")
    ? require("./quizLogic")
    : { questionList, createQuizState, getCurrentQuestion, selectAnswer, goNext, goPrevious, calculateScore, getProgress, isQuizComplete };

const questionElement = document.getElementById("question"),
answersElement = document.getElementsByClassName("answer"),
nextButton = document.getElementById("next"),
previousButton = document.getElementById("previous"),
messageElement = document.getElementById("message");

const state = _quiz.createQuizState();

Array.from(answersElement).forEach(element => {
    element.addEventListener("click", () => {
        element.classList.add("selected");
        Array.from(answersElement).forEach(otherElement => {
            if (otherElement !== element) {
                otherElement.classList.remove("selected");
            }
        });
        _quiz.selectAnswer(state, element.id);
    });
});

nextButton.addEventListener("click", () => {
    const result = _quiz.goNext(state, _quiz.questionList);

    if (result.action === "completed") {
        messageElement.textContent = result.message;
        document.body.appendChild(messageElement);
        messageElement.style.visibility = "visible";
        return;
    }
    if (result.action === "error") {
        document.body.appendChild(messageElement);
        messageElement.style.visibility = "visible";
        messageElement.textContent = result.message;
        return;
    }

    questionElement.textContent = result.question.question;
    Array.from(answersElement).forEach((element, i) => {
        element.textContent = result.question.answers[i];
    });
    Array.from(answersElement).forEach(e => e.classList.remove("selected"));
    messageElement.style.visibility = "visible";
    console.log(state.selectedAnswers);
});

previousButton.addEventListener("click", () => {
    const result = _quiz.goPrevious(state, _quiz.questionList);

    if (result.action === "none") {
        return;
    }

    questionElement.textContent = result.question.question;
    Array.from(answersElement).forEach((element, i) => {
        element.textContent = result.question.answers[i];
    });
    Array.from(answersElement).forEach(e => e.classList.remove("selected"));
    if (result.selected !== -1) {
        answersElement[result.selected].classList.add("selected");
    }
    messageElement.style.visibility = "visible";
    console.log(state.selectedAnswers);
});

window.onload = () => {
    const firstQuestion = _quiz.getCurrentQuestion(state, _quiz.questionList);
    if (firstQuestion) {
        questionElement.textContent = firstQuestion.question;
        Array.from(answersElement).forEach((element, i) => {
            element.textContent = firstQuestion.answers[i];
        });
    }
};
