import express from "express";
import cors from "cors";
import dotenv from 'dotenv'

dotenv.config();
const app = express();
const port = process.env.PORT || 5000;
app.use(cors());


app.get('/',async(req,res)=>{
    res.send("Toursits has been started");
})


app.listen(port,()=>{
    console.log(`Server started at port: ${port}`);
})
