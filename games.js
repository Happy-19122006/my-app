// Individual Game Implementations

// Snake Game - Fixed Version
class SnakeGame {
    constructor() {
        this.canvas = document.getElementById('snakeCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.gridSize = 20;
        this.tileCount = this.canvas.width / this.gridSize;
        
        this.snake = [{x: 10, y: 10}];
        this.food = {};
        this.dx = 0;
        this.dy = 0;
        this.score = 0;
        this.gameRunning = true;
        this.gameSpeed = 150;
        
        this.generateFood();
        this.setupControls();
        this.gameLoop();
    }

    setupControls() {
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft' && this.dx !== 1) {
                this.dx = -1;
                this.dy = 0;
            } else if (e.key === 'ArrowUp' && this.dy !== 1) {
                this.dx = 0;
                this.dy = -1;
            } else if (e.key === 'ArrowRight' && this.dx !== -1) {
                this.dx = 1;
                this.dy = 0;
            } else if (e.key === 'ArrowDown' && this.dy !== -1) {
                this.dx = 0;
                this.dy = 1;
            }
        });
    }

    generateFood() {
        this.food = {
            x: Math.floor(Math.random() * this.tileCount),
            y: Math.floor(Math.random() * this.tileCount)
        };
        
        // Make sure food doesn't spawn on snake
        for (let segment of this.snake) {
            if (segment.x === this.food.x && segment.y === this.food.y) {
                this.generateFood();
                return;
            }
        }
    }

    drawGame() {
        // Clear canvas with gradient background
        const gradient = this.ctx.createLinearGradient(0, 0, this.canvas.width, this.canvas.height);
        gradient.addColorStop(0, '#1a1a2e');
        gradient.addColorStop(1, '#16213e');
        this.ctx.fillStyle = gradient;
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        // Draw grid lines
        this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
        this.ctx.lineWidth = 1;
        for (let i = 0; i <= this.tileCount; i++) {
            this.ctx.beginPath();
            this.ctx.moveTo(i * this.gridSize, 0);
            this.ctx.lineTo(i * this.gridSize, this.canvas.height);
            this.ctx.moveTo(0, i * this.gridSize);
            this.ctx.lineTo(this.canvas.width, i * this.gridSize);
            this.ctx.stroke();
        }

        // Draw snake with gradient
        this.snake.forEach((segment, index) => {
            const x = segment.x * this.gridSize;
            const y = segment.y * this.gridSize;
            const size = this.gridSize - 2;
            
            if (index === 0) {
                // Head with gradient
                const headGradient = this.ctx.createRadialGradient(
                    x + size/2, y + size/2, 0,
                    x + size/2, y + size/2, size/2
                );
                headGradient.addColorStop(0, '#00ff00');
                headGradient.addColorStop(1, '#008800');
                this.ctx.fillStyle = headGradient;
            } else {
                // Body with different shades
                const intensity = Math.max(0.3, 1 - (index * 0.1));
                this.ctx.fillStyle = `rgba(0, 255, 0, ${intensity})`;
            }
            
            this.ctx.fillRect(x, y, size, size);
            
            // Add border
            this.ctx.strokeStyle = 'rgba(0, 255, 0, 0.5)';
            this.ctx.lineWidth = 1;
            this.ctx.strokeRect(x, y, size, size);
        });

        // Draw food with pulsing effect
        const time = Date.now() * 0.01;
        const pulse = Math.sin(time) * 0.2 + 0.8;
        const foodX = this.food.x * this.gridSize + this.gridSize/2;
        const foodY = this.food.y * this.gridSize + this.gridSize/2;
        const foodRadius = (this.gridSize/2 - 2) * pulse;
        
        this.ctx.fillStyle = '#ff0000';
        this.ctx.beginPath();
        this.ctx.arc(foodX, foodY, foodRadius, 0, Math.PI * 2);
        this.ctx.fill();
        
        // Add glow effect
        this.ctx.shadowColor = '#ff0000';
        this.ctx.shadowBlur = 10;
        this.ctx.beginPath();
        this.ctx.arc(foodX, foodY, foodRadius * 0.7, 0, Math.PI * 2);
        this.ctx.fill();
        this.ctx.shadowBlur = 0;
    }

    update() {
        if (!this.gameRunning) return;
        
        const head = {x: this.snake[0].x + this.dx, y: this.snake[0].y + this.dy};

        // Check wall collision
        if (head.x < 0 || head.x >= this.tileCount || head.y < 0 || head.y >= this.tileCount) {
            this.gameOver();
            return;
        }

        // Check self collision
        for (let segment of this.snake) {
            if (head.x === segment.x && head.y === segment.y) {
                this.gameOver();
                return;
            }
        }

        this.snake.unshift(head);

        // Check food collision
        if (head.x === this.food.x && head.y === this.food.y) {
            this.score += 10;
            document.getElementById('snakeScore').textContent = this.score;
            this.generateFood();
            // Increase speed slightly
            this.gameSpeed = Math.max(80, this.gameSpeed - 2);
        } else {
            this.snake.pop();
        }
    }

    gameOver() {
        alert(`Game Over! Final Score: ${this.score}`);
        this.reset();
    }

    reset() {
        this.snake = [{x: 10, y: 10}];
        this.dx = 0;
        this.dy = 0;
        this.score = 0;
        this.gameRunning = true;
        this.gameSpeed = 150;
        document.getElementById('snakeScore').textContent = this.score;
        this.generateFood();
    }

    gameLoop() {
        this.update();
        this.drawGame();
        setTimeout(() => this.gameLoop(), this.gameSpeed);
    }
}

// Tic Tac Toe Game
class TicTacToeGame {
    constructor() {
        this.board = Array(9).fill('');
        this.currentPlayer = 'X';
        this.gameActive = true;
        
        this.setupBoard();
    }

    setupBoard() {
        const cells = document.querySelectorAll('.tictactoe-cell');
        cells.forEach((cell, index) => {
            cell.addEventListener('click', () => this.makeMove(index));
        });
    }

    makeMove(index) {
        if (this.board[index] !== '' || !this.gameActive) return;

        this.board[index] = this.currentPlayer;
        this.updateDisplay();
        
        if (this.checkWinner()) {
            document.getElementById('gameStatus').textContent = `Player ${this.currentPlayer} wins!`;
            this.gameActive = false;
            return;
        }
        
        if (this.board.every(cell => cell !== '')) {
            document.getElementById('gameStatus').textContent = "It's a tie!";
            this.gameActive = false;
            return;
        }
        
        this.currentPlayer = this.currentPlayer === 'X' ? 'O' : 'X';
        
        if (this.currentPlayer === 'O') {
            setTimeout(() => this.computerMove(), 500);
        }
    }

    computerMove() {
        if (!this.gameActive) return;
        
        let move = -1;
        
        // Try to win
        move = this.getWinningMove('O');
        
        // Block player from winning
        if (move === -1) {
            move = this.getWinningMove('X');
        }
        
        // Take center if available
        if (move === -1 && this.board[4] === '') {
            move = 4;
        }
        
        // Take corners
        if (move === -1) {
            const corners = [0, 2, 6, 8];
            const availableCorners = corners.filter(i => this.board[i] === '');
            if (availableCorners.length > 0) {
                move = availableCorners[Math.floor(Math.random() * availableCorners.length)];
            }
        }
        
        // Take edges
        if (move === -1) {
            const edges = [1, 3, 5, 7];
            const availableEdges = edges.filter(i => this.board[i] === '');
            if (availableEdges.length > 0) {
                move = availableEdges[Math.floor(Math.random() * availableEdges.length)];
            }
        }
        
        if (move !== -1) {
            this.makeMove(move);
        }
    }

    getWinningMove(player) {
        for (let i = 0; i < 9; i++) {
            if (this.board[i] === '') {
                this.board[i] = player;
                if (this.checkWinner()) {
                    this.board[i] = '';
                    return i;
                }
                this.board[i] = '';
            }
        }
        return null;
    }

    checkWinner() {
        const winPatterns = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
            [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
            [0, 4, 8], [2, 4, 6] // Diagonals
        ];
        
        return winPatterns.some(pattern => {
            const [a, b, c] = pattern;
            return this.board[a] && this.board[a] === this.board[b] && this.board[a] === this.board[c];
        });
    }

    updateDisplay() {
        const cells = document.querySelectorAll('.tictactoe-cell');
        cells.forEach((cell, index) => {
            cell.textContent = this.board[index];
            cell.style.color = this.board[index] === 'X' ? '#667eea' : '#e74c3c';
        });
    }
}

// Memory Game
class MemoryGame {
    constructor() {
        this.cards = [];
        this.flippedCards = [];
        this.matches = 0;
        this.moves = 0;
        this.cardValues = ['🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼'];
        
        this.initGame();
    }

    initGame() {
        // Create pairs
        const pairs = [...this.cardValues, ...this.cardValues];
        this.cards = this.shuffleArray(pairs).map((value, index) => ({
            value,
            index,
            isFlipped: false,
            isMatched: false
        }));
        
        this.renderBoard();
    }

    shuffleArray(array) {
        const shuffled = [...array];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
    }

    renderBoard() {
        const board = document.getElementById('memoryBoard');
        board.innerHTML = '';
        
        this.cards.forEach((card, index) => {
            const cardElement = document.createElement('div');
            cardElement.className = 'memory-card';
            cardElement.style.cssText = `
                width: 80px;
                height: 80px;
                background: #667eea;
                border-radius: 10px;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 2rem;
                cursor: pointer;
                transition: transform 0.3s ease;
            `;
            cardElement.textContent = card.isFlipped ? card.value : '?';
            cardElement.addEventListener('click', () => this.flipCard(index));
            board.appendChild(cardElement);
        });
    }

    flipCard(index) {
        const card = this.cards[index];
        
        if (card.isFlipped || card.isMatched || this.flippedCards.length >= 2) {
            return;
        }
        
        card.isFlipped = true;
        this.flippedCards.push(index);
        
        this.renderBoard();
        
        if (this.flippedCards.length === 2) {
            this.moves++;
            document.getElementById('memoryMoves').textContent = this.moves;
            
            setTimeout(() => {
                this.checkMatch();
            }, 1000);
        }
    }

    checkMatch() {
        const [index1, index2] = this.flippedCards;
        const card1 = this.cards[index1];
        const card2 = this.cards[index2];
        
        if (card1.value === card2.value) {
            card1.isMatched = true;
            card2.isMatched = true;
            this.matches++;
            document.getElementById('memoryMatches').textContent = this.matches;
            
            if (this.matches === this.cardValues.length) {
                setTimeout(() => {
                    alert(`Congratulations! You completed the game in ${this.moves} moves!`);
                }, 500);
            }
        } else {
            card1.isFlipped = false;
            card2.isFlipped = false;
        }
        
        this.flippedCards = [];
        this.renderBoard();
    }
}

