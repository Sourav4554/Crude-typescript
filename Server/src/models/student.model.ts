import mongoose, { Schema, model } from "mongoose";

interface Student {
  studentId: number;
  name: string;
  email: string;
  phoneNo: string;
  department: string;
  course: string;
  year: number;
  hobbies?: string[];
}

const studentSchema = new Schema<Student>(
  {
    studentId: {
      type: Number,
      required: true,
    },
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
    phoneNo: {
      type: String,
      required: true,
    },
    department: {
      type: String,
      required: true,
    },
    course: {
      type: String,
      required: true,
    },
    year: {
      type: Number,
      required: true,
    },
    hobbies: {
      type: [String],
      required: false,
    },
  },
  { timestamps: true }
);

export const studentModel =
  mongoose.models.Student || model<Student>("Student", studentSchema);
