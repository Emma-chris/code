import mongoose, { Document, Schema } from 'mongoose';

export interface ISubmission extends Document {
  student: mongoose.Types.ObjectId;
  assignment: mongoose.Types.ObjectId;
  fileUrl: string; // Link to uploaded file or GitHub repo
  grade?: number;
  feedback?: string;
  status: 'submitted' | 'graded';
}

const submissionSchema = new Schema<ISubmission>(
  {
    student: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    assignment: { type: Schema.Types.ObjectId, ref: 'Assignment', required: true },
    fileUrl: { type: String, required: true },
    grade: { type: Number },
    feedback: { type: String },
    status: { type: String, enum: ['submitted', 'graded'], default: 'submitted' },
  },
  {
    timestamps: true,
  }
);

export const Submission = mongoose.model<ISubmission>('Submission', submissionSchema);
