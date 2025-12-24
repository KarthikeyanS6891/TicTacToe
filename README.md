# Tic Tac Toe

A simple Tic Tac Toe game built with HTML, CSS, and JavaScript.

## How to Play

1. Open `index.html` in your web browser.
2. Click on any empty cell to place your mark (X or O).
3. The game alternates between Player X and Player O.
4. The first player to get 3 of their marks in a row (horizontally, vertically, or diagonally) wins.
5. If all 9 cells are filled and no one has won, the game ends in a draw.
6. Click the "Reset Game" button to start a new game.

## Development

The game logic is separated into `game.js` which is environment-agnostic (works in both Node.js and Browser).
DOM manipulation is handled in `script.js`.

### Running Tests

To run the game logic tests (requires Node.js):

```bash
node test_game.js
```
