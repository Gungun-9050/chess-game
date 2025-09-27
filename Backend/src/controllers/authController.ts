import { Request,Response } from "express";
import prisma from "../models/prismaClient";
import bcrypt from "bcryptjs"
import { token } from "../utils/token";




export const signup= async ( req : Request, res: Response) => {
    console.log("at signup page");

    
    const strongPasswordRegex = /^(?=.[a-z])(?=.[A-Z])(?=.\d)(?=.[@$!%?&])[A-Za-z\d@$!%?&]{8,}$/;
    try {
        const {firstName,lastName,email,password,passwordAgain} = req.body;
        console.log('firstName',firstName);
        console.log('lastName',lastName);
        console.log('email',email);
        console.log('password',password);
        console.log('passwordAgain',passwordAgain);
        const name = firstName + " " + lastName

       if(!firstName||!lastName||!email||!password||!passwordAgain){
        console.log("fill all the fields");
         return
       }

       const userExist = await prisma.user.findUnique(
        {
            where:{
                email:email
            }
        })


        
      if(userExist){
        console.log(" user already exist"); 
        return 
      } 

     
     function isstrongPassword(password:string){
        return strongPasswordRegex.test(password);
     }



     if(!isstrongPassword){
        console.log('fill strong password');   
        return
     }


    
     if(password!=passwordAgain){
        console.log("password does not match");
         return  
     }



     const hashedPassword = bcrypt.hashSync(password,10)



     const  newUser = await prisma.user.create({
        data:
          {
            name:name,
            email:email,
            password:hashedPassword
          }
     })



     if(newUser){
        console.log(" ur account is created");
        //give token to user
        await token(email,res)
        res.status(201).json({messge:"Account has been creadted successfully"})
        
     }


        
    } catch (error) {
        console.log(error);
        
    }

} 



export const login = async (req:Request, res:Response)=>{
    console.log("at login page");

       try {
        const {email,password} = req.body;

        if(!email||!password){
        console.log("fill all the fields");
        return
       }

        const userExist = await prisma.user.findUnique(
       {
        where:{
            email:email
            }
        })
        
      if(!userExist){
        console.log(" user does not exist"); 
        return 
      }  


      const passwordCheck = bcrypt.compareSync(password,userExist!.password);


      if(!passwordCheck){
        console.log("wronggg passwordd");
        return
      }


      if(passwordCheck){
        console.log("account login ");
        //token part
        await token(email,res)
        return res.status(201).json({message:"Account login successfully"})
      }
        

        
       } catch (error) {
        console.log(error);
        
       }
}

export const signout = (req:Request , res:Response)=>{

   // console.log('at sign out');
    
  
    res.clearCookie('LOGIN_TOKEN')
    res.status(200).json({message:"Log out"})

  //  console.log('after login token');
    
       
}

//usercheck

export const usercheck = async(req:any,res:Response)=>{
  try {
    const user = await  prisma.user.findUnique({
      where:{id:req.user.id},
      select:{
        id:true,
        email:true,
        name:true,
        rating:true,
        profilePic:true,
        createdAt:true,
        gameAsPlayer1:true,
        gameAsPlayer2:true
        
      }
    })
    res.status(201).json({user:user})
    
  } catch (error) {
    res.status(401).json({message:"error in userCheck"})
  }
}
