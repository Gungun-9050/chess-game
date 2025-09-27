import React from 'react'
import { useNavigate } from 'react-router'

const ProfilePage = () => {

  const navigate = useNavigate() 


  return (
    <div className='flex items-center justify-start gap-8 h-screen flex-col w-screen z-10 relative '>


     {/* NAVBAR */}
      <div className=' flex px-4 pt-4   justify-between  w-screen' >
                   <p className='text-2xl'>QuantumChess</p>
                    <button className='bg-[#404040] px-4 py-1.5 rounded-lg'
                      onClick={() => navigate("/") }
                      >Home</button>
      </div>
      


      



       {/* PROFILEPIC */}
      <div className='flex flex-col justify-between items-center w-5/6 rounded-lg gap-3 py-4 h-full bg-[#202020]'>

        <div className='flex w-full  justify-center gap-3 items-center '>
         <div className=' bg-pink-200 h-10 w-10'>
          PIC
         </div>
          <div className='flex flex-col'>
          <p>ABC</p>
          <p className='   text-sm font-thin text-[#595959]  '>Rating:400</p>
        </div>
        </div>



      
        <div className='flex flex-col justify-center items-center w-5/6 py-4 bg-[#1a1a1a]'>
          <div className='text-lg'>Game Stastics</div>

        <div className='flex justify-between w-full pt-2 px-20 items-center'>
          <div className='flex flex-col justify-center items-center'>
            <p className='text-md'>250</p>
            <p className='flex justify-center  gap-2  text-sm font-thin text-[#595959]  '>Total Games</p>
          </div>

           <div className='flex flex-col justify-center items-center'>
            <p className='text-green-500 text-md'>105</p>
            <p className='flex justify-center  gap-2  text-sm font-thin text-[#595959]  '>Wins</p>
          </div>

          <div className='flex flex-col justify-center items-center'>
            <p className='text-red-500 text-md'>250</p>
            <p className='flex justify-center  gap-2  text-sm font-thin text-[#595959]  '>Losses</p>
          </div>
        
        </div>  
        </div>

     <div className='flex flex-col justify-center items-center rounded-lg py-4 w-full'>
     <div className=' flex justify-center rounded-lg items-center w-5/6 py-4 bg-[#1a1a1a] '>
        <p className=''>Recent Games</p>
       </div>

     <div className='flex  justify-center rounded-lg w-5/6 py-4 h-44 bg-[#252525]'>
      <p>Game Data Table</p>
     </div>
    </div>
    </div>

  </div> 
  )
}

export default ProfilePage
