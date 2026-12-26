const canvas = document.querySelector("#k-eat-canvas");
const context = canvas.getContext("2d");
const scoreElement = document.querySelector("#k-score");
const startButton = document.querySelector("#start");
const difficultyElement = document.querySelector("#difficulty");
const fastModeElement = document.querySelector("#fast-mode");
const confettiLayer = document.querySelector("#confetti-layer");

const ground = 340;
const fastModeMultiplier = 1.5;
let running = false;
let score = 0;
let speed = 6;
let frame = 0;
let lastTime = 0;
let dino = {
  x: 110,
  y: ground - 68,
  width: 48,
  height: 68,
  velocity: 0,
};
let fruits = [];
let fastFoods = [];
let obstacles = [];
let lastCelebratedScore = 0;

const difficultySettings = {
  easy: { speed: 4.5, obstacleChance: 0.0012, fruitGap: 115 },
  medium: { speed: 6, obstacleChance: 0.0027, fruitGap: 85 },
  hard: { speed: 7.8, obstacleChance: 0.0042, fruitGap: 65 },
};

const queryDifficulty = new URLSearchParams(window.location.search).get(
  "difficulty",
);
if (difficultySettings[queryDifficulty]) {
  difficultyElement.value = queryDifficulty;
}

function reset() {
  running = true;
  score = 0;
  speed = difficultySettings[difficultyElement.value].speed;
  frame = 0;
  dino = {
    x: 110,
    y: ground - 68,
    width: 48,
    height: 68,
    velocity: 0,
  };
  fruits = [];
  fastFoods = [];
  obstacles = [];
  lastCelebratedScore = 0;
  scoreElement.textContent = "Score: 0";
  lastTime = performance.now();
  requestAnimationFrame(loop);
}

function jump() {
  if (!running) {
    reset();
    return;
  }
  if (dino.y >= ground - dino.height - 2) {
    dino.velocity = -16;
  }
}

function loop(time) {
  if (!running) return;
  const delta = Math.min((time - lastTime) / 16.67, 2);
  lastTime = time;
  const speedMultiplier = fastModeElement.checked ? fastModeMultiplier : 1;
  frame += delta * speedMultiplier;
  update(delta, speedMultiplier);
  draw();
  requestAnimationFrame(loop);
}

function update(delta, speedMultiplier) {
  dino.velocity += 0.85 * delta;
  dino.y += dino.velocity * delta;
  if (dino.y > ground - dino.height) {
    dino.y = ground - dino.height;
    dino.velocity = 0;
  }

  const settings = difficultySettings[difficultyElement.value];
  if (frame > settings.fruitGap + Math.random() * 55) {
    const isFastFood = Math.random() < 0.28;
    const item = {
      x: canvas.width + 20,
      y: ground - 90 - Math.random() * 135,
      size: 24,
      emoji: isFastFood
        ? ["🍔", "🍟", "🌭", "🍕"][Math.floor(Math.random() * 4)]
        : [
            "🍎",
            "🍓",
            "🍇",
            "🍊",
            "🍌",
            "🍐",
            "🥦",
            "🥬",
            "🥒",
          ][Math.floor(Math.random() * 9)],
      fastFood: isFastFood,
    };
    (isFastFood ? fastFoods : fruits).push(item);
    frame = 0;
  }

  if (Math.random() < settings.obstacleChance * delta * speedMultiplier) {
    obstacles.push({
      x: canvas.width + 20,
      y: ground - 58,
      width: 32,
      height: 58,
      brand: Math.random() > 0.5 ? "coke" : "pepsi",
    });
  }

  fruits.forEach((fruit) => {
    fruit.x -= speed * speedMultiplier * delta;
  });
  fastFoods.forEach((food) => {
    food.x -= speed * speedMultiplier * delta;
  });
  obstacles.forEach((obstacle) => {
    obstacle.x -= speed * speedMultiplier * delta;
  });

  fruits = fruits.filter((fruit) => {
    if (hits(dino, { ...fruit, width: fruit.size, height: fruit.size })) {
      score += 1;
      scoreElement.textContent = `Score: ${score}`;
      if (score >= 10 && score % 10 === 0 && score !== lastCelebratedScore) {
        lastCelebratedScore = score;
        launchScoreConfetti();
      }
      return false;
    }
    return fruit.x > -50;
  });

  fastFoods = fastFoods.filter((food) => {
    if (hits(dino, { ...food, width: food.size, height: food.size })) {
      score = Math.max(0, score - 2);
      scoreElement.textContent = `Score: ${score} (fast food -2)`;
      return false;
    }
    return food.x > -50;
  });

  obstacles = obstacles.filter((obstacle) => {
    if (hits(dino, obstacle)) {
      running = false;
      scoreElement.textContent = `Game over — Score: ${score}`;
    }
    return obstacle.x > -50;
  });

  speed += 0.002 * delta * speedMultiplier;
}

