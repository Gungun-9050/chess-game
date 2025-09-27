import {WebSocketServer} from 'ws';
import { GameManager } from '../../GameManager';
import { Server } from 'http';

export function socketConnection(server:Server){


const wss = new WebSocketServer({server});
const gamemanager =  new GameManager()

wss.on('connection', function connection(ws) {
    wss.on('error', console.error);
    
    console.log("socket connected");
    gamemanager.addUser(ws)
    
    ws.on('close', ()=> {
      gamemanager.removeUser(ws)
    } )
    console.log("socket part done");
    
    
    // ws.on('message', function message(data) {
      //   console.log('received: %s', data);
      //   // console.log("hello world");
      
      // });
      
      // ws.send('msg = e5 e7');
    });
    
    
  } 
  