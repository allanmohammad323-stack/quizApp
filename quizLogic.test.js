const {
    questionList,
    createQuizState,
    getCurrentQuestion,
    selectAnswer,
    goNext,
    goPrevious,
    calculateScore,
    getProgress,
    isQuizComplete
} = require("./quizLogic");

describe("questionList", () => {
    it("should contain 3 questions", () => {
        expect(questionList).toHaveLength(3);
    });

    it("each question should have question text, 4 answers, and a correct index", () => {
        questionList.forEach((q) => {
            expect(typeof q.question).toBe("string");
            expect(q.answers).toHaveLength(4);
            expect(typeof q.correct).toBe("number");
            expect(q.correct).toBeGreaterThanOrEqual(0);
            expect(q.correct).toBeLessThan(4);
        });
    });

    it("should have correct answers matching expected capitals", () => {
        expect(questionList[0].answers[questionList[0].correct]).toBe("Paris");
        expect(questionList[1].answers[questionList[1].correct]).toBe("Berlin");
        expect(questionList[2].answers[questionList[2].correct]).toBe("Madrid");
    });
});

describe("createQuizState", () => {
    it("should return a fresh state with defaults", () => {
        const state = createQuizState();
        expect(state.selectedAnswers).toEqual([]);
        expect(state.selected).toBe(-1);
        expect(state.index).toBe(0);
    });

    it("should return independent state objects", () => {
        const s1 = createQuizState();
        const s2 = createQuizState();
        s1.index = 5;
        expect(s2.index).toBe(0);
    });
});

describe("getCurrentQuestion", () => {
    it("should return the first question at index 0", () => {
        const state = createQuizState();
        const q = getCurrentQuestion(state, questionList);
        expect(q.question).toBe("What is the capital of France?");
    });

    it("should return the correct question after advancing index", () => {
        const state = createQuizState();
        state.index = 1;
        const q = getCurrentQuestion(state, questionList);
        expect(q.question).toBe("What is the capital of Germany?");
    });

    it("should return null for out-of-bounds index", () => {
        const state = createQuizState();
        state.index = questionList.length;
        expect(getCurrentQuestion(state, questionList)).toBeNull();
    });

    it("should return null for negative index", () => {
        const state = createQuizState();
        state.index = -1;
        expect(getCurrentQuestion(state, questionList)).toBeNull();
    });
});

describe("selectAnswer", () => {
    it("should update the selected field in state", () => {
        const state = createQuizState();
        selectAnswer(state, "2");
        expect(state.selected).toBe("2");
    });

    it("should overwrite previous selection", () => {
        const state = createQuizState();
        selectAnswer(state, "1");
        selectAnswer(state, "3");
        expect(state.selected).toBe("3");
    });
});

describe("goNext", () => {
    it("should return error when no answer is selected", () => {
        const state = createQuizState();
        const result = goNext(state, questionList);
        expect(result.action).toBe("error");
        expect(result.message).toBe("Please select an answer");
        expect(state.index).toBe(0);
    });

    it("should advance to next question when answer is selected", () => {
        const state = createQuizState();
        selectAnswer(state, "0");
        const result = goNext(state, questionList);
        expect(result.action).toBe("next");
        expect(result.question.question).toBe("What is the capital of Germany?");
        expect(state.index).toBe(1);
        expect(state.selected).toBe(-1);
        expect(state.selectedAnswers).toEqual(["0"]);
    });

    it("should record selected answers in order", () => {
        const state = createQuizState();
        selectAnswer(state, "0");
        goNext(state, questionList);
        selectAnswer(state, "2");
        goNext(state, questionList);
        expect(state.selectedAnswers).toEqual(["0", "2"]);
    });

    it("should return completed when advancing past the last question", () => {
        const state = createQuizState();
        selectAnswer(state, "0");
        goNext(state, questionList);
        selectAnswer(state, "2");
        goNext(state, questionList);
        selectAnswer(state, "3");
        const result = goNext(state, questionList);
        expect(result.action).toBe("completed");
        expect(result.message).toBe("Quiz completed!");
    });

    it("should return completed if called again after quiz is done", () => {
        const state = createQuizState();
        state.index = questionList.length;
        const result = goNext(state, questionList);
        expect(result.action).toBe("completed");
    });

    it("should reset selected to -1 after advancing", () => {
        const state = createQuizState();
        selectAnswer(state, "1");
        goNext(state, questionList);
        expect(state.selected).toBe(-1);
    });
});

