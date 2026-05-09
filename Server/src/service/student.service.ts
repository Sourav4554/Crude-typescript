import { studentModel } from "../models/student.model.js";
import { AppError } from "../middlewares/errorHandler.js";

interface StudentBody{
  studentId:number,
  name:string,
  email:string,
  phoneNo:string,
  department:string,
  course:string,
  year:number,
  hobbies?:string[]
}

export const uploadStudentDataService=async(body:StudentBody)=>{
 const {studentId,name,email,phoneNo,department,course,year,hobbies}:StudentBody=body;
 if(!studentId || !name || !email || !phoneNo || !department || !course || !year ){
         throw new AppError('All fields required',400)
  }
  const result=await studentModel.create({
         studentId,
         name,
         email,
         phoneNo,
         department,
         course,
         hobbies,
         year
   })

 return result
}