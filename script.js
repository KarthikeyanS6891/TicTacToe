document.addEventListener('DOMContentLoaded', () => {
    const game = new TicTacToe();
    const cells = document.querySelectorAll('.cell');
    const statusDiv = document.getElementById('status');
    const resetBtn = document.getElementById('reset-btn');

    function updateUI() {
        const board = game.getBoard();
        cells.forEach((cell, index) => {
            cell.textContent = board[index] || '';
            cell.className = 'cell'; // Reset classes
            if (board[index]) {
                cell.classList.add(board[index].toLowerCase());
            }
        });
        statusDiv.textContent = game.getStatus();
    }

    cells.forEach(cell => {
        cell.addEventListener('click', () => {
            const index = parseInt(cell.getAttribute('data-index'));
            if (game.makeMove(index)) {
                updateUI();
            }
        });
    });

    resetBtn.addEventListener('click', () => {
        game.reset();
        updateUI();
    });

    // Initial UI update
    updateUI();
});