// Pong Game
class PongGame {
    constructor() {
        this.canvas = document.getElementById('pongCanvas');
        this.ctx = this.canvas.getContext('2d');
        
        this.ball = {
            x: this.canvas.width / 2,
            y: this.canvas.height / 2,
            dx: 4,
            dy: 4,
            radius: 10,
            speed: 4
        };
        
        this.playerPaddle = {
            x: 10,
            y: this.canvas.height / 2 - 50,
            width: 10,
            height: 100,
            speed: 5
        };
        
        this.computerPaddle = {
            x: this.canvas.width - 20,
            y: this.canvas.height / 2 - 50,
            width: 10,
            height: 100,
            speed: 3
        };
        
        this.playerScore = 0;
        this.computerScore = 0;
        
        this.keys = {};
        this.setupControls();
        this.gameLoop();
    }

    setupControls() {
        document.addEventListener('keydown', (e) => {
            this.keys[e.key.toLowerCase()] = true;
        });
        
        document.addEventListener('keyup', (e) => {
            this.keys[e.key.toLowerCase()] = false;
        });
    }

    update() {
        // Move player paddle
        if (this.keys['w'] && this.playerPaddle.y > 0) {
            this.playerPaddle.y -= this.playerPaddle.speed;
        }
        if (this.keys['s'] && this.playerPaddle.y < this.canvas.height - this.playerPaddle.height) {
            this.playerPaddle.y += this.playerPaddle.speed;
        }
        
        // Advanced AI for computer paddle
        this.updateComputerAI();
        
        // Keep computer paddle in bounds
        if (this.computerPaddle.y < 0) this.computerPaddle.y = 0;
        if (this.computerPaddle.y > this.canvas.height - this.computerPaddle.height) {
            this.computerPaddle.y = this.canvas.height - this.computerPaddle.height;
        }
        
        // Move ball
        this.ball.x += this.ball.dx;
        this.ball.y += this.ball.dy;
        
        // Ball collision with top/bottom walls
        if (this.ball.y <= this.ball.radius || this.ball.y >= this.canvas.height - this.ball.radius) {
            this.ball.dy = -this.ball.dy;
        }
        
        // Ball collision with paddles
        if (this.ball.x <= this.playerPaddle.x + this.playerPaddle.width &&
            this.ball.y >= this.playerPaddle.y &&
            this.ball.y <= this.playerPaddle.y + this.playerPaddle.height &&
            this.ball.dx < 0) {
            this.ball.dx = -this.ball.dx;
            // Add some spin based on where ball hits paddle
            const hitPos = (this.ball.y - this.playerPaddle.y) / this.playerPaddle.height;
            this.ball.dy = (hitPos - 0.5) * 8;
        }
        
        if (this.ball.x >= this.computerPaddle.x - this.ball.radius &&
            this.ball.y >= this.computerPaddle.y &&
            this.ball.y <= this.computerPaddle.y + this.computerPaddle.height &&
            this.ball.dx > 0) {
            this.ball.dx = -this.ball.dx;
            // Add some spin based on where ball hits paddle
            const hitPos = (this.ball.y - this.computerPaddle.y) / this.computerPaddle.height;
            this.ball.dy = (hitPos - 0.5) * 8;
        }
        
        // Scoring
        if (this.ball.x < 0) {
            this.computerScore++;
            document.getElementById('pongComputerScore').textContent = this.computerScore;
            this.resetBall();
        }
        
        if (this.ball.x > this.canvas.width) {
            this.playerScore++;
            document.getElementById('pongPlayerScore').textContent = this.playerScore;
            this.resetBall();
        }
    }

    updateComputerAI() {
        // Predict where the ball will be when it reaches the computer paddle
        const ballSpeed = Math.abs(this.ball.dx);
        const distanceToPaddle = this.computerPaddle.x - this.ball.x;
        const timeToReach = distanceToPaddle / ballSpeed;
        
        // Calculate predicted ball position
        const predictedY = this.ball.y + (this.ball.dy * timeToReach);
        const paddleCenter = this.computerPaddle.y + this.computerPaddle.height / 2;
        
        // Add some difficulty variation
        const difficulty = 0.8; // 0.8 = 80% accuracy
        const error = (Math.random() - 0.5) * 50 * (1 - difficulty);
        const targetY = predictedY + error;
        
        // Move towards predicted position
        if (targetY < paddleCenter - 10) {
            this.computerPaddle.y -= this.computerPaddle.speed;
        } else if (targetY > paddleCenter + 10) {
            this.computerPaddle.y += this.computerPaddle.speed;
        }
    }

    resetBall() {
        this.ball.x = this.canvas.width / 2;
        this.ball.y = this.canvas.height / 2;
        this.ball.dx = (Math.random() > 0.5 ? 1 : -1) * 4;
        this.ball.dy = (Math.random() > 0.5 ? 1 : -1) * 4;
    }

    draw() {
        // Clear canvas
        this.ctx.fillStyle = 'black';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Draw paddles
        this.ctx.fillStyle = 'white';
        this.ctx.fillRect(this.playerPaddle.x, this.playerPaddle.y, this.playerPaddle.width, this.playerPaddle.height);
        this.ctx.fillRect(this.computerPaddle.x, this.computerPaddle.y, this.computerPaddle.width, this.computerPaddle.height);
        
        // Draw ball
        this.ctx.beginPath();
        this.ctx.arc(this.ball.x, this.ball.y, this.ball.radius, 0, Math.PI * 2);
        this.ctx.fill();
        
        // Draw center line
        this.ctx.setLineDash([5, 5]);
        this.ctx.beginPath();
        this.ctx.moveTo(this.canvas.width / 2, 0);
        this.ctx.lineTo(this.canvas.width / 2, this.canvas.height);
        this.ctx.stroke();
        this.ctx.setLineDash([]);
    }

    gameLoop() {
        this.update();
        this.draw();
        requestAnimationFrame(() => this.gameLoop());
    }
}

// Breakout Game
class BreakoutGame {
    constructor() {
        this.canvas = document.getElementById('breakoutCanvas');
        this.ctx = this.canvas.getContext('2d');
        
        this.paddle = {
            x: this.canvas.width / 2 - 50,
            y: this.canvas.height - 20,
            width: 100,
            height: 15,
            speed: 5
        };
        
        this.ball = {
            x: this.canvas.width / 2,
            y: this.canvas.height / 2,
            dx: 3,
            dy: -3,
            radius: 8
        };
        
        this.bricks = [];
        this.score = 0;
        this.lives = 3;
        
        this.initBricks();
        this.setupControls();
        this.gameLoop();
    }

    initBricks() {
        const brickWidth = 75;
        const brickHeight = 20;
        const brickPadding = 5;
        const brickOffsetTop = 60;
        const brickOffsetLeft = 30;
        
        for (let c = 0; c < 8; c++) {
            for (let r = 0; r < 6; r++) {
                this.bricks.push({
                    x: c * (brickWidth + brickPadding) + brickOffsetLeft,
                    y: r * (brickHeight + brickPadding) + brickOffsetTop,
                    width: brickWidth,
                    height: brickHeight,
                    visible: true
                });
            }
        }
    }

    setupControls() {
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft' && this.paddle.x > 0) {
                this.paddle.x -= this.paddle.speed;
            }
            if (e.key === 'ArrowRight' && this.paddle.x < this.canvas.width - this.paddle.width) {
                this.paddle.x += this.paddle.speed;
            }
        });
    }

    update() {
        // AI-controlled paddle movement
        this.updatePaddleAI();
        
        // Move ball
        this.ball.x += this.ball.dx;
        this.ball.y += this.ball.dy;
        
        // Ball collision with walls
        if (this.ball.x <= this.ball.radius || this.ball.x >= this.canvas.width - this.ball.radius) {
            this.ball.dx = -this.ball.dx;
        }
        
        if (this.ball.y <= this.ball.radius) {
            this.ball.dy = -this.ball.dy;
        }
        
        // Ball collision with paddle
        if (this.ball.y >= this.paddle.y - this.ball.radius &&
            this.ball.x >= this.paddle.x &&
            this.ball.x <= this.paddle.x + this.paddle.width) {
            this.ball.dy = -this.ball.dy;
        }
        
        // Ball collision with bricks
        this.bricks.forEach(brick => {
            if (brick.visible &&
                this.ball.x >= brick.x &&
                this.ball.x <= brick.x + brick.width &&
                this.ball.y >= brick.y &&
                this.ball.y <= brick.y + brick.height) {
                brick.visible = false;
                this.ball.dy = -this.ball.dy;
                this.score += 10;
                document.getElementById('breakoutScore').textContent = this.score;
            }
        });
        
        // Ball out of bounds
        if (this.ball.y > this.canvas.height) {
            this.lives--;
            document.getElementById('breakoutLives').textContent = this.lives;
            
            if (this.lives <= 0) {
                alert(`Game Over! Final Score: ${this.score}`);
                this.reset();
            } else {
                this.resetBall();
            }
        }
        
        // Check win condition
        if (this.bricks.every(brick => !brick.visible)) {
            alert(`Congratulations! You won with a score of ${this.score}!`);
            this.reset();
        }
    }

    updatePaddleAI() {
        // AI follows the ball horizontally with some prediction
        const paddleCenter = this.paddle.x + this.paddle.width / 2;
        const ballX = this.ball.x;
        
        // Add some randomness to make it more challenging
        const error = (Math.random() - 0.5) * 20;
        const targetX = ballX + error;
        
        if (targetX < paddleCenter - 10 && this.paddle.x > 0) {
            this.paddle.x -= this.paddle.speed;
        } else if (targetX > paddleCenter + 10 && this.paddle.x < this.canvas.width - this.paddle.width) {
            this.paddle.x += this.paddle.speed;
        }
    }

    resetBall() {
        this.ball.x = this.canvas.width / 2;
        this.ball.y = this.canvas.height / 2;
        this.ball.dx = 3;
        this.ball.dy = -3;
    }

    reset() {
        this.score = 0;
        this.lives = 3;
        document.getElementById('breakoutScore').textContent = this.score;
        document.getElementById('breakoutLives').textContent = this.lives;
        this.bricks.forEach(brick => brick.visible = true);
        this.resetBall();
    }

    draw() {
        // Clear canvas with gradient background
        const gradient = this.ctx.createLinearGradient(0, 0, 0, this.canvas.height);
        gradient.addColorStop(0, '#0f0f23');
        gradient.addColorStop(1, '#1a1a2e');
        this.ctx.fillStyle = gradient;
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Draw paddle with gradient
        const paddleGradient = this.ctx.createLinearGradient(this.paddle.x, 0, this.paddle.x + this.paddle.width, 0);
        paddleGradient.addColorStop(0, '#4a90e2');
        paddleGradient.addColorStop(1, '#357abd');
        this.ctx.fillStyle = paddleGradient;
        this.ctx.fillRect(this.paddle.x, this.paddle.y, this.paddle.width, this.paddle.height);
        
        // Draw paddle border
        this.ctx.strokeStyle = '#ffffff';
        this.ctx.lineWidth = 2;
        this.ctx.strokeRect(this.paddle.x, this.paddle.y, this.paddle.width, this.paddle.height);
        
        // Draw ball with glow effect
        this.ctx.shadowColor = '#ffffff';
        this.ctx.shadowBlur = 15;
        this.ctx.fillStyle = '#ffffff';
        this.ctx.beginPath();
        this.ctx.arc(this.ball.x, this.ball.y, this.ball.radius, 0, Math.PI * 2);
        this.ctx.fill();
        this.ctx.shadowBlur = 0;
        
        // Draw bricks with different colors
        this.bricks.forEach(brick => {
            if (brick.visible) {
                // Color based on row
                const row = Math.floor((brick.y - 60) / 25);
                const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57', '#ff9ff3'];
                this.ctx.fillStyle = colors[row % colors.length];
                this.ctx.fillRect(brick.x, brick.y, brick.width, brick.height);
                
                // Add border
                this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
                this.ctx.lineWidth = 1;
                this.ctx.strokeRect(brick.x, brick.y, brick.width, brick.height);
                
                // Add inner highlight
                this.ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
                this.ctx.fillRect(brick.x + 2, brick.y + 2, brick.width - 4, 3);
            }
        });
    }

    gameLoop() {
        this.update();
        this.draw();
        requestAnimationFrame(() => this.gameLoop());
    }
}

