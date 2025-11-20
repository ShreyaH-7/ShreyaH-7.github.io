const cells = document.querySelectorAll("[data-cell]");
const statusText = document.getElementById("statusText");
const restartBtn = document.getElementById("restartBtn");

let turn = "X";
let board = ["", "", "", "", "", "", "", "", ""];
let gameActive = true;

const winningCombinations = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

cells.forEach(cell => {
    cell.addEventListener("click", handleClick);
});

restartBtn.addEventListener("click", restartGame);

function handleClick(e) {
    const index = [...cells].indexOf(e.target);

    if (board[index] !== "" || !gameActive) return;

    board[index] = turn;
    e.target.textContent = turn;

    if (checkWinner()) {
        statusText.textContent = `Player ${turn} Wins! 🎉`;
        gameActive = false;
        return;
    }

    if (!board.includes("")) {
        statusText.textContent = "It's a Draw! ";
        gameActive = false;
        return;
    }

    turn = turn === "X" ? "Y" : "X"; // changed to Y for variety
    statusText.textContent = `Player ${turn}'s Turn`;
}

function checkWinner() {
    return winningCombinations.some(combo => {
        return combo.every(i => board[i] === turn);
    });
}

function restartGame() {
    board = ["", "", "", "", "", "", "", "", ""];
    turn = "X";
    gameActive = true;
    statusText.textContent = "Player X's Turn";
    cells.forEach(cell => cell.textContent = "");
}
