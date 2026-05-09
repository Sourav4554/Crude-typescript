import express,{ Request,Response } from 'express'
import  cors from 'cors'
import { errorHandlingMiddleware } from './middlewares/errorHandler.js'
import studentRouter from './routes/student.route.js'
const app=express()

app.use(cors())
app.use(express.json())

app.use('/api/v1/student',studentRouter)

app.get('/',(req:Request,res:Response)=>{
    res.send('server successfully running')
  })
app.use(errorHandlingMiddleware)
export default app
