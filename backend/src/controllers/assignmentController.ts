import { Request, Response } from 'express';
import { Assignment } from '../models/Assignment';
import { Submission } from '../models/Submission';

export const createAssignment = async (req: Request, res: Response) => {
  try {
    const { title, instructions, dueDate, course, moduleTitle } = req.body;
    const assignment = new Assignment({
      title,
      instructions,
      dueDate,
      course,
      moduleTitle,
    });
    const createdAssignment = await assignment.save();
    res.status(201).json(createdAssignment);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const getAssignmentsByCourse = async (req: Request, res: Response) => {
  try {
    const assignments = await Assignment.find({ course: req.params.courseId });
    res.json(assignments);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const submitAssignment = async (req: Request, res: Response) => {
  try {
    const assignmentId = req.params.id;
    const studentId = (req as any).user._id;

    if (!(req as any).file) {
      res.status(400).json({ message: 'No file uploaded' });
      return;
    }

    const fileUrl = `/uploads/${(req as any).file.filename}`;

    const submission = new Submission({
      student: studentId,
      assignment: assignmentId,
      fileUrl,
    });

    const savedSubmission = await submission.save();
    res.status(201).json(savedSubmission);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const getStudentSubmissions = async (req: Request, res: Response) => {
  try {
    const studentId = (req as any).user._id;
    const submissions = await Submission.find({ student: studentId }).populate('assignment');
    res.json(submissions);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const getSubmissionsByAssignment = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const submissions = await Submission.find({ assignment: id })
      .populate('student', 'name email avatar')
      .sort({ createdAt: -1 });
    res.json(submissions);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const gradeSubmission = async (req: Request, res: Response) => {
  try {
    const { submissionId } = req.params;
    const { grade, feedback } = req.body;

    if (grade === undefined || grade < 0 || grade > 100) {
      res.status(400).json({ message: 'Grade must be between 0 and 100' });
      return;
    }

    const submission = await Submission.findById(submissionId);
    if (!submission) {
      res.status(404).json({ message: 'Submission not found' });
      return;
    }

    submission.grade = grade;
    submission.feedback = feedback || '';
    submission.status = 'graded';
    await submission.save();

    res.json(submission);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};
