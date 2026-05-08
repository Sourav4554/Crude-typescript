import app from "./app.js";
import dotenvConfig from "./config/dotenv.config.js";
import { Request,Response } from "express";

app.get('/',(req:Request,res:Response)=>{
  res.send('server successfully running')
})

app.listen(dotenvConfig.PORT,()=>{
    console.log(`server running on http://localhost:${dotenvConfig.PORT}`)
})