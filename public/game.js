const DEFAULT_NAME = "KAINAAT PASRIJA";

const ANIMALS = {
  A: ["🐊", "Alligator"],
  B: ["🐻", "Bear"],
  C: ["🐈", "Cat"],
  D: ["🐬", "Dolphin"],
  E: ["🐘", "Elephant"],
  F: ["🦊", "Fox"],
  G: ["🦒", "Giraffe"],
  H: ["🐹", "Hamster"],
  I: ["🦎", "Iguana"],
  J: ["🐆", "Jaguar"],
  K: ["🦘", "Kangaroo"],
  L: ["🦁", "Lion"],
  M: ["🐒", "Monkey"],
  N: ["🐙", "Nautilus"],
  O: ["🦉", "Owl"],
  P: ["🐧", "Penguin"],
  Q: ["🐦", "Quail"],
  R: ["🐇", "Rabbit"],
  S: ["🐍", "Snake"],
  T: ["🐯", "Tiger"],
  U: ["🦄", "Unicorn"],
  V: ["🦇", "Vampire bat"],
  W: ["🐋", "Whale"],
  X: ["🐟", "X-ray fish"],
  Y: ["🦌", "Yak"],
  Z: ["🦓", "Zebra"],
};

const ANIMAL_ALTERNATES = {
  A: [["🐜", "Ant"], ["🦍", "Ape"], ["🐦", "Albatross"], ["🦊", "Arctic fox"], ["🐾", "Aardvark"]],
  B: [["🦇", "Bat"], ["🐃", "Buffalo"], ["🦋", "Butterfly"]],
  C: [["🐆", "Cheetah"], ["🦀", "Crab"], ["🐄", "Cow"]],
  D: [["🦌", "Deer"], ["🐕", "Dog"], ["🐉", "Dragon"]],
  E: [["🦅", "Eagle"], ["🐍", "Eel"], ["🐦", "Emu"]],
  F: [["🐸", "Frog"], ["🦩", "Flamingo"], ["🦅", "Falcon"]],
  G: [["🐐", "Goat"], ["🦎", "Gecko"], ["🦌", "Gazelle"]],
  H: [["🐴", "Horse"], ["🦛", "Hippo"], ["🦅", "Hawk"]],
  I: [["🦌", "Impala"], ["🐛", "Insect"], ["🐐", "Ibex"]],
  J: [["🪼", "Jellyfish"], ["🐦", "Jay"], ["🐭", "Jerboa"]],
  K: [["🐨", "Koala"], ["🐦", "Kingfisher"], ["🥝", "Kiwi"]],
  L: [["🐒", "Lemur"], ["🐆", "Leopard"], ["🦙", "Llama"]],
  M: [["🫎", "Moose"], ["🦡", "Meerkat"], ["🐁", "Mouse"]],
  N: [["🐋", "Narwhal"], ["🦎", "Newt"], ["🐦", "Nightingale"]],
  O: [["🦦", "Otter"], ["🦧", "Orangutan"], ["🐦", "Ostrich"]],
  P: [["🐼", "Panda"], ["🦜", "Parrot"], ["🐴", "Pony"]],
  Q: [["🐝", "Queen bee"], ["🐨", "Quokka"], ["🐦", "Quail"]],
  R: [["🦌", "Reindeer"], ["🐓", "Rooster"], ["🦝", "Raccoon"]],
  S: [["🐴", "Seahorse"], ["🐑", "Sheep"], ["🦈", "Shark"]],
  T: [["🐦", "Toucan"], ["🐢", "Turtle"], ["🐢", "Tortoise"]],
  U: [["🦔", "Urchin"], ["🐒", "Uakari"], ["🐦", "Umbrellabird"]],
  V: [["🦅", "Vulture"], ["🐍", "Viper"], ["🦙", "Vicuna"]],
  W: [["🐺", "Wolf"], ["🐨", "Wombat"], ["🦭", "Walrus"]],
  X: [["🐿️", "Xerus"], ["🐦", "Xantus hummingbird"], ["🦋", "Xenops"]],
  Y: [["🐟", "Yellowfin tuna"], ["🦐", "Yabby"], ["🦌", "Yak"]],
  Z: [["🐂", "Zebu"], ["🦡", "Zorilla"], ["🐟", "Zander"]],
};

