const player = document.getElementById("player");
const enemy = document.getElementById("enemy");

const scoreDisplay = document.getElementById("score");
const highScoreDisplay = document.getElementById("highScore");
const message = document.getElementById("message");
const startBtn = document.getElementById("startBtn");

const game = document.querySelector(".game");

let playerPosition = 125;
let enemyPosition = 55;
let enemyTop = -90;

let score = 0;
let speed = 4;
let gameRunning = false;
let gameLoop;

let highScore = Number(localStorage.getItem("highScore")) || 0;

highScoreDisplay.textContent = highScore;

function startGame() {
    clearInterval(gameLoop);

    playerPosition = 125;
    enemyPosition = Math.floor(Math.random() * 220) + 10;
    enemyTop = -90;

    score = 0;
    speed = 4;

    scoreDisplay.textContent = score;

    player.style.left = playerPosition + "px";
    enemy.style.left = enemyPosition + "px";
    enemy.style.top = enemyTop + "px";

    message.style.display = "none";
    startBtn.style.display = "none";

    gameRunning = true;

    gameLoop = setInterval(updateGame, 20);
}

function updateGame() {
    if (!gameRunning) return;

    enemyTop += speed;
    enemy.style.top = enemyTop + "px";

    if (enemyTop > 450) {
        enemyTop = -90;

        enemyPosition = Math.floor(Math.random() * 220) + 10;
        enemy.style.left = enemyPosition + "px";

        score++;
        scoreDisplay.textContent = score;

        if (score > highScore) {
            highScore = score;
            highScoreDisplay.textContent = highScore;
            localStorage.setItem("highScore", highScore);
        }

        if (score % 5 === 0) {
            speed += 1;
        }
    }

    checkCollision();
}

function moveLeft() {
    if (gameRunning && playerPosition > 10) {
        playerPosition -= 15;
        player.style.left = playerPosition + "px";
    }
}

function moveRight() {
    if (gameRunning && playerPosition < 235) {
        playerPosition += 15;
        player.style.left = playerPosition + "px";
    }
}

function checkCollision() {
    const playerRect = player.getBoundingClientRect();
    const enemyRect = enemy.getBoundingClientRect();

    if (
        playerRect.left < enemyRect.right &&
        playerRect.right > enemyRect.left &&
        playerRect.top < enemyRect.bottom &&
        playerRect.bottom > enemyRect.top
    ) {
        endGame();
    }
}

function endGame() {
    gameRunning = false;
    clearInterval(gameLoop);

    message.style.display = "block";
    startBtn.textContent = "Restart Game";
    startBtn.style.display = "inline-block";
}

document.addEventListener("keydown", function(event) {
    if (event.key === "ArrowLeft") {
        moveLeft();
    }

    if (event.key === "ArrowRight") {
        moveRight();
    }
});

document.getElementById("leftBtn").addEventListener("click", moveLeft);
document.getElementById("rightBtn").addEventListener("click", moveRight);