function hits(a, b) {
  return (
    a.x < b.x + b.width &&
    a.x + a.width > b.x &&
    a.y < b.y + b.height &&
    a.y + a.height > b.y
  );
}

function launchScoreConfetti() {
  const colors = ["#6853d8", "#ffca68", "#74d889", "#ff7b9c", "#55b9e9"];
  for (let index = 0; index < 45; index += 1) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    piece.style.setProperty("--x", `${Math.random() * 100}%`);
    piece.style.setProperty("--drift", `${-80 + Math.random() * 160}px`);
    piece.style.setProperty("--duration", `${0.8 + Math.random() * 0.8}s`);
    piece.style.setProperty(
      "--color",
      colors[Math.floor(Math.random() * colors.length)],
    );
    confettiLayer.append(piece);
  }
  window.setTimeout(() => confettiLayer.replaceChildren(), 2000);
}

function draw() {
  context.clearRect(0, 0, canvas.width, canvas.height);
  context.fillStyle = "#eff8ff";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.fillStyle = "#74d889";
  context.fillRect(0, ground, canvas.width, canvas.height - ground);
  drawPrincess(dino.x, dino.y);

  fruits.forEach((fruit) => {
    context.font = "34px sans-serif";
    context.fillText(fruit.emoji, fruit.x, fruit.y + 28);
  });

  fastFoods.forEach((food) => {
    context.font = "34px sans-serif";
    context.fillText(food.emoji, food.x, food.y + 28);
  });

  obstacles.forEach((obstacle) => {
    drawSodaCan(obstacle);
  });
}

function drawPrincess(x, y) {
  context.save();
  context.translate(x, y);

  context.fillStyle = "#f49ac2";
  context.beginPath();
  context.moveTo(10, 31);
  context.lineTo(43, 31);
  context.lineTo(49, 66);
  context.lineTo(2, 66);
  context.closePath();
  context.fill();

  context.fillStyle = "#ffcadf";
  context.beginPath();
  context.moveTo(12, 31);
  context.lineTo(43, 31);
  context.lineTo(35, 49);
  context.lineTo(20, 49);
  context.closePath();
  context.fill();

  context.fillStyle = "#f8c7a4";
  context.beginPath();
  context.arc(28, 18, 13, 0, Math.PI * 2);
  context.fill();

  context.fillStyle = "#6b3a36";
  context.beginPath();
  context.arc(25, 15, 14, Math.PI * 0.65, Math.PI * 1.9);
  context.lineTo(38, 25);
  context.lineTo(30, 25);
  context.closePath();
  context.fill();

  context.fillStyle = "#f8c7a4";
  context.beginPath();
  context.moveTo(40, 18);
  context.lineTo(47, 21);
  context.lineTo(40, 23);
  context.closePath();
  context.fill();

  context.fillStyle = "#ffca68";
  context.beginPath();
  context.moveTo(18, 7);
  context.lineTo(22, -3);
  context.lineTo(27, 6);
  context.lineTo(32, -4);
  context.lineTo(36, 7);
  context.closePath();
  context.fill();

  context.strokeStyle = "#f49ac2";
  context.lineWidth = 5;
  context.beginPath();
  context.moveTo(40, 35);
  context.lineTo(50, 44);
  context.stroke();

  context.restore();
}

function drawSodaCan(obstacle) {
  const { x, y, width, height, brand } = obstacle;
  context.save();

  const isCoke = brand === "coke";
  context.fillStyle = isCoke ? "#e41b23" : "#004b93";
  context.beginPath();
  context.roundRect(x, y, width, height, 7);
  context.fill();

  context.fillStyle = "#d7d7d7";
  context.fillRect(x + 3, y - 2, width - 6, 5);
  context.fillRect(x + 3, y + height - 3, width - 6, 5);

  if (isCoke) {
    context.strokeStyle = "#ffffff";
    context.lineWidth = 4;
    context.beginPath();
    context.arc(x + width / 2, y + height / 2, 10, 0.2, Math.PI * 1.8);
    context.stroke();
  } else {
    context.fillStyle = "#ffffff";
    context.beginPath();
    context.arc(x + width / 2, y + height / 2, 11, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = "#e32934";
    context.beginPath();
    context.arc(x + width / 2, y + height / 2 - 4, 11, Math.PI, Math.PI * 2);
    context.fill();
    context.fillStyle = "#004b93";
    context.beginPath();
    context.arc(x + width / 2, y + height / 2 + 4, 11, 0, Math.PI);
    context.fill();
  }

  context.fillStyle = "#ffffff";
  context.font = "bold 7px sans-serif";
  context.textAlign = "center";
  context.fillText(isCoke ? "Coke" : "pepsi", x + width / 2, y + height / 2 + 24);
  context.restore();
}

function handleKey(event) {
  if (event.code === "Space" || event.code === "ArrowUp") {
    event.preventDefault();
    jump();
  }
}

window.addEventListener("keydown", handleKey);
canvas.addEventListener("pointerdown", jump);
startButton.addEventListener("click", reset);
draw();