const BACKGROUND_COLORS = {
  lavender: "#f7f3ff",
  peach: "#fff5ef",
  mint: "#effbf6",
  sky: "#eff8ff",
  rose: "#fff4f7",
};

const SEASON_BACKGROUNDS = {
  winter: "#eff8ff",
  spring: "#effbf6",
  summer: "#fff5ef",
  autumn: "#fff3e8",
};

const SEASON_CONFETTI = {
  winter: [
    ["❄️", "#ffffff"],
    ["☃️", "#d9efff"],
    ["🎄", "#74d889"],
    ["⭐", "#ffca68"],
  ],
  spring: [
    ["🌸", "#ffb8d0"],
    ["🐣", "#fff0b5"],
    ["🥚", "#d4f1d7"],
    ["🌷", "#ff89ad"],
  ],
  summer: [
    ["☀️", "#ffca68"],
    ["🍁", "#ff7b57"],
    ["🎆", "#55b9e9"],
    ["🍦", "#ffb8d0"],
  ],
  autumn: [
    ["🎃", "#ff9a43"],
    ["👻", "#ffffff"],
    ["🍬", "#ff7b9c"],
    ["🦇", "#6853d8"],
  ],
};

const startScreen = document.querySelector("#start-screen");
const gameScreen = document.querySelector("#game-screen");
const startForm = document.querySelector("#start-form");
const nameInput = document.querySelector("#name-input");
const nameError = document.querySelector("#name-error");
const gameTitle = document.querySelector("#game-title");
const gameBoard = document.querySelector("#game-board");
const movesElement = document.querySelector("#moves");
const pairsElement = document.querySelector("#pairs");
const timerElement = document.querySelector("#timer");
const timer2Element = document.querySelector("#timer2");
const player1TimeLabel = document.querySelector("#player1-time-label");
const player2TimeStat = document.querySelector("#player2-time-stat");
const player2TimeLabel = document.querySelector("#player2-time-label");
const turnIndicator = document.querySelector("#turn-indicator");
const winMessage = document.querySelector("#win-message");
const winSummary = document.querySelector("#win-summary");
const newGameButton = document.querySelector("#new-game-button");
const playAgainButton = document.querySelector("#play-again-button");
const confettiLayer = document.querySelector("#confetti-layer");
const sideConfettiLayer = document.querySelector("#side-confetti-layer");

let firstCard = null;
let secondCard = null;
let boardLocked = false;
let matchedPairs = 0;
let moves = 0;
let totalPairs = 0;
let seconds = 0;
let timerId = null;
let confettiTimeout = null;
let sideConfettiTimeout = null;
let sideConfettiInterval = null;
let currentName = "";
let currentSeason = "winter";
let isTwoPlayer = false;
let activePlayer = 0;
let playerTimes = [0, 0];
let playerNames = ["Player 1", "Player 2"];
let selectedGameLink = "game.html";

document.querySelectorAll(".game-block").forEach((block) => {
  block.addEventListener("click", () => {
    const description = document.querySelector(
      "#selected-game-description",
    );
    const descriptionText = document.querySelector(
      "#selected-game-text",
    );
    const wasSelected = block.getAttribute("aria-pressed") === "true";

    document.querySelectorAll(".game-block").forEach((otherBlock) => {
      otherBlock.setAttribute("aria-pressed", "false");
    });

    if (wasSelected) {
      description.hidden = true;
      selectedGameLink = "game.html";
      const playerModeField = document.querySelector(
        "#player-mode-field",
      );
      const difficultyField = document.querySelector(
        "#difficulty-field",
      );
      const twoPlayerOption = document.querySelector(
        'input[name="players"][value="2"]',
      );
      twoPlayerOption.disabled = false;
      playerModeField.hidden = false;
      difficultyField.hidden = true;
      return;
    }

    block.setAttribute("aria-pressed", "true");
    descriptionText.textContent = block.dataset.description;
    selectedGameLink = block.dataset.link;
    if (selectedGameLink === "sketch.html") {
      const season = startForm.elements.season.value;
      window.location.assign(`sketch.html?season=${season}`);
      return;
    }
    const twoPlayerOption = document.querySelector(
      'input[name="players"][value="2"]',
    );
    const onePlayerOption = document.querySelector(
      'input[name="players"][value="1"]',
    );
    const player2Fields = document.querySelector("#player2-fields");
    const playerModeField = document.querySelector("#player-mode-field");
    const difficultyField = document.querySelector("#difficulty-field");
    const isKEat = selectedGameLink === "k-eat.html";
    const twoPlayerDisabled = isKEat || selectedGameLink === "sketch.html";

    twoPlayerOption.disabled = twoPlayerDisabled;
    playerModeField.hidden = isKEat;
    difficultyField.hidden = !isKEat;
    if (twoPlayerDisabled) {
      onePlayerOption.checked = true;
      player2Fields.hidden = true;
    }
    description.hidden = false;
  });
});

