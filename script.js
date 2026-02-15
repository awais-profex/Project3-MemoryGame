let board = document.querySelector(".board");
let firstcard = null;
let secondcard = null;
let boardlock = false;
let moves = 0;
let movesDisplay = document.querySelector("#moves");
let matchedpairs = 0;
let gamestarted = false;
let button = document.querySelector("button");
let seconds = 0;
let timerInterval = null;
let timerDisplay = document.querySelector("#time");
let scoreDisplay = document.querySelector("#score");
let messageDiv = document.querySelector(".message");

button.addEventListener("click", function(){
    if(gamestarted === false){
        starttimer();
        gamestarted = true;
        button.textContent = "Reset";
    }
    else{
        location.reload();
    }
});

function updatetime(){
    timerDisplay.textContent = seconds;
}

function starttimer(){
    timerInterval = setInterval(() => {  
        seconds++;  
        updatetime();
    }, 1000);
}

const cardValues = ['🍎', '🍎', '🍌', '🍌', '🍇', '🍇', '🍊', '🍊', '🍓', '🍓', '🍒', '🍒'];
shuffle(cardValues);

function shuffle(cardValues){
    return cardValues.sort(() => Math.random() - 0.5);
}

cardValues.forEach((value, index) => {
    let card = document.createElement('div');
    card.classList.add('card');
    card.dataset.value = value;
    card.dataset.index = index;
    
    card.addEventListener("click", function(){
        if(boardlock === true) return;
        if(card === firstcard) return;
        if(card.classList.contains('matched')) return;
        
        if(gamestarted === false){
            starttimer();
            gamestarted = true;
            button.textContent = "Reset";
        }
        
        if(firstcard === null){
            firstcard = card;  
            firstcard.innerText = card.dataset.value; 
            firstcard.classList.add('flipped'); 
        }
        else{
            secondcard = card;
            secondcard.innerText = card.dataset.value;
            secondcard.classList.add('flipped');
            boardlock = true;
            moves++;
            movesDisplay.textContent = moves;
            
            setTimeout(() => {
                if(firstcard.dataset.value === secondcard.dataset.value){
                    firstcard.classList.add('matched');
                    secondcard.classList.add('matched');
                    matchedpairs++;
                    
                    if(matchedpairs === 6){
                        clearInterval(timerInterval);
                        scoreDisplay.textContent = Math.round(100000 / (moves * seconds));
                        messageDiv.style.display = "flex";
                        button.textContent = "Play Again";
                    }
                } 
                else{
                    firstcard.innerText = "";
                    secondcard.innerText = "";
                    firstcard.classList.remove('flipped');
                    secondcard.classList.remove('flipped');
                }
                
                firstcard = null;
                secondcard = null;
                boardlock = false;
            }, 1000);
        }
    });
    
    board.appendChild(card);
});