// Tetris Game - Enhanced Version
class TetrisGame {
    constructor() {
        this.canvas = document.getElementById('tetrisCanvas');
        this.ctx = this.canvas.getContext('2d');
        
        this.boardWidth = 10;
        this.boardHeight = 20;
        this.blockSize = 30;
        
        this.board = Array(this.boardHeight).fill().map(() => Array(this.boardWidth).fill(0));
        
        this.pieces = [
            { shape: [[1,1,1,1]], color: '#00f0f0' }, // I-piece
            { shape: [[1,1],[1,1]], color: '#f0f000' }, // O-piece
            { shape: [[0,1,0],[1,1,1]], color: '#a000f0' }, // T-piece
            { shape: [[0,1,1],[1,1,0]], color: '#00f000' }, // S-piece
            { shape: [[1,1,0],[0,1,1]], color: '#f00000' }, // Z-piece
            { shape: [[1,0,0],[1,1,1]], color: '#f0a000' }, // L-piece
            { shape: [[0,0,1],[1,1,1]], color: '#0000f0' }  // J-piece
        ];
        
        this.currentPiece = this.getRandomPiece();
        this.currentX = Math.floor(this.boardWidth / 2);
        this.currentY = 0;
        this.score = 0;
        this.lines = 0;
        this.level = 1;
        this.dropTime = 0;
        this.dropInterval = 1000;
        this.lastTime = 0;
        this.gameRunning = true;
        
        this.setupControls();
        this.gameLoop();
    }

    getRandomPiece() {
        const piece = this.pieces[Math.floor(Math.random() * this.pieces.length)];
        return {
            shape: piece.shape,
            color: piece.color
        };
    }

    setupControls() {
        document.addEventListener('keydown', (e) => {
            switch(e.key) {
                case 'ArrowLeft':
                    this.movePiece(-1, 0);
                    break;
                case 'ArrowRight':
                    this.movePiece(1, 0);
                    break;
                case 'ArrowDown':
                    this.movePiece(0, 1);
                    break;
                case 'ArrowUp':
                    this.rotatePiece();
                    break;
            }
        });
    }

    movePiece(dx, dy) {
        if (this.isValidMove(this.currentPiece.shape, this.currentX + dx, this.currentY + dy)) {
            this.currentX += dx;
            this.currentY += dy;
        } else if (dy > 0) {
            this.placePiece();
        }
    }

    rotatePiece() {
        const rotated = this.rotateMatrix(this.currentPiece.shape);
        if (this.isValidMove(rotated, this.currentX, this.currentY)) {
            this.currentPiece.shape = rotated;
        }
    }

    rotateMatrix(matrix) {
        const rows = matrix.length;
        const cols = matrix[0].length;
        const rotated = Array(cols).fill().map(() => Array(rows).fill(0));
        
        for (let i = 0; i < rows; i++) {
            for (let j = 0; j < cols; j++) {
                rotated[j][rows - 1 - i] = matrix[i][j];
            }
        }
        
        return rotated;
    }

    isValidMove(shape, x, y) {
        for (let row = 0; row < shape.length; row++) {
            for (let col = 0; col < shape[row].length; col++) {
                if (shape[row][col]) {
                    const newX = x + col;
                    const newY = y + row;
                    
                    if (newX < 0 || newX >= this.boardWidth || 
                        newY >= this.boardHeight || 
                        (newY >= 0 && this.board[newY][newX])) {
                        return false;
                    }
                }
            }
        }
        return true;
    }

    placePiece() {
        for (let row = 0; row < this.currentPiece.shape.length; row++) {
            for (let col = 0; col < this.currentPiece.shape[row].length; col++) {
                if (this.currentPiece.shape[row][col]) {
                    const x = this.currentX + col;
                    const y = this.currentY + row;
                    
                    if (y >= 0) {
                        this.board[y][x] = this.currentPiece.color;
                    }
                }
            }
        }
        
        this.clearLines();
        this.currentPiece = this.getRandomPiece();
        this.currentX = Math.floor(this.boardWidth / 2);
        this.currentY = 0;
        
        if (!this.isValidMove(this.currentPiece.shape, this.currentX, this.currentY)) {
            alert(`Game Over! Final Score: ${this.score}`);
            this.reset();
        }
    }

    clearLines() {
        let linesCleared = 0;
        
        for (let y = this.boardHeight - 1; y >= 0; y--) {
            if (this.board[y].every(cell => cell !== 0)) {
                this.board.splice(y, 1);
                this.board.unshift(Array(this.boardWidth).fill(0));
                linesCleared++;
                y++; // Check the same line again
            }
        }
        
        if (linesCleared > 0) {
            this.lines += linesCleared;
            this.score += linesCleared * 100 * linesCleared;
            document.getElementById('tetrisScore').textContent = this.score;
            document.getElementById('tetrisLines').textContent = this.lines;
        }
    }

    reset() {
        this.board = Array(this.boardHeight).fill().map(() => Array(this.boardWidth).fill(0));
        this.score = 0;
        this.lines = 0;
        document.getElementById('tetrisScore').textContent = this.score;
        document.getElementById('tetrisLines').textContent = this.lines;
        this.currentPiece = this.getRandomPiece();
        this.currentX = Math.floor(this.boardWidth / 2);
        this.currentY = 0;
    }

    draw() {
        // Clear canvas
        this.ctx.fillStyle = 'black';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Draw board
        for (let y = 0; y < this.boardHeight; y++) {
            for (let x = 0; x < this.boardWidth; x++) {
                if (this.board[y][x]) {
                    this.ctx.fillStyle = this.board[y][x];
                    this.ctx.fillRect(x * this.blockSize, y * this.blockSize, this.blockSize, this.blockSize);
                    this.ctx.strokeStyle = 'white';
                    this.ctx.strokeRect(x * this.blockSize, y * this.blockSize, this.blockSize, this.blockSize);
                }
            }
        }
        
        // Draw current piece
        if (this.currentPiece) {
            this.ctx.fillStyle = this.currentPiece.color;
            for (let row = 0; row < this.currentPiece.shape.length; row++) {
                for (let col = 0; col < this.currentPiece.shape[row].length; col++) {
                    if (this.currentPiece.shape[row][col]) {
                        const x = (this.currentX + col) * this.blockSize;
                        const y = (this.currentY + row) * this.blockSize;
                        this.ctx.fillRect(x, y, this.blockSize, this.blockSize);
                        this.ctx.strokeStyle = 'white';
                        this.ctx.strokeRect(x, y, this.blockSize, this.blockSize);
                    }
                }
            }
        }
    }

    gameLoop(currentTime = 0) {
        if (!this.gameRunning) return;
        
        const deltaTime = currentTime - this.lastTime;
        this.lastTime = currentTime;
        
        this.dropTime += deltaTime;
        
        if (this.dropTime >= this.dropInterval) {
            this.movePiece(0, 1);
            this.dropTime = 0;
        }
        
        this.draw();
        requestAnimationFrame((time) => this.gameLoop(time));
    }
}

// Ludo Game - Ludo King Inspired Professional Version
class LudoGame {
    constructor() {
        this.canvas = document.getElementById('ludoCanvas');
        this.ctx = this.canvas.getContext('2d');
        
        this.boardSize = 600;
        this.cellSize = this.boardSize / 15;
        
        this.players = [
            { 
                id: 1,
                color: '#ff4757', 
                name: 'Player 1',
                tokens: [
                    {id: 1, position: -1, onBoard: false, inSafeZone: false, atHome: true, x: 0, y: 0},
                    {id: 2, position: -1, onBoard: false, inSafeZone: false, atHome: true, x: 0, y: 0},
                    {id: 3, position: -1, onBoard: false, inSafeZone: false, atHome: true, x: 0, y: 0},
                    {id: 4, position: -1, onBoard: false, inSafeZone: false, atHome: true, x: 0, y: 0}
                ],
                startPosition: 0,
                homePath: [51, 52, 53, 54, 55, 56],
                homeArea: {x: 1, y: 1, width: 6, height: 6}
            },
            { 
                id: 2,
                color: '#2ed573', 
                name: 'Player 2',
                tokens: [
                    {id: 1, position: -1, onBoard: false, inSafeZone: false, atHome: true, x: 0, y: 0},
                    {id: 2, position: -1, onBoard: false, inSafeZone: false, atHome: true, x: 0, y: 0},
                    {id: 3, position: -1, onBoard: false, inSafeZone: false, atHome: true, x: 0, y: 0},
                    {id: 4, position: -1, onBoard: false, inSafeZone: false, atHome: true, x: 0, y: 0}
                ],
                startPosition: 13,
                homePath: [57, 58, 59, 60, 61, 62],
                homeArea: {x: 8, y: 1, width: 6, height: 6}
            },
            { 
                id: 3,
                color: '#3742fa', 
                name: 'Player 3',
                tokens: [
                    {id: 1, position: -1, onBoard: false, inSafeZone: false, atHome: true, x: 0, y: 0},
                    {id: 2, position: -1, onBoard: false, inSafeZone: false, atHome: true, x: 0, y: 0},
                    {id: 3, position: -1, onBoard: false, inSafeZone: false, atHome: true, x: 0, y: 0},
                    {id: 4, position: -1, onBoard: false, inSafeZone: false, atHome: true, x: 0, y: 0}
                ],
                startPosition: 26,
                homePath: [63, 64, 65, 66, 67, 68],
                homeArea: {x: 8, y: 8, width: 6, height: 6}
            },
            { 
                id: 4,
                color: '#ffa502', 
                name: 'Player 4',
                tokens: [
                    {id: 1, position: -1, onBoard: false, inSafeZone: false, atHome: true, x: 0, y: 0},
                    {id: 2, position: -1, onBoard: false, inSafeZone: false, atHome: true, x: 0, y: 0},
                    {id: 3, position: -1, onBoard: false, inSafeZone: false, atHome: true, x: 0, y: 0},
                    {id: 4, position: -1, onBoard: false, inSafeZone: false, atHome: true, x: 0, y: 0}
                ],
                startPosition: 39,
                homePath: [69, 70, 71, 72, 73, 74],
                homeArea: {x: 1, y: 8, width: 6, height: 6}
            }
        ];
        
        this.currentPlayer = 0;
        this.diceValue = 1;
        this.gameStarted = false;
        this.selectedToken = null;
        this.animations = [];
        this.gameOver = false;
        this.winner = null;
        this.consecutiveSixes = 0;
        this.maxConsecutiveSixes = 3;
        
        // Board path for tokens (52 positions around the board)
        this.boardPath = this.generateBoardPath();
        
        this.setupBoard();
        this.draw();
        this.setupControls();
    }

