import { Request, Response } from 'express';
import { User, UserRole } from '../models/User';
import { Course } from '../models/Course';

export const getUserDashboard = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user._id;
    const user = await User.findById(userId).populate('enrolledCourses');
    
    if (!user) {
      res.status(404).json({ message: 'User not found' });
      return;
    }

    res.json({
      name: user.name,
      email: user.email,
      role: user.role,
      avatar: user.avatar,
      enrolledCourses: user.enrolledCourses,
    });
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const getAdminStats = async (req: Request, res: Response) => {
  try {
    const totalStudents = await User.countDocuments({ role: UserRole.STUDENT });
    const totalInstructors = await User.countDocuments({ role: UserRole.INSTRUCTOR });
    const activeCourses = await Course.countDocuments({ isPublished: true });
    
    // Aggregate total enrollments
    const courses = await Course.find();
    let totalEnrollments = 0;
    courses.forEach(c => {
      totalEnrollments += c.enrolledStudents.length;
    });

    res.json({
      totalStudents,
      totalInstructors,
      activeCourses,
      totalEnrollments,
    });
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const getInstructorData = async (req: Request, res: Response) => {
  try {
    const instructorId = (req as any).user._id;
    const courses = await Course.find({ instructor: instructorId }).lean();

    const coursesWithStats = courses.map((course) => ({
      _id: course._id,
      title: course.title,
      description: course.description,
      thumbnail: course.thumbnail,
      isPublished: course.isPublished,
      enrolledCount: course.enrolledStudents?.length || 0,
    }));

    res.json({
      totalCourses: courses.length,
      totalStudents: courses.reduce((sum, c) => sum + (c.enrolledStudents?.length || 0), 0),
      courses: coursesWithStats,
    });
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};
