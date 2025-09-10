import { ObjectId } from 'mongoose';

export type Guardian = {
  name: string;
  contactNo: string;
  relation: string;
};
export type IStudent = {
  id: string;
  userId: ObjectId;
  gradeLevel: string;
  learningGoals: string[];
  guardian: Guardian;
  bookings: ObjectId[];
  reviews: ObjectId[];
  isDeleted: boolean;
  createdAt: Date;
  updatedAt: Date;
};

//   _id: ObjectId;
//   userId: ObjectId;
//   bookings: ObjectId[];
//   reviews: ObjectId[];
