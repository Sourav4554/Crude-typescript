import express,{ Request,Response } from 'express'
import  cors from 'cors'
import { errorHandlingMiddleware } from './middlewares/errorHandler.js'
const app=express()

app.use(cors())
app.use(express.json())
app.get('/',(req:Request,res:Response)=>{
    res.send('server successfully running')
  })
app.use(errorHandlingMiddleware)
export default app
