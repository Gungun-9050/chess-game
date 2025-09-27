import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import cookieParser from 'cookie-parser'
import bodyParser from 'body-parser'
import http from 'http'
import { socketConnection } from './src/socket/ws';
import route from './src/routes/authRoute'

dotenv.config()
const PORT = process.env.PORT


const app = express();
app.use(cors({
   origin: 'http://localhost:5173',
   credentials:true
}))

app.use(cookieParser())
app.use(bodyParser.json())


export const server = http.createServer(app)
server.listen(PORT,()=>{
    console.log("listening to port:",PORT)

})

app.use('/auth',route )
app.get("/test", ()=>{

    //console.log('hiii')

})
socketConnection(server)