const choices = ['rock', 'paper', 'scissors'];
const result = document.getElementById('result');
const yourResults = document.getElementById('yourResults');
const computerResults = document.getElementById('computerResults');
let compwins = 0;
let userwins = 0;


function compare(userInput){

    result.classList.remove('tie', 'win', 'lose')

    let computer = choices[Math.floor(Math.random() * 3)];
    
    if(userInput === computer){
        result.textContent = `It's a tie`;
        result.classList.add('tie');
    }
    else{
        switch(userInput){
            case('rock'): {
                computer == 'scissors'? (result.textContent = `You win!`, result.classList.add('win')) : (result.textContent = `You lose!`, result.classList.add('lose'));
                break;
            }
            case('paper'): {
                computer == 'rock'? (result.textContent = `You win!`, result.classList.add('win')) : (result.textContent = `You lose!`, result.classList.add('lose'));
                break;
            }
            case('scissors'): {
                computer == 'paper'? (result.textContent = `You win!`, result.classList.add('win')) : (result.textContent = `You lose!`, result.classList.add('lose'));
                break;
            }
        }
        
        if(result.textContent === `You win!`){
            userwins ++;
            yourResults.textContent = `${userwins}`;
        }
        else if(result.textContent === `You lose!`){
            compwins ++;
            computerResults.textContent = `${compwins}`;
        }
    }
    
}