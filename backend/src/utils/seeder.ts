import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { User, UserRole } from '../models/User';
import { connectDB } from './db';

dotenv.config();

connectDB();

const importData = async () => {
  try {
    await User.deleteMany();

    const adminUser = {
      name: 'Admin User',
      email: 'admin@careercode.com',
      password: 'password123',
      role: UserRole.ADMIN,
    };

    const instructorUser = {
      name: 'John Instructor',
      email: 'instructor@careercode.com',
      password: 'password123',
      role: UserRole.INSTRUCTOR,
    };

    const studentUser = {
      name: 'Jane Student',
      email: 'student@careercode.com',
      password: 'password123',
      role: UserRole.STUDENT,
    };

    await User.create([adminUser, instructorUser, studentUser]);

    console.log('Data Imported!');
    process.exit();
  } catch (error) {
    console.error(`${error}`);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await User.deleteMany();

    console.log('Data Destroyed!');
    process.exit();
  } catch (error) {
    console.error(`${error}`);
    process.exit(1);
  }
};

if (process.argv[2] === '-d') {
  destroyData();
} else {
  importData();
}