    generateBoardPath() {
        // Create the 52-position path around the board
        const path = [];
        
        // Top row (left to right)
        for (let i = 0; i < 13; i++) {
            path.push({x: i, y: 0});
        }
        
        // Right column (top to bottom)
        for (let i = 1; i < 7; i++) {
            path.push({x: 13, y: i});
        }
        
        // Bottom row (right to left)
        for (let i = 12; i >= 0; i--) {
            path.push({x: i, y: 6});
        }
        
        // Left column (bottom to top)
        for (let i = 5; i >= 1; i--) {
            path.push({x: 0, y: i});
        }
        
        // Continue the path for the remaining positions
        for (let i = 1; i < 13; i++) {
            path.push({x: i, y: 7});
        }
        
        for (let i = 6; i >= 1; i--) {
            path.push({x: 13, y: i + 7});
        }
        
        for (let i = 12; i >= 0; i--) {
            path.push({x: i, y: 14});
        }
        
        for (let i = 13; i >= 1; i--) {
            path.push({x: 0, y: i});
        }
        
        return path;
    }

    setupBoard() {
        const board = document.getElementById('ludoBoard');
        board.innerHTML = `
            <div class="ludo-game-container">
                <div class="ludo-header">
                    <h2>🎲 Ludo King</h2>
                    <div class="current-player">Current Player: <span id="currentPlayerName">Player 1</span></div>
                </div>
                
                <div class="ludo-board-container">
                    <canvas id="ludoCanvas" width="600" height="600"></canvas>
                </div>
                
                <div class="ludo-controls">
                    <div class="dice-container">
                        <div class="dice" id="ludoDice">🎲</div>
                        <div class="dice-result" id="ludoDiceResult">Roll Dice</div>
                    </div>
                    
                    <button class="roll-dice-btn" id="rollLudoDice">🎲 Roll Dice</button>
                    <button class="new-game-btn" id="newLudoGame">🔄 New Game</button>
                </div>
                
                <div class="ludo-scores">
                    <div class="player-score" style="color: #ff4757;">
                        <span>Player 1: </span>
                        <span id="ludoPlayer1Score">0</span>
                    </div>
                    <div class="player-score" style="color: #2ed573;">
                        <span>Player 2: </span>
                        <span id="ludoPlayer2Score">0</span>
                    </div>
                    <div class="player-score" style="color: #3742fa;">
                        <span>Player 3: </span>
                        <span id="ludoPlayer3Score">0</span>
                    </div>
                    <div class="player-score" style="color: #ffa502;">
                        <span>Player 4: </span>
                        <span id="ludoPlayer4Score">0</span>
                    </div>
                </div>
            </div>
        `;
    }

    draw() {
        if (!this.canvas) return;
        
        // Clear canvas
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Draw board background
        this.drawBoard();
        
        // Draw home areas
        this.drawHomeAreas();
        
        // Draw tokens
        this.drawTokens();
        
        // Draw center triangle
        this.drawCenterTriangle();
    }

    drawBoard() {
        // Board background
        this.ctx.fillStyle = '#f8f9fa';
        this.ctx.fillRect(0, 0, this.boardSize, this.boardSize);
        
        // Draw grid
        this.ctx.strokeStyle = '#dee2e6';
        this.ctx.lineWidth = 1;
        
        for (let i = 0; i <= 15; i++) {
            this.ctx.beginPath();
            this.ctx.moveTo(i * this.cellSize, 0);
            this.ctx.lineTo(i * this.cellSize, this.boardSize);
            this.ctx.moveTo(0, i * this.cellSize);
            this.ctx.lineTo(this.boardSize, i * this.cellSize);
            this.ctx.stroke();
        }
        
        // Draw main path
        this.ctx.fillStyle = '#ffffff';
        this.ctx.fillRect(this.cellSize, 0, this.cellSize * 13, this.cellSize);
        this.ctx.fillRect(this.cellSize * 13, this.cellSize, this.cellSize, this.cellSize * 6);
        this.ctx.fillRect(0, this.cellSize * 6, this.cellSize * 13, this.cellSize);
        this.ctx.fillRect(0, this.cellSize, this.cellSize, this.cellSize * 6);
        
        // Draw center area
        this.ctx.fillStyle = '#e9ecef';
        this.ctx.fillRect(this.cellSize * 7, this.cellSize * 7, this.cellSize, this.cellSize);
    }

    drawHomeAreas() {
        const homeColors = ['#ff4757', '#2ed573', '#3742fa', '#ffa502'];
        
        this.players.forEach((player, index) => {
            const area = player.homeArea;
            this.ctx.fillStyle = homeColors[index];
            this.ctx.fillRect(
                area.x * this.cellSize, 
                area.y * this.cellSize, 
                area.width * this.cellSize, 
                area.height * this.cellSize
            );
            
            // Draw borders
            this.ctx.strokeStyle = '#ffffff';
            this.ctx.lineWidth = 3;
            this.ctx.strokeRect(
                area.x * this.cellSize, 
                area.y * this.cellSize, 
                area.width * this.cellSize, 
                area.height * this.cellSize
            );
        });
    }

    drawTokens() {
        this.players.forEach(player => {
            player.tokens.forEach(token => {
                if (token.atHome) {
                    this.drawTokenInHome(token, player);
                } else if (token.onBoard) {
                    this.drawTokenOnBoard(token, player);
                }
            });
        });
    }

    drawTokenInHome(token, player) {
        const area = player.homeArea;
        const tokenIndex = player.tokens.indexOf(token);
        
        // Calculate position in home area
        const homeX = area.x + (tokenIndex % 2) * 3;
        const homeY = area.y + Math.floor(tokenIndex / 2) * 3;
        
        const x = homeX * this.cellSize + this.cellSize / 2;
        const y = homeY * this.cellSize + this.cellSize / 2;
        
        this.drawToken(x, y, player.color, token.id);
    }

    drawTokenOnBoard(token, player) {
        const pathPos = this.boardPath[token.position];
        const x = pathPos.x * this.cellSize + this.cellSize / 2;
        const y = pathPos.y * this.cellSize + this.cellSize / 2;
        
        this.drawToken(x, y, player.color, token.id);
    }

    drawToken(x, y, color, id) {
        // Token shadow
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
        this.ctx.beginPath();
        this.ctx.arc(x + 2, y + 2, this.cellSize * 0.35, 0, Math.PI * 2);
        this.ctx.fill();
        
        // Token body
        this.ctx.fillStyle = color;
        this.ctx.beginPath();
        this.ctx.arc(x, y, this.cellSize * 0.35, 0, Math.PI * 2);
        this.ctx.fill();
        
        // Token border
        this.ctx.strokeStyle = '#ffffff';
        this.ctx.lineWidth = 3;
        this.ctx.stroke();
        
        // Token number
        this.ctx.fillStyle = '#ffffff';
        this.ctx.font = 'bold 16px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.textBaseline = 'middle';
        this.ctx.fillText(id, x, y);
    }

    drawCenterTriangle() {
        const centerX = this.boardSize / 2;
        const centerY = this.boardSize / 2;
        const triangleSize = this.cellSize * 2;
        
        this.ctx.fillStyle = '#ffa726';
        this.ctx.beginPath();
        this.ctx.moveTo(centerX, centerY - triangleSize);
        this.ctx.lineTo(centerX - triangleSize, centerY + triangleSize);
        this.ctx.lineTo(centerX + triangleSize, centerY + triangleSize);
        this.ctx.closePath();
        this.ctx.fill();
        
        // Draw "HOME" text
        this.ctx.fillStyle = '#ffffff';
        this.ctx.font = 'bold 20px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.textBaseline = 'middle';
        this.ctx.fillText('HOME', centerX, centerY + 10);
    }

    setupControls() {
        document.getElementById('rollLudoDice').addEventListener('click', () => {
            if (!this.gameOver) {
                this.rollDice();
            }
        });

        document.getElementById('newLudoGame').addEventListener('click', () => {
            this.resetGame();
        });

        // Add click listeners for token selection
        this.canvas.addEventListener('click', (e) => {
            this.handleCanvasClick(e);
        });
    }

    handleCanvasClick(e) {
        const rect = this.canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        // Check if click is on a token
        this.players[this.currentPlayer].tokens.forEach(token => {
            if (this.isClickOnToken(x, y, token)) {
                this.selectToken(token);
            }
        });
    }

    isClickOnToken(clickX, clickY, token) {
        let tokenX, tokenY;
        
        if (token.atHome) {
            const player = this.players.find(p => p.tokens.includes(token));
            const area = player.homeArea;
            const tokenIndex = player.tokens.indexOf(token);
            const homeX = area.x + (tokenIndex % 2) * 3;
            const homeY = area.y + Math.floor(tokenIndex / 2) * 3;
            tokenX = homeX * this.cellSize + this.cellSize / 2;
            tokenY = homeY * this.cellSize + this.cellSize / 2;
        } else if (token.onBoard) {
            const pathPos = this.boardPath[token.position];
            tokenX = pathPos.x * this.cellSize + this.cellSize / 2;
            tokenY = pathPos.y * this.cellSize + this.cellSize / 2;
        } else {
            return false;
        }
        
        const distance = Math.sqrt((clickX - tokenX) ** 2 + (clickY - tokenY) ** 2);
        return distance <= this.cellSize * 0.35;
    }

