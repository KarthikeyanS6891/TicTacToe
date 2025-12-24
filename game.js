class TicTacToe {
    constructor() {
        this.board = Array(9).fill(null);
        this.currentPlayer = 'X';
        this.winner = null;
        this.isDraw = false;
    }

    makeMove(index) {
        if (this.board[index] || this.winner || this.isDraw) {
            return false;
        }

        this.board[index] = this.currentPlayer;
        
        if (this.checkWin()) {
            this.winner = this.currentPlayer;
        } else if (this.board.every(cell => cell !== null)) {
            this.isDraw = true;
        } else {
            this.currentPlayer = this.currentPlayer === 'X' ? 'O' : 'X';
        }
        
        return true;
    }

    checkWin() {
        const winPatterns = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
            [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
            [0, 4, 8], [2, 4, 6]             // Diagonals
        ];

        return winPatterns.some(pattern => {
            const [a, b, c] = pattern;
            return this.board[a] && 
                   this.board[a] === this.board[b] && 
                   this.board[a] === this.board[c];
        });
    }

    reset() {
        this.board = Array(9).fill(null);
        this.currentPlayer = 'X';
        this.winner = null;
        this.isDraw = false;
    }

    getCurrentPlayer() {
        return this.currentPlayer;
    }

    getBoard() {
        return [...this.board];
    }
    
    getStatus() {
        if (this.winner) return `Winner: ${this.winner}`;
        if (this.isDraw) return "Draw!";
        return `Next Player: ${this.currentPlayer}`;
    }
}

// Export for Node.js or attach to window for Browser
if (typeof module !== 'undefined' && module.exports) {
    module.exports = TicTacToe;
} else {
    window.TicTacToe = TicTacToe;
}
