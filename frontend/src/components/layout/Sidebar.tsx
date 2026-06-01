import { Link, useLocation } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import { BookOpen, Home, Settings, Users, Video, ShieldCheck, Trophy, UserCircle } from 'lucide-react';
import { clsx } from 'clsx';

export const Sidebar = () => {
  const { user } = useAuthStore();
  const location = useLocation();

  const studentLinks = [
    { name: 'Dashboard', path: '/dashboard', icon: Home },
    { name: 'My Courses', path: '/dashboard/courses', icon: BookOpen },
    { name: 'Verification', path: '/dashboard/verification', icon: ShieldCheck },
    { name: 'Leaderboard', path: '/dashboard/leaderboard', icon: Trophy },
    { name: 'Profile', path: '/dashboard/profile', icon: UserCircle },
    { name: 'Settings', path: '/dashboard/settings', icon: Settings },
  ];

  const instructorLinks = [
    { name: 'Dashboard', path: '/instructor', icon: Home },
    { name: 'Manage Courses', path: '/instructor/courses', icon: Video },
    { name: 'Students', path: '/instructor/students', icon: Users },
    { name: 'Settings', path: '/instructor/settings', icon: Settings },
  ];

  const adminLinks = [
    { name: 'Dashboard', path: '/admin', icon: Home },
    { name: 'All Users', path: '/admin/users', icon: Users },
    { name: 'All Courses', path: '/admin/courses', icon: BookOpen },
    { name: 'Settings', path: '/admin/settings', icon: Settings },
  ];

  let links = studentLinks;
  if (user?.role === 'instructor') links = instructorLinks;
  if (user?.role === 'admin') links = adminLinks;

  return (
    <aside className="w-64 bg-dark-bg border-r border-dark-border min-h-[calc(100vh-4rem)] flex-shrink-0">
      <div className="p-4 space-y-2">
        {links.map((link) => {
          const Icon = link.icon;
          const isActive = location.pathname === link.path;
          return (
            <Link
              key={link.path}
              to={link.path}
              className={clsx(
                'flex items-center gap-3 px-4 py-3 rounded-lg transition-colors font-medium',
                isActive
                  ? 'bg-primary text-white shadow-[0_0_10px_rgba(99,102,241,0.2)]'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              )}
            >
              <Icon className="w-5 h-5" />
              {link.name}
            </Link>
          );
        })}
      </div>
    </aside>
  );
};
