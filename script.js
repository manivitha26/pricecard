// Get Elements
const choices = document.querySelectorAll(".choice");

const playerScore = document.getElementById("playerScore");
const computerScore = document.getElementById("computerScore");

const userChoice = document.getElementById("userChoice");
const computerChoice = document.getElementById("computerChoice");

const message = document.getElementById("message");

const resetBtn = document.getElementById("reset");

// Scores
let player = 0;
let computer = 0;

// Emoji Map
const emoji = {
    rock: "✊",
    paper: "✋",
    scissors: "✌️"
};

// Computer Choice
function getComputerChoice() {

    const options = ["rock", "paper", "scissors"];

    const random = Math.floor(Math.random() * options.length);

    return options[random];
}

// Play Game
choices.forEach(button => {

    button.addEventListener("click", () => {

        const playerMove = button.dataset.choice;

        const computerMove = getComputerChoice();

        userChoice.textContent = emoji[playerMove];
        computerChoice.textContent = emoji[computerMove];

        if (playerMove === computerMove) {

            message.textContent = "🤝 It's a Draw!";

            message.style.color = "#f59e0b";

        }

        else if (

            (playerMove === "rock" && computerMove === "scissors") ||

            (playerMove === "paper" && computerMove === "rock") ||

            (playerMove === "scissors" && computerMove === "paper")

        ) {

            player++;

            playerScore.textContent = player;

            message.textContent = "🎉 You Win!";

            message.style.color = "#16a34a";

        }

        else {

            computer++;

            computerScore.textContent = computer;

            message.textContent = "😢 Computer Wins!";

            message.style.color = "#dc2626";

        }

    });

});

// Reset Game
resetBtn.addEventListener("click", () => {

    player = 0;
    computer = 0;

    playerScore.textContent = 0;
    computerScore.textContent = 0;

    userChoice.textContent = "❔";
    computerChoice.textContent = "❔";

    message.textContent = "Make Your Choice";

    message.style.color = "#222";

});