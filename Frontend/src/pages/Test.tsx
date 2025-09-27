import React, { use, useEffect, useState } from 'react'
import { socket } from '../socket'
import { ChessBoard } from '../Components/ChessBoard'
import type { Color, PieceSymbol, Square } from 'chess.js'
import { useNavigate } from 'react-router'
import { Plus, UserPlus } from 'lucide-react'
export const INIT_GAME = 'init_game'
export const MOVE = 'move'
export const GAME_OVER = 'game_over'


const GamePage = () => {

  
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
     <div className='grid grid-cols-2'>
      <div className='flex justify-center items-center h-screen'>
      <ChessBoard  socket={webSocket} board={board}  playerColor={playerColor} /> 

      </div>


      
      {/* tableeeeeee */}
      <div className='  flex justify-center  items-start pt-40 max-h-screen '>
        <button className='bg-blue-600 flex items-center px-5 py-3  rounded-lg gap-6  w-40 h-15 justify-center'
            onClick={()=>{webSocket.send(JSON.stringify({
                      type:GAME_OVER
                    })),
                    setGameover(true)

                     }}>
                      TEST</button>
        <table className=' mt-10 w-32 text-white border-2 rounded-lg border-separate border-indigo-900 '>
          <thead className='w-full block'> 
            <tr className='rounded-lg'>
              <th className='pl-2'>from </th>
              <th className='pl-7'>to</th>
            </tr>
          </thead>
          <tbody className='max-h-72 overflow-y-scroll block'>
            {history.map((row,i)=>(
              <tr className={i%2===0?'':'text-gray-500'} key={i}>
               {row.map((cell,j)=>(
                <td className='px-5 py-1' key={j}>
                   {cell}
                </td>
               ))}
              </tr>
            ))}
          </tbody>
        </table>
       
      </div>
      {gameOver? <div  className='flex justify-center items-center h-screen w-screen bg-transparent absolute z-10' >
              <div className=' flex justify-center items-center flex-col bg-amber-50 h-1/2 w-1/2 text-black '>
              <p>{playerColor===winner ? 'YOU WON!':'YOU LOST!'}</p>
              <p>{winner=="w" ? 'White won the match..':'Black won the match..'}</p>
              <div className="flex flex-col justify-center items-center">
              <p className="text-md "> New Rating </p>
              <div className="flex text-2xl p- gap-1">

                <p className="">1462 </p>
                {playerColor=== winner ? 
                  <p className="text-green-500"> (+{Math.floor(Math.random()*30)+120}) </p>:
                  <p className="text-red-500"> (-{Math.floor(Math.random()*20)+60})</p>
                }
              </div>
            </div>
            <div>

              <button
              className="  bg-[#2563EB] font-bold text-white rounded-lg px-6 py-3 mb-3 flex justify-center items-center gap-2" 
                onClick={() => navigate("/home") }>
                  
                  Back Home 
              </button>
              <button className=" w-full bg-[#404040] font-bold text-white rounded-lg px-6 py-3 flex justify-center items-center gap-2"
              onClick={()=>{
                  webSocket.send(JSON.stringify({
                    type:INIT_GAME
                  })),
                  setFindingMatch(true)
                  setGameover(false)
                }}>
              
                New Game
              </button>
            </div>
            
                 </div>

      </div>:''}

     </div>:

    <div>
    {findingMatch==true?
     <div className='h-screen flex justify-center items-center font-bold text-4xl'>
      Waiting for an opponent...
    </div> : 

    <div className=' flex  flex-col items-center justify-center w-screen h-50'>
      <p className='text-5xl pb-5'> The Ultimate Chess Experience</p>
      <p className='gap-2 text-'>Play, learn and master the art of chess. Join the community of </p>
      <p className=''>players and evelate your game to the next level </p>
      <div className=' flex justify-between pt-3 gap-10'>
        <button className='flex  items-center gap-2 bg-[#2563eb] px-8 py-4 rounded-lg'>
          <Plus/>
           Play with bot</button>
        <button className=' flex items-center gap-2  bg-[#16a34a] px-8 py-4 rounded-lg '>
          <UserPlus/>
          Create Account</button>
      </div>
    </div>

    

  }
    </div>
      
  }
     
    </div>

  )
}


export default GamePage
