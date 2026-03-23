document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const boardElement = document.getElementById('sudoku-board');
    const timerElement = document.getElementById('timer');
    const mistakesElement = document.getElementById('mistakes');
    const newGameBtn = document.getElementById('new-game-btn');
    const statusModal = document.getElementById('status-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalMessage = document.getElementById('modal-message');
    const modalCloseBtn = document.getElementById('modal-close-btn');
    const diffBtns = document.querySelectorAll('.diff-btn');
    const numBtns = document.querySelectorAll('.num-btn');
    const eraseBtn = document.getElementById('erase-btn');
    const hintBtn = document.getElementById('hint-btn');

    // Game State
    let board = []; // Current state
    let solution = []; // Target solution
    let initialBoard = []; // Fixed numbers
    let selectedCell = null;
    let errors = 0;
    const maxErrors = 3;
    let timer = 0;
    let timerInterval = null;
    let difficulty = 'easy';
    const difficultyMap = { easy: 40, medium: 30, hard: 22 };

    // --- Sudoku Engine ---

    function generateSudoku() {
        const fullBoard = Array(9).fill().map(() => Array(9).fill(0));
        fillBoard(fullBoard);
        solution = fullBoard.map(row => [...row]);
        
        const puzzle = fullBoard.map(row => [...row]);
        const cellsToKeep = difficultyMap[difficulty];
        let removed = 81 - cellsToKeep;
        
        while (removed > 0) {
            let r = Math.floor(Math.random() * 9);
            let c = Math.floor(Math.random() * 9);
            if (puzzle[r][c] !== 0) {
                puzzle[r][c] = 0;
                removed--;
            }
        }
        
        board = puzzle.map(row => [...row]);
        initialBoard = puzzle.map(row => [...row]);
    }

    function fillBoard(grid) {
        for (let row = 0; row < 9; row++) {
            for (let col = 0; col < 9; col++) {
                if (grid[row][col] === 0) {
                    const nums = [1, 2, 3, 4, 5, 6, 7, 8, 9].sort(() => Math.random() - 0.5);
                    for (let num of nums) {
                        if (isValid(grid, row, col, num)) {
                            grid[row][col] = num;
                            if (fillBoard(grid)) return true;
                            grid[row][col] = 0;
                        }
                    }
                    return false;
                }
            }
        }
        return true;
    }

    function isValid(grid, row, col, num) {
        for (let i = 0; i < 9; i++) {
            if (grid[row][i] === num || grid[i][col] === num) return false;
        }
        const boxRow = Math.floor(row / 3) * 3;
        const boxCol = Math.floor(col / 3) * 3;
        for (let r = boxRow; r < boxRow + 3; r++) {
            for (let c = boxCol; c < boxCol + 3; c++) {
                if (grid[r][c] === num) return false;
            }
        }
        return true;
    }

    // --- UI Logic ---

    function createBoard() {
        boardElement.innerHTML = '';
        for (let r = 0; r < 9; r++) {
            for (let c = 0; c < 9; c++) {
                const cell = document.createElement('div');
                cell.classList.add('cell');
                cell.dataset.row = r;
                cell.dataset.col = c;
                
                if (board[r][c] !== 0) {
                    cell.textContent = board[r][c];
                    cell.classList.add('pre-filled');
                }
                
                cell.addEventListener('click', () => selectCell(cell, r, c));
                boardElement.appendChild(cell);
            }
        }
    }

    function selectCell(cell, r, c) {
        if (selectedCell) {
            document.querySelectorAll('.cell').forEach(cl => cl.classList.remove('selected', 'related', 'same-number'));
        }
        
        selectedCell = { element: cell, row: r, col: c };
        cell.classList.add('selected');
        
        // Highlight related row, col and box
        const boxRow = Math.floor(r / 3) * 3;
        const boxCol = Math.floor(c / 3) * 3;
        
        document.querySelectorAll('.cell').forEach(cl => {
            const row = parseInt(cl.dataset.row);
            const col = parseInt(cl.dataset.col);
            const val = cl.textContent;
            
            if (row === r || col === c || (row >= boxRow && row < boxRow + 3 && col >= boxCol && col < boxCol + 3)) {
                if (cl !== cell) cl.classList.add('related');
            }
            
            if (val && val === cell.textContent) {
                cl.classList.add('same-number');
            }
        });
    }

    function handleInput(num) {
        if (!selectedCell) return;
        const { element, row, col } = selectedCell;
        
        if (initialBoard[row][col] !== 0) return; // Cannot change pre-filled cells

        if (num === solution[row][col]) {
            board[row][col] = num;
            element.textContent = num;
            element.classList.remove('error');
            element.style.animation = 'none';
            element.offsetHeight; // trigger reflow
            element.style.animation = 'fadeIn 0.5s';
            
            checkWin();
            selectCell(element, row, col); // Update highlights
        } else {
            errors++;
            mistakesElement.textContent = `${errors} / ${maxErrors}`;
            element.textContent = num;
            element.classList.add('error');
            
            if (errors >= maxErrors) {
                endGame(false);
            }
        }
    }

    function checkWin() {
        const isComplete = board.every((row, r) => row.every((val, v) => val === solution[r][v]));
        if (isComplete) {
            endGame(true);
        }
    }

    function endGame(win) {
        clearInterval(timerInterval);
        statusModal.classList.remove('hidden');
        modalTitle.textContent = win ? 'Magnífico!' : 'Fim de Jogo';
        modalTitle.style.color = win ? 'var(--success)' : 'var(--error)';
        modalMessage.textContent = win 
            ? `Você venceu em ${timerElement.textContent} com ${errors} erros.` 
            : 'Você atingiu o limite de erros suportados.';
    }

    // --- Helpers ---

    function startTimer() {
        clearInterval(timerInterval);
        timer = 0;
        timerInterval = setInterval(() => {
            timer++;
            const m = Math.floor(timer / 60).toString().padStart(2, '0');
            const s = (timer % 60).toString().padStart(2, '0');
            timerElement.textContent = `${m}:${s}`;
        }, 1000);
    }

    function initGame() {
        generateSudoku();
        createBoard();
        startTimer();
        errors = 0;
        mistakesElement.textContent = `0 / ${maxErrors}`;
        statusModal.classList.add('hidden');
        selectedCell = null;
    }

    // --- Event Listeners ---

    newGameBtn.addEventListener('click', initGame);
    modalCloseBtn.addEventListener('click', initGame);

    diffBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            diffBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            difficulty = btn.dataset.level;
            initGame();
        });
    });

    numBtns.forEach(btn => {
        btn.addEventListener('click', () => handleInput(parseInt(btn.dataset.num)));
    });

    eraseBtn.addEventListener('click', () => {
        if (!selectedCell || initialBoard[selectedCell.row][selectedCell.col] !== 0) return;
        selectedCell.element.textContent = '';
        selectedCell.element.classList.remove('error');
        board[selectedCell.row][selectedCell.col] = 0;
    });

    hintBtn.addEventListener('click', () => {
        if (!selectedCell || initialBoard[selectedCell.row][selectedCell.col] !== 0) return;
        const { row, col } = selectedCell;
        handleInput(solution[row][col]);
    });

    document.addEventListener('keydown', (e) => {
        if (e.key >= '1' && e.key <= '9') handleInput(parseInt(e.key));
        if (e.key === 'Backspace' || e.key === 'Delete') eraseBtn.click();
    });

    // Start
    initGame();
});
