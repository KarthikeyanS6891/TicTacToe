const TicTacToe = require('./game.js');
const assert = require('assert');

function runTests() {
    console.log("Running TicTacToe Tests...");

    // Test 1: Initialization
    const game = new TicTacToe();
    assert.deepStrictEqual(game.getBoard(), Array(9).fill(null));
    assert.strictEqual(game.getCurrentPlayer(), 'X');
    assert.strictEqual(game.winner, null);
    assert.strictEqual(game.isDraw, false);
    console.log("Test 1 Passed: Initialization");

    // Test 2: Valid Move
    assert.strictEqual(game.makeMove(0), true);
    assert.strictEqual(game.board[0], 'X');
    assert.strictEqual(game.getCurrentPlayer(), 'O');
    console.log("Test 2 Passed: Valid Move");

    // Test 3: Invalid Move (Occupied)
    assert.strictEqual(game.makeMove(0), false);
    assert.strictEqual(game.getCurrentPlayer(), 'O'); // Should still be O's turn
    console.log("Test 3 Passed: Invalid Move (Occupied)");

    // Test 4: X Wins
    game.reset();
    game.makeMove(0); // X
    game.makeMove(3); // O
    game.makeMove(1); // X
    game.makeMove(4); // O
    game.makeMove(2); // X wins
    assert.strictEqual(game.winner, 'X');
    assert.strictEqual(game.makeMove(5), false); // Cannot move after win
    console.log("Test 4 Passed: X Wins");

    // Test 5: O Wins
    game.reset();
    game.makeMove(0); // X
    game.makeMove(3); // O
    game.makeMove(1); // X
    game.makeMove(4); // O
    game.makeMove(8); // X
    game.makeMove(5); // O wins
    assert.strictEqual(game.winner, 'O');
    console.log("Test 5 Passed: O Wins");

    // Test 6: Draw
    game.reset();
    /*
    X O X
    X O O
    O X X
    */
    game.makeMove(0); // X
    game.makeMove(1); // O
    game.makeMove(2); // X
    game.makeMove(4); // O
    game.makeMove(3); // X
    game.makeMove(5); // O
    game.makeMove(7); // X
    game.makeMove(6); // O
    game.makeMove(8); // X
    assert.strictEqual(game.isDraw, true);
    assert.strictEqual(game.winner, null);
    console.log("Test 6 Passed: Draw");

    console.log("All tests passed!");
}

runTests();
