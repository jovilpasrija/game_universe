const canvas = document.querySelector("#sketch");
const context = canvas.getContext("2d");
const colorInput = document.querySelector("#color");
const sizeInput = document.querySelector("#size");
const crayonButton = document.querySelector("#crayon");
const markerButton = document.querySelector("#marker");
const pencilButton = document.querySelector("#pencil");
const eraserButton = document.querySelector("#eraser");
const undoButton = document.querySelector("#undo");
const clearButton = document.querySelector("#clear");

let drawing = false;
let tool = "crayon";
let history = [];

function saveState() {
  history.push(context.getImageData(0, 0, canvas.width, canvas.height));
  if (history.length > 20) history.shift();
}

function point(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: (event.clientX - rect.left) * (canvas.width / rect.width),
    y: (event.clientY - rect.top) * (canvas.height / rect.height),
  };
}

function start(event) {
  event.preventDefault();
  drawing = true;
  saveState();
  const p = point(event);
  context.beginPath();
  context.moveTo(p.x, p.y);
}

function draw(event) {
  if (!drawing) return;
  event.preventDefault();
  const p = point(event);
  context.lineTo(p.x, p.y);
  const toolSettings = {
    crayon: { width: Number(sizeInput.value), alpha: 0.75 },
    marker: { width: Number(sizeInput.value) * 2.2, alpha: 0.32 },
    pencil: { width: Math.max(2, Number(sizeInput.value) * 0.45), alpha: 1 },
    eraser: { width: Number(sizeInput.value) * 1.8, alpha: 1 },
  };
  const settings = toolSettings[tool];
  context.lineWidth = settings.width;
  context.lineCap = "round";
  context.lineJoin = "round";
  context.globalCompositeOperation =
    tool === "eraser" ? "destination-out" : "source-over";
  context.globalAlpha = settings.alpha;
  context.strokeStyle = colorInput.value;
  context.stroke();
}

function stop() {
  drawing = false;
  context.closePath();
}

function setTool(nextTool) {
  tool = nextTool;
  const tools = {
    crayon: crayonButton,
    marker: markerButton,
    pencil: pencilButton,
    eraser: eraserButton,
  };
  Object.entries(tools).forEach(([name, button]) => {
    const selected = name === tool;
    button.classList.toggle("selected", selected);
    button.classList.toggle("secondary", !selected);
  });
}

canvas.addEventListener("pointerdown", start);
canvas.addEventListener("pointermove", draw);
canvas.addEventListener("pointerup", stop);
canvas.addEventListener("pointerleave", stop);
crayonButton.addEventListener("click", () => setTool("crayon"));
markerButton.addEventListener("click", () => setTool("marker"));
pencilButton.addEventListener("click", () => setTool("pencil"));
eraserButton.addEventListener("click", () => setTool("eraser"));
undoButton.addEventListener("click", () => {
  const state = history.pop();
  if (state) context.putImageData(state, 0, 0);
});
clearButton.addEventListener("click", () => {
  saveState();
  context.clearRect(0, 0, canvas.width, canvas.height);
});
setTool("crayon");
