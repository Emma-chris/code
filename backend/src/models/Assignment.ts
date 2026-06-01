import mongoose, { Document, Schema } from 'mongoose';

export interface IAssignment extends Document {
  title: string;
  instructions: string;
  dueDate: Date;
  course: mongoose.Types.ObjectId;
  moduleTitle: string; // Reference to the module this assignment belongs to
}

const assignmentSchema = new Schema<IAssignment>(
  {
    title: { type: String, required: true },
    instructions: { type: String, required: true },
    dueDate: { type: Date, required: true },
    course: { type: Schema.Types.ObjectId, ref: 'Course', required: true },
    moduleTitle: { type: String, required: true },
  },
  {
    timestamps: true,
  }
);

export const Assignment = mongoose.model<IAssignment>('Assignment', assignmentSchema);
