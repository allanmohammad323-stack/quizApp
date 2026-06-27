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
answersElement = document.getElementsByClassName("answer"),
nextButton = document.getElementById("next"),
previousButton = document.getElementById("previous"),
messageElement = document.getElementById("message");
let selectedAnswers = [], selected = -1,index=0;

Array.from(answersElement).forEach(element => {
    element.addEventListener("click", () => {
        element.classList.add("selected");
        //remove selected class from all other answers
        Array.from(answersElement).forEach(otherElement => {
            if (otherElement !== element) {
                otherElement.classList.remove("selected");
            }
        });
        selected = element.id;
    });
});


nextButton.addEventListener("click", () => {
    
    if (index >= questionList.length) {
        messageElement.textContent = "Quiz completed!"; 
        document.body.appendChild(messageElement);
        messageElement.style.visibility = "visible";
        return;
    }
    if (selected === -1) {
        document.body.appendChild(messageElement);
        messageElement.style.visibility = "visible";
        messageElement.textContent = "Please select an answer";
        return;
    }
    selectedAnswers.push(selected);
    questionElement.textContent = questionList[index].question;
    Array.from(answersElement).forEach((element, i) => {
        element.textContent = questionList[index].answers[i];
        
    });
    
    index++;
    selected = -1;  
    Array.from(answersElement).forEach(e => e.classList.remove("selected"));
    messageElement.style.visibility = "visible";
    console.log(selectedAnswers);
});

previousButton.addEventListener("click", () => {
    if (index === 0) {
        return;
    }
    index--;
    questionElement.textContent = questionList[index].question;
    Array.from(answersElement).forEach((element, i) => {
        element.textContent = questionList[index].answers[i];
    });
    selected = selectedAnswers.pop();
    Array.from(answersElement).forEach(e => e.classList.remove("selected"));
    if (selected !== -1) {
        answersElement[selected].classList.add("selected");
    }
    messageElement.style.visibility = "visible";
    console.log(selectedAnswers);
});

window.onload = () => {
    questionElement.textContent = questionList[0].question;
    Array.from(answersElement).forEach((element, i) => {
        element.textContent = questionList[0].answers[i];
    });
};



