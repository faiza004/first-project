const player = document.getElementById('player');
const obstacle = document.getElementById('obstacle');
const scoreDisplay = document.getElementById('score');
const gameOverScreen = document.getElementById('gameOver');
const finalScore = document.getElementById('finalScore');

let jumping = false;
let gameOver = false;
let score = 0;
let obstaclePosition = 900;

function jump() {
  if (jumping || gameOver) return;

  jumping = true;
  player.style.bottom = '200px';

  setTimeout(() => {
    player.style.bottom = '80px';
  }, 350);

  setTimeout(() => {
    jumping = false;
  }, 600);
}

document.addEventListener('keydown', function(e) {
  if (e.code === 'Space') {
    jump();
  }
});

document.addEventListener('click', jump);

function moveObstacle() {
  if (gameOver) return;

  obstaclePosition -= 7;
  obstacle.style.right = (900 - obstaclePosition) + 'px';

  if (obstaclePosition < -100) {
    obstaclePosition = 900;
    score++;
    scoreDisplay.textContent = score;
  }

  const playerBottom = parseInt(window.getComputedStyle(player).bottom);

  if (
    obstaclePosition > 120 &&
    obstaclePosition < 200 &&
    playerBottom < 120
  ) {
    endGame();
  }

  requestAnimationFrame(moveObstacle);
}

function endGame() {
  gameOver = true;
  gameOverScreen.style.display = 'flex';
  finalScore.textContent = 'Final Score: ' + score;
}

function restartGame() {
  gameOver = false;
  score = 0;
  obstaclePosition = 900;
  scoreDisplay.textContent = score;
  gameOverScreen.style.display = 'none';

  requestAnimationFrame(moveObstacle);
}

moveObstacle();
