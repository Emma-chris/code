import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import { api } from '../../lib/api';

interface ICourseDetail {
  _id: string;
  title: string;
  description: string;
  thumbnail?: string;
  price: number;
  category?: string;
  instructor?: { _id: string; name: string; avatar?: string };
  enrolledStudents?: string[];
  modules?: Array<{ title: string; lessons: Array<{ title: string }> }>;
}

export const CourseDetails = () => {
  const { id } = useParams<{ id: string }>();
  const { isAuthenticated } = useAuthStore();
  const [scrollY, setScrollY] = useState(0);
  const [course, setCourse] = useState<ICourseDetail | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isEnrolling, setIsEnrolling] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const res = await api.get(`/courses/${id}`);
        setCourse(res.data);
      } catch (error) {
        console.error('Failed to fetch course details', error);
      } finally {
        setIsLoading(false);
      }
    };
    if (id) fetchCourse();
  }, [id]);

  const handlePurchase = async () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    
    setIsEnrolling(true);
    try {
      await api.post(`/courses/${id}/enroll`);
      alert('Successfully enrolled! Redirecting to dashboard...');
      navigate('/dashboard');
    } catch (error) {
      const err = error as { response?: { data?: { message?: string } } };
      alert(err.response?.data?.message || 'Enrollment failed.');
    } finally {
      setIsEnrolling(false);
    }
  };

  if (isLoading) {
    return <div className="pt-24 text-center">Loading course...</div>;
  }

  if (!course) {
    return <div className="pt-24 text-center">Course not found.</div>;
  }

  return (
    <main className="pt-16 pb-24 relative max-w-max-width mx-auto px-margin-mobile md:px-margin-desktop">
      <div 
        className="hero-mesh" 
        style={{ transform: `translateY(${scrollY * 0.1}px) rotate(${scrollY * 0.05}deg)` }}
      ></div>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-12">
        <div className="lg:col-span-8 space-y-12">
          {/* Hero Section */}
          <section className="space-y-6">
            <div className="flex flex-wrap gap-2">
              <span className="font-code-md text-code-md px-2 py-1 bg-neon-cyan/10 text-neon-cyan border border-neon-cyan/20 rounded-sm">React</span>
              <span className="font-code-md text-code-md px-2 py-1 bg-electric-purple/10 text-electric-purple border border-electric-purple/20 rounded-sm">TypeScript</span>
              <span className="font-code-md text-code-md px-2 py-1 bg-data-yellow/10 text-data-yellow border border-data-yellow/20 rounded-sm">Framer Motion</span>
            </div>
            <h1 className="font-headline-xl text-headline-xl text-on-surface leading-tight">{course.title}</h1>
            <div className="flex flex-wrap items-center gap-6">
              <div className="flex items-center gap-1.5">
                <span className="text-data-yellow font-bold text-headline-lg">4.9</span>
                <div className="flex text-data-yellow">
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star_half</span>
                </div>
                <span className="text-on-surface-variant font-body-sm text-body-sm">(12,450 ratings)</span>
              </div>
              <div className="h-1 w-1 bg-outline-variant rounded-full"></div>
              <span className="text-on-surface-variant font-body-sm text-body-sm">{course.enrolledStudents?.length || 0} students enrolled</span>
            </div>
            <div className="glass-card rounded-xl p-1 overflow-hidden">
              <img className="w-full aspect-video object-cover rounded-lg" alt="Course preview" src={course.thumbnail || '/placeholder.png'} />
            </div>
          </section>

          {/* About Section */}
          <section className="space-y-4">
            <h2 className="font-headline-lg text-headline-lg text-on-surface">About this course</h2>
            <p className="text-on-surface-variant leading-relaxed">
              {course.description}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined text-neon-cyan">check_circle</span>
                <span className="text-on-surface font-body-md text-body-md">Master React Server Components (RSC)</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined text-neon-cyan">check_circle</span>
                <span className="text-on-surface font-body-md text-body-md">State machine architecture with XState</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined text-neon-cyan">check_circle</span>
                <span className="text-on-surface font-body-md text-body-md">Micro-frontends at scale</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined text-neon-cyan">check_circle</span>
                <span className="text-on-surface font-body-md text-body-md">Advanced performance optimization</span>
              </div>
            </div>
          </section>

          {/* Curriculum Section */}
          <section className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-headline-lg text-headline-lg text-on-surface">Curriculum</h2>
              <span className="text-on-surface-variant font-body-sm text-body-sm">24 sections • 182 lectures • 32h 15m total length</span>
            </div>
            <div className="space-y-4">
              <details className="glass-card rounded-lg overflow-hidden group" open>
                <summary className="flex items-center justify-between p-5 cursor-pointer list-none hover:bg-white/5 transition-colors">
                  <div className="flex items-center gap-4">
                    <span className="font-headline-lg-mobile text-headline-lg-mobile text-neon-cyan opacity-40 font-bold">01</span>
                    <div className="space-y-1">
                      <h3 className="font-body-md text-body-md font-bold text-on-surface">Deep Dive into React Core</h3>
                      <p className="text-on-surface-variant font-body-sm text-body-sm">5 lectures • 45m</p>
                    </div>
                  </div>
                  <span className="material-symbols-outlined expand-icon transition-transform duration-200">expand_more</span>
                </summary>
                <div className="p-5 pt-0 space-y-4 border-t border-border-glass">
                  <div className="flex items-center justify-between text-on-surface-variant hover:text-on-surface group/item py-1">
                    <div className="flex items-center gap-3">
                      <span className="material-symbols-outlined text-body-md">play_circle</span>
                      <span className="font-body-md">How the Virtual DOM Actually Works</span>
                    </div>
                    <span className="font-code-md text-code-md">12:04</span>
                  </div>
                  <div className="flex items-center justify-between text-on-surface-variant hover:text-on-surface group/item py-1">
                    <div className="flex items-center gap-3">
                      <span className="material-symbols-outlined text-body-md">play_circle</span>
                      <span className="font-body-md">The Fiber Reconciler: Under the Hood</span>
                    </div>
                    <span className="font-code-md text-code-md">18:45</span>
                  </div>
                </div>
              </details>
              
              <details className="glass-card rounded-lg overflow-hidden group">
                <summary className="flex items-center justify-between p-5 cursor-pointer list-none hover:bg-white/5 transition-colors">
                  <div className="flex items-center gap-4">
                    <span className="font-headline-lg-mobile text-headline-lg-mobile text-neon-cyan opacity-40 font-bold">02</span>
                    <div className="space-y-1">
                      <h3 className="font-body-md text-body-md font-bold text-on-surface">Architectural Design Patterns</h3>
                      <p className="text-on-surface-variant font-body-sm text-body-sm">8 lectures • 2h 12m</p>
                    </div>
                  </div>
                  <span className="material-symbols-outlined expand-icon transition-transform duration-200">expand_more</span>
                </summary>
                <div className="p-5 pt-0 border-t border-border-glass">
                  <p className="text-on-surface-variant py-4 italic">Content locked. Enroll to view all curriculum details.</p>
                </div>
              </details>
            </div>
          </section>

          {/* Instructor Section */}
          <section className="glass-card rounded-xl p-8 flex flex-col md:flex-row gap-8 items-center md:items-start">
            <img className="w-32 h-32 rounded-full object-cover border-2 border-neon-cyan" alt="Instructor" src="/placeholder.png" />
            <div className="space-y-4 text-center md:text-left">
              <div>
                <h2 className="font-headline-lg text-headline-lg text-on-surface">{course.instructor?.name || 'Instructor'}</h2>
                <p className="text-neon-cyan font-label-caps text-label-caps">Principal Engineer & Author</p>
              </div>
              <p className="text-on-surface-variant leading-relaxed">
                Former Lead Frontend Engineer at Meta and current advisor for Fortune 500 tech stacks. Alex has spent over a decade refining frontend architectures and has taught over 500,000 developers worldwide.
              </p>
            </div>
          </section>
        </div>

        {/* Sticky Sidebar */}
        <div className="lg:col-span-4 relative">
          <aside className="sticky top-24 space-y-6">
            <div className="glass-card rounded-xl p-6 shadow-2xl border-neon-cyan/20">
              <div className="space-y-6">
                <div className="flex items-baseline gap-2">
                  <span className="font-headline-xl text-headline-xl text-on-surface">$149.99</span>
                  <span className="text-on-surface-variant line-through font-body-md text-body-md">$249.99</span>
                  <span className="text-neon-cyan font-label-caps text-label-caps ml-auto">40% OFF</span>
                </div>
                <p className="text-error font-bold text-body-sm animate-pulse flex items-center gap-2">
                  <span className="material-symbols-outlined text-[18px]">timer</span>
                  5 hours left at this price!
                </p>
                <div className="space-y-3">
                  {isAuthenticated ? (
                    <button disabled={isEnrolling} onClick={handlePurchase} className="w-full bg-neon-cyan text-deep-charcoal py-4 rounded-sm font-bold tracking-tight text-headline-lg-mobile hover:brightness-110 active:scale-[0.98] transition-all shadow-[0_0_20px_rgba(0,240,255,0.2)] disabled:opacity-50">
                      {isEnrolling ? 'Processing...' : 'Buy Now'}
                    </button>
                  ) : (
                    <Link to="/login">
                      <button className="w-full bg-neon-cyan text-deep-charcoal py-4 rounded-sm font-bold tracking-tight text-headline-lg-mobile hover:brightness-110 active:scale-[0.98] transition-all shadow-[0_0_20px_rgba(0,240,255,0.2)]">
                        Login to Buy
                      </button>
                    </Link>
                  )}
                  <button className="w-full bg-transparent border border-border-glass py-4 rounded-sm font-bold text-on-surface hover:bg-white/5 transition-colors">
                    Add to Cart
                  </button>
                </div>
                <div className="space-y-4 pt-4 border-t border-border-glass">
                  <p className="font-label-caps text-label-caps text-on-surface-variant">This course includes:</p>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-3 text-on-surface font-body-sm">
                      <span className="material-symbols-outlined text-[20px] text-neon-cyan">movie</span>
                      32.5 hours on-demand video
                    </li>
                    <li className="flex items-center gap-3 text-on-surface font-body-sm">
                      <span className="material-symbols-outlined text-[20px] text-neon-cyan">code</span>
                      24 coding exercises
                    </li>
                  </ul>
                </div>
                
                {/* Payment Trust */}
                <div className="pt-6 border-t border-border-glass text-center">
                  <p className="text-on-surface-variant font-label-caps text-[10px] mb-4 uppercase tracking-widest">Secure Payments via</p>
                  <div className="flex items-center justify-center gap-6 opacity-60 grayscale hover:grayscale-0 transition-all duration-300">
                    <div className="flex items-center gap-1">
                      <div className="w-5 h-5 bg-orange-500 rounded-full"></div>
                      <span className="font-bold text-sm text-white">Flutterwave</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <div className="w-5 h-5 bg-cyan-400 rounded-full"></div>
                      <span className="font-bold text-sm text-white">Paystack</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
};
