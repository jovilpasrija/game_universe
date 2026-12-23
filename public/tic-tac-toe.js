const boardElement = document.querySelector("#board");
const modeElement = document.querySelector("#mode");
const statusElement = document.querySelector("#status");
const resetButton = document.querySelector("#reset");
const confettiLayer = document.querySelector("#confetti-layer");
const parameters = new URLSearchParams(window.location.search);
modeElement.value =
  parameters.get("mode") === "two" ? "two" : "computer";
const playerNames =
  [
    (parameters.get("player1") || "").trim() || "Player 1",
    (parameters.get("player2") || "").trim() || "Computer",
  ];
const wins = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
];

let board = Array(9).fill("");
let current = "X";
let finished = false;

function render() {
  boardElement.replaceChildren();
  board.forEach((value, index) => {
    const cell = document.createElement("button");
    cell.type = "button";
    cell.className = "tic-cell";
    cell.textContent = value;
    cell.disabled = Boolean(value) || finished;
    cell.addEventListener("click", () => play(index));
    boardElement.append(cell);
  });
}

function play(index) {
  if (board[index] || finished) return;
  board[index] = current;
  const winner = getWinner();
  if (winner) {
    finished = true;
    statusElement.textContent =
      winner === "X"
        ? `${playerNames[0]} wins!`
        : `${playerNames[1]} wins!`;
    launchConfetti();
  } else if (board.every(Boolean)) {
    finished = true;
    statusElement.textContent = "It is a draw!";
  } else {
    current = current === "X" ? "O" : "X";
    statusElement.textContent =
      `${current === "X" ? playerNames[0] : playerNames[1]}'s turn`;
  }
  render();

  if (
    modeElement.value === "computer" &&
    current === "O" &&
    !finished
  ) {
    window.setTimeout(computerMove, 450);
  }
}

function computerMove() {
  const available = board
    .map((value, index) => value ? null : index)
    .filter((index) => index !== null);
  if (!available.length || finished) return;

  const winningMove = findMove("O");
  const blockingMove = findMove("X");
  const preferred = [4, 0, 2, 6, 8, 1, 3, 5, 7];
  const preferredMove = preferred.find((index) =>
    available.includes(index),
  );
  const choice =
    winningMove !== null
      ? winningMove
      : blockingMove !== null
        ? blockingMove
        : preferredMove !== undefined
          ? preferredMove
          : available[0];
  play(choice);
}

function findMove(mark) {
  for (const line of wins) {
    const values = line.map((index) => board[index]);
    if (
      values.filter((value) => value === mark).length === 2 &&
      values.includes("")
    ) {
      return line[values.indexOf("")];
    }
  }
  return null;
}

function getWinner() {
  for (const line of wins) {
    const [a, b, c] = line;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a];
    }
  }
  return null;
}

function reset() {
  board = Array(9).fill("");
  current = "X";
  finished = false;
  statusElement.textContent = `${playerNames[0]}'s turn (X)`;
  render();
}

function launchConfetti() {
  const colors = ["#6853d8", "#ffca68", "#74d889", "#ff7b9c", "#55b9e9"];
  confettiLayer.replaceChildren();
  for (let index = 0; index < 180; index += 1) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    piece.style.setProperty("--x", `${Math.random() * 100}%`);
    piece.style.setProperty("--drift", `${-100 + Math.random() * 200}px`);
    piece.style.setProperty("--duration", `${1.2 + Math.random() * 1.4}s`);
    piece.style.setProperty(
      "--color",
      colors[Math.floor(Math.random() * colors.length)],
    );
    confettiLayer.append(piece);
  }
  window.setTimeout(() => confettiLayer.replaceChildren(), 3000);
}

modeElement.addEventListener("change", reset);
resetButton.addEventListener("click", reset);
reset();
