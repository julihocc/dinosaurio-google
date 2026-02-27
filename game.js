// Configuración del canvas
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// Variables del juego
let gameSpeed = 3;
let gravity = 0.6;
let isGameRunning = false;
let score = 0;
let highScore = localStorage.getItem('highScore') || 0;
let frameCount = 0;

// Referencias a elementos del DOM
const startScreen = document.getElementById('startScreen');
const gameOverScreen = document.getElementById('gameOver');
const currentScoreElement = document.getElementById('currentScore');
const highScoreElement = document.getElementById('highScore');

// Actualizar high score en pantalla
highScoreElement.textContent = String(highScore).padStart(5, '0');

// Clase Dinosaurio
class Dinosaur {
    constructor() {
        this.width = 40;
        this.height = 50;
        this.x = 50;
        this.y = canvas.height - this.height - 10;
        this.velocityY = 0;
        this.jumping = false;
        this.ducking = false;
        this.groundY = canvas.height - this.height - 10;
    }

    draw() {
        ctx.fillStyle = '#535353';
        
        if (this.ducking && !this.jumping) {
            // Dinosaurio agachado
            ctx.fillRect(this.x, this.y + 25, this.width, this.height - 25);
            // Cabeza
            ctx.fillRect(this.x, this.y + 20, 30, 15);
        } else {
            // Cuerpo principal
            ctx.fillRect(this.x, this.y, this.width, this.height);
            // Cabeza
            ctx.fillRect(this.x + 30, this.y - 10, 20, 20);
        }
        
        // Ojo
        ctx.fillStyle = 'white';
        ctx.fillRect(this.x + 35, this.y - 5, 5, 5);
        
        // Patas (animación simple)
        ctx.fillStyle = '#535353';
        const legOffset = Math.floor(frameCount / 10) % 2 === 0 ? 5 : -5;
        if (!this.jumping) {
            ctx.fillRect(this.x + 10 + legOffset, this.y + this.height, 8, 10);
            ctx.fillRect(this.x + 25 - legOffset, this.y + this.height, 8, 10);
        }
    }

    jump() {
        if (!this.jumping) {
            this.velocityY = -12;
            this.jumping = true;
        }
    }

    duck() {
        if (!this.jumping) {
            this.ducking = true;
        }
    }

    stopDuck() {
        this.ducking = false;
    }

    update() {
        // Aplicar gravedad
        if (this.jumping) {
            this.velocityY += gravity;
            this.y += this.velocityY;

            // Verificar si tocó el suelo
            if (this.y >= this.groundY) {
                this.y = this.groundY;
                this.velocityY = 0;
                this.jumping = false;
            }
        }
    }

    getHitbox() {
        if (this.ducking && !this.jumping) {
            return {
                x: this.x + 5,
                y: this.y + 25,
                width: this.width - 10,
                height: this.height - 25
            };
        }
        return {
            x: this.x + 5,
            y: this.y + 5,
            width: this.width - 10,
            height: this.height - 10
        };
    }
}

// Clase Obstáculo
class Obstacle {
    constructor(type) {
        this.type = type; // 'cactus' o 'bird'
        this.x = canvas.width;
        
        if (type === 'bird') {
            this.width = 40;
            this.height = 30;
            this.y = canvas.height - 80 - Math.random() * 40;
        } else {
            this.width = 20 + Math.random() * 20;
            this.height = 40 + Math.random() * 20;
            this.y = canvas.height - this.height - 10;
        }
    }

    draw() {
        ctx.fillStyle = '#535353';
        
        if (this.type === 'bird') {
            // Cuerpo del pájaro
            ctx.fillRect(this.x, this.y + 10, this.width, this.height - 15);
            // Alas (animación)
            const wingOffset = Math.floor(frameCount / 5) % 2 === 0 ? -5 : 5;
            ctx.fillRect(this.x + 5, this.y + wingOffset, 30, 10);
        } else {
            // Cactus
            ctx.fillRect(this.x, this.y, this.width, this.height);
            // Brazos del cactus
            if (this.width > 25) {
                ctx.fillRect(this.x - 8, this.y + 10, 8, 15);
                ctx.fillRect(this.x + this.width, this.y + 15, 8, 15);
            }
        }
    }

    update() {
        this.x -= gameSpeed;
    }

    isOffScreen() {
        return this.x + this.width < 0;
    }

    getHitbox() {
        return {
            x: this.x + 5,
            y: this.y + 5,
            width: this.width - 10,
            height: this.height - 10
        };
    }
}

// Clase Nube (decoración)
class Cloud {
    constructor() {
        this.x = canvas.width;
        this.y = Math.random() * 50 + 20;
        this.width = 40 + Math.random() * 30;
        this.height = 20;
        this.speed = 0.5 + Math.random() * 0.5;
    }

