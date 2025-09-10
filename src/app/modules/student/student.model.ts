import { Schema, model } from 'mongoose';
import { Guardian, IStudent } from './student.interface';

const guardianSchema = new Schema<Guardian>({
  name: {
    type: String,
    required: true,
  },
  contactNo: {
    type: String,
    required: true,
  },
  relation: {
    type: String,
    required: true,
  },
});

const studentSchema = new Schema<IStudent>(
  {
    id: {
      type: String,
      required: [true, 'ID is required'],
      unique: true,
    },
    userId: {
      type: Schema.Types.ObjectId,
      required: [true, 'User ID is required'],
    },
    gradeLevel: {
      type: String,
      required: [true, 'Grade level is required'],
    },
    learningGoals: {
      type: [String],
      default: [],
    },
    guardian: {
      type: guardianSchema,
      required: [true, 'Guardian information is required'],
    },
    bookings: {
      type: [Schema.Types.ObjectId],
      required: [true, 'Bookings information is required'],
    },
    reviews: {
      type: [Schema.Types.ObjectId],
      required: [true, 'Reviews information is required'],
    },
    isDeleted: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  },
);

export const Student = model<IStudent>('Student', studentSchema);
