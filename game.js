const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

const startScreen = document.getElementById('start-screen');
const gameOverScreen = document.getElementById('game-over-screen');
const hud = document.getElementById('hud');
const startBtn = document.getElementById('start-btn');
const restartBtn = document.getElementById('restart-btn');
const scoreVal = document.getElementById('score-val');
const finalScore = document.getElementById('final-score');
const fuelFill = document.getElementById('fuel-fill');

function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

window.addEventListener('resize', resize);
resize();

// Game Constants
const GRAVITY = 0.25;
const THRUST = -0.5;
const MAX_VELOCITY = 8;
const FUEL_DECAY = 0.1;
const FUEL_RECOVER = 20;

// Game State
let gameState = 'START';
let score = 0;
let lastTime = 0;
let kettle;
let asteroids = [];
let teaLeaves = [];
let particles = [];
let spawnTimer = 0;

class Kettle {
    constructor() {
        this.x = 100;
        this.y = canvas.height / 2;
        this.vy = 0;
        this.radius = 25;
        this.fuel = 100;
        this.isThrusting = false;
    }

    update() {
        if (this.isThrusting && this.fuel > 0) {
            this.vy += THRUST;
            this.fuel -= FUEL_DECAY;
            createParticles(this.x - 20, this.y, 'rgba(200, 230, 255, 0.6)');
        }

        this.vy += GRAVITY;
        this.y += this.vy;

        // Keep inside bounds
        if (this.y < this.radius) {
            this.y = this.radius;
            this.vy = 0;
        }
        if (this.y > canvas.height - this.radius) {
            this.y = canvas.height - this.radius;
            this.vy = 0;
        }

        fuelFill.style.width = `${this.fuel}%`;
    }

    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.vy * 0.05);

        // Body
        ctx.fillStyle = '#94a3b8';
        ctx.beginPath();
        ctx.arc(0, 0, this.radius, 0, Math.PI * 2);
        ctx.fill();

        // Spout
        ctx.fillStyle = '#64748b';
        ctx.fillRect(15, -10, 20, 10);

        // Lid
        ctx.fillStyle = '#cbd5e1';
        ctx.beginPath();
        ctx.arc(0, -15, 10, Math.PI, 0);
        ctx.fill();

        ctx.restore();
    }
}

class Asteroid {
    constructor() {
        this.radius = Math.random() * 30 + 20;
        this.x = canvas.width + this.radius;
        this.y = Math.random() * canvas.height;
        this.vx = -(Math.random() * 3 + 2 + score * 0.1);
        this.rotation = 0;
        this.rotationSpeed = Math.random() * 0.05 - 0.025;
    }

    update() {
        this.x += this.vx;
        this.rotation += this.rotationSpeed;
    }

    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);
        ctx.fillStyle = '#475569';
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
            const angle = (i / 8) * Math.PI * 2;
            const dist = this.radius * (0.8 + Math.random() * 0.4);
            const x = Math.cos(angle) * dist;
            const y = Math.sin(angle) * dist;
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.fill();
        ctx.restore();
    }
}

class TeaLeaf {
    constructor() {
        this.radius = 12;
        this.x = canvas.width + this.radius;
        this.y = Math.random() * canvas.height;
        this.vx = -4;
    }

    update() {
        this.x += this.vx;
    }

    draw() {
        ctx.fillStyle = '#4ade80';
        ctx.beginPath();
        ctx.ellipse(this.x, this.y, this.radius, this.radius / 2, Math.PI / 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#4ade80';
        ctx.fill();
        ctx.shadowBlur = 0;
    }
}

class Particle {
    constructor(x, y, color) {
        this.x = x;
        this.y = y;
        this.vx = Math.random() * -2 - 1;
        this.vy = Math.random() * 2 - 1;
        this.size = Math.random() * 5 + 2;
        this.alpha = 1;
        this.color = color;
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;
        this.alpha -= 0.02;
    }

    draw() {
        ctx.globalAlpha = this.alpha;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
    }
}

function createParticles(x, y, color) {
    for (let i = 0; i < 3; i++) {
        particles.push(new Particle(x, y, color));
    }
}

function loop(timestamp) {
    if (!lastTime) lastTime = timestamp;
    const deltaTime = timestamp - lastTime;
    lastTime = timestamp;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (gameState === 'PLAYING') {
        update(deltaTime);
        draw();
    } else if (gameState === 'START' || gameState === 'GAMEOVER') {
        // Draw background stars even on menu
        drawStars();
    }

    requestAnimationFrame(loop);
}

const stars = Array.from({ length: 100 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    size: Math.random() * 2,
    vx: -(Math.random() * 0.5 + 0.1)
}));

function drawStars() {
    ctx.fillStyle = 'white';
    stars.forEach(star => {
        star.x += star.vx;
        if (star.x < 0) star.x = canvas.width;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fill();
    });
}

function update(dt) {
    kettle.update();

    spawnTimer += dt;
    if (spawnTimer > 1500) {
        asteroids.push(new Asteroid());
        if (Math.random() > 0.5) teaLeaves.push(new TeaLeaf());
        spawnTimer = 0;
    }

    // Update obstacles
    asteroids.forEach((ast, index) => {
        ast.update();
        if (ast.x < -ast.radius) asteroids.splice(index, 1);

        // Collision detection
        const dist = Math.hypot(kettle.x - ast.x, kettle.y - ast.y);
        if (dist < kettle.radius + ast.radius * 0.7) {
            gameOver();
        }
    });

    teaLeaves.forEach((leaf, index) => {
        leaf.update();
        if (leaf.x < -leaf.radius) teaLeaves.splice(index, 1);

        const dist = Math.hypot(kettle.x - leaf.x, kettle.y - leaf.y);
        if (dist < kettle.radius + leaf.radius) {
            teaLeaves.splice(index, 1);
            score += 10;
            kettle.fuel = Math.min(100, kettle.fuel + FUEL_RECOVER);
            scoreVal.innerText = score;
        }
    });

    particles.forEach((p, index) => {
        p.update();
        if (p.alpha <= 0) particles.splice(index, 1);
    });
}

function draw() {
    drawStars();
    particles.forEach(p => p.draw());
    teaLeaves.forEach(leaf => leaf.draw());
    asteroids.forEach(ast => ast.draw());
    kettle.draw();
}

function gameOver() {
    gameState = 'GAMEOVER';
    hud.classList.add('hidden');
    gameOverScreen.classList.remove('hidden');
    finalScore.innerText = score;
}

function startGame() {
    gameState = 'PLAYING';
    score = 0;
    scoreVal.innerText = '0';
    kettle = new Kettle();
    asteroids = [];
    teaLeaves = [];
    particles = [];
    startScreen.classList.add('hidden');
    gameOverScreen.classList.add('hidden');
    hud.classList.remove('hidden');
}

// Input Handling
window.addEventListener('keydown', (e) => {
    if (e.code === 'Space') {
        if (gameState === 'PLAYING') kettle.isThrusting = true;
        else if (gameState === 'START' || gameState === 'GAMEOVER') startGame();
    }
});

window.addEventListener('keyup', (e) => {
    if (e.code === 'Space') kettle.isThrusting = false;
});

canvas.addEventListener('mousedown', () => {
    if (gameState === 'PLAYING') kettle.isThrusting = true;
});

window.addEventListener('mouseup', () => {
    if (kettle) kettle.isThrusting = false;
});

startBtn.addEventListener('click', startGame);
restartBtn.addEventListener('click', startGame);

requestAnimationFrame(loop);