    draw() {
        ctx.fillStyle = '#d3d3d3';
        ctx.fillRect(this.x, this.y, this.width, this.height);
        ctx.fillRect(this.x + 10, this.y - 10, this.width - 20, this.height);
    }

    update() {
        this.x -= this.speed;
    }

    isOffScreen() {
        return this.x + this.width < 0;
    }
}

// Inicializar objetos del juego
let dino = new Dinosaur();
let obstacles = [];
let clouds = [];
let nextObstacleFrame = 0;
let nextCloudFrame = 0;

// Detección de colisiones
function checkCollision(rect1, rect2) {
    return rect1.x < rect2.x + rect2.width &&
           rect1.x + rect1.width > rect2.x &&
           rect1.y < rect2.y + rect2.height &&
           rect1.y + rect1.height > rect2.y;
}

// Dibujar el suelo
function drawGround() {
    ctx.strokeStyle = '#535353';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, canvas.height - 10);
    ctx.lineTo(canvas.width, canvas.height - 10);
    ctx.stroke();
    
    // Líneas del suelo (efecto de movimiento)
    ctx.strokeStyle = '#aaa';
    ctx.lineWidth = 2;
    for (let i = 0; i < canvas.width; i += 40) {
        const x = (i - (frameCount * gameSpeed) % 40);
        ctx.beginPath();
        ctx.moveTo(x, canvas.height - 8);
        ctx.lineTo(x + 20, canvas.height - 8);
        ctx.stroke();
    }
}

// Actualizar puntuación
function updateScore() {
    if (isGameRunning) {
        score++;
        currentScoreElement.textContent = String(Math.floor(score / 10)).padStart(5, '0');
        
        // Aumentar velocidad gradualmente
        if (score % 1000 === 0) {
            gameSpeed += 0.5;
        }
    }
}

// Game Over
function gameOver() {
    isGameRunning = false;
    gameOverScreen.classList.remove('hidden');
    
    // Actualizar high score
    const finalScore = Math.floor(score / 10);
    if (finalScore > highScore) {
        highScore = finalScore;
        localStorage.setItem('highScore', highScore);
        highScoreElement.textContent = String(highScore).padStart(5, '0');
    }
}

// Reiniciar juego
function resetGame() {
    dino = new Dinosaur();
    obstacles = [];
    clouds = [];
    score = 0;
    gameSpeed = 3;
    frameCount = 0;
    nextObstacleFrame = 100;
    nextCloudFrame = 50;
    currentScoreElement.textContent = '00000';
    gameOverScreen.classList.add('hidden');
    startScreen.classList.add('hidden');
    isGameRunning = true;
}

// Loop principal del juego
function gameLoop() {
    // Limpiar canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Dibujar fondo y suelo
    drawGround();
    
    if (isGameRunning) {
        frameCount++;
        
        // Crear nubes
        if (frameCount >= nextCloudFrame) {
            clouds.push(new Cloud());
            nextCloudFrame = frameCount + 200 + Math.random() * 100;
        }
        
        // Crear obstáculos
        if (frameCount >= nextObstacleFrame) {
            const obstacleType = Math.random() > 0.3 ? 'cactus' : 'bird';
            obstacles.push(new Obstacle(obstacleType));
            nextObstacleFrame = frameCount + 100 + Math.random() * 100;
        }
        
        // Actualizar y dibujar nubes
        clouds = clouds.filter(cloud => {
            cloud.update();
            cloud.draw();
            return !cloud.isOffScreen();
        });
        
        // Actualizar y dibujar obstáculos
        obstacles = obstacles.filter(obstacle => {
            obstacle.update();
            obstacle.draw();
            
            // Verificar colisión
            if (checkCollision(dino.getHitbox(), obstacle.getHitbox())) {
                gameOver();
            }
            
            return !obstacle.isOffScreen();
        });
        
        // Actualizar dinosaurio
        dino.update();
        updateScore();
    }
    
    // Siempre dibujar el dinosaurio
    dino.draw();
    
    requestAnimationFrame(gameLoop);
}

// Controles del teclado
document.addEventListener('keydown', (e) => {
    if (e.code === 'Space' || e.code === 'ArrowUp') {
        e.preventDefault();
        if (!isGameRunning) {
            resetGame();
        } else {
            dino.jump();
        }
    }
    
    if (e.code === 'ArrowDown') {
        e.preventDefault();
        if (isGameRunning) {
            dino.duck();
        }
    }
});

document.addEventListener('keyup', (e) => {
    if (e.code === 'ArrowDown') {
        dino.stopDuck();
    }
});

// Control táctil y mouse
canvas.addEventListener('click', () => {
    if (!isGameRunning) {
        resetGame();
    } else {
        dino.jump();
    }
});

canvas.addEventListener('touchstart', (e) => {
    e.preventDefault();
    if (!isGameRunning) {
        resetGame();
    } else {
        dino.jump();
    }
});

// Iniciar el loop del juego
gameLoop();
