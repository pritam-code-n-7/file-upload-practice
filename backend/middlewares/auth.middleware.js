import jwt from "jsonwebtoken";

export const authMiddleware = (req,res,next)=>{
    console.log(req.user)
    const auth = req.headers['authorization'];
    console.log(auth);

    if(!auth){
        return res.status(403).json({success: false, message:"JWT Token is required"})
    }

    try {
        const decoded = jwt.verify(auth, process.env.JWT_SECRET)
        req.user = decoded;
        console.log(decoded);

        next();
        
    } catch (error) {
        console.error(error);
         return res.status(409).json({success: false, message:"JWT Token wrong or expired"})
        
    }
}