import { User } from "../models/user.model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const signupController = async(req,res)=>{
        const {name, email, password} = req.body;
        const user = await User.findOne({email});
        if(user){
            return res.status(409).json({success: false, message:"User already exists! you can login"})
        }

        const hashedPassword = await bcrypt.hash(password, 10)

        const newUser = new User({name, email, password: hashedPassword});
        await newUser.save();
        return res.status(201).json({success: true, message: "New user created successfully"})
        
}

export const loginController = async(req,res)=>{
        const {email, password} = req.body;
        const user = await User.findOne({email});
        if(!user){
            return res.status(404).json({success: false, message:"User with this email not found! please register"})
        }

        const matchedPassword = await bcrypt.compare(password, user.password);

        if(!matchedPassword){
            return res.status(403).json({success: false, message: "Invalid credentilas"})
        }
            const jwtToken =jwt.sign({email: user.email, _id:user._id, name:user.name, password: matchedPassword}, process.env.JWT_SECRET, {expiresIn: '10d'});
            return res.status(200).json({
                    success: true,
                    message:"User Logged-In",
                    name: user.name,
                    email: user.email,
                    _id: user._id,
                    jwtToken,
            })
        
}

