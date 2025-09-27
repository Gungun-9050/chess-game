import jwt from 'jsonwebtoken'
import prisma from '../models/prismaClient'

const secret = process.env.SECRET

export const token =  async(email : string,res: any)=>{
 const user = await prisma.user.findUnique({
    where : {email:email}
 })


 const userToken = jwt.sign({
    id : user?.id,
    username : user?.name,
    
 },secret!, {expiresIn:'7d'})

 res.cookie('LOGIN_TOKEN',userToken,{
    maxAge: 604800000, 
    httpOnly: true
 })

}






