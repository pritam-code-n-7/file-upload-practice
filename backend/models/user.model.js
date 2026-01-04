import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name:{type:String, required: true, trim:true},
    email:{type:String, required:true, unique:true, trim:true, index:true},
    password:{type:String, min:8, required:true},
})

export const User = mongoose.models.User ?? mongoose.model('User', userSchema);