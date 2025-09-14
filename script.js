// Game Hub - Main JavaScript File
class GameHub {
    constructor() {
        this.games = [];
        this.currentGame = null;
        this.modal = document.getElementById('gameModal');
        this.gamesGrid = document.getElementById('gamesGrid');
        this.searchInput = document.getElementById('gameSearch');
        this.filterButtons = document.querySelectorAll('.filter-btn');
        
        this.initializeGames();
        this.attachEventListeners();
        this.renderGames();
    }

    initializeGames() {
        this.games = [
            {
                id: 'snake',
                title: 'Snake Game',
                description: '🎮 Opens Slither.io - Classic snake game where you control a snake to eat food and grow longer.',
                category: 'arcade',
                icon: '🐍',
                instructions: 'Click to play Slither.io - the ultimate snake game!',
                difficulty: 'Easy'
            },
            {
                id: 'tictactoe',
                title: 'Tic Tac Toe',
                description: '⭕ Opens PlayTicTacToe.org - Play the classic game of Tic Tac Toe against the computer.',
                category: 'puzzle',
                icon: '⭕',
                instructions: 'Click to play the original Tic Tac Toe game online!',
                difficulty: 'Easy'
            },
            {
                id: 'memory',
                title: 'Memory Game',
                description: '🧠 Opens CoolMathGames.com - Test your memory by matching pairs of cards.',
                category: 'puzzle',
                icon: '🧠',
                instructions: 'Click to play Memory Game online!',
                difficulty: 'Medium'
            },
            {
                id: 'pong',
                title: 'Pong',
                description: '🏓 Opens CoolMathGames.com - Classic Pong game - bounce the ball past your opponent.',
                category: 'arcade',
                icon: '🏓',
                instructions: 'Click to play Pong online!',
                difficulty: 'Medium'
            },
            {
                id: 'breakout',
                title: 'Breakout',
                description: '🧱 Opens CoolMathGames.com - Break all the bricks by bouncing the ball with your paddle.',
                category: 'action',
                icon: '🧱',
                instructions: 'Click to play Breakout online!',
                difficulty: 'Medium'
            },
            {
                id: 'tetris',
                title: 'Tetris',
                description: '🧩 Opens Tetris.com - Classic falling blocks puzzle game.',
                category: 'puzzle',
                icon: '🧩',
                instructions: 'Click to play the official Tetris game!',
                difficulty: 'Hard'
            },
            {
                id: 'ludo',
                title: 'Ludo',
                description: '🎲 Opens LudoKing.com - Classic board game where you race your tokens to the center.',
                category: 'strategy',
                icon: '🎲',
                instructions: 'Click to play the official Ludo King game!',
                difficulty: 'Medium'
            },
            {
                id: 'chess',
                title: 'Chess',
                description: '♟️ Opens Chess.com - The classic strategy game of kings and queens.',
                category: 'strategy',
                icon: '♟️',
                instructions: 'Click to play chess against computer on Chess.com!',
                difficulty: 'Hard'
            },
            {
                id: 'sudoku',
                title: 'Sudoku',
                description: 'Fill the 9x9 grid with numbers 1-9 without repeating in rows, columns, or boxes.',
                category: 'puzzle',
                icon: '🔢',
                instructions: 'Click cells to select and type numbers 1-9. Complete the grid to win!',
                difficulty: 'Medium'
            },
            {
                id: 'hangman',
                title: 'Hangman',
                description: 'Guess the word letter by letter before the hangman is drawn.',
                category: 'puzzle',
                icon: '🪢',
                instructions: 'Click letters to guess. Find the word before you run out of lives!',
                difficulty: 'Easy'
            },
            {
                id: 'wordsearch',
                title: 'Word Search',
                description: 'Find hidden words in a grid of letters.',
                category: 'puzzle',
                icon: '🔍',
                instructions: 'Click and drag to select words. Find all words in the list!',
                difficulty: 'Medium'
            },
            {
                id: '2048',
                title: '2048',
                description: '🔢 Opens Play2048.co - Slide numbered tiles to combine them and reach 2048.',
                category: 'puzzle',
                icon: '🔢',
                instructions: 'Click to play the original 2048 game!',
                difficulty: 'Medium'
            },
            {
                id: 'spaceinvaders',
                title: 'Space Invaders',
                description: '👾 Opens CoolMathGames.com - Defend Earth from invading aliens in this classic arcade game.',
                category: 'action',
                icon: '👾',
                instructions: 'Click to play Space Invaders online!',
                difficulty: 'Medium'
            },
            {
                id: 'pacman',
                title: 'Pac-Man',
                description: '👻 Opens Pacman.com - Eat all the dots while avoiding the ghosts in this classic maze game.',
                category: 'arcade',
                icon: '👻',
                instructions: 'Click to play the official Pac-Man game!',
                difficulty: 'Medium'
            },
            {
                id: 'frogger',
                title: 'Frogger',
                description: '🐸 Opens CoolMathGames.com - Help the frog cross the busy road and river safely.',
                category: 'arcade',
                icon: '🐸',
                instructions: 'Click to play Frogger online!',
                difficulty: 'Medium'
            }
        ];
    }

