import { Request, Response } from 'express';
import { Course } from '../models/Course';

export const initializePayment = async (req: Request, res: Response) => {
  try {
    const { courseId, gateway } = req.body;
    const course = await Course.findById(courseId);

    if (!course) {
       res.status(404).json({ message: 'Course not found' });
       return;
    }

    // Mock payment initialization for Flutterwave / Paystack
    const mockPaymentData = {
      authorizationUrl: `https://mock-${gateway}.com/checkout/${course._id}`,
      reference: `txn_${Date.now()}`,
      courseId: course._id,
      amount: course.price,
    };

    res.json(mockPaymentData);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const verifyPayment = async (req: Request, res: Response) => {
  try {
    const { reference, courseId } = req.body;
    
    // In a real app, verify the reference with Flutterwave/Paystack API
    const isSuccess = true; // Mocked success

    if (isSuccess) {
      const course = await Course.findById(courseId);
      if (course && !course.enrolledStudents.includes((req as any).user._id)) {
        course.enrolledStudents.push((req as any).user._id);
        await course.save();
      }
      res.json({ message: 'Payment successful, course enrolled', courseId });
    } else {
      res.status(400).json({ message: 'Payment verification failed' });
    }
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};
