const clickSound = document.getElementById("clickSound");
const winSound = document.getElementById("winSound");
const drawSound = document.getElementById("drawSound");
const cells = document.querySelectorAll(".cell");
const popup = document.getElementById("popup");
const popupText = document.getElementById("popup-text");

let currentPlayer = "X";
let gameActive = true;
let board = ["", "", "", "", "", "", "", "", ""];

const winPatterns = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6]
];

cells.forEach(cell => {
  cell.addEventListener("click", handleClick);
});

function handleClick(e) {
    clickSound.play();
  const index = e.target.dataset.index;

  if (board[index] !== "" || !gameActive) return;

  board[index] = currentPlayer;
  e.target.textContent = currentPlayer;

  if (checkWinner()) return;

  currentPlayer = currentPlayer === "X" ? "O" : "X";
}

function checkWinner() {
  for (let pattern of winPatterns) {
    let [a, b, c] = pattern;

    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        winSound.play();
      showPopup(`Player ${currentPlayer} Wins! 🎉`);
      gameActive = false;
      return true;
    }
  }

  if (!board.includes("")) {
    drawSound.play();
    showPopup("It's a Draw!");
    gameActive = false;
    return true;
  }

  return false;
}

function showPopup(message) {
  popupText.textContent = message;
  popup.style.display = "block";
}

function restartGame() {
  board = ["", "", "", "", "", "", "", "", ""];
  currentPlayer = "X";
  gameActive = true;

  cells.forEach(cell => cell.textContent = "");
  popup.style.display = "none";
}