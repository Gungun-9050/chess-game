import React, { use, useEffect, useState } from 'react'
import { socket } from '../socket'
import { ChessBoard } from '../Components/ChessBoard'
import type { Color, PieceSymbol, Square } from 'chess.js'
import { useNavigate } from 'react-router'
import { Flag, Plus, User, UserPlus } from 'lucide-react'
import { useUser } from '../Components/Context'
export const INIT_GAME = 'init_game'
export const MOVE = 'move'
export const GAME_OVER = 'game_over'


const GamePage = () => {

  const {authUser} = useUser()


  const navigate = useNavigate()

  

   const [board , setBoard]=useState<
   ({
    square: Square;
    type: PieceSymbol;
    color: Color;
    } | null)[][]>([])

   const [gameStarted,setGameStarted]= useState(false)
   const [findingMatch,setFindingMatch]=useState(false)
   const[playerColor,setPlayerColor]=useState<"w"|"b"|null>(null)
   const[history,setHistory]=useState<any[][]>([])
   const[gameOver,setGameover]=useState(false)
   const[winner,setWinner]=useState()
  
   

   const webSocket = socket()
   
  useEffect(()=>{ 
    if(!webSocket){
      return
    }
        webSocket.onmessage = (event)=>{
        const message = JSON.parse(event.data)
        switch(message.type ){
          case  INIT_GAME :
            console.log("game initialized") 
            setGameStarted(true)
            setPlayerColor(message.payload.color)
            setBoard(message.boardState)
            break

            case MOVE:
              setBoard(message.boardState) 
              setHistory(prevHistory => [...prevHistory,[message.payload.from,message.payload.to]])
            break  
            
            

            case GAME_OVER:
              setGameover(true)
              setWinner(message.payload.winner)
              

              
        }
        }  })


        useEffect(()=>{


        },[history])



  if(!webSocket){
    return(
      <div>
        connecting...
      </div>
    )
  }


  return (
    <div>

    {gameStarted==true?
     <div className=" flex justify-start w-screen items-center px-10 h-screen py-10 gap-10 ">
                  {/* SIDE CHART */}
                  <div className=" flex flex-col justify-center items-center gap-4 py-10 bg-[#202020] h-full rounded-xl w-1/4 ">
                      <p className="text-3xl">Game Info</p>
                      <div className="bg-[#232323] h-4/5 w-4/5 rounded-lg">                      
                        <table className="border-none text-white border-2 rounded-lg border-separate w-full  bg-[#232323]">
                          
                          <thead className="block w-full">

                            <tr className=" flex justify-evenly rounded-lg py-2 ">
                              <th className="  ">From</th>
                              <th className=" ">To</th>
                            </tr>
                          </thead>


                          <tbody className="max-h-96 overflow-y-scroll block" >
                              { history.map((row, i) => (
                                <tr key={i} className= {` flex justify-evenly rounded-lg ${i%2===0? 'bg-[#303030]' : 'bg-[#252525]'}`}>
                                    { row.map((cell, j)=> (
                                      <td key={j} className=" py-1  ">{cell}</td>                
                                    ))}
                                  </tr>
              
                                )) }   
                          </tbody>
                        </table>
                      </div>
                      <button
                        className="bg-[#404040] rounded-lg px-6 py-3 flex gap-2 " 
                        onClick={() =>
                          webSocket.send(JSON.stringify({
                          type:GAME_OVER
                        }))
                        }>
                          <Flag />
                          Resign
                      </button>
                  </div>

                  {/* CHESS BOARD */}
                  
                   <div className="flex flex-col justify-center gap-2 items-center w-fit h-2/6">
                    <div className="flex justify-between w-full p-2 items-center">
                      <div className="flex justify-center gap-1 items-center">
                      <User/>
                      <div className="flex flex-col">
                        <p>Opponent</p>
                        <p className="text-xs font-thin text-[#595959]">Rating:1500</p>
                      </div>
                      </div>
                      <div className="bg-[#404040] rounded-lg px-4 py-2">05:00</div>
                    </div>
                    
                    <ChessBoard socket= {webSocket} board = {board} playerColor= {playerColor} /> 
                    <div className="flex justify-between w-full p-2 items-center">
                      <div className="flex justify-center gap-1 items-center">
                      <User/>
                      <div className="flex flex-col">
                        <p>{authUser.name}</p>
                        <p className="text-xs font-thin text-[#595959]">Rating: {authUser.rating}</p>
                      </div>
                      </div>
                      <div className="bg-[#404040] rounded-lg px-4 py-2">04:59</div>
                    </div>
                  </div>
                  

                </div>
     :

    <div className='flex justify-center items-center  w-screen'>

       {/* WATERMARK */}
        <div className='h-5/6 absolute   flex justify-center items-center opacity-20  rotate-12'>
            <img className='h-3/5' src="chessBoard.jpg" alt="" />
        </div>

    {findingMatch==true?
     <div className='h-screen flex justify-center items-center font-bold text-4xl'>
      Waiting for an opponent...
    </div> : 

    <div className=' flex  flex-col items-center justify-center w-screen h-screen'>
      
      
            
            <div className='h-screen flex flex-col justify-between items-center w-screen z-10 relative'>

          
    <div className='flex flex-col  h-screen justify-center items-center bg-[#1a1a1a]/80 px-4 py-12 gap-5 '>
      <div className='text-5xl'>
        <p>Choose your Opponent</p>
      </div>


     <div className='flex  flex-col justify-center items-center   text-[#595959]  '>
       <p className=''>Select how you want to play. Challenge player from around the</p>
       <p className=''>world or test your skills aganist our advanced AI </p>
       </div>


       <div className='flex justify-center items-center gap-3'>
        <button className='flex flex-col justify-center items-center bg-neutral-700/30 rounded-xl backdrop-blur-sm h-56'
        
        onClick={()=>{
                          webSocket.send(JSON.stringify({
                            type:INIT_GAME
                          })),
                          setFindingMatch(true)
                          setGameover(false)
                        }}>
        
        
          <img  className="h-20 py-2 "
          src="players.png" alt="" />
          <p className='py-2 text-xl'>Play Online</p>
          <p className='text-[#595959] text-sm px-5'>Compete aganist other players in</p>
          <p className='text-[#595959] text-sm px-5'>Real-time match making</p>
        </button>

         <button className='flex flex-col justify-center items-center bg-neutral-700/30 rounded-xl backdrop-blur-sm h-56'>
          <img  className="h-20 py-2 "
          src="bot.png" alt="" />
          <p className='py-2 text-xl'>Play with Bot</p>
          <p className='text-[#595959] text-sm px-5'>Practice and improve by playing </p>
          <p className='text-[#595959] text-sm px-5'>against with AI opponent</p>
        </button>
      
       </div>



    </div>
     


     {/* footer */}
     <div className='flex justify-center items-center  text-sm font-thin text-[#595959]  w-screen'>
     <p>2025 Quantum Chess . No right reserved </p>
    </div>


    </div>
  
    </div>

    

  }
    </div>
      
  }
     
    </div>

  )
}


export default GamePage
