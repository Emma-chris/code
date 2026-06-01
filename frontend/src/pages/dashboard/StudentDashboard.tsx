import React, { useEffect, useState } from 'react';
import { useAuthStore } from '../../store/authStore';
import { api } from '../../lib/api';

export const StudentDashboard = () => {
  const { user } = useAuthStore();
  const [dashboardData, setDashboardData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const res = await api.get('/users/me/dashboard');
        setDashboardData(res.data);
      } catch (error) {
        console.error('Failed to fetch dashboard data', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchDashboard();
  }, []);

  if (isLoading) {
    return <div className="p-6 text-center text-on-surface-variant">Loading dashboard...</div>;
  }

  return (
    <div className="p-6 md:p-margin-desktop max-w-max-width mx-auto">
      {/* Welcome Header */}
      <section className="mb-10">
        <h2 className="font-headline-xl text-headline-xl text-on-surface tracking-tight mb-2">
          Welcome back, {user?.name || 'Developer'}
        </h2>
        <p className="text-on-surface-variant font-body-md text-body-md max-w-2xl">
          You've completed 85% of your weekly goal. Your next milestone: Mastering Advanced Framer Motion.
        </p>
      </section>

      {/* Main Bento Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Activity & Courses */}
        <div className="lg:col-span-8 space-y-6">
          {/* Activity Chart Section */}
          <div className="glass-card rounded-sm p-6 relative overflow-hidden group">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="font-headline-lg text-lg text-on-surface">Weekly Coding Activity</h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant">Focus time and commits across all modules</p>
              </div>
              <div className="flex gap-2">
                <span className="flex items-center gap-1.5 text-xs text-on-surface-variant"><span className="w-2 h-2 rounded-full bg-neon-cyan"></span> Lectures</span>
                <span className="flex items-center gap-1.5 text-xs text-on-surface-variant"><span className="w-2 h-2 rounded-full bg-electric-purple"></span> Coding</span>
              </div>
            </div>
            
            {/* Simulated Chart */}
            <div className="h-64 flex items-end justify-between gap-2 px-2">
              {[
                { day: 'Mon', h1: '40%', h2: '20%' },
                { day: 'Tue', h1: '60%', h2: '45%' },
                { day: 'Wed', h1: '30%', h2: '10%' },
                { day: 'Thu', h1: '85%', h2: '60%' },
                { day: 'Fri', h1: '70%', h2: '30%' },
                { day: 'Sat', h1: '20%', h2: '10%' },
                { day: 'Sun', h1: '15%', h2: '5%' },
              ].map((stat) => (
                <div key={stat.day} className="flex flex-col items-center flex-1 gap-1">
                  <div className="w-full bg-surface-container-highest rounded-t-sm relative group/bar">
                    <div className="absolute bottom-0 w-full bg-electric-purple/40 rounded-t-sm transition-all" style={{ height: stat.h1 }}></div>
                    <div className="absolute bottom-0 w-full bg-neon-cyan rounded-t-sm transition-all group-hover/bar:h-[25%]" style={{ height: stat.h2 }}></div>
                    <div className="h-48 w-full"></div>
                  </div>
                  <span className="text-[10px] text-on-surface-variant font-label-caps uppercase">{stat.day}</span>
                </div>
              ))}
            </div>
          </div>
          
          {/* Enrolled Courses Grid */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-headline-lg text-lg text-on-surface">Enrolled Courses</h3>
              <button className="text-neon-cyan font-label-caps text-label-caps hover:underline">View All</button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              {dashboardData?.enrolledCourses?.length > 0 ? (
                dashboardData.enrolledCourses.map((course: any) => (
                  <div key={course._id} className="glass-card rounded-sm p-5 hover:bg-white/[0.03] transition-all cursor-pointer group">
                    <div className="flex justify-between items-start mb-4">
                      <div className="w-12 h-12 bg-neon-cyan/10 flex items-center justify-center rounded-sm text-neon-cyan">
                        <span className="material-symbols-outlined text-3xl">code</span>
                      </div>
                      <span className="text-[10px] font-label-caps px-2 py-0.5 bg-electric-purple/20 text-electric-purple rounded-sm">ACTIVE</span>
                    </div>
                    <h4 className="font-bold text-on-surface mb-1">{course.title}</h4>
                    <p className="text-xs text-on-surface-variant mb-6 line-clamp-2">{course.description}</p>
                    
                    <div className="space-y-2 mb-6">
                      <div className="flex justify-between text-[10px] font-label-caps text-on-surface-variant">
                        <span>PROGRESS</span>
                        <span className="text-on-surface">10%</span> {/* Mock progress for now */}
                      </div>
                      <div className="h-1 w-full bg-surface-container-highest rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-neon-cyan to-electric-purple w-[10%]"></div>
                      </div>
                    </div>
                    <button className="w-full flex items-center justify-center gap-2 py-2 bg-surface-container-low border border-border-glass rounded-sm text-xs font-label-caps hover:border-neon-cyan/50 transition-all">
                      Continue <span className="material-symbols-outlined text-sm">arrow_forward</span>
                    </button>
                  </div>
                ))
              ) : (
                <div className="col-span-full p-8 text-center text-on-surface-variant border border-dashed border-border-glass rounded-sm">
                  <p>You haven't enrolled in any courses yet.</p>
                  <button className="mt-4 text-neon-cyan hover:underline">Browse Catalog</button>
                </div>
              )}
              
            </div>
          </div>
        </div>
        
        {/* Right Column: Sidebar Widgets */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Coding Challenge Widget */}
          <div className="glass-card rounded-sm p-6 bg-gradient-to-br from-surface-container to-deep-charcoal border-neon-cyan/20">
            <div className="flex items-center gap-2 mb-4">
              <span className="material-symbols-outlined text-neon-cyan">code</span>
              <h3 className="font-label-caps text-label-caps text-neon-cyan">DAILY CHALLENGE</h3>
            </div>
            <h4 className="text-lg font-bold text-on-surface mb-2">Binary Tree Inversion</h4>
            <p className="text-sm text-on-surface-variant mb-6 leading-relaxed">Implement an algorithm to invert a binary tree in place with O(n) complexity.</p>
            
            <div className="flex items-center justify-between mb-6">
              <div className="flex -space-x-2">
                <div className="w-6 h-6 rounded-full border border-deep-charcoal bg-gray-500"></div>
                <div className="w-6 h-6 rounded-full border border-deep-charcoal bg-gray-600"></div>
                <div className="w-6 h-6 rounded-full bg-surface-container-highest border border-deep-charcoal flex items-center justify-center text-[8px]">+12</div>
              </div>
              <span className="text-xs font-code-md text-on-surface-variant">450 XP</span>
            </div>
            
            <button className="w-full bg-neon-cyan text-deep-charcoal py-2.5 rounded-sm font-label-caps text-label-caps font-bold active:scale-95 transition-transform hover:glow-cyan">
              Solve in IDE
            </button>
          </div>
          
          {/* Upcoming Sessions */}
          <div className="glass-card rounded-sm p-6">
            <h3 className="font-headline-lg text-lg text-on-surface mb-4">Upcoming Sessions</h3>
            <div className="space-y-4">
              
              <div className="flex gap-4 group cursor-pointer">
                <div className="flex flex-col items-center justify-center w-12 h-12 bg-surface-container-highest rounded-sm border border-border-glass group-hover:border-neon-cyan/30 transition-colors">
                  <span className="text-[10px] font-label-caps text-on-surface-variant">OCT</span>
                  <span className="text-lg font-bold">24</span>
                </div>
                <div className="flex-1">
                  <h5 className="text-sm font-bold text-on-surface group-hover:text-neon-cyan transition-colors">Live Q&amp;A: System Design</h5>
                  <p className="text-xs text-on-surface-variant">2:00 PM • With Sarah Drasner</p>
                </div>
                <span className="material-symbols-outlined text-on-surface-variant self-center">video_call</span>
              </div>
              
              <div className="flex gap-4 group cursor-pointer">
                <div className="flex flex-col items-center justify-center w-12 h-12 bg-surface-container-highest rounded-sm border border-border-glass group-hover:border-neon-cyan/30 transition-colors">
                  <span className="text-[10px] font-label-caps text-on-surface-variant">OCT</span>
                  <span className="text-lg font-bold">26</span>
                </div>
                <div className="flex-1">
                  <h5 className="text-sm font-bold text-on-surface group-hover:text-neon-cyan transition-colors">Career Workshop</h5>
                  <p className="text-xs text-on-surface-variant">10:00 AM • Resume Review</p>
                </div>
                <span className="material-symbols-outlined text-on-surface-variant self-center">event</span>
              </div>
              
            </div>
          </div>
          
          {/* Assignments Widget */}
          <div className="glass-card rounded-sm p-6">
            <h3 className="font-headline-lg text-lg text-on-surface mb-4">Deadlines</h3>
            <div className="space-y-4">
              
              <div className="p-3 bg-surface-container-lowest border-l-2 border-error rounded-sm">
                <div className="flex justify-between items-start mb-1">
                  <h5 className="text-sm font-bold text-on-surface">Redux Middleware Lab</h5>
                  <span className="text-[10px] text-error font-label-caps">DUE TODAY</span>
                </div>
                <p className="text-xs text-on-surface-variant">Course: Modern React Patterns</p>
              </div>
              
              <div className="p-3 bg-surface-container-lowest border-l-2 border-data-yellow rounded-sm">
                <div className="flex justify-between items-start mb-1">
                  <h5 className="text-sm font-bold text-on-surface">Dockerizing Microservices</h5>
                  <span className="text-[10px] text-data-yellow font-label-caps">IN 3 DAYS</span>
                </div>
                <p className="text-xs text-on-surface-variant">Course: Architecture with Node.js</p>
              </div>
              
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
};
