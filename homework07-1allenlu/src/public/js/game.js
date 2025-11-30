document.addEventListener('DOMContentLoaded', function () {
    const playButton = document.querySelector('.play-btn');

    const totalCardsInput = document.querySelector('#total-cards');
    const maxTurnsInput = document.querySelector('#max-turns');
    const cardFacesInput = document.querySelector('#card-faces');

    const startDiv = document.querySelector('.start');
    const gameDiv = document.querySelector('.game');
    const errorDiv = document.querySelector('.error-message');
    const errorButton = document.querySelector('.error-btn');
    const resultDiv = document.querySelector('.result'); 

    const quitDiv = document.querySelector('.quit');
    const quitButton = document.querySelector('.quit-btn');
 

    // track game state 
    let flippedCards = [];
    let currentTurn = 0;
    let maxTurnsAllowed = 0;
    let matchedPairs = 0;
    let gameOver = false;


    playButton.addEventListener('click', function () {
        console.log('Button clicked!');

        const totalCards = totalCardsInput.value;
        const maxTurns = maxTurnsInput.value;
        const cardFaces = cardFacesInput.value;

        const errorMessage = validateInputs(totalCards, maxTurns, cardFaces);

        if (!errorMessage) {  // No error (null), start game
            startDiv.classList.add('hidden');
            gameDiv.classList.remove('hidden');
            errorDiv.style.display = 'none';
            gameDiv.style.display = 'block';
            quitDiv.style.display = 'block';
            console.log('Starting game!');

            const cardValues = generateCardValues(parseInt(totalCards), cardFaces);
            console.log('Card Values:', cardValues);
            // set up the game 
            maxTurnsAllowed = parseInt(maxTurns);
            currentTurn = 0;
            matchedPairs = 0;
            flippedCards = [];
            gameOver = false;

            // create the game board
            createGameBoard(cardValues);
            updateTurnDisplay();

            
        } else {  // There is an error message
            errorDiv.textContent = errorMessage;
            errorDiv.style.display = 'block';
            console.log('Invalid inputs!');
        }

        // output them to make sure 
        console.log('Total Cards:', totalCards);
        console.log('Max Turns:', maxTurns);
        console.log('Card Faces:', cardFaces);
    });


    errorButton.addEventListener('click', function(){
        errorDiv.style.display = 'none';
    });


    quitButton.addEventListener('click', function () {
        resetGame();
    });

    
    function resetGame() {
        // Hide game elements
        gameDiv.style.display = 'none';
        quitDiv.style.display = 'none';
        resultDiv.style.display = 'none';

        // Hide turn display
        const turnDisplay = document.querySelector('.turn-display');
        if (turnDisplay) {
            turnDisplay.remove(); 
        }

        // Show the start form again
        startDiv.classList.remove('hidden');

        // reset game state
        flippedCards = [];
        currentTurn = 0;
        matchedPairs = 0;
        maxTurnsAllowed = 0;
        gameOver = false;

        // reset inputs 
        totalCardsInput.value = '';
        maxTurnsInput.value = '';
        cardFacesInput.value = '';
    }


    function validateInputs(totalCards, maxTurns, cardFaces) {
        const numCards = parseInt(totalCards);
        const numTurns = parseInt(maxTurns);

        // Check if totalCards is valid
        if (isNaN(numCards) || numCards <= 2) {
            return "Number of cards must be greater than 2";
        }
        if (numCards > 36) {
            return "Number of cards must be less than or equal to 36";
        }
        if (numCards % 2 !== 0) {
            return "Number of cards must be an even number";
        }

        // Check if maxTurns is valid
        if (isNaN(numTurns) || numTurns < numCards / 2) {
            return `Max turns must be at least ${numCards / 2}`;
        }

        // Check if cardFaces is valid (if provided)
        if (cardFaces && cardFaces.trim() !== '') {
            const parsecardFaces = cardFaces.split(',');
            if (parsecardFaces.length !== numCards) {
                return `Preset values must contain exactly ${numCards} values`;
            }
            const dic = {};

            for (const elem of parsecardFaces) {
                if (elem in dic) {
                    dic[elem] += 1;
                } else {
                    dic[elem] = 1;
                }
            }

            for (const key of Object.keys(dic)) {
                const value = dic[key];
                if (value !== 2) {
                    return "Each symbol must appear exactly twice in preset values";
                }
            }
        }
        // return null if valid (no error)
        return null;
    }


    function generateCardValues(numCards, cardFaces) {
        if (cardFaces && cardFaces.trim() !== '') { // check the input 
            return cardFaces.split(',');
        } else {
            // Generate random pairs
            const symbols = ['🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼', '🐨', '🐯', '🦁', '🐮', '🐷', '🐸', '🐵', '🐔', '🐧', '🐦'];

            // How many unique symbols do we need?
            const numPairs = numCards / 2;

            // Pick random symbols and create pairs
            const selectedSymbols = symbols.slice(0, numPairs); // get first numPairs symbols
            const resultPairs = [];
            for (const symbol of selectedSymbols) {
                resultPairs.push(symbol);
                resultPairs.push(symbol); // Add each symbol twice
            }
            
            // Shuffle them and return the array 
            return shuffle(resultPairs);
        }
    }


    function shuffle(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]]; // Swap elements
        }
        return array;
    }


    function createGameBoard(cardValues) {
        gameDiv.innerHTML = '';

        // calculate grid dimensions
        const numCards = cardValues.length;
        const cols = Math.ceil(Math.sqrt(numCards));  // try to make it a square 

        // Set grid layout on gameDiv
        gameDiv.style.display = 'grid';
        gameDiv.style.gridTemplateColumns = `repeat(${cols}, 100px)`;
        gameDiv.style.gap = '10px';
        gameDiv.style.justifyContent = 'center';
        gameDiv.style.padding = '20px';

        cardValues.forEach((symbol, index) => {
            const card = document.createElement('div');
            card.classList.add('card');

            // Simplified styling - grid handles layout
            card.style.width = '100px';
            card.style.height = '100px';
            card.style.border = '2px solid black';
            card.style.textAlign = 'center';
            card.style.lineHeight = '100px';
            card.style.fontSize = '24px';
            card.style.cursor = 'pointer';

            card.dataset.symbol = symbol;
            card.dataset.index = index;
            card.textContent = '?';

            card.addEventListener('click', function () {
                handleCardClick(card);
            });

            gameDiv.appendChild(card);
        });
    }


    function handleCardClick(card) {
        if (gameOver){
            return;
        }

        // check if already flipped
        if (card.classList.contains('flipped')) {
            return;
        }

        // check if 2 cards already flipped
        if (flippedCards.length >= 2) {
            return;
        }

        // Flip the card
        card.textContent = card.dataset.symbol;
        card.classList.add('flipped');
        flippedCards.push(card);

        // Check if we now have 2 cards flipped
        if (flippedCards.length === 2) {
            checkForMatch();
        }
    }


    function checkForMatch() {
        // increment turn 
        currentTurn++;

        // get the two flipped cards 
        const card1 = flippedCards[0];
        const card2 = flippedCards[1];

        // get their emoji 
        const symbol1 = card1.dataset.symbol;
        const symbol2 = card2.dataset.symbol;

        // check if they match 
        if (symbol1 === symbol2) {
            match(true);
        } else {
            match(false);
        }
    }
    

    function match(isMatch){
        // clear result div
        resultDiv.innerHTML = '';

        // Show result div
        resultDiv.style.display = 'block';

        // Create message
        const message = document.createElement('p');
        if (isMatch){
            message.textContent = 'Match';
        } else {
            message.textContent = 'No Match'; 
        }
        resultDiv.appendChild(message);

        // create OK button
        const okButton = document.createElement('button');
        okButton.textContent = 'OK';
        okButton.addEventListener('click', function () {
            handleOkClick(isMatch);
        });
        resultDiv.appendChild(okButton);
    }


    function handleOkClick(isMatch) {
        // Hide the result message
        resultDiv.style.display = 'none';

        if (isMatch) {
            // cards matched, keep them flipped 
            matchedPairs++;
        } else {
            // no match, flip cards back
            flippedCards[0].textContent = '?';
            flippedCards[0].classList.remove('flipped');

            flippedCards[1].textContent = '?';
            flippedCards[1].classList.remove('flipped');
        }

        // Clear the flippedCards array for next turn
        flippedCards = [];

        // Check if game is over IMMEDIATELY after this turn
        checkIfGameOver();
    }


    function checkIfGameOver() {
        const totalPairs = parseInt(totalCardsInput.value) / 2;

        // Check if all pairs matched (WIN)
        if (matchedPairs === totalPairs) {
            showGameResult(true); // win 
            return;
        }

        // Check if max turns reached (LOSE)
        if (currentTurn >= maxTurnsAllowed) {
            showGameResult(false); // lose
            return;
        }

        // Game continues - update turn display
        updateTurnDisplay();  // ADD THIS LINE
    }

    
    function showGameResult(isWin) {
        gameOver = true;

        // Save current score to localStorage BEFORE displaying
        const currentScore = `${currentTurn}/${maxTurnsAllowed}`;
        const currentResult = isWin ? 'Win' : 'Loss';

        // Get previous score from localStorage (if exists)
        const previousScore = localStorage.getItem('lastScore');
        const previousResult = localStorage.getItem('lastResult');

        // Save current game as the new "last" score
        localStorage.setItem('lastScore', currentScore);
        localStorage.setItem('lastResult', currentResult);

        // Display result
        resultDiv.innerHTML = '';
        resultDiv.style.display = 'block';

        // Create message with current score
        const message = document.createElement('p');
        message.textContent = isWin ? `You Win! Turns: ${currentScore}` : `You Lose! Turns: ${currentScore}`;
        resultDiv.appendChild(message);

        // If there was a previous score, display it
        if (previousScore && previousResult) {
            const previousMessage = document.createElement('p');
            previousMessage.textContent = `Previous Score: ${previousScore} (${previousResult})`;
            previousMessage.style.fontSize = '14px';
            previousMessage.style.color = '#666';
            resultDiv.appendChild(previousMessage);
        }
    }

    // function showGameResult(isWin) {
    //     gameOver = true;
    //     resultDiv.innerHTML = '';  // Clear it first
    //     resultDiv.style.display = 'block';  // Show it

    //     // Create message
    //     const message = document.createElement('p');
    //     message.textContent = isWin ? `You Win! Turns: ${currentTurn}/${maxTurnsAllowed}` : `You Lose! Turns: ${currentTurn}/${maxTurnsAllowed}`;
    //     resultDiv.appendChild(message);
    // }


    function updateTurnDisplay() {
        // check if turn display already exists
        let turnDisplay = document.querySelector('.turn-display');

        if (!turnDisplay) {
            // Create it if it doesn't exist
            turnDisplay = document.createElement('div');
            turnDisplay.classList.add('turn-display');
            // Insert it before the game board
            gameDiv.parentNode.insertBefore(turnDisplay, gameDiv);
        }

        // Update the text
        const displayTurn = currentTurn + 1;
        turnDisplay.textContent = `Turn ${displayTurn} / ${maxTurnsAllowed}`;
    
    }
});