if (startForm) {
  const playerModeInputs = startForm.querySelectorAll(
    'input[name="players"]',
  );
  const player2Fields = document.querySelector("#player2-fields");
  const player1Preview = document.querySelector("#player1-preview");
  const player2Name = document.querySelector("#player2-name");
  const player2Error = document.querySelector("#player2-error");

  nameInput.addEventListener("input", () => {
    player1Preview.value = nameInput.value.trim() || "KAINAAT PASRIJA";
  });

  playerModeInputs.forEach((input) => {
    input.addEventListener("change", () => {
      const twoPlayers = input.value === "2" && input.checked;
      player2Fields.hidden = !twoPlayers;
      player2Name.required = twoPlayers;
      player2Error.textContent = "";
    });
  });

  startForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const selectedColor = startForm.elements.background.value;
    const name = nameInput.value.trim();
    const occurrences = getLetterOccurrences(name);
    const playerMode = startForm.elements.players.value;
    const player2 = player2Name.value.trim();

    if (occurrences.length === 0) {
      nameError.textContent = "Please type a name with at least one letter.";
      nameInput.focus();
      return;
    }

    if (playerMode === "2" && getLetterOccurrences(player2).length === 0) {
      player2Error.textContent =
        "Please enter Player 2's name with at least one letter.";
      player2Name.focus();
      return;
    }

    const query = new URLSearchParams({
      name,
      color: selectedColor,
      season: startForm.elements.season.value,
      players: playerMode,
      player2,
    });
    if (selectedGameLink === "game.html") {
      window.location.assign(`game.html?${query.toString()}`);
    } else if (selectedGameLink === "tic-tac-toe.html") {
      const ticQuery = new URLSearchParams({
        season: startForm.elements.season.value,
        player1: name,
        player2:
          startForm.elements.players.value === "2"
            ? player2
            : "Computer",
        mode: startForm.elements.players.value === "2" ? "two" : "computer",
      });
      window.location.assign(
        `tic-tac-toe.html?${ticQuery.toString()}`,
      );
    } else if (selectedGameLink === "k-eat.html") {
      window.location.assign(
        `k-eat.html?season=${startForm.elements.season.value}&difficulty=${startForm.elements.difficulty.value}`,
      );
    } else {
      window.location.assign(selectedGameLink);
    }
  });
}

if (newGameButton) {
  newGameButton.addEventListener("click", showSetup);
}

if (playAgainButton) {
  playAgainButton.addEventListener("click", showSetup);
}

function getLetterOccurrences(name) {
  const counts = {};
  const occurrences = [];

  [...name.toUpperCase()].forEach((character, characterIndex) => {
    if (!/[A-Z]/.test(character)) {
      return;
    }

    const occurrenceIndex = counts[character] || 0;
    counts[character] = occurrenceIndex + 1;
    occurrences.push({
      letter: character,
      occurrenceIndex,
      characterIndex,
      pairId: `${character}-${occurrenceIndex}`,
      animal: getAnimal(character, occurrenceIndex),
    });
  });

  return occurrences;
}

function getAnimal(letter, occurrenceIndex) {
  if (occurrenceIndex === 0) {
    return ANIMALS[letter];
  }

  const candidates = ANIMAL_ALTERNATES[letter];
  return candidates[(occurrenceIndex - 1) % candidates.length];
}

