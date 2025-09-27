import toast from "react-hot-toast"


export const login = async(email:string, password:string,navigate:any)=>{
    const res = await fetch("http://localhost:3000/auth/login",{
        headers:{'Content-Type': 'application/json'},
        method:'POST',
        body:JSON.stringify({email,password}),
        credentials:'include'
        
    })

    
    if(!res.ok){
        const error = await res.json()
        throw new Error (error.message||"Login failed")
         
    }
    const data = await res.json()
    toast.success(data.message) 
    navigate("/")
    return await res.json()
}

//SIGNUP



export const signup = async(
    firstName:string, 
    lastName:string, 
    email:string, 
    password:string, 
    passwordAgain:string, 
    navigate:any
    )=>{
    const res = await fetch("http://localhost:3000/auth/signup",{
        headers:{'Content-Type': 'application/json'},
        method:'POST',
        body:JSON.stringify({email,password,firstName,lastName,passwordAgain}),
        credentials:'include'
    })

    const data = await res.json()
    toast.success(data.message) 
    console.log(data);
    
    navigate('/')
 
}


//SIGNOUT
export const signout = async()=>{
    
   // console.log('before fetch');
    
    const res = await fetch("http://localhost:3000/auth/signout",{
        method:'POST',
        credentials:'include'
    })
    
    console.log('after fetch');
    
    
    if(!res.ok){
        const error = await res.json()
        throw new Error (error.message||"Signout failed")
         
    }
     const data = await res.json()
    toast.success(data.message) 
    return  res
}
