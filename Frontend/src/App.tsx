import React, { useEffect } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import Landingpage from './pages/Landingpage'
import GamePage from './pages/GamePage'
import SignupPage from './pages/SignupPage'
import LoginPage from './pages/LoginPage'
import ProfilePage from './pages/ProfilePage'
import { useUser } from './Components/Context'
import { tokenCheck } from './middleware/tokenCheck'
import { Toaster } from 'react-hot-toast'


function App(){
  
   const {authUser, setAuthUser} = useUser()

  

   useEffect(()=> {
    
     const verifyAuth = async() => {
     const result = await tokenCheck()
       // console.log(result);
      
       setAuthUser(result)
     }
     verifyAuth()
    // console.log(authUser);
    
     }, [tokenCheck])

  return (

    <div className='bg-[#1A1A1A]  text-white w-full h-screen font-overpass-mono font-semibold'>
     <header>

      <Toaster
      position="top-center"
      reverseOrder={false}
      />
      <Routes>
        <Route path='/' element={ <Landingpage/> }/>
        <Route path='/home' element={ <Landingpage/> }/>
        {/* <Route path='/home' element={ authUser? <Landingpage/> : <Navigate to='/'/>}/> */}
        <Route path='/login' element={ !authUser? <LoginPage/> : <Navigate to='/'/>}/>
        <Route path='/signup' element={ !authUser? <SignupPage/> : <Navigate to='/'/>}/>
        <Route path='/game' element={ authUser? <GamePage/> : <Navigate to='/'/> }/>
        <Route path='/profile' element={ authUser? <ProfilePage/> : <Navigate to='/'/> }/>
      </Routes>

     </header>
    </div>
  )
}

export default App
