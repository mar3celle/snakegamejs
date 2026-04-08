const canvas = document.getElementById("snakeGame");
const ctx = canvas.getContext("2d");
const scoreElement = document.getElementById("score");

const box = 20; // Tamanho de cada quadrado
let score = 0;
let gameSpeed = 90; // Velocidade em milissegundos

// 1. A Cobrinha (representada como um array de coordenadas)
let snake = [];
snake[0] = { x: 10 * box, y: 10 * box }; // Posição inicial

// 2. A Comida
let food = {
    x: Math.floor(Math.random() * 19 + 1) * box,
    y: Math.floor(Math.random() * 19 + 1) * box
};

// 3. Controle de Direção
let d;
document.addEventListener("keydown", direction);

function direction(event) {
    if (event.keyCode == 37 && d != "RIGHT") d = "LEFT";
    else if (event.keyCode == 38 && d != "DOWN") d = "UP";
    else if (event.keyCode == 39 && d != "LEFT") d = "RIGHT";
    else if (event.keyCode == 40 && d != "UP") d = "DOWN";
}

// 4. Função para verificar colisão com o próprio corpo
function collision(head, array) {
    for (let i = 0; i < array.length; i++) {
        if (head.x == array[i].x && head.y == array[i].y) {
            return true;
        }
    }
    return false;
}

// 5. Função Principal (O Game Loop)
function draw() {
    // Limpa o canvas a cada frame
    ctx.fillStyle = "black";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Desenha a Cobrinha
    for (let i = 0; i < snake.length; i++) {
        ctx.fillStyle = (i == 0) ? "#2ecc71" : "#27ae60"; // Cabeça mais clara, corpo mais escuro
        ctx.fillRect(snake[i].x, snake[i].y, box, box);
        
        // Borda nos gomos da cobra
        ctx.strokeStyle = "black";
        ctx.strokeRect(snake[i].x, snake[i].y, box, box);
    }

    // Desenha a Comida
    ctx.fillStyle = "#e74c3c";
    ctx.fillRect(food.x, food.y, box, box);

    // Pega a posição antiga da cabeça
    let snakeX = snake[0].x;
    let snakeY = snake[0].y;

    // Move a cabeça conforme a direção
    if (d == "LEFT") snakeX -= box;
    if (d == "UP") snakeY -= box;
    if (d == "RIGHT") snakeX += box;
    if (d == "DOWN") snakeY += box;

    // Verifica se a cobra comeu a comida
    if (snakeX == food.x && snakeY == food.y) {
        score++;
        scoreElement.innerHTML = "Pontos: " + score;
        food = {
            x: Math.floor(Math.random() * 19 + 1) * box,
            y: Math.floor(Math.random() * 19 + 1) * box
        };
        // Não removemos a cauda (a cobra cresce)
    } else {
        // Remove a cauda (movimento normal)
        snake.pop();
    }

    // Nova cabeça
    let newHead = { x: snakeX, y: snakeY };

    // Regras de Game Over
    if (snakeX < 0 || snakeX >= canvas.width || 
        snakeY < 0 || snakeY >= canvas.height || 
        collision(newHead, snake)) {
        clearInterval(game);
        alert("Game Over! Pontuação: " + score);
        location.reload(); // Reinicia a página
    }

    snake.unshift(newHead);
}

// Inicia o ciclo do jogo
let game = setInterval(draw, gameSpeed);