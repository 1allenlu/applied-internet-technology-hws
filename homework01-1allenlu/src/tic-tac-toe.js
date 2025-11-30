// tic-tac-toe.js
function repeat(initVal, length) {
  return Array(length).fill(initVal);


}

function generateBoard(rows, cols, initialValue) {
  const blankValue = initialValue || " ";
  return repeat(blankValue, rows * cols);
}

function boardFromString(s) {
  const sqrt = Math.sqrt(s.length); // store the square root of the length 
  if (sqrt !== Math.floor(sqrt)){return null;} // check if the board has the length thats a number of perfect square 

  const result = [];
  for (const char of s){
    if (char === " "){
      result.push(" ");
    }
    else if (char === "X"){
      result.push("X");
    }
    else if (char === "O"){
      result.push("O");
    }
    else{return null;}
  } 
  return result; 
  
}

function rowColToIndex(board, row, col){
  const squareroot = Math.sqrt(board.length);
  return row * squareroot + col;
}

function indexToRowCol(board, i){
  const squareroot = Math.sqrt(board.length);
  const row = Math.floor(i / squareroot);
  const col = i % squareroot;
  return {"row" : row, "col" : col}; 

}

function setBoardCell(board, letter, row, col){
  const squareroot = Math.sqrt(board.length);
  const newboard = board.slice();
  newboard[squareroot * row + col] = letter;
  return newboard; 
}

function algebraicToRowCol(algebraicNotation){
  const temp = []; 
  if (algebraicNotation.length !== 2){
    return undefined; 
  }
  for (let i = 0; i < 2; i++){
    if (i === 0){
      if (!isNaN(algebraicNotation[i])) {
        return undefined;
      }
      temp.push(algebraicNotation[i]);
    }
    else if (i === 1){
      if (isNaN(algebraicNotation[i])){
        return undefined;
      }
      temp.push(algebraicNotation[i]); 
    }
  }
  return { 
    "row" : temp[0].toUpperCase().charCodeAt(0) - 64 - 1, 
    "col": (parseInt(temp[1]) - 1)
  };
}

// console.log(algebraicToRowCol("A3"));

function placeLetter(board, letter, algebraicNotation){
  const position = algebraicToRowCol(algebraicNotation);
  // const {row, col} = algebraicToRowCol(algebraicNotation);
  // console.log(row, col); 
  if (!position) { // if undefined
    return undefined; 
  }
  const newboard = setBoardCell(board, letter, position.row, position.col);
  return newboard;
}

// let board = boardFromString('         ');
// board = placeLetter(board, 'X', "B2");
// board = placeLetter(board, 'O', "A3");
// console.log(board);

function getWinner(board){
  const n = Math.sqrt(board.length); 

  const wins = [];
  // store rows 
  for (let row = 0; row < n; row ++){
    const temp = [];
    for (let col = 0; col < n; col++){
      temp.push(row * n + col);
    }
    wins.push(temp); 
  }

  // store columns 
  for (let col = 0; col < n; col++){
    const temp = [];
    for (let row = 0; row < n; row++){
      temp.push(row * n + col); 
    }
    wins.push(temp); 
  }

  // store diagonals 
  const diag1 = [], diag2 = [];
  for (let i = 0; i < n; i++) {
    diag1.push(i * n + i); // Top-left to bottom-right
    diag2.push(i * n + (n - 1 - i)); // Top-right to bottom-left
  }
  wins.push(diag1, diag2);

  // check each combination 
  for (const element of wins) {
    const first = board[element[0]];
    if (first !== " " && element.every(index => board[index] === first)) {
      return first; // Return 'X' or 'O'
    }
  }
  return undefined;
}

function isBoardFull(board){
  for (const element of board){
    if (element === " "){return false;}
  }
  return true;
}

function isValidMove(board, algebraicNotation){
  const position = algebraicToRowCol(algebraicNotation); 
  if (!position){ // position is invalid 
    return false;
  }

  const index = rowColToIndex(board, position.row, position.col); 

  if (index < 0 || index >= board.length) {
    return false;
  }

  return (board[index] === " "); 
  // if (board[index] == " "){
  //   return true;
  // }
  // else{return false;}
}

export {
  repeat,
  generateBoard,
  boardFromString,
  rowColToIndex,
  indexToRowCol,
  setBoardCell,
  algebraicToRowCol,
  placeLetter,
  getWinner,
  isBoardFull,
  isValidMove,
};
