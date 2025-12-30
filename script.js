// Game state
let board = ['', '', '', '', '', '', '', '', ''];
let currentPlayer = 'X';
let gameActive = true;
let gameStatus = '';

// DOM elements
const cells = document.querySelectorAll('.cell');
const currentPlayerElement = document.getElementById('current-player');
const gameStatusElement = document.getElementById('game-status');
const resetButton = document.getElementById('reset-btn');

// Winning combinations
const winningConditions = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

// Initialize game
function initGame() {
    cells.forEach((cell, index) => {
        cell.addEventListener('click', () => handleCellClick(index));
    });
    resetButton.addEventListener('click', resetGame);
    updateDisplay();
}

// Handle cell click
function handleCellClick(index) {
    if (board[index] !== '' || !gameActive) {
        return;
    }

    board[index] = currentPlayer;
    updateCell(index);
    
    if (checkWinner()) {
        gameStatus = `Player ${currentPlayer} wins! 🎉`;
        gameActive = false;
        updateDisplay();
        return;
    }

    if (checkDraw()) {
        gameStatus = "It's a draw! 🤝";
        gameActive = false;
        updateDisplay();
        return;
    }

    // Switch player
    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    updateDisplay();
}

// Update cell display
function updateCell(index) {
    const cell = cells[index];
    cell.textContent = board[index];
    cell.classList.add(board[index].toLowerCase());
    cell.classList.add('disabled');
}

// Check for winner
function checkWinner() {
    return winningConditions.some(condition => {
        const [a, b, c] = condition;
        return board[a] && board[a] === board[b] && board[a] === board[c];
    });
}

// Check for draw
function checkDraw() {
    return board.every(cell => cell !== '');
}

// Update display
function updateDisplay() {
    currentPlayerElement.textContent = currentPlayer;
    gameStatusElement.textContent = gameStatus;
    
    if (!gameActive) {
        cells.forEach(cell => cell.classList.add('disabled'));
    }
}

// Reset game
function resetGame() {
    board = ['', '', '', '', '', '', '', '', ''];
    currentPlayer = 'X';
    gameActive = true;
    gameStatus = '';
    
    cells.forEach(cell => {
        cell.textContent = '';
        cell.classList.remove('x', 'o', 'disabled');
    });
    
    updateDisplay();
}

// Start the game
initGame();

