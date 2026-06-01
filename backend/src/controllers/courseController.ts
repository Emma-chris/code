import { Request, Response } from 'express';
import { Course } from '../models/Course';
import { User } from '../models/User';

export const getCourses = async (req: Request, res: Response) => {
  try {
    // In a real app, we'd add pagination and filtering here
    const courses = await Course.find({ isPublished: true }).populate('instructor', 'name avatar');
    res.json(courses);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const getCourseById = async (req: Request, res: Response) => {
  try {
    const course = await Course.findById(req.params.id).populate('instructor', 'name avatar');
    if (course) {
      res.json(course);
    } else {
      res.status(404).json({ message: 'Course not found' });
    }
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const createCourse = async (req: Request, res: Response) => {
  try {
    const { title, description, category, price, thumbnail, isPublished } = req.body;

    const course = new Course({
      title,
      description,
      category,
      instructor: (req as any).user._id,
      price,
      thumbnail,
      isPublished: isPublished || false,
      modules: []
    });

    const createdCourse = await course.save();
    res.status(201).json(createdCourse);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const updateCourse = async (req: Request, res: Response) => {
  try {
    const { title, description, category, price, thumbnail, modules, isPublished } = req.body;

    const course = await Course.findById(req.params.id);

    if (course) {
      // Check if the user is the instructor who owns the course
      if (course.instructor.toString() !== (req as any).user._id.toString() && (req as any).user.role !== 'admin') {
         res.status(403).json({ message: 'Not authorized to update this course' });
         return;
      }

      course.title = title || course.title;
      course.description = description || course.description;
      course.category = category || course.category;
      course.price = price !== undefined ? price : course.price;
      course.thumbnail = thumbnail || course.thumbnail;
      course.modules = modules || course.modules;
      course.isPublished = isPublished !== undefined ? isPublished : course.isPublished;

      const updatedCourse = await course.save();
      res.json(updatedCourse);
    } else {
      res.status(404).json({ message: 'Course not found' });
    }
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const enrollCourse = async (req: Request, res: Response) => {
  try {
    const courseId = req.params.id;
    const userId = (req as any).user._id;

    const course = await Course.findById(courseId);
    if (!course) {
      res.status(404).json({ message: 'Course not found' });
      return;
    }

    const user = await User.findById(userId);
    if (!user) {
      res.status(404).json({ message: 'User not found' });
      return;
    }

    // Check if already enrolled
    if (user.enrolledCourses.includes(courseId as any) || (course.enrolledStudents && course.enrolledStudents.includes(userId as any))) {
      res.status(400).json({ message: 'Already enrolled in this course' });
      return;
    }

    user.enrolledCourses.push(courseId as any);
    if (!course.enrolledStudents) {
      course.enrolledStudents = [];
    }
    course.enrolledStudents.push(userId as any);

    await user.save();
    await course.save();

    res.json({ message: 'Successfully enrolled', courseId });
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};
