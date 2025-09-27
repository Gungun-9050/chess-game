import { Plus, Swords, UserRoundPlus } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { signout } from '../hook/auth'
import { useEffect } from 'react'
import { tokenCheck } from '../middleware/tokenCheck'
import { useUser } from '../Components/Context'



const HomePage = () => {
    
    const {authUser, setAuthUser} = useUser()

     const signoutHandler = async(e:any) => {
        e.preventDefault()
        console.log("clickkkkkkkk")

        await signout()
        setAuthUser(null)
    
      }
      
      
    
      useEffect(()=> {
        
        const verifyAuth = async() => {
          const result = await tokenCheck()
          setAuthUser(result)
        }
        verifyAuth()
        // console.log(authUser);
        
      }, [tokenCheck])

    const navigate = useNavigate();

  return (
    <div className='h-screen flex flex-col justify-between items-center text-white py-3 relative '>
        {/* WATERMARK */}
        <div className='h-5/6 absolute flex justify-center items-center opacity-20 my-10 rotate-12'>
            <img className='h-4/5' src="chessBoard.jpg" alt="" />
        </div>
        <div className='h-screen flex flex-col justify-between items-center w-screen z-10 relative'>
            
            {/* NAVBAR */}
            <div className='w-full flex justify-between items-center px-8 '>
                <div>
                    <p className='text-2xl'>QuantumChess</p>
                </div>
                <div>
                    {authUser? 
                        <div className="text-white flex gap-5">
                            <button onClick={() => navigate("/profile")} className='bg-[#2563EB] rounded-lg px-4 py-2'>Profile</button>
                            <button  onClick={signoutHandler} className='bg-[#404040] rounded-lg px-4 py-2'>
                                sign out
                            </button>
                        </div>: 
                    <button className='bg-[#404040] rounded-lg px-4 py-2' onClick={() => navigate('/login')}>Login</button> }
                </div>

            </div>
            {/* MAIN SEGMENT */}
            <div className='flex flex-col items-center gap-4 bg-[#1a1a1a]/30 py-10 w-full'>
                <div>
                    <p className=' text-5xl'>The Ultimate Chess Experience</p>
                </div>
                <div className='flex flex-col items-center gap-2'>
                    <p >Play, learn and master the art of chess. Join a community of</p>
                    <p>players and evelate your game to the next level.</p>
                </div>
                {authUser ? 
                    <button 
                    className=' bg-[#16A34A] flex items-center justify-center py-4 gap-2 text-lg rounded-lg px-8' 
                    onClick={() => navigate("/game")}>
                        <Swords />
                        <p>Start a Match</p>
                    </button> : 
                    <div className='flex gap-10'>
                        <button className=' bg-[#2563EB] flex items-center justify-center py-4 gap-2 text-lg rounded-lg px-8'>
                            <Plus />
                            <p>Play with Bot</p>
                        </button>
                        <button 
                        className=' bg-[#16A34A] flex items-center justify-center py-4 gap-2 text-lg rounded-lg px-8' 
                        onClick={() => navigate("/signup")}>
                            <UserRoundPlus />
                            <p>Create Account</p>
                        </button>
                    </div> }
            </div>
            <div className='text-sm font-thin text-[#595959]'>2025 QuantumChess. No rights reserved</div>
        </div>
    </div>
  )
}

export default HomePage