    attachEventListeners() {
        // Search functionality
        this.searchInput.addEventListener('input', (e) => {
            this.filterGames(e.target.value);
        });

        // Search button
        document.getElementById('searchBtn').addEventListener('click', () => {
            this.filterGames(this.searchInput.value);
        });

        // Category filtering
        this.filterButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.filterButtons.forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                this.filterByCategory(e.target.dataset.category);
            });
        });

        // Modal close events
        document.querySelector('.close').addEventListener('click', () => {
            this.closeModal();
        });

        document.getElementById('closeGame').addEventListener('click', () => {
            this.closeModal();
        });

        document.getElementById('restartGame').addEventListener('click', () => {
            if (this.currentGame) {
                this.startGame(this.currentGame.id);
            }
        });

        // Close modal when clicking outside
        window.addEventListener('click', (e) => {
            if (e.target === this.modal) {
                this.closeModal();
            }
        });

        // Navigation
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                this.handleNavigation(link.getAttribute('href').substring(1));
            });
        });

        // Mini game cards in categories section
        document.addEventListener('click', (e) => {
            if (e.target.closest('.mini-game-card')) {
                const gameId = e.target.closest('.mini-game-card').dataset.game;
                if (gameId) {
                    this.startGame(gameId);
                }
            }
        });
    }

    renderGames() {
        this.gamesGrid.innerHTML = '';
        this.games.forEach(game => {
            const gameCard = this.createGameCard(game);
            this.gamesGrid.appendChild(gameCard);
        });
        this.updateCategoryCounts();
    }

    updateCategoryCounts() {
        const categories = ['all', 'arcade', 'puzzle', 'action', 'strategy'];
        categories.forEach(category => {
            const button = document.querySelector(`[data-category="${category}"]`);
            if (button) {
                const count = category === 'all' 
                    ? this.games.length 
                    : this.games.filter(game => game.category === category).length;
                button.textContent = category === 'all' ? 'All' : category.charAt(0).toUpperCase() + category.slice(1);
                button.textContent += ` (${count})`;
            }
        });
    }

    createGameCard(game) {
        const card = document.createElement('div');
        card.className = 'game-card';
        card.dataset.category = game.category;
        
        card.innerHTML = `
            <div class="game-card-image">
                <span style="font-size: 4rem;">${game.icon}</span>
            </div>
            <div class="game-card-content">
                <h3>${game.title}</h3>
                <p>${game.description}</p>
                <div class="game-card-meta">
                    <span class="game-category">${game.category}</span>
                    <button class="play-btn" onclick="gameHub.startGame('${game.id}')">
                        <i class="fas fa-play"></i> Play
                    </button>
                </div>
            </div>
        `;
        
        return card;
    }

    startGame(gameId) {
        const game = this.games.find(g => g.id === gameId);
        if (!game) return;

        this.currentGame = game;
        
        // Original game websites links - All online playable
        const originalGameLinks = {
            'ludo': 'https://ludoking.com/',
            'chess': 'https://www.chess.com/play/computer',
            'sudoku': 'https://sudoku.com/',
            'tetris': 'https://tetris.com/play-tetris',
            'snake': 'https://slither.io/',
            'pacman': 'https://pacman.com/en/',
            '2048': 'https://play2048.co/',
            'hangman': 'https://www.hangmanwords.com/play',
            'wordsearch': 'https://thewordsearch.com/',
            'pong': 'https://www.coolmathgames.com/0-pong',
            'breakout': 'https://www.coolmathgames.com/0-breakout',
            'spaceinvaders': 'https://www.coolmathgames.com/0-space-invaders',
            'frogger': 'https://www.coolmathgames.com/0-frogger',
            'memory': 'https://www.coolmathgames.com/0-memory',
            'tictactoe': 'https://playtictactoe.org/'
        };

        // If this game has an original link, open it
        if (originalGameLinks[gameId]) {
            window.open(originalGameLinks[gameId], '_blank');
            return;
        }
        
        this.openModal(game);
        
        // Clear previous game
        const gameContainer = document.getElementById('gameContainer');
        gameContainer.innerHTML = '';

        // Load the specific game (only for games without original links)
        switch (gameId) {
            case 'tictactoe':
                this.loadTicTacToeGame();
                break;
            // All other games now open their original websites
        }
    }

    openModal(game) {
        document.getElementById('modalGameTitle').textContent = game.title;
        document.getElementById('modalGameDescription').textContent = game.description;
        this.modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }

    closeModal() {
        this.modal.style.display = 'none';
        document.body.style.overflow = 'auto';
        this.currentGame = null;
    }

    filterGames(searchTerm) {
        // Clear category filter buttons when searching
        this.filterButtons.forEach(b => b.classList.remove('active'));
        this.filterButtons[0].classList.add('active'); // Activate "All" button
        
        const filteredGames = this.games.filter(game => 
            game.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            game.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
            game.category.toLowerCase().includes(searchTerm.toLowerCase())
        );
        
        this.gamesGrid.innerHTML = '';
        if (filteredGames.length === 0) {
            const noGamesMessage = document.createElement('div');
            noGamesMessage.className = 'no-games-message';
            noGamesMessage.innerHTML = `
                <div style="text-align: center; padding: 2rem; color: #666;">
                    <i class="fas fa-search" style="font-size: 3rem; margin-bottom: 1rem; opacity: 0.5;"></i>
                    <h3>No games found</h3>
                    <p>Try searching with different keywords or browse all games.</p>
                </div>
            `;
            this.gamesGrid.appendChild(noGamesMessage);
        } else {
            filteredGames.forEach(game => {
                const gameCard = this.createGameCard(game);
                this.gamesGrid.appendChild(gameCard);
            });
        }
        this.updateCategoryCounts();
    }

    filterByCategory(category) {
        // Clear search when filtering by category
        this.searchInput.value = '';
        
        const filteredGames = category === 'all' 
            ? this.games 
            : this.games.filter(game => game.category === category);
        
        this.gamesGrid.innerHTML = '';
        if (filteredGames.length === 0) {
            const noGamesMessage = document.createElement('div');
            noGamesMessage.className = 'no-games-message';
            noGamesMessage.innerHTML = `
                <div style="text-align: center; padding: 2rem; color: #666;">
                    <i class="fas fa-search" style="font-size: 3rem; margin-bottom: 1rem; opacity: 0.5;"></i>
                    <h3>No games found</h3>
                    <p>Try searching with different keywords or browse all games.</p>
                </div>
            `;
            this.gamesGrid.appendChild(noGamesMessage);
        } else {
            filteredGames.forEach(game => {
                const gameCard = this.createGameCard(game);
                this.gamesGrid.appendChild(gameCard);
            });
        }
        this.updateCategoryCounts();
        
        // Scroll to games section when filtering
        const gamesSection = document.getElementById('games');
        if (gamesSection) {
            gamesSection.scrollIntoView({ behavior: 'smooth' });
        }
    }

    handleNavigation(section) {
        // Smooth scroll to section
        const element = document.getElementById(section);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    }

    // Game implementations will be added here
    loadSnakeGame() {
        // Snake game implementation
        const gameContainer = document.getElementById('gameContainer');
        gameContainer.innerHTML = `
            <div class="game-ui">
                <div class="game-score">Score: <span id="snakeScore">0</span></div>
                <div class="game-instructions">Use arrow keys to control the snake. Eat the red food to grow and score points!</div>
                <canvas id="snakeCanvas" class="game-canvas" width="400" height="400"></canvas>
            </div>
        `;
        
        // Initialize Snake Game
        new SnakeGame();
    }

    loadTicTacToeGame() {
        const gameContainer = document.getElementById('gameContainer');
        gameContainer.innerHTML = `
            <div class="game-ui">
                <div class="game-score">Tic Tac Toe</div>
                <div class="game-instructions">Click on empty squares to make your move. Get three in a row to win!</div>
                <div id="tictactoeBoard" style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 5px; max-width: 300px; margin: 0 auto;">
                    ${Array(9).fill().map((_, i) => `<div class="tictactoe-cell" data-index="${i}" style="width: 80px; height: 80px; border: 2px solid #333; display: flex; align-items: center; justify-content: center; font-size: 2rem; cursor: pointer; background: white;"></div>`).join('')}
                </div>
                <div id="gameStatus" style="margin-top: 1rem; font-weight: bold;"></div>
            </div>
        `;
        
        new TicTacToeGame();
    }

    loadMemoryGame() {
        const gameContainer = document.getElementById('gameContainer');
        gameContainer.innerHTML = `
            <div class="game-ui">
                <div class="game-score">Moves: <span id="memoryMoves">0</span> | Matches: <span id="memoryMatches">0</span></div>
                <div class="game-instructions">Click cards to flip them and find matching pairs.</div>
                <div id="memoryBoard" style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; max-width: 400px; margin: 0 auto;">
                </div>
            </div>
        `;
        
        new MemoryGame();
    }

    loadPongGame() {
        const gameContainer = document.getElementById('gameContainer');
        gameContainer.innerHTML = `
            <div class="game-ui">
                <div class="game-score">Player: <span id="pongPlayerScore">0</span> | Computer: <span id="pongComputerScore">0</span></div>
                <div class="game-instructions">Use W/S keys to move your paddle up and down.</div>
                <canvas id="pongCanvas" class="game-canvas" width="600" height="400"></canvas>
            </div>
        `;
        
        new PongGame();
    }

    loadBreakoutGame() {
        const gameContainer = document.getElementById('gameContainer');
        gameContainer.innerHTML = `
            <div class="game-ui">
                <div class="game-score">Score: <span id="breakoutScore">0</span> | Lives: <span id="breakoutLives">3</span></div>
                <div class="game-instructions">Move paddle left/right with arrow keys. Break all bricks to win!</div>
                <canvas id="breakoutCanvas" class="game-canvas" width="600" height="400"></canvas>
            </div>
        `;
        
        new BreakoutGame();
    }

    loadTetrisGame() {
        const gameContainer = document.getElementById('gameContainer');
        gameContainer.innerHTML = `
            <div class="game-ui">
                <div class="game-score">Score: <span id="tetrisScore">0</span> | Lines: <span id="tetrisLines">0</span></div>
                <div class="game-instructions">Use arrow keys to move and rotate pieces. Complete rows to clear them.</div>
                <canvas id="tetrisCanvas" class="game-canvas" width="300" height="600"></canvas>
            </div>
        `;
        
        new TetrisGame();
    }


    loadChessGame() {
        const gameContainer = document.getElementById('gameContainer');
        gameContainer.innerHTML = `
            <div class="game-ui">
                <div class="game-score">Chess Game - Play against AI!</div>
                <div class="game-instructions">Click to select and move pieces. You are White, AI is Black. Try to checkmate the AI king!</div>
                <div id="chessBoard"></div>
                <div id="gameStatus"></div>
            </div>
        `;
        
        new ChessGame();
    }

    loadSudokuGame() {
        const gameContainer = document.getElementById('gameContainer');
        gameContainer.innerHTML = `
            <div class="game-ui">
                <div class="game-score">Sudoku Puzzle</div>
                <div class="game-instructions">Click cells to select and type numbers 1-9. Complete the grid to win!</div>
                <div id="sudokuGrid" style="display: grid; grid-template-columns: repeat(9, 1fr); gap: 2px; max-width: 450px; margin: 0 auto; border: 3px solid #333;"></div>
                <div style="text-align: center; margin-top: 1rem;">
                    <button id="checkSudoku" style="padding: 0.5rem 1rem; background: #28a745; color: white; border: none; border-radius: 5px; cursor: pointer;">Check Solution</button>
                    <button id="newSudoku" style="padding: 0.5rem 1rem; background: #667eea; color: white; border: none; border-radius: 5px; cursor: pointer;">New Puzzle</button>
                </div>
            </div>
        `;
        
        new SudokuGame();
    }

    loadHangmanGame() {
        const gameContainer = document.getElementById('gameContainer');
        gameContainer.innerHTML = `
            <div class="game-ui">
                <div class="game-score">Lives: <span id="hangmanLives">6</span> | Word: <span id="hangmanWord"></span></div>
                <div class="game-instructions">Click letters to guess. Find the word before you run out of lives!</div>
                <div id="hangmanDisplay" style="text-align: center; margin: 1rem 0; font-size: 2rem; min-height: 100px;"></div>
                <div id="letterGrid" style="display: grid; grid-template-columns: repeat(6, 1fr); gap: 5px; max-width: 300px; margin: 0 auto;"></div>
                <div style="text-align: center; margin-top: 1rem;">
                    <button id="newHangmanWord" style="padding: 0.5rem 1rem; background: #667eea; color: white; border: none; border-radius: 5px; cursor: pointer;">New Word</button>
                </div>
            </div>
        `;
        
        new HangmanGame();
    }

    loadWordSearchGame() {
        const gameContainer = document.getElementById('gameContainer');
        gameContainer.innerHTML = `
            <div class="game-ui">
                <div class="game-score">Words Found: <span id="wordsFound">0</span> / <span id="totalWords">6</span></div>
                <div class="game-instructions">Click and drag to select words. Find all words in the list!</div>
                <div id="wordList" style="text-align: center; margin-bottom: 1rem; font-weight: bold;"></div>
                <div id="wordSearchGrid" style="display: grid; grid-template-columns: repeat(10, 1fr); gap: 2px; max-width: 400px; margin: 0 auto;"></div>
                <div style="text-align: center; margin-top: 1rem;">
                    <button id="newWordSearch" style="padding: 0.5rem 1rem; background: #667eea; color: white; border: none; border-radius: 5px; cursor: pointer;">New Puzzle</button>
                </div>
            </div>
        `;
        
        new WordSearchGame();
    }

    load2048Game() {
        const gameContainer = document.getElementById('gameContainer');
        gameContainer.innerHTML = `
            <div class="game-ui">
                <div class="game-score">Score: <span id="game2048Score">0</span> | Best: <span id="game2048Best">0</span></div>
                <div class="game-instructions">Use arrow keys to slide tiles. Combine same numbers to reach 2048!</div>
                <div id="game2048Grid" style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; max-width: 400px; margin: 0 auto; background: #bbada0; padding: 10px; border-radius: 10px;"></div>
                <div style="text-align: center; margin-top: 1rem;">
                    <button id="new2048Game" style="padding: 0.5rem 1rem; background: #667eea; color: white; border: none; border-radius: 5px; cursor: pointer;">New Game</button>
                </div>
            </div>
        `;
        
        new Game2048();
    }

    loadSpaceInvadersGame() {
        const gameContainer = document.getElementById('gameContainer');
        gameContainer.innerHTML = `
            <div class="game-ui">
                <div class="game-score">Score: <span id="spaceInvadersScore">0</span> | Lives: <span id="spaceInvadersLives">3</span></div>
                <div class="game-instructions">Use arrow keys to move and spacebar to shoot. Destroy all aliens!</div>
                <canvas id="spaceInvadersCanvas" class="game-canvas" width="600" height="400"></canvas>
            </div>
        `;
        
        new SpaceInvadersGame();
    }

    loadPacmanGame() {
        const gameContainer = document.getElementById('gameContainer');
        gameContainer.innerHTML = `
            <div class="game-ui">
                <div class="game-score">Score: <span id="pacmanScore">0</span> | Lives: <span id="pacmanLives">3</span></div>
                <div class="game-instructions">Use arrow keys to move Pac-Man. Eat all dots while avoiding ghosts!</div>
                <canvas id="pacmanCanvas" class="game-canvas" width="600" height="400"></canvas>
            </div>
        `;
        
        new PacmanGame();
    }

    loadFroggerGame() {
        const gameContainer = document.getElementById('gameContainer');
        gameContainer.innerHTML = `
            <div class="game-ui">
                <div class="game-score">Score: <span id="froggerScore">0</span> | Level: <span id="froggerLevel">1</span></div>
                <div class="game-instructions">Use arrow keys to move the frog. Avoid cars and cross safely!</div>
                <canvas id="froggerCanvas" class="game-canvas" width="600" height="400"></canvas>
            </div>
        `;
        
        new FroggerGame();
    }

}

// Initialize the game hub when the page loads
let gameHub;
document.addEventListener('DOMContentLoaded', () => {
    gameHub = new GameHub();
});
