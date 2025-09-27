import express from 'express'
import { login, signout, signup, usercheck } from '../controllers/authController'
import { tokenCheck } from '../middlewares/authMiddleware';

const Router = express.Router()
Router.get("/test",()=>{
    console.log("router is on");
    

})
Router.post('/signup',signup)
Router.post('/login',login)
Router.post('/signout',signout)
Router.get('/checkAuth',tokenCheck,usercheck)


export default Router