describe("goPrevious", () => {
    it("should return none when already at the first question", () => {
        const state = createQuizState();
        const result = goPrevious(state, questionList);
        expect(result.action).toBe("none");
        expect(state.index).toBe(0);
    });

    it("should go back to previous question and restore selected answer", () => {
        const state = createQuizState();
        selectAnswer(state, "0");
        goNext(state, questionList);
        const result = goPrevious(state, questionList);
        expect(result.action).toBe("previous");
        expect(result.question.question).toBe("What is the capital of France?");
        expect(result.selected).toBe("0");
        expect(state.index).toBe(0);
        expect(state.selected).toBe("0");
    });

    it("should pop the last selected answer from history", () => {
        const state = createQuizState();
        selectAnswer(state, "0");
        goNext(state, questionList);
        selectAnswer(state, "2");
        goNext(state, questionList);
        goPrevious(state, questionList);
        expect(state.selectedAnswers).toEqual(["0"]);
    });

    it("should set selected to -1 if no answer was recorded", () => {
        const state = createQuizState();
        state.index = 1;
        state.selectedAnswers = [];
        const result = goPrevious(state, questionList);
        expect(result.selected).toBe(-1);
        expect(state.selected).toBe(-1);
    });

    it("should allow navigating back and forth correctly", () => {
        const state = createQuizState();
        selectAnswer(state, "0");
        goNext(state, questionList);
        goPrevious(state, questionList);
        expect(state.index).toBe(0);
        selectAnswer(state, "1");
        const result = goNext(state, questionList);
        expect(result.action).toBe("next");
        expect(state.selectedAnswers).toEqual(["1"]);
    });
});

describe("calculateScore", () => {
    it("should return 0 for all wrong answers", () => {
        const score = calculateScore(["1", "0", "0"], questionList);
        expect(score).toBe(0);
    });

    it("should return full score for all correct answers", () => {
        const score = calculateScore(["0", "2", "3"], questionList);
        expect(score).toBe(3);
    });

    it("should return partial score for some correct answers", () => {
        const score = calculateScore(["0", "0", "3"], questionList);
        expect(score).toBe(2);
    });

    it("should handle empty answers array", () => {
        const score = calculateScore([], questionList);
        expect(score).toBe(0);
    });

    it("should handle more answers than questions", () => {
        const score = calculateScore(["0", "2", "3", "1", "2"], questionList);
        expect(score).toBe(3);
    });

    it("should handle fewer answers than questions", () => {
        const score = calculateScore(["0"], questionList);
        expect(score).toBe(1);
    });
});

describe("getProgress", () => {
    it("should return correct progress at start", () => {
        const state = createQuizState();
        const progress = getProgress(state, questionList);
        expect(progress.current).toBe(1);
        expect(progress.total).toBe(3);
        expect(progress.percentage).toBe(0);
    });

    it("should return correct progress mid-quiz", () => {
        const state = createQuizState();
        state.index = 1;
        const progress = getProgress(state, questionList);
        expect(progress.current).toBe(2);
        expect(progress.total).toBe(3);
        expect(progress.percentage).toBe(33);
    });

    it("should return correct progress at end", () => {
        const state = createQuizState();
        state.index = 2;
        const progress = getProgress(state, questionList);
        expect(progress.current).toBe(3);
        expect(progress.total).toBe(3);
        expect(progress.percentage).toBe(67);
    });
});

describe("isQuizComplete", () => {
    it("should return false at start", () => {
        const state = createQuizState();
        expect(isQuizComplete(state, questionList)).toBe(false);
    });

    it("should return false mid-quiz", () => {
        const state = createQuizState();
        state.index = 1;
        expect(isQuizComplete(state, questionList)).toBe(false);
    });

    it("should return true when index equals question count", () => {
        const state = createQuizState();
        state.index = questionList.length;
        expect(isQuizComplete(state, questionList)).toBe(true);
    });

    it("should return true when index exceeds question count", () => {
        const state = createQuizState();
        state.index = questionList.length + 1;
        expect(isQuizComplete(state, questionList)).toBe(true);
    });
});

describe("integration: full quiz walkthrough", () => {
    it("should complete a full quiz with all correct answers", () => {
        const state = createQuizState();

        expect(getCurrentQuestion(state, questionList).question).toBe("What is the capital of France?");
        selectAnswer(state, "0");
        let result = goNext(state, questionList);
        expect(result.action).toBe("next");

        selectAnswer(state, "2");
        result = goNext(state, questionList);
        expect(result.action).toBe("next");

        selectAnswer(state, "3");
        result = goNext(state, questionList);
        expect(result.action).toBe("completed");

        expect(calculateScore(state.selectedAnswers, questionList)).toBe(3);
        expect(isQuizComplete(state, questionList)).toBe(true);
    });

    it("should handle going back, changing answer, then proceeding", () => {
        const state = createQuizState();

        selectAnswer(state, "1");
        goNext(state, questionList);

        goPrevious(state, questionList);
        expect(state.selected).toBe("1");

        selectAnswer(state, "0");
        goNext(state, questionList);
        expect(state.selectedAnswers).toEqual(["0"]);

        selectAnswer(state, "2");
        goNext(state, questionList);

        selectAnswer(state, "3");
        goNext(state, questionList);

        expect(calculateScore(state.selectedAnswers, questionList)).toBe(3);
    });
});
