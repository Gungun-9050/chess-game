"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.socketConnection = socketConnection;
const ws_1 = require("ws");
const GameManager_1 = require("../../GameManager");
function socketConnection(server) {
    const wss = new ws_1.WebSocketServer({ server });
    const gamemanager = new GameManager_1.GameManager();
    wss.on('connection', function connection(ws) {
        wss.on('error', console.error);
        console.log("socket connected");
        gamemanager.addUser(ws);
        ws.on('close', () => {
            gamemanager.removeUser(ws);
        });
        console.log("socket part done");
        // ws.on('message', function message(data) {
        //   console.log('received: %s', data);
        //   // console.log("hello world");
        // });
        // ws.send('msg = e5 e7');
    });
}
