
import mongoose from "mongoose";

const urlSchema = new mongoose.Schema({
    shorturl:String,
    longurl:String,
    
})

export const Url = mongoose.model("Url",urlSchema)