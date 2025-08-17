/*-------------------------------- Constants --------------------------------*/
const winningCombos = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
]
const winningMessage = () => `player ${turn} has won!`
const drawMessage = () => "game ended in a draw"
const currentPlayerTurn = () => `It's ${turn}'s turn!`

/*---------------------------- Variables (state) ----------------------------*/
let board = ["", "", "", "", "", "", "", "", "", ]
let turn ="X"
let winner = false
let tie = false
let activeGame = true;


/*------------------------ Cached Element References ------------------------*/
const squareEls = document.querySelectorAll(".sqr")
const messageEl = document.querySelector("#message")
const resetBtnEl = document.querySelector("button")

// console.log(squareEls, messageEl)
/*-------------------------------- Functions --------------------------------*/
function handleClick(event) {
    if (winner || tie) return;
    const pressedSqr = event.target.id
    if (board[pressedSqr] !== "") return;
    
    placePiece(pressedSqr)
    checkForWinner();
    
    if (winner !== true) {
        checkForTie();
    }  
    if (winner !== true && tie !== true) {
        switchPlayerTurn();
    }
}
function placePiece(index) {
     board[index] = turn;
     updateBoard();
}

function checkForWinner() {
winningCombos.forEach(combo => {
       
    let [a,b,c] = combo

        if(
            board[a] !== '' && board[a] === board[b] && board[a] === board[c])
    {
        winner = true;
        messageEl.textContent = winningMessage();
        }
    })
}
function checkForTie() {
    if (!board.includes("") && !winner) {
        tie = true;
        messageEl.textContent = drawMessage()
    }
}
function switchPlayerTurn() {
    turn = turn === "X" ? "O" : "X";
    if (!winner && !tie) {
        messageEl.textContent = currentPlayerTurn();
    }
}

const init = () => {
    render()
}
function render() {
    updateBoard();
    updateMessage();
}
const updateBoard = () => {
    board.forEach((cell, index) => {
    squareEls[index].textContent = cell
    }
)}

const updateMessage = () => {
    if (winner === false && tie === false) {
        messageEl.textContent = `It's ${turn}'s turn`;
    } else if (winner === false && tie === true) {
        messageEl.textContent = "It's a tie!";
    } else {
        messageEl.textContent = "you won!"
    }
}

function resetGame() {
    board = ["", "", "", "", "", "", "", "", "", ]
    turn = "X"
    winner = false
    tie = false 
    updateBoard()
    updateMessage();
}

/*----------------------------- Event Listeners -----------------------------*/
squareEls.forEach((square) =>
    square.addEventListener("click", handleClick),
    
)
resetBtnEl.addEventListener("click", resetGame)

init();


//1) Define the required variables used to track the state of the game.

//2) Store cached element references.

//3) Upon loading, the game state should be initialized, and a function should 
//   be called to render this game state.

//4) The state of the game should be rendered to the user.

//5) Define the required constants.

//6) Handle a player clicking a square with a `handleClick` function.

//7) Create Reset functionality.
