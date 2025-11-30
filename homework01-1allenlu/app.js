// app.js
// you can also bring in individual functions if you prefer:
import { boardFromString, getWinner, indexToRowCol, isBoardFull, isValidMove, placeLetter, setBoardCell } from './src/tic-tac-toe.js'; 
import readlineSync from 'readline-sync'; 
import fs from 'fs';

function displayBoard(board) {
    const n = Math.sqrt(board.length);
    let res = '   ';

    // Column headers
    for (let i = 1; i <= n; i++) {
        res += `  ${i} `; 
    }
    res += '\n'; 

    // Top border
    res += '   +';
    for (let col = 0; col < n; col++) {  
        res += '---+';
    }
    res += '\n';

    // Rows
    for (let j = 0; j < n; j++) {  
        const rowLabel = String.fromCharCode(65 + j);
        res += ` ${rowLabel} |`;  

        // Cell contents
        for (let col = 0; col < n; col++) { 
            const index = j * n + col; 
            res += ` ${board[index]} |`;
        }
        res += '\n';

        // Bottom 
        res += '   +';
        for (let col = 0; col < n; col++) {  
            res += '---+';
        }
        res += '\n';
    }
    return res;
}


function playerTurn(board, playerLetter){
    let done = false;
    while (!done){
        const answer = readlineSync.question("What's your move? ");
        if (isValidMove(board, answer)) {
            board = placeLetter(board, playerLetter, answer);
            done = true;
        } else {
            console.log("Your move must be in a  format, and it must specify an existing empty cell!");
        }
    }
    return board; 
}


function computerTurn(board, computerLetter, computerMoves){
    readlineSync.question('Press <ENTER> to show computer\'s move...'); 
    if (computerMoves.length > 0){
        const move = computerMoves.shift(); // get the first element 
        board = placeLetter(board, computerLetter, move); 
    }
    else{ // no scripted moves remaining 
        for (let index = 0; index < board.length; index++){
            if (board[index] === " "){
                const {row, col} = indexToRowCol(board, index);
                board = setBoardCell(board, computerLetter, row, col); 
                break;
            }
        }
    }
    return board;
}


function playgame(board, playerLetter, computerLetter, computerMoves){
    const match = { [playerLetter] : "Player", [computerLetter] : "Computer"}; 
    let flag = true;
    // figure out who goes first 
    if (playerLetter === "X"){
        // player first 
        board = playerTurn(board, playerLetter);
        console.log(displayBoard(board));
        flag = true;
    }
    else{
        // computer first 
        board = computerTurn(board, computerLetter, computerMoves);
        console.log(displayBoard(board));
        flag = false;
    }
    while (!isBoardFull(board) && !getWinner(board)){ // while not full and no winner
        // keeps rotating between players turn and computers turn 
        if (flag){ // if true means computers turn
            board = computerTurn(board, computerLetter, computerMoves);
            console.log(displayBoard(board));
            flag = false;
        }
        else{ // if false means players turn
            board = playerTurn(board, playerLetter);
            console.log(displayBoard(board));
            flag = true;
        }
    }
    if (getWinner(board)) {
        const name = getWinner(board); 
        console.log(match[name], " won!");
    }
    if (isBoardFull(board)) {
        // if the board is full
        console.log("It's a draw!");
    } 
}


function gamestarting(board, playerLetter, computerLetter, computerMoves){
    if (computerMoves.length > 0){
        console.log(`Computer will make the following moves: [ '${computerMoves.join("', '")}' ]`);
    }
    console.log("Player is", playerLetter, ", Computer is", computerLetter); 
    console.log(displayBoard(board)); 
    playgame(board, playerLetter, computerLetter, computerMoves); 
}


function main(){
    // let data, config, board, playerLetter, computerLetter, computerMoves;
    if (process.argv.length > 2) { // has to be greater than 2 
        const configFile = process.argv[2];
        fs.readFile(configFile, 'utf8', (err, data) => {
            if (err) {
                console.log('Configuration file not found');
                return;
            }
            try {
                const config = JSON.parse(data);
                // console.log(config); 

                const board = boardFromString(config.board);
                const playerLetter = config.playerLetter;
                const computerLetter = config.computerLetter;
                const computerMoves = config.computerMoves;
                gamestarting(board, playerLetter, computerLetter, computerMoves); 
            } catch (err) {
                console.log('Configuration file not found');
                return;
            }
        });
    } else {
        // Use default values
        const board = boardFromString("         ");
        const playerLetter = "X";
        const computerLetter = "O";
        const computerMoves = [];
        gamestarting(board, playerLetter, computerLetter, computerMoves); 
    }
}


main(); 