"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.game = void 0;
const chess_js_1 = require("chess.js");
const Message_1 = require("./Message");
class game {
    constructor(player1, player2) {
        this.player1 = player1;
        this.player2 = player2;
        this.startTime = new Date();
        this.board = new chess_js_1.Chess();
        this.player1.send(JSON.stringify({
            type: Message_1.INIT_GAME,
            payload: {
                color: "w"
            },
            boardState: this.board.board()
        }));
        this.player2.send(JSON.stringify({
            type: Message_1.INIT_GAME,
            payload: {
                color: "b"
            },
            boardState: this.board.board()
        }));
    }
    makeMove(socket, move) {
        // validation here
        // making a move
        try {
            this.board.move(move);
            this.board.board();
        }
        catch (error) {
            console.log(error);
            return;
        }
        // checking is the game over or not
        if (this.board.isGameOver()) {
            const message = JSON.stringify({
                type: Message_1.GAME_OVER,
                payload: {
                    winner: this.board.turn() === "w" ? 'b' : 'w'
                }
            });
            this.player1.send(message);
            this.player2.send(message);
            return;
        }
        // updating the move for both the artist 
        const Message = JSON.stringify({
            type: Message_1.MOVE,
            payload: move,
            boardState: this.board.board()
        });
        this.player1.send(Message);
        this.player2.send(Message);
        // send the updated board to both players
    }
    gameover_test(socket) {
        const message = JSON.stringify({
            type: Message_1.GAME_OVER,
            payload: {
                winner: this.board.turn() === "w" ? 'black' : 'white'
            }
        });
        this.player1.send(message);
        this.player2.send(message);
        console.log("hi");
        return;
    }
}
exports.game = game;
