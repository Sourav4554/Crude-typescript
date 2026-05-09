import { Request, Response, NextFunction } from "express";
import { uploadStudentDataService } from "../service/student.service.js";
export const uploadStudentDataController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const result = await uploadStudentDataService(req.body);
    return res.status(201).json({
      success: true,
      message: "details uploaded",
      result: result,
    });
  } catch (error) {
    next(error);
  }
};
