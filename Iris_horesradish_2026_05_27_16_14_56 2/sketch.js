// Images used in the game
let court;
let playerImg;
let ballImg;
let defenderImg;

// Player starting position + movement speed
let x = 50;
let y = 200;
let speed = 3;

// Basketball position
let ballX = 220;
let ballY = 180;

// Tracks if player picked up the ball
let hasBall = false;

// Defender starting position
let defenderX = 350;
let defenderY = 200;

// Game state variables
let win = false;
let caught = false;
let gameStarted = false;

function preload() {
  court = loadImage('court - png.jpeg');
  playerImg = loadImage('player - png.jpeg');
  ballImg = loadImage('basketball - png.jpeg');
  defenderImg = loadImage('defender - png.jpeg');
}

function setup() {
  createCanvas(500, 400);
}

function draw() {

  // Draw basketball court background
  if (court) {
    image(court, 0, 0, width, height);
  } else {
    // Backup background color if image fails
    background(50, 150, 50);
  }

  // Start screen
  if (!gameStarted) {
    fill(255);
    textSize(24);
    text("Press SPACE to Start", 120, 200);
    return;
  }

  // Green square = scoring area
  fill(0, 255, 0, 120);
  rect(420, 0, 80, 80);

  // Show basketball until player picks it up
  if (!hasBall) {
    image(ballImg, ballX, ballY, 40, 40);
  }

  // Default player movement speed
  let currentSpeed = speed;

  // Hold SHIFT to sprint
  if (keyIsDown(SHIFT)) {
    currentSpeed = 6;
  }

  // Player movement controls
  if (keyIsDown(LEFT_ARROW)) x -= currentSpeed;
  if (keyIsDown(RIGHT_ARROW)) x += currentSpeed;
  if (keyIsDown(UP_ARROW)) y -= currentSpeed;
  if (keyIsDown(DOWN_ARROW)) y += currentSpeed;

  // Keep player inside the screen
  x = constrain(x, 0, 450);
  y = constrain(y, 0, 350);

  // Pick up ball when close enough
  if (!hasBall && dist(x, y, ballX, ballY) < 40) {
    hasBall = true;
  }

  // Defender follows the player
  if (defenderX > x) defenderX -= 1.5;
  if (defenderX < x) defenderX += 1.5;
  if (defenderY > y) defenderY -= 1.5;
  if (defenderY < y) defenderY += 1.5;

  // Player loses if defender gets too close
  if (dist(x, y, defenderX, defenderY) < 40) {
    caught = true;
  }

  // Win condition:
  // Player has the ball and reaches the green zone
  if (hasBall && x > 420 && y < 80) {
    win = true;
  }

  // Draw player and defender
  image(playerImg, x, y, 60, 60);
  image(defenderImg, defenderX, defenderY, 60, 60);

  // Instructions at top of screen
  fill(255);
  textSize(16);

  if (!hasBall) {
    text("Grab the ball!", 10, 20);
  } else {
    text("Go for the shot!", 10, 20);
  }

  // Losing screen
  if (caught) {
    fill(255, 0, 0);
    textSize(32);
    text("BLOCKED!", 140, 200);
    noLoop();
  }

  // Winning screen
  if (win) {
    fill(0, 255, 0);
    textSize(32);
    text("CLUTCH SHOT!", 120, 200);
    noLoop();
  }
}

// Keyboard controls
function keyPressed() {

  // SPACE starts the game
  if (key === ' ') {
    gameStarted = true;
  }

  // Press R to restart
  if (key === 'r') {
    resetGame();
  }
}

// Reset all game variables
function resetGame() {
  x = 50;
  y = 200;

  hasBall = false;

  defenderX = 350;
  defenderY = 200;

  win = false;
  caught = false;

  // Restart draw loop
  loop();
}