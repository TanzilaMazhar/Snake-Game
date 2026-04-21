// Step 1: Container Selection
let game_container = document.querySelector(".game_container");
let score_container = document.querySelector(".score_container");

// Step 2: Game State Initialization
let foodX, foodY;
let headX = 12, headY = 12;
let velocityX = 0, velocityY = 0;
let snakeBody = [[12, 12], [13, 12], [14, 12], [15,12]];
let score = 0;

// Generate Food Function
function generateFood() {
    foodX = Math.floor(Math.random() * 25) + 1;
    foodY = Math.floor(Math.random() * 25) + 1;
    for (let i = 0; i < snakeBody.length; i++) {
        if (snakeBody[i][1] === foodY && snakeBody[i][0] === foodX) {
            generateFood();
        }
    }
}

// Step 4: Game Over Function
function gameOver() {
    headX = 12;
    headY = 12;
    generateFood();
    velocityX = 0;
    velocityY = 0;
    snakeBody = [];
    score = 0;
    score_container.innerHTML = "score: " + score;
    alert("Game Over!");

}

// Step 5: Render Game Function
function renderGame() {
    let updatedGame = `<div class="food" style="grid-area: ${foodY}/${foodX};"></div>`;

    if (foodX === headX && foodY === headY) {
        snakeBody.push([foodX, foodY]);
        generateFood();
        score = score + 10;
        score_container.innerHTML = "score: " + score;
    }
    snakeBody.pop();
    headX = headX + velocityX;
    headY = headY + velocityY;
    // Wrap around the boundaries
    if (headX < 1) headX = 25;
    else if (headX > 25) headX = 1;
    if (headY < 1) headY = 25;
    else if (headY > 25) headY = 1;
    snakeBody.unshift([headX, headY]);
    // Remove the wall collision game over, keep only self collision
    for (let i = 1; i < snakeBody.length; i++) {
        if (snakeBody[0][0] == snakeBody[i][0] && snakeBody[0][1] == snakeBody[i][1]) {
            gameOver();
        }
    }

    for (let i = 0; i < snakeBody.length; i++) {
        updatedGame += `<div class="snake" style="grid-area: ${snakeBody[i][1]}/${snakeBody[i][0]};"></div>`;
    }
    // Step 6: HTML Rendering
    game_container.innerHTML = updatedGame;
}

generateFood();
setInterval(renderGame, 150);

// Step 7: Event Listener for Key Input
document.addEventListener("keydown", function (e) {
    console.log(e.key);
    let key = e.key;
    if (key == "ArrowUp" && velocityY != 1) {
        velocityX = 0;
        velocityY = -1;
    }
    else if (key == "ArrowDown" && velocityY != -1) {
        velocityX = 0;
        velocityY = 1;
    }
    else if (key == "ArrowLeft" && velocityX != 1) {
        velocityY = 0;
        velocityX = -1;
    }
    else if (key == "ArrowRight" && velocityX != -1) {
        velocityY = 0;
        velocityX = 1;
    }
})
