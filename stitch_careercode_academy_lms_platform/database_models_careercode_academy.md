# CareerCode Academy - Database Schemas (Mongoose)

## User Schema
```javascript
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, unique: true, required: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['Student', 'Instructor', 'Admin'], default: 'Student' },
  avatar: String,
  bio: String,
  enrolledCourses: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Course' }],
  completedCourses: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Course' }],
  socialLinks: { github: String, twitter: String, linkedin: String },
  notifications: [{ message: String, read: { type: Boolean, default: false }, createdAt: Date }]
}, { timestamps: true });
```

## Course Schema
```javascript
const courseSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  instructorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  thumbnail: String,
  price: { type: Number, required: true },
  category: { type: String, required: true },
  level: { type: String, enum: ['Beginner', 'Intermediate', 'Advanced'] },
  modules: [{
    title: String,
    lessons: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Lesson' }]
  }],
  reviews: [{ userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, rating: Number, comment: String }],
  totalEnrolled: { type: Number, default: 0 },
  status: { type: String, enum: ['Draft', 'Published'], default: 'Draft' }
}, { timestamps: true });
```

## Payment Schema
```javascript
const paymentSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  courseId: { type: mongoose.Schema.Types.ObjectId, ref: 'Course' },
  amount: Number,
  currency: { type: String, default: 'NGN' },
  transactionId: String,
  provider: { type: String, enum: ['Paystack', 'Flutterwave'] },
  status: { type: String, enum: ['Pending', 'Success', 'Failed'], default: 'Pending' }
}, { timestamps: true });
```
