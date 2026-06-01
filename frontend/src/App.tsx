import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useAuthStore } from './store/authStore';
import { Navbar } from './components/layout/Navbar';
import { LandingPage } from './pages/LandingPage';
import { Login } from './pages/Login';
import { Signup } from './pages/Signup';
import { DashboardLayout } from './components/layout/DashboardLayout';
import { StudentDashboard } from './pages/dashboard/StudentDashboard';
import { InstructorDashboard } from './pages/dashboard/InstructorDashboard';
import { AdminDashboard } from './pages/dashboard/AdminDashboard';
import { CourseCatalog } from './pages/course/CourseCatalog';
import { CourseDetails } from './pages/course/CourseDetails';
import { LmsPlayer } from './pages/course/LmsPlayer';
import { Forum } from './pages/community/Forum';
import { Pricing } from './pages/Pricing';
import { Mentors } from './pages/Mentors';
import { Changelog } from './pages/Changelog';
import { Workspace } from './pages/workspace/Workspace';
import { PageTransition } from './components/layout/PageTransition';
import { VerificationHub } from './pages/verification/VerificationHub';
import { SubmissionReview } from './pages/verification/SubmissionReview';
import { UserProfile } from './pages/profile/UserProfile';
import { Leaderboard } from './pages/community/Leaderboard';
import { ContactSupport } from './pages/ContactSupport';
import { ForumCategories } from './pages/community/ForumCategories';
import { ForumThread } from './pages/community/ForumThread';
import { ProjectShowcase } from './pages/community/ProjectShowcase';
import { Assignments } from './pages/dashboard/Assignments';

const ProtectedRoute = ({ children, role }: { children: React.ReactNode, role?: string }) => {
  const { isAuthenticated, user } = useAuthStore();
  
  if (!isAuthenticated) return <Navigate to="/login" />;
  if (role && user?.role !== role) return <Navigate to="/" />;
  
  return <>{children}</>;
};

const AppContent = () => {
  const location = useLocation();
  const isWorkspace = location.pathname.startsWith('/workspace');

  return (
    <div className="min-h-screen bg-dark-bg text-white flex flex-col">
      {!isWorkspace && <Navbar />}
      <main className={isWorkspace ? "" : "flex-grow"}>
        <Routes>
            <Route path="/" element={<PageTransition><LandingPage /></PageTransition>} />
            <Route path="/login" element={<PageTransition><Login /></PageTransition>} />
            <Route path="/signup" element={<PageTransition><Signup /></PageTransition>} />
            
            <Route path="/pricing" element={<PageTransition><Pricing /></PageTransition>} />
            <Route path="/mentors" element={<PageTransition><Mentors /></PageTransition>} />
            <Route path="/changelog" element={<PageTransition><Changelog /></PageTransition>} />
            <Route path="/courses" element={<PageTransition><CourseCatalog /></PageTransition>} />
            <Route path="/course/:id" element={<PageTransition><CourseDetails /></PageTransition>} />
            <Route path="/community" element={<PageTransition><Forum /></PageTransition>} />
            <Route path="/community/categories" element={<PageTransition><ForumCategories /></PageTransition>} />
            <Route path="/community/thread/:id" element={<PageTransition><ForumThread /></PageTransition>} />
            <Route path="/community/showcase" element={<PageTransition><ProjectShowcase /></PageTransition>} />
            <Route path="/contact" element={<PageTransition><ContactSupport /></PageTransition>} />
            
            <Route path="/lms/:id" element={
              <ProtectedRoute>
                <PageTransition><LmsPlayer /></PageTransition>
              </ProtectedRoute>
            } />

            <Route path="/workspace/:id" element={
              <ProtectedRoute>
                <PageTransition><Workspace /></PageTransition>
              </ProtectedRoute>
            } />
            
            <Route path="/dashboard" element={
              <ProtectedRoute role="student">
                <PageTransition><DashboardLayout /></PageTransition>
              </ProtectedRoute>
            }>
              <Route index element={<StudentDashboard />} />
              <Route path="assignments" element={<Assignments />} />
              <Route path="verification" element={<VerificationHub />} />
              <Route path="verification/review/:id" element={<SubmissionReview />} />
              <Route path="leaderboard" element={<Leaderboard />} />
              <Route path="profile" element={<UserProfile />} />
            </Route>

            <Route path="/instructor" element={
              <ProtectedRoute role="instructor">
                <PageTransition><DashboardLayout /></PageTransition>
              </ProtectedRoute>
            }>
              <Route index element={<InstructorDashboard />} />
            </Route>

            <Route path="/admin" element={
              <ProtectedRoute role="admin">
                <PageTransition><DashboardLayout /></PageTransition>
              </ProtectedRoute>
            }>
              <Route index element={<AdminDashboard />} />
            </Route>

        </Routes>
      </main>
    </div>
  );
};

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
