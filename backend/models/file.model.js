import mongoose from "mongoose";

const fileSchema = new mongoose.Schema({
    // dropZoneFile:{type:File, required: true},
    filename:{type:String, required: true},
})

export const File = mongoose.models.File ?? mongoose.model('File', fileSchema);