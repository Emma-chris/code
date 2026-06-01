import { useEffect, useState } from 'react';
import { useAuthStore } from '../../store/authStore';
import { api } from '../../lib/api';

interface IInstructorCourse {
  _id: string;
  title: string;
  description: string;
  thumbnail?: string;
  isPublished: boolean;
  enrolledCount: number;
}

interface IInstructorData {
  totalCourses: number;
  totalStudents: number;
  courses: IInstructorCourse[];
}

export const InstructorDashboard = () => {
  const { user } = useAuthStore();
  const [data, setData] = useState<IInstructorData | null>(null);

  useEffect(() => {
    api.get('/users/me/instructor-data').then((res) => setData(res.data)).catch(console.error);
  }, []);

  return (
    <div className="relative z-10 h-full w-full">
      {/* Top App Bar / Header */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
        <div>
          <h2 className="font-headline-lg text-headline-lg text-on-surface tracking-tight">Instructor Dashboard</h2>
          <p className="font-body-sm text-body-sm text-on-surface-variant">Welcome back, {user?.name || 'Senior Architect'}</p>
        </div>
        <div className="flex items-center gap-4 w-full md:w-auto">
          <div className="relative hidden lg:flex items-center">
            <span className="material-symbols-outlined absolute left-3 text-on-surface-variant">search</span>
            <input className="bg-surface-container-lowest border border-border-glass rounded-sm pl-10 pr-4 py-2 text-body-sm focus:outline-none focus:border-neon-cyan transition-colors w-64" placeholder="Search students or courses..." type="text"/>
          </div>
          <button className="bg-neon-cyan text-deep-charcoal font-label-caps text-label-caps px-6 py-2.5 rounded-sm flex items-center gap-2 hover:brightness-110 active:scale-95 transition-all shadow-[0_0_15px_rgba(0,240,255,0.2)] ml-auto md:ml-0 w-full md:w-auto justify-center">
            <span className="material-symbols-outlined">upload</span>
            Upload New Lesson
          </button>
        </div>
      </header>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-12 gap-6">
        {/* Engagement Chart (Large Left) */}
        <div className="col-span-12 lg:col-span-8 bg-surface-dim/70 backdrop-blur-3xl border border-border-glass p-6 rounded-sm relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <span className="material-symbols-outlined text-neon-cyan text-9xl">monitoring</span>
          </div>
          <div className="flex justify-between items-end mb-8 relative z-10">
            <div>
              <h3 className="font-label-caps text-label-caps text-on-surface mb-1">Student Activity</h3>
              <p className="font-headline-lg text-headline-lg font-bold text-on-surface">+12.4% <span className="text-neon-cyan text-body-sm font-normal">vs last month</span></p>
            </div>
            <div className="flex gap-2">
              <button className="px-3 py-1 bg-surface-container-high border border-border-glass rounded-sm text-label-caps font-label-caps">30D</button>
              <button className="px-3 py-1 text-on-surface-variant hover:text-on-surface text-label-caps font-label-caps">90D</button>
            </div>
          </div>
          <div className="h-48 flex items-end justify-between gap-1 mt-4 relative z-10">
            <div className="w-full bg-surface-container-low hover:bg-neon-cyan/20 transition-colors rounded-t-sm" style={{height: '45%'}}></div>
            <div className="w-full bg-surface-container-low hover:bg-neon-cyan/20 transition-colors rounded-t-sm" style={{height: '60%'}}></div>
            <div className="w-full bg-surface-container-low hover:bg-neon-cyan/20 transition-colors rounded-t-sm" style={{height: '55%'}}></div>
            <div className="w-full bg-surface-container-low hover:bg-neon-cyan/20 transition-colors rounded-t-sm" style={{height: '80%'}}></div>
            <div className="w-full bg-neon-cyan rounded-t-sm shadow-[0_0_15px_rgba(0,240,255,0.4)]" style={{height: '95%'}}></div>
            <div className="w-full bg-surface-container-low hover:bg-neon-cyan/20 transition-colors rounded-t-sm" style={{height: '70%'}}></div>
            <div className="w-full bg-surface-container-low hover:bg-neon-cyan/20 transition-colors rounded-t-sm" style={{height: '40%'}}></div>
            <div className="w-full bg-surface-container-low hover:bg-neon-cyan/20 transition-colors rounded-t-sm" style={{height: '85%'}}></div>
            <div className="w-full bg-surface-container-low hover:bg-neon-cyan/20 transition-colors rounded-t-sm" style={{height: '65%'}}></div>
            <div className="w-full bg-surface-container-low hover:bg-neon-cyan/20 transition-colors rounded-t-sm" style={{height: '50%'}}></div>
            <div className="w-full bg-surface-container-low hover:bg-neon-cyan/20 transition-colors rounded-t-sm" style={{height: '75%'}}></div>
            <div className="w-full bg-surface-container-low hover:bg-neon-cyan/20 transition-colors rounded-t-sm" style={{height: '90%'}}></div>
          </div>
        </div>

        {/* Grading Queue (Right Sidebar Style) */}
        <div className="col-span-12 lg:col-span-4 bg-surface-dim/70 backdrop-blur-3xl border border-border-glass p-6 rounded-sm flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-label-caps text-label-caps text-on-surface">Grading Queue</h3>
            <span className="bg-error-container text-on-error-container px-2 py-0.5 rounded-sm font-label-caps text-[10px]">PENDING</span>
          </div>
          <div className="flex-1 space-y-4 overflow-y-auto max-h-[300px] pr-2">
            <div className="group flex items-start gap-4 p-3 border border-border-glass rounded-sm hover:bg-surface-container-low transition-colors cursor-pointer">
              <div className="w-10 h-10 rounded-sm bg-surface-container-highest flex items-center justify-center border border-border-glass shrink-0">
                <span className="material-symbols-outlined text-electric-purple">description</span>
              </div>
              <div className="min-w-0">
                <p className="font-body-md text-body-md text-on-surface truncate">Advanced CI/CD Pipeline</p>
                <p className="font-body-sm text-body-sm text-on-surface-variant">Student submission</p>
              </div>
            </div>
            <div className="group flex items-start gap-4 p-3 border border-border-glass rounded-sm hover:bg-surface-container-low transition-colors cursor-pointer">
              <div className="w-10 h-10 rounded-sm bg-surface-container-highest flex items-center justify-center border border-border-glass shrink-0">
                <span className="material-symbols-outlined text-neon-cyan">terminal</span>
              </div>
              <div className="min-w-0">
                <p className="font-body-md text-body-md text-on-surface truncate">React Micro-frontend Auth</p>
                <p className="font-body-sm text-body-sm text-on-surface-variant">Student submission</p>
              </div>
            </div>
          </div>
          <button className="mt-6 w-full py-2 text-neon-cyan font-label-caps text-label-caps border border-neon-cyan/30 rounded-sm hover:bg-neon-cyan/5 transition-colors">
            View All Submissions
          </button>
        </div>

        {/* Active Courses Section */}
        <section className="col-span-12">
          <div className="flex items-center justify-between mb-6 mt-4">
            <h3 className="font-label-caps text-label-caps text-on-surface">
              Active Courses Managed
              {data && <span className="ml-2 text-neon-cyan">({data.totalCourses})</span>}
            </h3>
            <span className="text-body-sm text-on-surface-variant">
              Total Students: <strong className="text-on-surface">{data?.totalStudents ?? 0}</strong>
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {!data ? (
              <div className="col-span-full py-8 text-center text-on-surface-variant">Loading courses...</div>
            ) : data.courses.length === 0 ? (
              <div className="col-span-full py-12 text-center border border-dashed border-border-glass rounded-sm">
                <span className="material-symbols-outlined text-5xl text-on-surface-variant mb-3 block">video_library</span>
                <p className="text-on-surface-variant">You haven't created any courses yet.</p>
              </div>
            ) : data.courses.map((course) => (
              <div key={course._id} className="bg-surface-dim/70 backdrop-blur-3xl rounded-sm overflow-hidden group border border-border-glass hover:border-neon-cyan/50 transition-all duration-300 flex flex-col">
                <div className="h-32 bg-surface-container-low relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-neon-cyan/20 to-transparent"></div>
                  {course.thumbnail ? (
                    <img className="w-full h-full object-cover mix-blend-overlay group-hover:scale-105 transition-transform duration-500" src={course.thumbnail} alt="Course Cover"/>
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <span className="material-symbols-outlined text-neon-cyan/40 text-5xl">auto_stories</span>
                    </div>
                  )}
                  <div className="absolute top-3 right-3">
                    <span className={`px-2 py-0.5 rounded-sm font-label-caps text-[10px] ${course.isPublished ? 'bg-neon-cyan/20 text-neon-cyan' : 'bg-surface-container-high text-on-surface-variant'}`}>
                      {course.isPublished ? 'PUBLISHED' : 'DRAFT'}
                    </span>
                  </div>
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <h4 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface mb-4 leading-tight line-clamp-2">{course.title}</h4>
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div>
                      <p className="font-label-caps text-[10px] text-on-surface-variant uppercase">Enrollment</p>
                      <p className="font-body-md text-body-md text-neon-cyan font-semibold">{course.enrolledCount} Students</p>
                    </div>
                    <div>
                      <p className="font-label-caps text-[10px] text-on-surface-variant uppercase">Status</p>
                      <p className="font-body-md text-body-md text-on-surface font-semibold">{course.isPublished ? 'Live' : 'Draft'}</p>
                    </div>
                  </div>
                  <div className="mt-auto pt-4 border-t border-border-glass flex gap-2">
                    <button className="flex-1 py-2 text-xs font-label-caps border border-neon-cyan/30 text-neon-cyan rounded-sm hover:bg-neon-cyan/5 transition-colors">Manage</button>
                    <button className="flex-1 py-2 text-xs font-label-caps border border-border-glass text-on-surface-variant rounded-sm hover:border-electric-purple/30 transition-colors">Analytics</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Contextual FAB */}
      <button className="fixed bottom-8 right-8 w-14 h-14 bg-electric-purple text-on-primary-fixed rounded-full shadow-[0_0_20px_rgba(139,92,246,0.4)] flex items-center justify-center hover:scale-110 active:scale-95 transition-all z-50 group">
        <span className="material-symbols-outlined text-3xl">add</span>
        <span className="absolute right-16 bg-surface-container-high px-3 py-1 rounded-sm text-on-surface opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none border border-border-glass font-label-caps text-label-caps">Quick Post</span>
      </button>
    </div>
  );
};
