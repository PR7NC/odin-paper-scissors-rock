/*
Začátek
    vytvořím pop okno, kde dá user input 
    input uložím jako proměnou
    proměná -> vyberem náhodné číslo mezi 0-2 skrze funkci
    uložím do nové proměnné, tím mam finální výběr pro hráče

    vytvořím funkci
    funkce musí umět rozhodnout náhodně vybrat mezi 0-2
    to uložím do promměné ComputerChoice
    if/else return:
        0.rock
        1.paper
        2.scissors
    
*/

function getComputerChoice() {
   let ComputerChoice = Math.floor(Math.random() * 3);
    if (ComputerChoice === 0) {
        return "rock"
    }   else if (ComputerChoice === 1) {
        return "paper"
    }   else {
        return "scissors"
    }
}


let playerChoice = prompt("Choose one -> rock ; paper ; scissors")
function getHumanChoice(playerChoice) {
    if (playerChoice.toLowerCase() === "rock" ||
        playerChoice.toLowerCase() === "paper" ||
        playerChoice.toLowerCase() === "scissors") {
        return playerChoice.toLowerCase();
    } else {
        return "Error, please write either rock, paper or scissors!"
    }
}



let computerScore = 0
let humanScore = 0

function playRound(compChoice, playerChoice) {
     // human wins
    if (playerChoice === "rock" && compChoice === "scissors") {
        humanScore++;
        return "Rock beats scissors! You win!";
    }
    else if (playerChoice === "scissors" && compChoice === "paper") {
        humanScore++;
        return "Scissors beat paper! You win!";
    }
    else if (playerChoice === "paper" && compChoice === "rock") {
        humanScore++;
        return "Paper beats rock! You win!";
    }
    
    // comp wins
    else if (playerChoice === "scissors" && compChoice === "rock") {
        computerScore++;
        return "Rock beats scissors! Computer wins!";
    }
    else if (playerChoice === "paper" && compChoice === "scissors") {
        computerScore++;
        return "Scissors beat paper! Computer wins!";
    }
    else if (playerChoice === "rock" && compChoice === "paper") {
        computerScore++;
        return "Paper beats rock! Computer wins!";
    }
    
    // tie
    else if (playerChoice === compChoice) {
        return "It's a tie!";
    }
    
    // error
    else {
        return "Invalid input!";
    }
}