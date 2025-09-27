import { Move, type Color, type PieceSymbol, type Square } from 'chess.js';
import React, { useState } from 'react'
import { MOVE } from '../pages/GamePage'



 export const ChessBoard = ({board,socket,playerColor}:{



 board: ({
    square: Square;
    type: PieceSymbol;
    color: Color;
    } | null)[][],
    socket:WebSocket,
    playerColor:any
    }) => {



  const [from,setFrom]= useState<null|Square>(null)


  return(

    <div className={playerColor==="b"?"-scale-y-100":""}>
    
   
   {board.map((row,i) => {
    return <div key={i}  className='flex'>


      {row.map((square,j)=>{
      const squareRepresentation = String.fromCharCode((j%8)+97) + "" + (8-i) as Square
    
      function moveMaking(){
        if(!from){
        if(playerColor===square?.color){
          setFrom(square?.square??null)
        }
         
        }
        else{
          socket.send(JSON.stringify({
            type :MOVE,
            payload:{
              from:from,
              to:squareRepresentation

            },


          }))
          setFrom(null)
        }






      }
      
      
      return <div key={j}
        className ={`h-14 w-14 ${(i+j) %2===0 ? 'bg-[#8c8c8c]':'bg-[#4a4a4a]'}`}
        
        onClick={()=>{
          moveMaking()
        }}
        
        
        >
        {/* {squareRepresentation} */}

        <div className=" h-full flex justify-center items-center" >

              <img 
              src={`/${square?.color ==='w' ? `${square.type.toUpperCase()}.png` : `${square?.type}1.png `}`} 
              className={`w-10 h-auto ${playerColor=== "b"? "-scale-y-100": ""}`}

              alt="" />
              </div>
            

            
        </div>

        

      })}
    </div>
   })}

    </div>
  )
    
  
}

