import { Link, useLocation } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';

export const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuthStore();
  const location = useLocation();

  if (location.pathname === '/') return null;

  return (
    <nav className="border-b border-dark-border bg-dark-bg/80 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex-shrink-0 flex items-center gap-2">
            <img src="/logo.png" alt="CareerCode Logo" className="w-8 h-8 object-contain" />
            <Link to="/" className="text-2xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-neon-blue">
              CareerCode
            </Link>
          </div>
          <div className="flex items-center gap-6">
            <Link to="/courses" className="text-gray-300 hover:text-white transition-colors">Courses</Link>
            {isAuthenticated ? (
              <>
                <Link to="/dashboard" className="text-gray-300 hover:text-white transition-colors">Dashboard</Link>
                <div className="h-6 w-px bg-dark-border"></div>
                <span className="text-gray-300">{user?.name}</span>
                <button onClick={logout} className="btn-secondary py-2 px-4 text-sm">Logout</button>
              </>
            ) : (
              <>
                <div className="h-6 w-px bg-dark-border"></div>
                <Link to="/login" className="text-gray-300 hover:text-white transition-colors">Login</Link>
                <Link to="/signup" className="btn-primary py-2 px-4 text-sm">Sign Up</Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};
