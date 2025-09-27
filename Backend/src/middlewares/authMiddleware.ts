import { NextFunction } from "express";
import jwt from "jsonwebtoken";
import { Request,Response } from "express";

const secret = process.env.SECRET

export const tokenCheck = (req:Request,res:Response,next:NextFunction)=>{
    const token =req.cookies.LOGIN_TOKEN
    if(!token){
       return res.status(401).json({message:'NO TOKEN THERE'})
    }
   try {
    
     const decoded = jwt.verify(token,secret!)
     if(decoded){
       (req as any).user = decoded
       next()
     }
   
      
   } catch (error) {
    return res.status(401).json({message:"NO VALID TOKEN FOUND"})
   }
}