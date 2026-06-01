import mongoose, { Document, Schema } from 'mongoose';

interface ILesson {
  title: string;
  videoUrl: string;
  duration: number; // in minutes
  isFreePreview: boolean;
  resources: string[]; // URLs or file paths
  content: string; // Markdown or HTML content
}

interface IModule {
  title: string;
  lessons: ILesson[];
}

export interface ICourse extends Document {
  title: string;
  description: string;
  category: string;
  instructor: mongoose.Types.ObjectId;
  price: number;
  thumbnail: string;
  modules: IModule[];
  enrolledStudents: mongoose.Types.ObjectId[];
  averageRating: number;
  isPublished: boolean;
}

const lessonSchema = new Schema<ILesson>({
  title: { type: String, required: true },
  videoUrl: { type: String, required: true },
  duration: { type: Number, required: true },
  isFreePreview: { type: Boolean, default: false },
  resources: [{ type: String }],
  content: { type: String, default: '' },
});

const moduleSchema = new Schema<IModule>({
  title: { type: String, required: true },
  lessons: [lessonSchema],
});

const courseSchema = new Schema<ICourse>(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    category: { type: String, required: true },
    instructor: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    price: { type: Number, required: true, default: 0 },
    thumbnail: { type: String, default: '' },
    modules: [moduleSchema],
    enrolledStudents: [{ type: Schema.Types.ObjectId, ref: 'User' }],
    averageRating: { type: Number, default: 0 },
    isPublished: { type: Boolean, default: false },
  },
  {
    timestamps: true,
  }
);

export const Course = mongoose.model<ICourse>('Course', courseSchema);