    selectToken(token) {
        this.selectedToken = token;
        this.draw(); // Redraw to show selection
    }

    rollDice() {
        this.diceValue = Math.floor(Math.random() * 6) + 1;
        document.getElementById('ludoDiceResult').textContent = this.diceValue;
        
        // Animate dice
        this.animateDice();
        
        // Handle AI turn
        if (this.currentPlayer > 0) {
            setTimeout(() => {
                this.handleAITurn();
            }, 1000);
        }
    }

    animateDice() {
        const dice = document.getElementById('ludoDice');
        dice.style.transform = 'rotate(360deg) scale(1.2)';
        setTimeout(() => {
            dice.style.transform = 'rotate(0deg) scale(1)';
        }, 500);
    }

    handleAITurn() {
        const player = this.players[this.currentPlayer];
        const availableMoves = this.getAvailableMoves(player, this.diceValue);
        
        if (availableMoves.length > 0) {
            const bestMove = this.getBestMove(player, availableMoves, this.diceValue);
            this.moveToken(player, bestMove.token, this.diceValue);
        }
        
        if (this.diceValue !== 6) {
            this.nextPlayer();
        }
    }

    getAvailableMoves(player, diceValue) {
        const moves = [];
        
        player.tokens.forEach(token => {
            if (token.atHome && diceValue === 6) {
                moves.push({token, type: 'enter'});
            } else if (token.onBoard) {
                const newPosition = token.position + diceValue;
                if (newPosition < this.boardPath.length) {
                    moves.push({token, type: 'move', newPosition});
                }
            }
        });
        
        return moves;
    }

    getBestMove(player, moves, diceValue) {
        // AI strategy: prioritize capturing, reaching home, and getting tokens out
        let bestMove = moves[0];
        let bestScore = -1;
        
        moves.forEach(move => {
            let score = 0;
            
            if (move.type === 'enter') {
                score += 50; // High priority to get tokens out
            } else if (move.type === 'move') {
                score += move.newPosition; // Prefer advancing
                
                // Check for capture
                if (this.canCapture(move.newPosition, player)) {
                    score += 100; // Very high priority for captures
                }
                
                // Check for reaching home
                if (this.canReachHome(move.token, diceValue)) {
                    score += 200; // Highest priority for reaching home
                }
            }
            
            if (score > bestScore) {
                bestScore = score;
                bestMove = move;
            }
        });
        
        return bestMove;
    }

    moveToken(player, token, diceValue) {
        if (token.atHome && diceValue === 6) {
            // Enter token to board
            token.atHome = false;
            token.onBoard = true;
            token.position = player.startPosition;
        } else if (token.onBoard) {
            const newPosition = token.position + diceValue;
            
            if (newPosition >= this.boardPath.length) {
                // Token reaches home
                token.onBoard = false;
                token.inSafeZone = true;
                player.homePath.forEach((pos, index) => {
                    if (token.position + diceValue >= pos) {
                        token.position = index;
                    }
                });
            } else {
                token.position = newPosition;
                this.checkForCapture(token, player);
            }
        }
        
        this.draw();
        this.updateScores();
        this.checkWinCondition();
    }

    canCapture(position, currentPlayer) {
        return this.players.some(player => 
            player.id !== currentPlayer.id && 
            player.tokens.some(token => 
                token.onBoard && token.position === position
            )
        );
    }

    canReachHome(token, diceValue) {
        return token.position + diceValue >= this.boardPath.length;
    }

    checkForCapture(movedToken, currentPlayer) {
        this.players.forEach(player => {
            if (player.id !== currentPlayer.id) {
                player.tokens.forEach(token => {
                    if (token.onBoard && token.position === movedToken.position) {
                        // Capture!
                        token.onBoard = false;
                        token.atHome = true;
                        token.position = -1;
                    }
                });
            }
        });
    }

    checkWinCondition() {
        this.players.forEach(player => {
            const tokensAtHome = player.tokens.filter(token => token.inSafeZone).length;
            if (tokensAtHome === 4) {
                this.gameOver = true;
                this.winner = player;
                alert(`🎉 ${player.name} wins! Congratulations!`);
            }
        });
    }

    nextPlayer() {
        this.currentPlayer = (this.currentPlayer + 1) % 4;
        document.getElementById('currentPlayerName').textContent = this.players[this.currentPlayer].name;
        document.getElementById('currentPlayerName').style.color = this.players[this.currentPlayer].color;
    }

    updateScores() {
        this.players.forEach((player, index) => {
            const tokensAtHome = player.tokens.filter(token => token.inSafeZone).length;
            document.getElementById(`ludoPlayer${index + 1}Score`).textContent = tokensAtHome;
        });
    }

    resetGame() {
        this.players.forEach(player => {
            player.tokens.forEach(token => {
                token.position = -1;
                token.onBoard = false;
                token.inSafeZone = false;
                token.atHome = true;
            });
        });
        
        this.currentPlayer = 0;
        this.gameOver = false;
        this.winner = null;
        this.selectedToken = null;
        this.diceValue = 1;
        
        document.getElementById('currentPlayerName').textContent = this.players[0].name;
        document.getElementById('currentPlayerName').style.color = this.players[0].color;
        document.getElementById('ludoDiceResult').textContent = 'Roll Dice';
        
        this.updateScores();
        this.draw();
    }

// Chess Game (Simplified)
class ChessGame {
    constructor() {
        this.board = Array(8).fill().map(() => Array(8).fill(null));
        this.currentPlayer = 'white';
        this.selectedPiece = null;
        this.gameActive = true;
        
        this.initializeBoard();
        this.setupBoard();
        this.updateStatus();
    }

    initializeBoard() {
        const pieces = ['rook', 'knight', 'bishop', 'queen', 'king', 'bishop', 'knight', 'rook'];
        
        // Black pieces (top)
        for (let i = 0; i < 8; i++) {
            this.board[0][i] = { type: pieces[i], color: 'black' };
            this.board[1][i] = { type: 'pawn', color: 'black' };
        }
        
        // White pieces (bottom)
        for (let i = 0; i < 8; i++) {
            this.board[6][i] = { type: 'pawn', color: 'white' };
            this.board[7][i] = { type: pieces[i], color: 'white' };
        }
    }

    setupBoard() {
        const board = document.getElementById('chessBoard');
        if (!board) return;
        
        board.innerHTML = '';
        
        for (let row = 0; row < 8; row++) {
            for (let col = 0; col < 8; col++) {
                const cell = document.createElement('div');
                cell.className = 'chess-cell';
                cell.dataset.row = row;
                cell.dataset.col = col;
                
                // Set background color
                const isLight = (row + col) % 2 === 0;
                cell.style.backgroundColor = isLight ? '#f0d9b5' : '#b58863';
                
                // Add piece if exists
                if (this.board[row][col]) {
                    const piece = this.board[row][col];
                    cell.innerHTML = this.getPieceSymbol(piece);
                    cell.style.color = piece.color === 'white' ? '#ffffff' : '#000000';
                    cell.style.fontSize = '28px';
                    cell.style.fontWeight = 'bold';
                    cell.style.textShadow = piece.color === 'white' ? '1px 1px 2px rgba(0,0,0,0.5)' : '1px 1px 2px rgba(255,255,255,0.5)';
                }
                
                cell.addEventListener('click', (e) => this.handleCellClick(e));
                board.appendChild(cell);
            }
        }
    }

    getPieceSymbol(piece) {
        const symbols = {
            king: '♔',
            queen: '♕',
            rook: '♖',
            bishop: '♗',
            knight: '♘',
            pawn: '♙'
        };
        return symbols[piece.type] || '?';
    }

    handleCellClick(e) {
        if (!this.gameActive) return;
        
        const row = parseInt(e.target.dataset.row);
        const col = parseInt(e.target.dataset.col);
        
        // If we have a selected piece, try to move it
        if (this.selectedPiece) {
            if (this.isValidMove(this.selectedPiece, { row, col })) {
                this.executeMove(this.selectedPiece, { row, col });
                this.clearSelection();
                this.switchPlayer();
                
                // AI move after player
                if (this.currentPlayer === 'black' && this.gameActive) {
                    setTimeout(() => this.makeAIMove(), 1000);
                }
            } else {
                // Invalid move, clear selection
                this.clearSelection();
                // Try to select new piece
                if (this.board[row][col] && this.board[row][col].color === this.currentPlayer) {
                    this.selectPiece(row, col);
                }
            }
        } else {
            // Select piece if it's the current player's piece
            if (this.board[row][col] && this.board[row][col].color === this.currentPlayer) {
                this.selectPiece(row, col);
            }
        }
    }

    selectPiece(row, col) {
        this.clearSelection();
        this.selectedPiece = { row, col };
        
        // Highlight selected piece
        const cell = document.querySelector(`[data-row="${row}"][data-col="${col}"]`);
        if (cell) {
            cell.style.border = '3px solid #ff0000';
            cell.style.boxShadow = '0 0 10px rgba(255, 0, 0, 0.5)';
        }
    }

    clearSelection() {
        this.selectedPiece = null;
        const cells = document.querySelectorAll('.chess-cell');
        cells.forEach(cell => {
            cell.style.border = '2px solid transparent';
            cell.style.boxShadow = 'none';
        });
    }

    isValidMove(from, to) {
        // Basic validation
        if (!this.selectedPiece) return false;
        if (from.row === to.row && from.col === to.col) return false;
        
        const piece = this.board[from.row][from.col];
        const targetPiece = this.board[to.row][to.col];
        
        // Can't capture own pieces
        if (targetPiece && targetPiece.color === piece.color) return false;
        
        // Basic piece movement rules
        return this.canPieceMove(piece, from, to);
    }

    canPieceMove(piece, from, to) {
        const rowDiff = Math.abs(to.row - from.row);
        const colDiff = Math.abs(to.col - from.col);
        
        switch (piece.type) {
            case 'pawn':
                return this.canPawnMove(piece, from, to);
            case 'rook':
                return (rowDiff === 0 || colDiff === 0) && this.isPathClear(from, to);
            case 'bishop':
                return rowDiff === colDiff && this.isPathClear(from, to);
            case 'queen':
                return ((rowDiff === 0 || colDiff === 0) || (rowDiff === colDiff)) && this.isPathClear(from, to);
            case 'king':
                return rowDiff <= 1 && colDiff <= 1;
            case 'knight':
                return (rowDiff === 2 && colDiff === 1) || (rowDiff === 1 && colDiff === 2);
            default:
                return true; // Allow any move for simplicity
        }
    }

