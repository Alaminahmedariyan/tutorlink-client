import { IStudent } from './student.interface';
import { Student } from './student.model';

const createStudentIntoDB = async (student: IStudent) => {
  try {
    const result = await Student.create(student);
    return result;
  } catch (error) {
    console.error('Error creating student:', error);
    throw error;
  }
};

const getAllStudentsFromDB = async () => {
  try {
    const result = await Student.find();
    return result;
  } catch (error) {
    console.error('Error fetching all students:', error);
    throw error;
  }
};

const getSingleStudentFromDB = async (id: string) => {
  try {
    const result = await Student.findOne({ id: id });
    return result;
  } catch (error) {
    console.error('Error fetching single student:', error);
    throw error;
  }
};

const updateStudentInDB = async (id: string, updateData: Partial<IStudent>) => {
  try {
    const result = await Student.findOneAndUpdate({ id: id }, updateData, {
      new: true,
    });
    return result;
  } catch (error) {
    console.error('Error updating student:', error);
    throw error;
  }
};

const deleteStudentFromDB = async (id: string) => {
  try {
    const result = await Student.findOneAndDelete({ id: id });
    return result;
  } catch (error) {
    console.error('Error deleting student:', error);
    throw error;
  }
};

export const StudentServices = {
  createStudentIntoDB,
  getAllStudentsFromDB,
  getSingleStudentFromDB,
  updateStudentInDB,
  deleteStudentFromDB,
};
