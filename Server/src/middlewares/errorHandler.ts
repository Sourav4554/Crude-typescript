import { Request, Response, NextFunction } from "express";

export class AppError extends Error {
  statuscode: number;
  constructor(message: string, statusCode: number) {
    super(message);
    this.statuscode = statusCode;
  }
}

export const errorHandlingMiddleware = (
  err: AppError,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  console.log(err);
  return res.status(err.statuscode || 500).json({
    message: err.message || "Internal Server Error",
    success: false,
  });
};