function startGame(name, occurrences, settings = {}) {
  currentName = name.toUpperCase();
  currentSeason = settings.season || "winter";
  isTwoPlayer = settings.players === "2";
  activePlayer = 0;
  playerNames = [name, settings.player2 || "Player 2"];
  playerTimes = [0, 0];
  if (startScreen) {
    startScreen.hidden = true;
  }
  gameScreen.hidden = false;
  gameBoard.hidden = false;
  gameBoard.style.display = "grid";
  gameTitle.textContent = currentName;
  player1TimeLabel.textContent = isTwoPlayer
    ? `${playerNames[0]} time`
    : "Time";
  player2TimeLabel.textContent = `${playerNames[1]} time`;
  player2TimeStat.hidden = !isTwoPlayer;
  turnIndicator.hidden = !isTwoPlayer;
  updateTurnIndicator();
  createBoard(occurrences);
  startTimer();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function createBoard(occurrences) {
  stopTimer();
  firstCard = null;
  secondCard = null;
  boardLocked = false;
  matchedPairs = 0;
  moves = 0;
  seconds = 0;
  playerTimes = [0, 0];
  activePlayer = 0;
  totalPairs = occurrences.length;

  const cards = shuffle(
    occurrences.flatMap((occurrence) => [
      { ...occurrence, cardId: `${occurrence.pairId}-1` },
      { ...occurrence, cardId: `${occurrence.pairId}-2` },
    ]),
  );

  gameBoard.replaceChildren();
  gameBoard.hidden = false;
  gameBoard.style.display = "grid";
  gameBoard.classList.remove("is-name-reveal");
  gameBoard.removeAttribute("style");
  cards.forEach((occurrence) => {
    gameBoard.append(createCard(occurrence));
  });

  movesElement.textContent = "0";
  pairsElement.textContent = `0 / ${totalPairs}`;
  timerElement.textContent = "0:00";
  timer2Element.textContent = "0:00";
  winMessage.hidden = true;
}

function createCard(occurrence) {
  const { letter, pairId, characterIndex, animal, cardId } = occurrence;
  const [animalEmoji, animalName] = animal;
  const card = document.createElement("button");
  card.type = "button";
  card.className = "card";
  card.dataset.letter = letter;
  card.dataset.cardId = cardId;
  card.dataset.pairId = pairId;
  card.dataset.characterIndex = String(characterIndex);
  card.setAttribute("aria-label", `Hidden card ${cardId}`);
  card.innerHTML = `
    <span class="card-inner">
      <span class="card-face card-back" aria-hidden="true"></span>
      <span class="card-face card-front">
        <span class="animal" role="img" aria-label="${animalName}">
          ${animalEmoji}
        </span>
        <span class="letter">${letter}</span>
        <span class="animal-name">${animalName}</span>
      </span>
    </span>
  `;
  card.addEventListener("click", () => flipCard(card));
  return card;
}

function flipCard(card) {
  if (
    boardLocked ||
    card === firstCard ||
    card.classList.contains("is-matched")
  ) {
    return;
  }

  card.classList.add("is-flipped");
  card.setAttribute("aria-label", `Card ${card.dataset.letter}`);

  if (!firstCard) {
    firstCard = card;
    return;
  }

  secondCard = card;
  boardLocked = true;
  moves += 1;
  movesElement.textContent = String(moves);

  if (firstCard.dataset.pairId === secondCard.dataset.pairId) {
    markMatch();
  } else {
    hideMismatch();
  }
}

function markMatch() {
  firstCard.classList.add("is-matched");
  secondCard.classList.add("is-matched");
  firstCard.disabled = true;
  secondCard.disabled = true;
  matchedPairs += 1;
  pairsElement.textContent = `${matchedPairs} / ${totalPairs}`;
  resetTurn();

  if (matchedPairs === totalPairs) {
    finishGame();
  }
}

function hideMismatch() {
  window.setTimeout(() => {
    firstCard.classList.remove("is-flipped");
    secondCard.classList.remove("is-flipped");
    firstCard.setAttribute("aria-label", "Hidden card");
    secondCard.setAttribute("aria-label", "Hidden card");
    resetTurn();
    if (isTwoPlayer) {
      activePlayer = activePlayer === 0 ? 1 : 0;
      updateTurnIndicator();
    }
  }, 850);
}

function resetTurn() {
  firstCard = null;
  secondCard = null;
  boardLocked = false;
}

function finishGame() {
  stopTimer();
  winSummary.textContent = isTwoPlayer
    ? `${playerNames[0]}: ${formatTime(playerTimes[0])} · ${playerNames[1]}: ${formatTime(playerTimes[1])}`
    : `You found ${totalPairs} pairs in ${moves} moves and ${formatTime(playerTimes[0])}.`;
  winMessage.hidden = false;
  revealName();
  launchConfetti();
  winMessage.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function revealName() {
  const revealItems = [];
  const cardsByCharacter = new Map();
  const oldPositions = new Map();

  gameBoard.querySelectorAll(".card").forEach((card) => {
    cardsByCharacter.set(card.dataset.characterIndex, card);
    oldPositions.set(card, card.getBoundingClientRect());
  });

  [...currentName].forEach((character, characterIndex) => {
    if (/[A-Z]/.test(character)) {
      const card = cardsByCharacter.get(String(characterIndex));
      if (card) {
        card.classList.add("is-reveal-card");
        card.style.setProperty(
          "--reveal-order",
          String(characterIndex),
        );
        revealItems.push(card);
      }
      return;
    }

    const spacer = document.createElement("span");
    spacer.className = character === " " ? "name-space" : "name-punctuation";
    spacer.textContent = character === " " ? "" : character;
    revealItems.push(spacer);
  });

  gameBoard.classList.add("is-name-reveal");
  gameBoard.replaceChildren(...revealItems);

  revealItems.forEach((item, index) => {
    if (!(item instanceof HTMLElement) || !item.classList.contains("card")) {
      return;
    }

    const oldPosition = oldPositions.get(item);
    const newPosition = item.getBoundingClientRect();
    if (!oldPosition) {
      return;
    }

    const deltaX = oldPosition.left - newPosition.left;
    const deltaY = oldPosition.top - newPosition.top;
    const scaleX = oldPosition.width / newPosition.width;
    const scaleY = oldPosition.height / newPosition.height;

    item.animate(
      [
        {
          transform: `translate(${deltaX}px, ${deltaY}px) scale(${scaleX}, ${scaleY})`,
          opacity: 0.75,
        },
        { transform: "translate(0, 0) scale(1)", opacity: 1 },
      ],
      {
        duration: 1450,
        delay: index * 110,
        easing: "cubic-bezier(0.2, 0.75, 0.25, 1)",
        fill: "both",
      },
    );
  });
}

function launchConfetti() {
  clearConfetti();
  launchSideConfetti();
  const confetti = SEASON_CONFETTI[currentSeason] || SEASON_CONFETTI.winter;

  for (let index = 0; index < 600; index += 1) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    piece.style.setProperty("--x", `${Math.random() * 100}%`);
    piece.style.setProperty("--drift", `${-120 + Math.random() * 240}px`);
    piece.style.setProperty("--delay", `${Math.random() * 0.9}s`);
    piece.style.setProperty("--duration", `${3.2 + Math.random() * 2.4}s`);
    piece.style.setProperty("--rotation", `${Math.random() * 360}deg`);
    const [symbol, color] =
      confetti[Math.floor(Math.random() * confetti.length)];
    piece.textContent = symbol;
    piece.classList.add("season-confetti");
    piece.style.setProperty("--color", color);
    confettiLayer.append(piece);
  }

  confettiTimeout = window.setTimeout(clearConfetti, 22000);
}

function launchSideConfetti() {
  clearSideConfetti();
  const colors = [
    "#6853d8",
    "#ffca68",
    "#74d889",
    "#ff7b9c",
    "#55b9e9",
    "#ffffff",
  ];

  const addSideBurst = () => {
    for (let index = 0; index < 14; index += 1) {
      const piece = document.createElement("span");
      const fromLeft = Math.random() > 0.5;
      piece.className = "side-confetti-piece";
      piece.style.setProperty(
        "--start",
        fromLeft ? "-24px" : "calc(100vw + 24px)",
      );
      piece.style.setProperty(
        "--travel",
        fromLeft
          ? `${55 + Math.random() * 40}vw`
          : `-${55 + Math.random() * 40}vw`,
      );
      piece.style.setProperty("--y", `${10 + Math.random() * 80}%`);
      piece.style.setProperty("--delay", `${Math.random() * 0.18}s`);
      piece.style.setProperty("--duration", `${1.1 + Math.random() * 1.1}s`);
      piece.style.setProperty("--rotation", `${Math.random() * 360}deg`);
      piece.style.setProperty(
        "--color",
        colors[Math.floor(Math.random() * colors.length)],
      );
      sideConfettiLayer.append(piece);
      window.setTimeout(() => piece.remove(), 2600);
    }
  };

  addSideBurst();
  sideConfettiInterval = window.setInterval(addSideBurst, 420);
  sideConfettiTimeout = window.setTimeout(clearSideConfetti, 60000);
}

function clearConfetti() {
  if (confettiTimeout !== null) {
    window.clearTimeout(confettiTimeout);
    confettiTimeout = null;
  }

  if (confettiLayer) {
    confettiLayer.replaceChildren();
  }
}

function clearSideConfetti() {
  if (sideConfettiTimeout !== null) {
    window.clearTimeout(sideConfettiTimeout);
    sideConfettiTimeout = null;
  }
  if (sideConfettiInterval !== null) {
    window.clearInterval(sideConfettiInterval);
    sideConfettiInterval = null;
  }
  if (sideConfettiLayer) {
    sideConfettiLayer.replaceChildren();
  }
}

function showSetup() {
  stopTimer();
  clearConfetti();
  clearSideConfetti();
  gameBoard.replaceChildren();
  if (startScreen) {
    gameScreen.hidden = true;
    startScreen.hidden = false;
  } else {
    window.location.assign("index.html");
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function startTimer() {
  timerId = window.setInterval(() => {
    playerTimes[activePlayer] += 1;
    timerElement.textContent = formatTime(playerTimes[0]);
    timer2Element.textContent = formatTime(playerTimes[1]);
  }, 1000);
}

function updateTurnIndicator() {
  turnIndicator.textContent = `${playerNames[activePlayer]}'s turn`;
}

function stopTimer() {
  if (timerId !== null) {
    window.clearInterval(timerId);
    timerId = null;
  }
}

function formatTime(value) {
  const minutes = Math.floor(value / 60);
  const remainingSeconds = value % 60;
  return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
}

function shuffle(items) {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[randomIndex]] = [
      shuffled[randomIndex],
      shuffled[index],
    ];
  }
  return shuffled;
}

function initializeGamePage() {
  if (!gameScreen || !gameBoard || !document.body.dataset.gamePage) {
    return;
  }

  const parameters = new URLSearchParams(window.location.search);
  const nameParameter = parameters.get("name");
  const name = nameParameter ? nameParameter.trim() : DEFAULT_NAME;
  const selectedColor = parameters.get("color");
  const selectedSeason = parameters.get("season");
  const playerMode = parameters.get("players") === "2" ? "2" : "1";
  const player2Parameter = parameters.get("player2");
  const player2 = player2Parameter
    ? player2Parameter.trim()
    : "Player 2";
  document.documentElement.style.setProperty(
    "--page-bg",
    SEASON_BACKGROUNDS[selectedSeason] ||
      SEASON_BACKGROUNDS.winter,
  );

  const occurrences = getLetterOccurrences(name);
  if (occurrences.length === 0) {
    window.location.replace("index.html");
    return;
  }

  gameScreen.hidden = false;
  gameBoard.hidden = false;
  gameBoard.style.display = "grid";
  if (winMessage) {
    winMessage.hidden = true;
  }
  startGame(name, occurrences, {
    season: SEASON_CONFETTI[selectedSeason] ? selectedSeason : "winter",
    players: playerMode,
    player2,
  });
}

initializeGamePage();
