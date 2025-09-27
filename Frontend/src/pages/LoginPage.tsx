import { LogIn } from 'lucide-react'
import React, { use, useState } from 'react'
import { useNavigate } from 'react-router'
import { login } from '../hook/auth'
import { tokenCheck } from '../middleware/tokenCheck'
import { useUser } from '../Components/Context'



const LoginPage = () => {


  const navigate = useNavigate()


  const{setAuthUser} = useUser()

   const [email,setEmail] = useState('')
   const[password,setPassword] =useState('')




  const loginHandler = async(e:any)=>{
    e.preventDefault()
    const res = await login(email,password)
    const result= await tokenCheck()
    setAuthUser(result)
    navigate('/')
  }


  return (
    <div className=' flex flex-col justify-between items-center h-screen w-screen relative pt-3'>
      


      {/* Watermark */}
      <div className='h-5/6 absolute flex justify-center items-center opacity-20 my-10  rotate-12'>
        <img className='h-4/5 w-auto '
        src="chessBoard.jpg" alt="" />
      </div>


    

    <div className='flex items-center justify-between h-screen flex-col w-screen z-10 relative'>


      {/* Navbar */}
       <div className=' flex px-4 pt-2   justify-between  w-screen'>
           <p className='text-2xl'>QuantumChess</p>
        <div className='flex items-center gap-3 '>
           <p className='font-thin text-sm'>Don't have an account?</p>
              <button className='bg-[#16a34a] px-4 py-1.5 rounded-lg'
                      onClick={() => navigate("/signup") }
                      >Signup</button>
         </div>

         </div>



   {/* main segment */}
    
    <div className='flex flex-col justify-center items-center gap-8 bg-[#1a1a1a]  px-10 py-12 '>

     <div className='flex flex-col '>
        <p className=' text-4xl '>Welcome Back</p>

        <p className='flex justify-center items-center   text-sm font-thin text-[#595959] '>
         Log In to continue your journey 
        </p>

    </div>



    <form className=' flex flex-col gap-4'onSubmit={loginHandler} >
    <div className='flex flex-col gap-4 '>

        <input 
        className='w-72 h-10 px-3 rounded bg-[#262626] border-stone-300/40 placeholder-[#595959] border' 
        type="text" 
        onChange={e=>setEmail(e.target.value)}
        placeholder='Email'/>

        <input
         className='w-72 h-10 px-3 rounded bg-[#262626] border-stone-300/40 placeholder-[#595959] border'
         type="text"
         onChange={e=>setPassword(e.target.value)}
         placeholder='Password' />
    </div>



    <div>
        <button className='flex justify-center items-center gap-2 bg-[#2563eb] w-72 h-10 rounded-lg'>
          <LogIn />
           Login</button>
    </div>
    </form>
    </div>




    {/* Footer     */}
    <div className='flex justify-center items-center  text-sm font-thin text-[#595959]  w-screen'>
     <p>2025 Quantum Chess . No right reserved </p>
    </div>
   
   </div>

    </div>
  )
}

export default LoginPage
