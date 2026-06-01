# CareerCode Academy - Project Specification & Architecture

## Overview
CareerCode Academy is a premium, full-stack coding bootcamp platform designed for African students. It features a robust LMS, integrated payments, community forums, and career support.

## Tech Stack
- **Frontend**: React, TypeScript, Vite, Tailwind CSS, Framer Motion, Recharts, Zustand.
- **Backend**: Node.js, Express, TypeScript, JWT, MongoDB (Mongoose).
- **Services**: Cloudinary (files), Flutterwave/Paystack (payments), Nodemailer (email).

## Core Database Schemas

### User
- name, email, password (hashed), role (Student/Instructor/Admin), avatar, bio, enrolledCourses[], completedCourses[], socialLinks, notificationsSettings.

### Course
- title, description, instructorId, thumbnail, price, category, level (Beginner/Intermediate/Advanced), modules[], reviews[], totalEnrolled, status (Draft/Published).

### Lesson
- courseId, moduleId, title, content (Rich Text), videoUrl, resources[], duration, order.

### Payment
- userId, courseId, amount, currency, transactionId, provider (Paystack/Flutterwave), status (Pending/Success/Failed).

## Folder Structure
```text
/
├── frontend/
│   ├── src/
│   │   ├── components/ (Atomic: Button, Card, Navbar)
│   │   ├── hooks/ (useAuth, usePayments)
│   │   ├── store/ (zustand: useUserStore, useCourseStore)
│   │   ├── pages/ (Home, Dashboard, CourseDetails)
│   │   ├── services/ (api.ts)
│   │   └── utils/
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── middleware/ (auth, error)
│   │   └── config/ (db, cloudinary)
└── shared/ (Typescript Interfaces)
```

## API Routes (REST)
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/courses`
- `GET /api/dashboard/student`
- `POST /api/payments/verify`
