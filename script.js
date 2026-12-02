const board = document.getElementById("board");
const message = document.getElementById("message");
const restart = document.getElementById("restart");
const ROWS = 6;
const COLS = 3;
let gameBoard = [];
let currentPlayer = "X";
let gameOver = false;
function startGame() {
    gameBoard = [];
    for (let r = 0; r < ROWS; r++) {
        gameBoard[r] = [];
        for (let c = 0; c < COLS; c++) {
            gameBoard[r][c] = "";
        }
    }
    currentPlayer = "X";
    gameOver = false;
    message.textContent = "Player X's Turn";
    createBoard();
}
function createBoard() {
    board.innerHTML = "";
    for (let c = 0; c < COLS; c++) {
        const button = document.createElement("button");
        button.textContent = "DROP ↓";
        button.className = "column";
        button.addEventListener("click", function() {
            dropDisc(c);
        });
        board.appendChild(button);
    }
    for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
            const cell = document.createElement("div");
            cell.className = "cell";
            cell.dataset.row = r;
            cell.dataset.col = c;
            board.appendChild(cell);
        }
    }
}
function dropDisc(col) {
    if (gameOver) {
        return;
    }
    let row = -1;
    for (let r = ROWS - 1; r >= 0; r--) {
        if (gameBoard[r][col] === "") {
            row = r;
            break;
        }
    }
    if (row === -1) {
        message.textContent = "Column is full! Try another.";
        return;
    }
    gameBoard[row][col] = currentPlayer;
    updateBoard(row, col);
    if (checkWinner(row, col)) {
        message.textContent =
            "Player " + currentPlayer + " Wins!";
        gameOver = true;
        return;
    }
    if (gameBoard[0].every(cell => cell !== "")) {
        message.textContent = "It's a Draw!";
        gameOver = true;
        return;
    }
    if (currentPlayer === "X") {
        currentPlayer = "O";
    } else {
        currentPlayer = "X";
    }
    message.textContent =
        "Player " + currentPlayer + "'s Turn";
}
function updateBoard(newRow, newCol) {
    const cells = document.querySelectorAll(".cell");
    cells.forEach(function(cell) {
        const r = Number(cell.dataset.row);
        const c = Number(cell.dataset.col);
        cell.textContent = gameBoard[r][c];
        cell.classList.remove("x", "o", "fall");
        if (gameBoard[r][c] === "X") {
            cell.classList.add("x");
        }
        if (gameBoard[r][c] === "O") {
            cell.classList.add("o");
        }
        if (r === newRow && c === newCol) {
            cell.classList.add("fall");
        }
    });
}
function checkWinner(row, col) {
    const directions = [
        [0, 1],
        [1, 0],
        [1, 1],
        [1, -1]
    ];
    for (let direction of directions) {
        let count = 1;
        const dr = direction[0];
        const dc = direction[1];
        for (let i = 1; i < 3; i++) {
            const r = row + dr * i;
            const c = col + dc * i;
            if (
                r < 0 || r >= ROWS ||
                c < 0 || c >= COLS ||
                gameBoard[r][c] !== currentPlayer
            ) {
                break;
            }
            count++;
        }
        for (let i = 1; i < 3; i++) {
            const r = row - dr * i;
            const c = col - dc * i;
            if (
                r < 0 || r >= ROWS ||
                c < 0 || c >= COLS ||
                gameBoard[r][c] !== currentPlayer
            ) {
                break;
            }
            count++;
        }
        if (count >= 3) {
            return true;
        }
    }
    return false;
}
restart.addEventListener("click", function() {
    startGame();
});
startGame();
