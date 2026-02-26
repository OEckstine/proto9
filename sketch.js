let font;
const TEXT = 'GLITCH';
const COLORS = [
  '#ff0000', '#00ff00', '#0000ff',
  '#ff00ff', '#ffff00', '#00ffff',
  '#ffffff', '#ff6600', '#ff0099',
  '#00ff99', '#9900ff', '#ff3300'
];

let cols, rows;
let cells = []; 
let cellW, cellH;
let fontSize;

function preload() {
  font = loadFont('PixelifySans-VariableFont_wght.ttf');
}

function setup() {
  createCanvas(600, 600);
  document.body.style.margin = '0';
  document.body.style.padding = '0';
  document.body.style.background = '#f0f0f0';
  document.body.style.width = '600px';
  document.body.style.height = '600px';
  document.body.style.overflow = 'hidden';
  textFont(font);
  buildGrid();
}

function buildGrid() {
  cells = [];

  cols = 4;
  rows = 5;

  cellW = width / cols;
  cellH = height / rows;
  fontSize = cellW * 0.28;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      cells.push({
        col: c,
        row: r,
        x: c * cellW,
        y: r * cellH,
        color: random(COLORS),
        cycling: false,
        cycleTimer: 0,
        cycleInterval: floor(random(4, 12)) 
      });
    }
  }
}

function draw() {
  background('#1a1a1a');
  textFont(font);
  textSize(fontSize);
  textAlign(CENTER, CENTER);
  noStroke();

  for (let cell of cells) {
    let hovering = (
      mouseX >= cell.x && mouseX < cell.x + cellW &&
      mouseY >= cell.y && mouseY < cell.y + cellH
    );

    if (hovering && !cell.cycling) {
      cell.cycling = true;
      cell.color = random(COLORS);
    }

    if (cell.cycling) {
      cell.cycleTimer++;
      if (cell.cycleTimer >= cell.cycleInterval) {
        cell.color = random(COLORS);
        cell.cycleTimer = 0;
        cell.cycleInterval = floor(random(4, 12));
      }
    }

    fill(cell.color);
    text(TEXT, cell.x + cellW / 2, cell.y + cellH / 2);
  }
}

function windowResized() {
}