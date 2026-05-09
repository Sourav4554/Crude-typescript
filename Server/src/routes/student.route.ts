import { uploadStudentDataController } from "../controllers/student.controller.js";
import express from 'express'

const studentRouter=express.Router()

studentRouter.post('/upload',uploadStudentDataController)


export default  studentRouter;