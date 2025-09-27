import WebSocket from "ws";
import {Chess} from "chess.js"
import { GAME_OVER, INIT_GAME, MOVE } from "./Message";
export class game {

public player1: WebSocket
public player2: WebSocket
private startTime:Date
private board: Chess


    constructor(player1:WebSocket,player2:WebSocket){
        this.player1 = player1
        this.player2 = player2
        this.startTime  = new Date()
        this.board = new Chess()
        this.player1.send(JSON.stringify({
            type:INIT_GAME,
            payload : {
                color :"w"
            },
            boardState:this.board.board()
        }))
    
        this.player2.send(JSON.stringify({
            type:INIT_GAME,
            payload : {
                color :"b"
            },
            boardState:this.board.board()
        }))
    
    }
      
      makeMove(socket: WebSocket, move:{
        from: string, 
        to: string 
        }){

        // validation here
        // making a move
        try {
            this.board.move(move);
            this.board.board()
        } catch (error) {
            console.log(error);
            
            return;
        }


        // checking is the game over or not
        if (this.board.isGameOver()) {
            const message =JSON.stringify({
                type: GAME_OVER,
                payload: {
                    winner: this.board.turn() === "w" ? 'b' : 'w'
                }
            })
            this.player1.send(message)
            this.player2.send(message)
            return;
        }
       

        

        // updating the move for both the artist 
        
         

        const Message= JSON.stringify({
                type: MOVE,
                payload: move,
                boardState:this.board.board()
            })
            this.player1.send(Message)
            this.player2.send(Message)
        // send the updated board to both players



    }


    gameover_test(socket:WebSocket){
         const message =JSON.stringify({
                type: GAME_OVER,
                payload: {
                    winner: this.board.turn() === "w" ? 'black' : 'white'
                }
            })
            this.player1.send(message)
            this.player2.send(message)
             console.log("hi")
            return;
        
    }




}