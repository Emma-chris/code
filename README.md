# CareerCode Academy

CareerCode Academy is a premium, full-stack Learning Management System (LMS) built to help beginners become job-ready software developers. 

## Tech Stack
- **Frontend:** React, TypeScript, Vite, Tailwind CSS, Zustand, Framer Motion
- **Backend:** Node.js, Express, TypeScript, MongoDB (Mongoose)
- **Features:** 
  - JWT Authentication & Role-Based Access (Admin, Instructor, Student)
  - Beautiful Dark-Mode Glassmorphism UI
  - Interactive LMS Video Player & Curriculum
  - Instructor Course Management Dashboards
  - Mocked Payment Integrations (Flutterwave / Paystack)
  - Community Forums

## Getting Started

### Prerequisites
- Node.js v20.15+ 
- MongoDB (Local or Atlas URI)

### Backend Setup
1. `cd backend`
2. `npm install`
3. Create a `.env` file based on `.env.example` and add your `MONGO_URI` and `JWT_SECRET`.
4. `npm run dev`

*(To seed the database with mock data, run `npm run data:import`)*

### Frontend Setup
1. `cd frontend`
2. `npm install --legacy-peer-deps`
3. `npm run dev`

### Default Testing Accounts
If you ran the seeder script, the following accounts are available:
- **Admin:** `admin@careercode.com` | `1234567890`
- **Instructor:** `instructor@careercode.com` | `1234567890`
- **Student:** `student@careercode.com` | `1234567890`

## Deployment
- **Frontend:** Ready for deployment on [Vercel](https://vercel.com/) (using the included `vercel.json` for SPA routing).
- **Backend:** Ready for deployment on [Render](https://render.com/) or Heroku (using `render.yaml` or standard `npm start`).

## License
MIT
