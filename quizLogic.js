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

function createQuizState() {
    return {
        selectedAnswers: [],
        selected: -1,
        index: 0
    };
}

function getCurrentQuestion(state, questions) {
    if (state.index < 0 || state.index >= questions.length) {
        return null;
    }
    return questions[state.index];
}

function selectAnswer(state, answerId) {
    state.selected = answerId;
}

function goNext(state, questions) {
    if (state.index >= questions.length) {
        return { action: "completed", message: "Quiz completed!" };
    }
    if (state.selected === -1) {
        return { action: "error", message: "Please select an answer" };
    }
    state.selectedAnswers.push(state.selected);
    state.index++;
    state.selected = -1;
    if (state.index >= questions.length) {
        return { action: "completed", message: "Quiz completed!" };
    }
    return { action: "next", question: questions[state.index] };
}

function goPrevious(state, questions) {
    if (state.index === 0) {
        return { action: "none" };
    }
    state.index--;
    state.selected = state.selectedAnswers.pop();
    if (state.selected === undefined) {
        state.selected = -1;
    }
    return { action: "previous", question: questions[state.index], selected: state.selected };
}

function calculateScore(selectedAnswers, questions) {
    let score = 0;
    for (let i = 0; i < selectedAnswers.length; i++) {
        if (i < questions.length && parseInt(selectedAnswers[i]) === questions[i].correct) {
            score++;
        }
    }
    return score;
}

function getProgress(state, questions) {
    return {
        current: state.index + 1,
        total: questions.length,
        percentage: Math.round(((state.index) / questions.length) * 100)
    };
}

function isQuizComplete(state, questions) {
    return state.index >= questions.length;
}

if (typeof module !== "undefined" && module.exports) {
    module.exports = {
        questionList,
        createQuizState,
        getCurrentQuestion,
        selectAnswer,
        goNext,
        goPrevious,
        calculateScore,
        getProgress,
        isQuizComplete
    };
}
