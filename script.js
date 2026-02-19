function getComputerChoice() {
   const computerChoice = Math.floor(Math.random() * 3);
    if (computerChoice === 0) {
        return "rock"
    }   else if (computerChoice === 1) {
        return "paper"
    }   else {
        return "scissors"
    }
}

function getHumanChoice() {
    const playerChoice = prompt("Choose one -> rock ; paper ; scissors")
    return playerChoice.toLowerCase();
}

function updateScore(humanScore, computerScore) {
    document.getElementById("humanScore").textContent = humanScore;
    document.getElementById("computerScore").textContent = computerScore;
}

function playGame() {

    let humanScore = 0
    let computerScore = 0 

    function playRound(computerChoice, humanChoice) {
    if (computerChoice === "rock" &&
        humanChoice === "scissors") {
            console.log("Rock beats scissors! Computer wins this round!");
            computerScore += 1
        }
    else if (computerChoice === "rock" &&
        humanChoice === "paper") {
            console.log("Paper beats rock! Human wins this round!");
            humanScore += 1
        }
    else if (computerChoice === humanChoice) {
            console.log("It's a draw!");
        }
    else if (computerChoice === "scissors" &&
        humanChoice === "rock") {
            console.log("Rock beats scissors! Human wins this round!");
            humanScore += 1
        }
    else if (computerChoice === "scissors" &&
        humanChoice === "paper") {
            console.log("Scissors beats paper! Computer wins this round!");
            computerScore += 1
        }
    else if (computerChoice === "paper" && humanChoice === "rock") {
        console.log("Paper beats rock! Computer wins this round!");
        computerScore += 1;
        }   
    else if (computerChoice === "paper" && humanChoice === "scissors") {
        console.log("Scissors beats paper! Human wins this round!");
        humanScore += 1;
        }  
        updateScore(humanScore, computerScore);    
    }

    playRound(getComputerChoice(), getHumanChoice())
    playRound(getComputerChoice(), getHumanChoice())
    playRound(getComputerChoice(), getHumanChoice())
    playRound(getComputerChoice(), getHumanChoice())
    playRound(getComputerChoice(), getHumanChoice())

    if (humanScore > computerScore) {
        console.log("Human wins the game! Congratulation!")
    }
    else if (humanScore < computerScore) {
        console.log("Computer wins the game")
    }
    else {
        console.log("It's a DRAW!")
    }
}

playGame();