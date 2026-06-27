/**
 * @jest-environment jsdom
 */

const fs = require("fs");
const path = require("path");

function setupDOM() {
    const html = fs.readFileSync(path.resolve(__dirname, "index.html"), "utf-8");
    document.documentElement.innerHTML = html;
}

function loadScript() {
    jest.resetModules();
    require("./script");
}

function click(element) {
    element.dispatchEvent(new Event("click", { bubbles: true }));
}

beforeEach(() => {
    setupDOM();
    loadScript();
});

describe("DOM: initial load", () => {
    it("should display the first question on window load", () => {
        window.dispatchEvent(new Event("load"));
        const questionEl = document.getElementById("question");
        expect(questionEl.textContent).toBe("What is the capital of France?");
    });

    it("should display the first set of answers on window load", () => {
        window.dispatchEvent(new Event("load"));
        const answers = document.getElementsByClassName("answer");
        expect(answers[0].textContent).toBe("Paris");
        expect(answers[1].textContent).toBe("London");
        expect(answers[2].textContent).toBe("Berlin");
        expect(answers[3].textContent).toBe("Madrid");
    });
});

describe("DOM: answer selection", () => {
    it("should add 'selected' class when an answer is clicked", () => {
        window.dispatchEvent(new Event("load"));
        const answers = document.getElementsByClassName("answer");
        click(answers[1]);
        expect(answers[1].classList.contains("selected")).toBe(true);
    });

    it("should remove 'selected' from other answers when a new one is clicked", () => {
        window.dispatchEvent(new Event("load"));
        const answers = document.getElementsByClassName("answer");
        click(answers[0]);
        click(answers[2]);
        expect(answers[0].classList.contains("selected")).toBe(false);
        expect(answers[2].classList.contains("selected")).toBe(true);
    });
});

describe("DOM: next button", () => {
    it("should show error message when next is clicked without selecting an answer", () => {
        window.dispatchEvent(new Event("load"));
        const nextBtn = document.getElementById("next");
        click(nextBtn);
        const msg = document.getElementById("message");
        expect(msg.textContent).toBe("Please select an answer");
    });

    it("should advance to next question when answer is selected and next is clicked", () => {
        window.dispatchEvent(new Event("load"));
        const answers = document.getElementsByClassName("answer");
        const nextBtn = document.getElementById("next");
        click(answers[0]);
        click(nextBtn);
        const questionEl = document.getElementById("question");
        expect(questionEl.textContent).toBe("What is the capital of Germany?");
    });

    it("should clear selected class after advancing", () => {
        window.dispatchEvent(new Event("load"));
        const answers = document.getElementsByClassName("answer");
        const nextBtn = document.getElementById("next");
        click(answers[0]);
        click(nextBtn);
        Array.from(answers).forEach(a => {
            expect(a.classList.contains("selected")).toBe(false);
        });
    });

    it("should show completed message after answering all questions", () => {
        window.dispatchEvent(new Event("load"));
        const answers = document.getElementsByClassName("answer");
        const nextBtn = document.getElementById("next");

        click(answers[0]);
        click(nextBtn);
        click(answers[2]);
        click(nextBtn);
        click(answers[3]);
        click(nextBtn);

        const msg = document.getElementById("message");
        expect(msg.textContent).toBe("Quiz completed!");
    });
});

describe("DOM: previous button", () => {
    it("should do nothing when previous is clicked at the first question", () => {
        window.dispatchEvent(new Event("load"));
        const prevBtn = document.getElementById("previous");
        const questionEl = document.getElementById("question");
        click(prevBtn);
        expect(questionEl.textContent).toBe("What is the capital of France?");
    });

    it("should go back to previous question and restore selection", () => {
        window.dispatchEvent(new Event("load"));
        const answers = document.getElementsByClassName("answer");
        const nextBtn = document.getElementById("next");
        const prevBtn = document.getElementById("previous");

        click(answers[0]);
        click(nextBtn);

        click(prevBtn);
        const questionEl = document.getElementById("question");
        expect(questionEl.textContent).toBe("What is the capital of France?");
        expect(answers[0].classList.contains("selected")).toBe(true);
    });

    it("should allow re-answering after going back", () => {
        window.dispatchEvent(new Event("load"));
        const answers = document.getElementsByClassName("answer");
        const nextBtn = document.getElementById("next");
        const prevBtn = document.getElementById("previous");

        click(answers[1]);
        click(nextBtn);

        click(prevBtn);
        click(answers[0]);
        click(nextBtn);

        const questionEl = document.getElementById("question");
        expect(questionEl.textContent).toBe("What is the capital of Germany?");
    });
});