    canPawnMove(piece, from, to) {
        const direction = piece.color === 'white' ? -1 : 1;
        const startRow = piece.color === 'white' ? 6 : 1;
        const rowDiff = to.row - from.row;
        const colDiff = Math.abs(to.col - from.col);
        
        // Forward move
        if (colDiff === 0 && !this.board[to.row][to.col]) {
            if (rowDiff === direction) return true;
            if (from.row === startRow && rowDiff === 2 * direction) return true;
        }
        
        // Diagonal capture
        if (colDiff === 1 && rowDiff === direction && this.board[to.row][to.col]) {
            return true;
        }
        
        return false;
    }

    isPathClear(from, to) {
        const rowStep = to.row > from.row ? 1 : to.row < from.row ? -1 : 0;
        const colStep = to.col > from.col ? 1 : to.col < from.col ? -1 : 0;
        
        let currentRow = from.row + rowStep;
        let currentCol = from.col + colStep;
        
        while (currentRow !== to.row || currentCol !== to.col) {
            if (this.board[currentRow][currentCol]) return false;
            currentRow += rowStep;
            currentCol += colStep;
        }
        
        return true;
    }

    executeMove(from, to) {
        const piece = this.board[from.row][from.col];
        this.board[to.row][to.col] = piece;
        this.board[from.row][from.col] = null;
        
        this.setupBoard();
        this.updateStatus();
    }

    switchPlayer() {
        this.currentPlayer = this.currentPlayer === 'white' ? 'black' : 'white';
        this.updateStatus();
    }

    updateStatus() {
        const statusElement = document.getElementById('gameStatus');
        if (statusElement) {
            statusElement.textContent = this.gameActive ? 
                `Current Player: ${this.currentPlayer === 'white' ? 'White' : 'Black (AI)'}` : 
                'Game Over';
        }
    }

    makeAIMove() {
        if (!this.gameActive) return;
        
        // Simple AI: try to capture pieces, then move randomly
        const possibleMoves = this.getAllPossibleMoves('black');
        
        if (possibleMoves.length > 0) {
            // Prioritize capturing pieces
            const captureMoves = possibleMoves.filter(move => 
                this.board[move.to.row][move.to.col] && 
                this.board[move.to.row][move.to.col].color === 'white'
            );
            
            const move = captureMoves.length > 0 
                ? captureMoves[Math.floor(Math.random() * captureMoves.length)]
                : possibleMoves[Math.floor(Math.random() * possibleMoves.length)];
            
            // Execute the AI move
            this.executeMove(move.from, move.to);
            this.switchPlayer();
        }
    }

    getAllPossibleMoves(color) {
        const moves = [];
        for (let row = 0; row < 8; row++) {
            for (let col = 0; col < 8; col++) {
                if (this.board[row][col] && this.board[row][col].color === color) {
                    const pieceMoves = this.getPieceMoves(row, col);
                    pieceMoves.forEach(move => {
                        moves.push({
                            from: { row, col },
                            to: move
                        });
                    });
                }
            }
        }
        return moves;
    }

    getPieceMoves(row, col) {
        const piece = this.board[row][col];
        const moves = [];
        
        // Generate all possible moves for each piece type
        for (let toRow = 0; toRow < 8; toRow++) {
            for (let toCol = 0; toCol < 8; toCol++) {
                if (toRow === row && toCol === col) continue;
                
                const from = { row, col };
                const to = { row: toRow, col: toCol };
                
                // Use the same validation logic as the game
                if (this.canPieceMove(piece, from, to)) {
                    const targetPiece = this.board[toRow][toCol];
                    if (!targetPiece || targetPiece.color !== piece.color) {
                        moves.push(to);
                    }
                }
            }
        }
        
        return moves;
    }
}

// Sudoku Game
class SudokuGame {
    constructor() {
        this.grid = Array(9).fill().map(() => Array(9).fill(0));
        this.solution = Array(9).fill().map(() => Array(9).fill(0));
        this.selectedCell = null;
        
        this.generatePuzzle();
        this.setupGrid();
        this.attachEvents();
    }

    generatePuzzle() {
        // Simple puzzle generation
        const puzzle = [
            [5,3,0,0,7,0,0,0,0],
            [6,0,0,1,9,5,0,0,0],
            [0,9,8,0,0,0,0,6,0],
            [8,0,0,0,6,0,0,0,3],
            [4,0,0,8,0,3,0,0,1],
            [7,0,0,0,2,0,0,0,6],
            [0,6,0,0,0,0,2,8,0],
            [0,0,0,4,1,9,0,0,5],
            [0,0,0,0,8,0,0,7,9]
        ];
        
        this.grid = puzzle.map(row => [...row]);
        this.solution = puzzle.map(row => [...row]);
    }

    setupGrid() {
        const grid = document.getElementById('sudokuGrid');
        grid.innerHTML = '';
        
        for (let row = 0; row < 9; row++) {
            for (let col = 0; col < 9; col++) {
                const cell = document.createElement('input');
                cell.type = 'text';
                cell.maxLength = 1;
                cell.style.cssText = `
                    width: 40px;
                    height: 40px;
                    text-align: center;
                    font-size: 18px;
                    border: 1px solid #333;
                    background: ${this.grid[row][col] ? '#f0f0f0' : 'white'};
                `;
                
                if (this.grid[row][col]) {
                    cell.value = this.grid[row][col];
                    cell.disabled = true;
                }
                
                cell.dataset.row = row;
                cell.dataset.col = col;
                cell.addEventListener('click', (e) => this.selectCell(e));
                cell.addEventListener('input', (e) => this.inputNumber(e));
                
                grid.appendChild(cell);
            }
        }
    }

    selectCell(e) {
        if (this.selectedCell) {
            this.selectedCell.style.backgroundColor = '';
        }
        this.selectedCell = e.target;
        e.target.style.backgroundColor = '#ffff99';
    }

    inputNumber(e) {
        const value = parseInt(e.target.value);
        if (value >= 1 && value <= 9) {
            const row = parseInt(e.target.dataset.row);
            const col = parseInt(e.target.dataset.col);
            this.grid[row][col] = value;
        } else if (e.target.value === '') {
            const row = parseInt(e.target.dataset.row);
            const col = parseInt(e.target.dataset.col);
            this.grid[row][col] = 0;
        }
    }

    attachEvents() {
        document.getElementById('checkSudoku').addEventListener('click', () => {
            if (this.checkSolution()) {
                alert('Congratulations! You solved the puzzle!');
            } else {
                alert('Not quite right. Keep trying!');
            }
        });

        document.getElementById('newSudoku').addEventListener('click', () => {
            this.generatePuzzle();
            this.setupGrid();
        });
    }

    checkSolution() {
        for (let row = 0; row < 9; row++) {
            for (let col = 0; col < 9; col++) {
                if (this.grid[row][col] !== this.solution[row][col]) {
                    return false;
                }
            }
        }
        return true;
    }
}

// Hangman Game
class HangmanGame {
    constructor() {
        this.words = ['JAVASCRIPT', 'PROGRAMMING', 'COMPUTER', 'DEVELOPER', 'ALGORITHM', 'FUNCTION', 'VARIABLE', 'ARRAY'];
        this.currentWord = '';
        this.guessedLetters = new Set();
        this.lives = 6;
        
        this.startNewGame();
    }

    startNewGame() {
        this.currentWord = this.words[Math.floor(Math.random() * this.words.length)];
        this.guessedLetters.clear();
        this.lives = 6;
        
        this.updateDisplay();
        this.setupLetterGrid();
        this.attachEvents();
    }

    updateDisplay() {
        let display = '';
        for (let letter of this.currentWord) {
            if (this.guessedLetters.has(letter)) {
                display += letter + ' ';
            } else {
                display += '_ ';
            }
        }
        
        document.getElementById('hangmanWord').textContent = display.trim();
        document.getElementById('hangmanLives').textContent = this.lives;
        
        // Simple hangman drawing
        const hangmanParts = ['head', 'body', 'left arm', 'right arm', 'left leg', 'right leg'];
        let hangmanDisplay = '';
        for (let i = 0; i < 6 - this.lives; i++) {
            hangmanDisplay += hangmanParts[i] + ' ';
        }
        document.getElementById('hangmanDisplay').textContent = hangmanDisplay || 'No parts yet';
    }

    setupLetterGrid() {
        const grid = document.getElementById('letterGrid');
        grid.innerHTML = '';
        
        const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        for (let letter of alphabet) {
            const button = document.createElement('button');
            button.textContent = letter;
            button.style.cssText = `
                width: 40px;
                height: 40px;
                border: 1px solid #333;
                background: white;
                cursor: pointer;
            `;
            
            if (this.guessedLetters.has(letter)) {
                button.disabled = true;
                button.style.backgroundColor = '#ccc';
            }
            
            button.addEventListener('click', () => this.guessLetter(letter, button));
            grid.appendChild(button);
        }
    }

    guessLetter(letter, button) {
        if (this.guessedLetters.has(letter)) return;
        
        this.guessedLetters.add(letter);
        button.disabled = true;
        
        if (!this.currentWord.includes(letter)) {
            this.lives--;
            button.style.backgroundColor = '#ff6b6b';
        } else {
            button.style.backgroundColor = '#51cf66';
        }
        
        this.updateDisplay();
        
        if (this.lives <= 0) {
            alert(`Game Over! The word was: ${this.currentWord}`);
        } else if (this.checkWin()) {
            alert('Congratulations! You won!');
        }
    }

    checkWin() {
        for (let letter of this.currentWord) {
            if (!this.guessedLetters.has(letter)) {
                return false;
            }
        }
        return true;
    }

    attachEvents() {
        document.getElementById('newHangmanWord').addEventListener('click', () => {
            this.startNewGame();
        });
    }
}

// Word Search Game
class WordSearchGame {
    constructor() {
        this.words = ['CAT', 'DOG', 'BIRD', 'FISH', 'MOUSE', 'BEAR'];
        this.grid = Array(10).fill().map(() => Array(10).fill(''));
        this.foundWords = new Set();
        
        this.generateGrid();
        this.setupGrid();
        this.attachEvents();
    }

    generateGrid() {
        // Fill grid with random letters
        for (let row = 0; row < 10; row++) {
            for (let col = 0; col < 10; col++) {
                this.grid[row][col] = String.fromCharCode(65 + Math.floor(Math.random() * 26));
            }
        }
        
        // Place words randomly
        for (let word of this.words) {
            this.placeWord(word);
        }
    }

    placeWord(word) {
        const directions = [
            [0, 1], [1, 0], [1, 1], [1, -1]
        ];
        
        for (let attempt = 0; attempt < 100; attempt++) {
            const direction = directions[Math.floor(Math.random() * directions.length)];
            const row = Math.floor(Math.random() * (10 - word.length * direction[0]));
            const col = Math.floor(Math.random() * (10 - word.length * direction[1]));
            
            if (this.canPlaceWord(word, row, col, direction)) {
                for (let i = 0; i < word.length; i++) {
                    this.grid[row + i * direction[0]][col + i * direction[1]] = word[i];
                }
                break;
            }
        }
    }

