import { Request } from "express";
import jwt from 'jsonwebtoken';
import { User } from "lucide-react";
//help to generate a token
const generateToken=(id:String)=>{
        return jwt.sign({id}, process.env.JWT_SECRET as string, {expiresIn:"30d"})
}
// register a user
//path/ api / auth/ register
export const registerUser= async (req: Request,res: Response): Promise<void> => {
    try {
        const{name,email,password,phone,role} = req.body;
        if(!name||!email||!password){
            res.status(400).json({message:"please fill all required fields"})
        }
        const userExists= await User.findOne({email})
        if(userExists){
            res.status(400).json({message:"user already exists"})
        }
    } catch (error) {
        
    }
}
//authenticate a user& token
// login a existing user 

//path/api/auth/login
export const loginUser= async (req: Request,res: Response): Promise<void> => {
    try {
        
    } catch (error) {
        
    }
}
//get user profile
//path api/auth/me
//access private
export const getMe= async (req: Request,res: Response): Promise<void> => {
    try {
        
    } catch (error) {
        
    }
}