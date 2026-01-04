import multer from "multer";
import { File } from "../models/file.model.js";

const storage = multer.diskStorage({
    destination: function (req,file,cb){
        return cb(null, "./uploads")
    },
    filename: function (req,file,cb){
        return cb(null, `${Date.now()}-${file.originalname}`)
    }
})

const upload = multer({storage})

const fileUploadController = async(req, res)=>{
    // const {dropZoneFile} = req.body;
    console.log(req.body);
    console.log(req.file);
    const filename = req.file.filename;
    const data = await File.create({filename})
    console.log(data);
    return res.status(200).json({success: true, message: "File uploaded successfully"})

}

export {upload, fileUploadController};