import express from 'express'
import  cors from 'cors'
import { errorHandlingMiddleware } from '../middlewares/errorHandler.js'
const app=express()

app.use(cors())

app.use(errorHandlingMiddleware)
export default app
