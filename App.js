const starterChoice = document.querySelector("#starter-choice");
let boxes = document.querySelectorAll(".box");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let startXBtn = document.querySelector("#start-x");
let startOBtn = document.querySelector("#start-o");
let startContainer = document.querySelector(".start-container");

let player1Input = document.querySelector("#player1-name");
let player2Input = document.querySelector("#player2-name");
let displayPlayer1 = document.querySelector("#display-player1");
let displayPlayer2 = document.querySelector("#display-player2");
let playerNamesDiv = document.querySelector("#player-names");

let player1Name = "";
let player2Name = "";
let player1Symbol = "";
let player2Symbol = "";

let turnO = true;
let moveCount = 0;
let gameStarted = false;

const winpatterns = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [3, 4, 5],
  [6, 7, 8],
];

const resetGame = () => {
  turnO = true;
  moveCount = 0;
  gameStarted = false;
  enabledBoxes();
  msgContainer.classList.add("hide");
  startContainer.style.display = "flex";
  playerNamesDiv.style.display = "none";
  player1Input.value = "";
  player2Input.value = "";
  player1Name = "";
  player2Name = "";
  player1Symbol = "";
  player2Symbol = "";
};

const startGame = (startWith) => {
  player1Name = player1Input.value.trim();
  player2Name = player2Input.value.trim();
  const starter = starterChoice.value;

  if (!player1Name || !player2Name) {
    alert("Please enter both player names.");
    return;
  }

  if (starter === "player1") {
    player1Symbol = startWith;
    player2Symbol = startWith === "X" ? "O" : "X";
  } else {
    player2Symbol = startWith;
    player1Symbol = startWith === "X" ? "O" : "X";
  }

  if (starter === "player1") {
    turnO = player1Symbol === "O";
  } else {
    turnO = player2Symbol === "O";
  }

  gameStarted = true;
  startContainer.style.display = "none";

  displayPlayer1.innerText = `${player1Name} (${player1Symbol})`;
  displayPlayer2.innerText = `${player2Name} (${player2Symbol})`;
  playerNamesDiv.style.display = "block";

  enabledBoxes();
};

startXBtn.addEventListener("click", () => startGame("X"));
startOBtn.addEventListener("click", () => startGame("O"));

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (!gameStarted || box.innerText !== "") return;

    if (turnO) {
      box.innerText = "O";
      turnO = false;
    } else {
      box.innerText = "X";
      turnO = true;
    }

    box.disabled = true;
    moveCount++;
    checkWinner();
  });
});

const disabledBoxes = () => {
  boxes.forEach((box) => (box.disabled = true));
};

const enabledBoxes = () => {
  boxes.forEach((box) => {
    box.disabled = false;
    box.innerText = "";
  });
};

const showWinner = (symbol) => {
  let winnerName = symbol === player1Symbol ? player1Name : player2Name;

  msg.innerText = `Congratulations, ${winnerName} wins!`;
  msg.classList.remove("hide");
  msgContainer.classList.remove("hide");
  startContainer.style.display = "none";
  startXBtn.style.display = "none";
  startOBtn.style.display = "none";
  disabledBoxes();
};

const checkWinner = () => {
  for (let pattern of winpatterns) {
    let pos1 = boxes[pattern[0]].innerText;
    let pos2 = boxes[pattern[1]].innerText;
    let pos3 = boxes[pattern[2]].innerText;

    if (pos1 !== "" && pos1 === pos2 && pos2 === pos3) {
      showWinner(pos1);
      return;
    }
  }

  if (moveCount === 9) {
    msg.innerText = `It's a Tie between ${player1Name} and ${player2Name}!`;
    msg.classList.remove("hide");
    msgContainer.classList.remove("hide");
    startXBtn.style.display = "none";
    startOBtn.style.display = "none";
    disabledBoxes();
  }
};

newGameBtn.addEventListener("click", resetGame);
