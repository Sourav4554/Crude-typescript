import app from "./app.js";
import dotenvConfig from "./config/dotenv.config.js";
import { Request,Response } from "express";
import { connectDB } from "./config/db.config.js";

app.get('/',(req:Request,res:Response)=>{
  res.send('server successfully running')
})

connectDB()

app.listen(dotenvConfig.PORT,()=>{
    console.log(`server running on http://localhost:${dotenvConfig.PORT}`)
})