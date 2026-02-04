const choices = document.querySelectorAll(".zone div");
const yourpointText = document.querySelector('.yourpoints');
const compointText = document.querySelector('.comppoints');
const information = document.querySelector('.information');

let userScore = 0;
let compScore = 0;

// 1. Function to get Computer Choice
const getCompChoice = () => {
    const options = ["rock", "paper", "scissor"];
    const randIdx = Math.floor(Math.random() * 3);
    return options[randIdx];
};

// 2. Main Game Logic
const playGame = (userChoice) => {
    const compChoice = getCompChoice();

    if (userChoice === compChoice) {
        information.innerHTML = `It's a draw! Both chose ${userChoice}`;
        information.style.backgroundColor = "#081b31";
    } else {
        let userWin = true;
        if (userChoice === "rock") {
            userWin = compChoice === "paper" ? false : true;
        } else if (userChoice === "paper") {
            userWin = compChoice === "scissor" ? false : true;
        } else {
            userWin = compChoice === "rock" ? false : true;
        }
        showWinner(userWin, userChoice, compChoice);
    }
};

// 3. Update UI
const showWinner = (userWin, userChoice, compChoice) => {
    if (userWin) {
        userScore++;
        yourpointText.innerText = userScore;
        information.innerText = `You win! Your ${userChoice} beats ${compChoice}`;
        information.style.backgroundColor = "green";
    } else {
        compScore++;
        compointText.innerText = compScore;
        information.innerText = `You lose! ${compChoice} beats your ${userChoice}`;
        information.style.backgroundColor = "red";
    }
};

// 4. One Event Listener for all choices
choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });
});