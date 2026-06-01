# CareerCode Academy Implementation Guide

## Getting Started
CareerCode is built with a decoupled architecture. Follow these steps to set up the local environment.

### Prerequisites
- Node.js (v18+)
- MongoDB Atlas account
- Cloudinary, Paystack, and Flutterwave API keys

### Installation
1. **Clone & Install Dependencies**
   ```bash
   git clone <repo-url>
   cd careercode-academy
   npm install # Install shared dependencies
   cd frontend && npm install
   cd ../backend && npm install
   ```

2. **Environment Variables**
   Create a `.env` in the `/backend` folder:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_uri
   JWT_SECRET=your_jwt_secret
   PAYSTACK_SECRET=your_key
   FLUTTERWAVE_SECRET=your_key
   CLOUDINARY_URL=your_url
   ```

3. **Running the App**
   ```bash
   # From root
   npm run dev:all
   ```

## Folder Structure
- `/frontend`: Vite + React + Tailwind (Zustand for state)
- `/backend`: Node.js + Express (JWT Auth, Mongoose)
- `/shared`: Common TypeScript interfaces for type-safe API communication