    canPlaceWord(word, row, col, direction) {
        for (let i = 0; i < word.length; i++) {
            const newRow = row + i * direction[0];
            const newCol = col + i * direction[1];
            
            if (newRow < 0 || newRow >= 10 || newCol < 0 || newCol >= 10) {
                return false;
            }
            
            if (this.grid[newRow][newCol] !== '' && this.grid[newRow][newCol] !== word[i]) {
                return false;
            }
        }
        return true;
    }

    setupGrid() {
        const grid = document.getElementById('wordSearchGrid');
        grid.innerHTML = '';
        
        for (let row = 0; row < 10; row++) {
            for (let col = 0; col < 10; col++) {
                const cell = document.createElement('div');
                cell.textContent = this.grid[row][col];
                cell.style.cssText = `
                    width: 35px;
                    height: 35px;
                    border: 1px solid #333;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    background: white;
                    cursor: pointer;
                `;
                cell.dataset.row = row;
                cell.dataset.col = col;
                grid.appendChild(cell);
            }
        }
        
        document.getElementById('wordList').textContent = this.words.join(' • ');
        document.getElementById('totalWords').textContent = this.words.length;
    }

    attachEvents() {
        document.getElementById('newWordSearch').addEventListener('click', () => {
            this.foundWords.clear();
            this.generateGrid();
            this.setupGrid();
            document.getElementById('wordsFound').textContent = '0';
        });
    }
}

// 2048 Game - Enhanced Version
class Game2048 {
    constructor() {
        this.grid = Array(4).fill().map(() => Array(4).fill(0));
        this.score = 0;
        this.bestScore = parseInt(localStorage.getItem('2048-best')) || 0;
        this.gameWon = false;
        this.gameOver = false;
        
        this.addRandomTile();
        this.addRandomTile();
        this.updateDisplay();
        this.attachEvents();
    }

    addRandomTile() {
        const emptyCells = [];
        for (let row = 0; row < 4; row++) {
            for (let col = 0; col < 4; col++) {
                if (this.grid[row][col] === 0) {
                    emptyCells.push({ row, col });
                }
            }
        }
        
        if (emptyCells.length > 0) {
            const randomCell = emptyCells[Math.floor(Math.random() * emptyCells.length)];
            this.grid[randomCell.row][randomCell.col] = Math.random() < 0.9 ? 2 : 4;
        }
    }

    updateDisplay() {
        const grid = document.getElementById('game2048Grid');
        grid.innerHTML = '';
        
        for (let row = 0; row < 4; row++) {
            for (let col = 0; col < 4; col++) {
                const cell = document.createElement('div');
                const value = this.grid[row][col];
                cell.textContent = value || '';
                cell.style.cssText = `
                    width: 80px;
                    height: 80px;
                    background: ${this.getCellColor(value)};
                    color: ${value > 4 ? 'white' : '#776e65'};
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: ${value > 1000 ? '18px' : '24px'};
                    font-weight: bold;
                    border-radius: 5px;
                    transition: all 0.2s ease;
                `;
                grid.appendChild(cell);
            }
        }
        
        document.getElementById('game2048Score').textContent = this.score;
        document.getElementById('game2048Best').textContent = this.bestScore;
        
        if (this.score > this.bestScore) {
            this.bestScore = this.score;
            localStorage.setItem('2048-best', this.bestScore);
        }
    }

    getCellColor(value) {
        const colors = {
            0: '#cdc1b4',
            2: '#eee4da',
            4: '#ede0c8',
            8: '#f2b179',
            16: '#f59563',
            32: '#f67c5f',
            64: '#f65e3b',
            128: '#edcf72',
            256: '#edcc61',
            512: '#edc850',
            1024: '#edc53f',
            2048: '#edc22e'
        };
        return colors[value] || '#3c3a32';
    }

    attachEvents() {
        document.addEventListener('keydown', (e) => {
            let moved = false;
            
            switch(e.key) {
                case 'ArrowUp':
                    moved = this.moveUp();
                    break;
                case 'ArrowDown':
                    moved = this.moveDown();
                    break;
                case 'ArrowLeft':
                    moved = this.moveLeft();
                    break;
                case 'ArrowRight':
                    moved = this.moveRight();
                    break;
            }
            
            if (moved) {
                this.addRandomTile();
                this.updateDisplay();
                
                if (this.checkWin() && !this.gameWon) {
                    this.gameWon = true;
                    alert('Congratulations! You reached 2048!');
                } else if (this.checkGameOver()) {
                    this.gameOver = true;
                    alert(`Game Over! Final Score: ${this.score}`);
                }
            }
        });

        document.getElementById('new2048Game').addEventListener('click', () => {
            this.grid = Array(4).fill().map(() => Array(4).fill(0));
            this.score = 0;
            this.gameWon = false;
            this.gameOver = false;
            this.addRandomTile();
            this.addRandomTile();
            this.updateDisplay();
        });
    }

    moveLeft() {
        let moved = false;
        for (let row = 0; row < 4; row++) {
            const line = this.grid[row].filter(val => val !== 0);
            for (let i = 0; i < line.length - 1; i++) {
                if (line[i] === line[i + 1]) {
                    line[i] *= 2;
                    this.score += line[i];
                    line.splice(i + 1, 1);
                }
            }
            while (line.length < 4) line.push(0);
            
            for (let col = 0; col < 4; col++) {
                if (this.grid[row][col] !== line[col]) {
                    moved = true;
                }
                this.grid[row][col] = line[col];
            }
        }
        return moved;
    }

    moveRight() {
        let moved = false;
        for (let row = 0; row < 4; row++) {
            const line = this.grid[row].filter(val => val !== 0);
            for (let i = line.length - 1; i > 0; i--) {
                if (line[i] === line[i - 1]) {
                    line[i] *= 2;
                    this.score += line[i];
                    line.splice(i - 1, 1);
                    i--;
                }
            }
            while (line.length < 4) line.unshift(0);
            
            for (let col = 0; col < 4; col++) {
                if (this.grid[row][col] !== line[col]) {
                    moved = true;
                }
                this.grid[row][col] = line[col];
            }
        }
        return moved;
    }

    moveUp() {
        let moved = false;
        for (let col = 0; col < 4; col++) {
            const line = [];
            for (let row = 0; row < 4; row++) {
                if (this.grid[row][col] !== 0) {
                    line.push(this.grid[row][col]);
                }
            }
            
            for (let i = 0; i < line.length - 1; i++) {
                if (line[i] === line[i + 1]) {
                    line[i] *= 2;
                    this.score += line[i];
                    line.splice(i + 1, 1);
                }
            }
            
            while (line.length < 4) line.push(0);
            
            for (let row = 0; row < 4; row++) {
                if (this.grid[row][col] !== line[row]) {
                    moved = true;
                }
                this.grid[row][col] = line[row];
            }
        }
        return moved;
    }

    moveDown() {
        let moved = false;
        for (let col = 0; col < 4; col++) {
            const line = [];
            for (let row = 0; row < 4; row++) {
                if (this.grid[row][col] !== 0) {
                    line.push(this.grid[row][col]);
                }
            }
            
            for (let i = line.length - 1; i > 0; i--) {
                if (line[i] === line[i - 1]) {
                    line[i] *= 2;
                    this.score += line[i];
                    line.splice(i - 1, 1);
                    i--;
                }
            }
            
            while (line.length < 4) line.unshift(0);
            
            for (let row = 0; row < 4; row++) {
                if (this.grid[row][col] !== line[row]) {
                    moved = true;
                }
                this.grid[row][col] = line[row];
            }
        }
        return moved;
    }

    checkWin() {
        for (let row = 0; row < 4; row++) {
            for (let col = 0; col < 4; col++) {
                if (this.grid[row][col] === 2048) {
                    return true;
                }
            }
        }
        return false;
    }

    checkGameOver() {
        for (let row = 0; row < 4; row++) {
            for (let col = 0; col < 4; col++) {
                if (this.grid[row][col] === 0) {
                    return false;
                }
            }
        }
        
        for (let row = 0; row < 4; row++) {
            for (let col = 0; col < 4; col++) {
                if (this.grid[row][col] === this.grid[row][col + 1] || 
                    this.grid[row][col] === this.grid[row + 1]?.[col]) {
                    return false;
                }
            }
        }
        
        return true;
    }
}

// Space Invaders Game
class SpaceInvadersGame {
    constructor() {
        this.canvas = document.getElementById('spaceInvadersCanvas');
        this.ctx = this.canvas.getContext('2d');
        
        this.player = {
            x: this.canvas.width / 2,
            y: this.canvas.height - 30,
            width: 20,
            height: 20,
            speed: 5
        };
        
        this.bullets = [];
        this.enemies = [];
        this.score = 0;
        this.lives = 3;
        
        this.setupEnemies();
        this.setupControls();
        this.gameLoop();
    }

    setupEnemies() {
        for (let row = 0; row < 4; row++) {
            for (let col = 0; col < 8; col++) {
                this.enemies.push({
                    x: col * 60 + 50,
                    y: row * 40 + 50,
                    width: 30,
                    height: 20,
                    alive: true
                });
            }
        }
    }

    setupControls() {
        document.addEventListener('keydown', (e) => {
            switch(e.key) {
                case 'ArrowLeft':
                    this.player.x = Math.max(0, this.player.x - this.player.speed);
                    break;
                case 'ArrowRight':
                    this.player.x = Math.min(this.canvas.width - this.player.width, this.player.x + this.player.speed);
                    break;
                case ' ':
                    this.shoot();
                    break;
            }
        });
    }

    shoot() {
        this.bullets.push({
            x: this.player.x + this.player.width / 2,
            y: this.player.y,
            width: 3,
            height: 10,
            speed: 5
        });
    }

    update() {
        // Move bullets
        this.bullets = this.bullets.filter(bullet => {
            bullet.y -= bullet.speed;
            return bullet.y > 0;
        });
        
        // AI enemy movement and shooting
        this.updateEnemyAI();
        
        // Check collisions
        this.bullets.forEach((bullet, bulletIndex) => {
            this.enemies.forEach((enemy, enemyIndex) => {
                if (enemy.alive && 
                    bullet.x < enemy.x + enemy.width &&
                    bullet.x + bullet.width > enemy.x &&
                    bullet.y < enemy.y + enemy.height &&
                    bullet.y + bullet.height > enemy.y) {
                    
                    enemy.alive = false;
                    this.bullets.splice(bulletIndex, 1);
                    this.score += 10;
                    document.getElementById('spaceInvadersScore').textContent = this.score;
                }
            });
        });
    }

