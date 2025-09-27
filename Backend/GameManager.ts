import WebSocket, { WebSocketServer } from "ws"
import { game } from "./game"
import { GAME_OVER, INIT_GAME, MOVE } from "./Message"
export class GameManager {
private pendingUser: WebSocket|null
private games:game[]
private users:WebSocket[]

 constructor (){
        this.pendingUser=null
        this.games =[]
        this.users= []       
    }
    addUser(socket:WebSocket){
        this.users.push(socket)
        this.addHandler(socket)

    }
    
    removeUser(socket:WebSocket){
        this.users = this.users.filter(users => users!==socket)

    }

         
    private addHandler(socket:WebSocket){
        socket.on("message",(data)=>{
            const message = JSON.parse(data.toString())

            if (message.type == INIT_GAME) {
                if (this.pendingUser) {
                    const Game = new game(this.pendingUser,socket)
                    this.games.push(Game)
                    this.pendingUser = null                    
                } else {
                    this.pendingUser = socket
                }
            } 
            if(message.type==MOVE){
                const game = this.games.find(game=>game.player1===socket ||game.player2===socket)

                if(game){
                    game.makeMove(socket,message.payload)
                }
            }
             if(message.type==GAME_OVER){
                const game = this.games.find(game=>game.player1===socket ||game.player2===socket)

                if(game){
                    game.gameover_test(socket)
                }
            }
        }
 
    
    )
           socket.on('error', err => {
               console.log(err);
            
          })

    }
         




}