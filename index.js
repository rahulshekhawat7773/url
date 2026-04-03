 

 //connection b/w mongo

import mongoose from "mongoose";
import express from "express";
import urlRoutes from "./routes/routes.js";
 const app = express();
//  app.use(express.json())
app.use(express.urlencoded({extended:true}))
 
// server port 
const  port = 2000;

// mongoDB connected url
mongoose.connect("mongodb+srv://rahulsinghrahulsinghshekhawat_db_user:vRLzSbZBVcGio0CV@cluster0.sffdyp9.mongodb.net/").then(()=>{
   console.log("connected")
   
}).catch((e)=>{
   console.log(e)
})

app.use("/", urlRoutes);



// start server
 app.listen(port, () => {
    console.log('port is runing on port 2000 http://localhost:2000');
 });