    draw() {
        // Clear canvas
        this.ctx.fillStyle = 'black';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Draw player
        this.ctx.fillStyle = 'lime';
        this.ctx.fillRect(this.player.x, this.player.y, this.player.width, this.player.height);
        
        // Draw bullets
        this.ctx.fillStyle = 'yellow';
        this.bullets.forEach(bullet => {
            this.ctx.fillRect(bullet.x, bullet.y, bullet.width, bullet.height);
        });
        
        // Draw enemies
        this.ctx.fillStyle = 'red';
        this.enemies.forEach(enemy => {
            if (enemy.alive) {
                this.ctx.fillRect(enemy.x, enemy.y, enemy.width, enemy.height);
            }
        });
        
        // Draw enemy bullets
        if (this.enemyBullets) {
            this.ctx.fillStyle = 'orange';
            this.enemyBullets.forEach(bullet => {
                this.ctx.fillRect(bullet.x, bullet.y, bullet.width, bullet.height);
            });
        }
    }

    updateEnemyAI() {
        // Move enemies in formation
        this.enemies.forEach((enemy, index) => {
            if (enemy.alive) {
                // Simple formation movement
                const time = Date.now() * 0.001;
                enemy.x += Math.sin(time + index * 0.5) * 0.5;
                
                // Keep enemies in bounds
                if (enemy.x < 0) enemy.x = 0;
                if (enemy.x > this.canvas.width - enemy.width) {
                    enemy.x = this.canvas.width - enemy.width;
                }
                
                // Random enemy shooting (AI)
                if (Math.random() < 0.001) { // Very low chance per frame
                    this.enemyBullets = this.enemyBullets || [];
                    this.enemyBullets.push({
                        x: enemy.x + enemy.width / 2,
                        y: enemy.y + enemy.height,
                        width: 3,
                        height: 10,
                        speed: 3
                    });
                }
            }
        });
        
        // Move enemy bullets
        if (this.enemyBullets) {
            this.enemyBullets = this.enemyBullets.filter(bullet => {
                bullet.y += bullet.speed;
                return bullet.y < this.canvas.height;
            });
        }
    }

    gameLoop() {
        this.update();
        this.draw();
        requestAnimationFrame(() => this.gameLoop());
    }
}

// Pacman Game (Simplified)
class PacmanGame {
    constructor() {
        this.canvas = document.getElementById('pacmanCanvas');
        this.ctx = this.canvas.getContext('2d');
        
        this.pacman = {
            x: 300,
            y: 300,
            radius: 15,
            direction: 0,
            speed: 3
        };
        
        this.dots = [];
        this.ghosts = [];
        this.score = 0;
        this.lives = 3;
        
        this.setupDots();
        this.setupGhosts();
        this.setupControls();
        this.gameLoop();
    }

    setupDots() {
        for (let x = 20; x < this.canvas.width; x += 40) {
            for (let y = 20; y < this.canvas.height; y += 40) {
                this.dots.push({ x, y, eaten: false });
            }
        }
    }

    setupGhosts() {
        // Add AI ghosts
        this.ghosts = [
            { x: 100, y: 100, targetX: 200, targetY: 200, color: 'red' },
            { x: 200, y: 100, targetX: 300, targetY: 150, color: 'blue' },
            { x: 300, y: 200, targetX: 150, targetY: 250, color: 'pink' }
        ];
    }

    setupControls() {
        document.addEventListener('keydown', (e) => {
            switch(e.key) {
                case 'ArrowUp':
                    this.pacman.direction = -Math.PI / 2;
                    break;
                case 'ArrowDown':
                    this.pacman.direction = Math.PI / 2;
                    break;
                case 'ArrowLeft':
                    this.pacman.direction = Math.PI;
                    break;
                case 'ArrowRight':
                    this.pacman.direction = 0;
                    break;
            }
        });
    }

    update() {
        // Move Pacman
        this.pacman.x += Math.cos(this.pacman.direction) * this.pacman.speed;
        this.pacman.y += Math.sin(this.pacman.direction) * this.pacman.speed;
        
        // Keep Pacman in bounds
        this.pacman.x = Math.max(this.pacman.radius, Math.min(this.canvas.width - this.pacman.radius, this.pacman.x));
        this.pacman.y = Math.max(this.pacman.radius, Math.min(this.canvas.height - this.pacman.radius, this.pacman.y));
        
        // Update AI ghosts
        this.updateGhosts();
        
        // Check dot collection
        this.dots.forEach(dot => {
            if (!dot.eaten) {
                const distance = Math.sqrt(
                    Math.pow(this.pacman.x - dot.x, 2) + 
                    Math.pow(this.pacman.y - dot.y, 2)
                );
                
                if (distance < this.pacman.radius + 5) {
                    dot.eaten = true;
                    this.score += 10;
                    document.getElementById('pacmanScore').textContent = this.score;
                }
            }
        });
        
        // Check ghost collision
        this.ghosts.forEach(ghost => {
            const distance = Math.sqrt(
                Math.pow(this.pacman.x - ghost.x, 2) + 
                Math.pow(this.pacman.y - ghost.y, 2)
            );
            
            if (distance < this.pacman.radius + 10) {
                this.lives--;
                document.getElementById('pacmanLives').textContent = this.lives;
                if (this.lives <= 0) {
                    alert('Game Over! Final Score: ' + this.score);
                    this.reset();
                } else {
                    // Reset positions
                    this.pacman.x = 300;
                    this.pacman.y = 300;
                }
            }
        });
    }

    draw() {
        // Clear canvas
        this.ctx.fillStyle = 'black';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Draw dots
        this.ctx.fillStyle = 'yellow';
        this.dots.forEach(dot => {
            if (!dot.eaten) {
                this.ctx.beginPath();
                this.ctx.arc(dot.x, dot.y, 3, 0, Math.PI * 2);
                this.ctx.fill();
            }
        });
        
        // Draw Pacman
        this.ctx.fillStyle = 'yellow';
        this.ctx.beginPath();
        this.ctx.arc(this.pacman.x, this.pacman.y, this.pacman.radius, 0, Math.PI * 2);
        this.ctx.fill();
        
        // Draw ghosts
        this.ghosts.forEach(ghost => {
            this.ctx.fillStyle = ghost.color;
            this.ctx.beginPath();
            this.ctx.arc(ghost.x, ghost.y, 12, 0, Math.PI * 2);
            this.ctx.fill();
        });
    }

    updateGhosts() {
        this.ghosts.forEach(ghost => {
            // AI: Move towards Pacman with some randomness
            const dx = this.pacman.x - ghost.x;
            const dy = this.pacman.y - ghost.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance > 0) {
                // Add some randomness to make it more challenging
                const randomFactor = 0.7 + Math.random() * 0.6;
                ghost.x += (dx / distance) * 1.5 * randomFactor;
                ghost.y += (dy / distance) * 1.5 * randomFactor;
            }
            
            // Keep ghosts in bounds
            ghost.x = Math.max(10, Math.min(this.canvas.width - 10, ghost.x));
            ghost.y = Math.max(10, Math.min(this.canvas.height - 10, ghost.y));
        });
    }

    reset() {
        this.pacman.x = 300;
        this.pacman.y = 300;
        this.score = 0;
        this.lives = 3;
        this.dots.forEach(dot => dot.eaten = false);
        document.getElementById('pacmanScore').textContent = this.score;
        document.getElementById('pacmanLives').textContent = this.lives;
    }

    gameLoop() {
        this.update();
        this.draw();
        requestAnimationFrame(() => this.gameLoop());
    }
}

// Frogger Game
class FroggerGame {
    constructor() {
        this.canvas = document.getElementById('froggerCanvas');
        this.ctx = this.canvas.getContext('2d');
        
        this.frog = {
            x: this.canvas.width / 2,
            y: this.canvas.height - 30,
            width: 20,
            height: 20
        };
        
        this.cars = [];
        this.score = 0;
        this.level = 1;
        
        this.setupCars();
        this.setupControls();
        this.gameLoop();
    }

    setupCars() {
        for (let i = 0; i < 5; i++) {
            this.cars.push({
                x: Math.random() * this.canvas.width,
                y: 200 + i * 40,
                width: 40,
                height: 20,
                speed: 2 + Math.random() * 3,
                direction: Math.random() > 0.5 ? 1 : -1,
                lane: i
            });
        }
    }

    setupControls() {
        document.addEventListener('keydown', (e) => {
            switch(e.key) {
                case 'ArrowUp':
                    this.frog.y = Math.max(0, this.frog.y - 30);
                    break;
                case 'ArrowDown':
                    this.frog.y = Math.min(this.canvas.height - this.frog.height, this.frog.y + 30);
                    break;
                case 'ArrowLeft':
                    this.frog.x = Math.max(0, this.frog.x - 30);
                    break;
                case 'ArrowRight':
                    this.frog.x = Math.min(this.canvas.width - this.frog.width, this.frog.x + 30);
                    break;
            }
            
            if (this.frog.y <= 0) {
                this.score += 100;
                this.level++;
                this.frog.y = this.canvas.height - 30;
                this.frog.x = this.canvas.width / 2;
                document.getElementById('froggerScore').textContent = this.score;
                document.getElementById('froggerLevel').textContent = this.level;
            }
        });
    }

    update() {
        // Move cars with AI
        this.cars.forEach(car => {
            // AI: Cars move in their lanes with some variation
            car.x += car.speed * car.direction;
            
            // Wrap around screen
            if (car.direction > 0 && car.x > this.canvas.width) {
                car.x = -car.width;
                car.speed = 2 + Math.random() * 3; // Vary speed
            } else if (car.direction < 0 && car.x < -car.width) {
                car.x = this.canvas.width;
                car.speed = 2 + Math.random() * 3; // Vary speed
            }
            
            // AI: Occasionally change speed
            if (Math.random() < 0.01) {
                car.speed = 2 + Math.random() * 3;
            }
            
            // Check collision
            if (this.frog.x < car.x + car.width &&
                this.frog.x + this.frog.width > car.x &&
                this.frog.y < car.y + car.height &&
                this.frog.y + this.frog.height > car.y) {
                
                this.frog.x = this.canvas.width / 2;
                this.frog.y = this.canvas.height - 30;
                this.score = Math.max(0, this.score - 50);
                document.getElementById('froggerScore').textContent = this.score;
            }
        });
    }

    draw() {
        // Clear canvas
        this.ctx.fillStyle = 'lightgreen';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Draw road
        this.ctx.fillStyle = 'gray';
        this.ctx.fillRect(0, 180, this.canvas.width, 200);
        
        // Draw cars
        this.ctx.fillStyle = 'red';
        this.cars.forEach(car => {
            this.ctx.fillRect(car.x, car.y, car.width, car.height);
        });
        
        // Draw frog
        this.ctx.fillStyle = 'green';
        this.ctx.fillRect(this.frog.x, this.frog.y, this.frog.width, this.frog.height);
    }

    gameLoop() {
        this.update();
        this.draw();
        requestAnimationFrame(() => this.gameLoop());
    }
}
