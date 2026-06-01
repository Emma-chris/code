import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../lib/api';

export const CourseCatalog = () => {
  const [courses, setCourses] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const res = await api.get('/courses');
        setCourses(res.data);
      } catch (error) {
        console.error('Failed to fetch courses', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchCourses();
  }, []);
  return (
    <main className="pt-24 pb-20 px-margin-mobile md:px-margin-desktop max-w-max-width mx-auto relative bg-deep-charcoal min-h-screen text-on-surface">
      {/* Atmospheric Glows */}
      <div className="glow-sphere top-[-100px] left-[-100px] absolute w-[400px] h-[400px] rounded-full bg-[radial-gradient(circle,rgba(0,240,255,0.1)_0%,transparent_70%)] blur-[60px] -z-10"></div>
      <div className="glow-sphere bottom-[20%] right-[-100px] absolute w-[400px] h-[400px] rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.08)_0%,transparent_70%)] blur-[60px] -z-10"></div>
      
      {/* Hero Header */}
      <header className="mb-12">
        <h1 className="font-headline-xl text-headline-xl text-white mb-6 tracking-tight">Master Your <span className="text-neon-cyan">Tech Stack</span></h1>
        <div className="flex flex-wrap gap-3">
          <button className="px-6 py-2 rounded-full glass-panel border border-neon-cyan text-neon-cyan font-label-caps text-label-caps bg-surface-dim/70 backdrop-blur-xl">All Courses</button>
          <button className="px-6 py-2 rounded-full glass-panel border border-border-glass hover:border-white/20 text-on-surface-variant transition-colors font-label-caps text-label-caps bg-surface-dim/70 backdrop-blur-xl">Frontend</button>
          <button className="px-6 py-2 rounded-full glass-panel border border-border-glass hover:border-white/20 text-on-surface-variant transition-colors font-label-caps text-label-caps bg-surface-dim/70 backdrop-blur-xl">Backend</button>
          <button className="px-6 py-2 rounded-full glass-panel border border-border-glass hover:border-white/20 text-on-surface-variant transition-colors font-label-caps text-label-caps bg-surface-dim/70 backdrop-blur-xl">AI & ML</button>
          <button className="px-6 py-2 rounded-full glass-panel border border-border-glass hover:border-white/20 text-on-surface-variant transition-colors font-label-caps text-label-caps bg-surface-dim/70 backdrop-blur-xl">DevOps</button>
        </div>
      </header>

      {/* Search and Filter Bar */}
      <section className="glass-panel p-4 rounded-xl mb-12 flex flex-col md:flex-row gap-4 items-center justify-between bg-surface-dim/70 backdrop-blur-xl border border-border-glass">
        <div className="relative w-full md:w-96">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant">search</span>
          <input className="w-full bg-deep-charcoal border border-white/10 rounded-lg py-2.5 pl-10 pr-4 text-on-surface focus:outline-none focus:border-neon-cyan transition-all text-body-sm font-body-sm" placeholder="Search architecture, languages, or tools..." type="text"/>
        </div>
        <div className="flex flex-wrap items-center gap-4 w-full md:w-auto">
          <select className="bg-deep-charcoal border border-white/10 rounded-lg px-4 py-2 text-on-surface-variant text-body-sm focus:border-neon-cyan outline-none appearance-none cursor-pointer">
            <option>Level: All</option>
            <option>Beginner</option>
            <option>Pro</option>
          </select>
          <select className="bg-deep-charcoal border border-white/10 rounded-lg px-4 py-2 text-on-surface-variant text-body-sm focus:border-neon-cyan outline-none appearance-none cursor-pointer">
            <option>Price: Any</option>
            <option>Free</option>
            <option>Paid</option>
          </select>
          <select className="bg-deep-charcoal border border-white/10 rounded-lg px-4 py-2 text-on-surface-variant text-body-sm focus:border-neon-cyan outline-none appearance-none cursor-pointer">
            <option>Rating: 4.0+</option>
            <option>4.5+</option>
            <option>All Ratings</option>
          </select>
          <button className="p-2 glass-panel rounded-lg border border-border-glass hover:border-neon-cyan transition-all bg-surface-dim/70 backdrop-blur-xl">
            <span className="material-symbols-outlined">tune</span>
          </button>
        </div>
      </section>

      {/* Course Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        
        {isLoading ? (
          <div className="col-span-full p-8 text-center text-on-surface-variant">Loading courses...</div>
        ) : courses.length > 0 ? (
          courses.map((course) => (
            <div key={course._id} className="group relative glass-panel rounded-xl overflow-hidden hover:border-neon-cyan/50 transition-all duration-300 bg-surface-dim/70 backdrop-blur-xl border border-border-glass">
              <div className="absolute inset-0 bg-gradient-to-br from-neon-cyan/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="h-48 overflow-hidden relative">
                <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src={course.thumbnail || 'https://via.placeholder.com/400x200'} alt="Course thumbnail" />
                <div className="absolute top-4 left-4 flex gap-2">
                  <span className="px-2 py-1 bg-neon-cyan/20 backdrop-blur-md border border-neon-cyan/30 text-neon-cyan font-label-caps text-[10px] rounded">{course.category || 'GENERAL'}</span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-headline-lg-mobile text-headline-lg-mobile text-white mb-2 group-hover:text-neon-cyan transition-colors">{course.title}</h3>
                <p className="text-on-surface-variant font-body-sm text-body-sm mb-6 line-clamp-2">{course.description}</p>
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full border border-white/10 bg-surface-container-highest flex items-center justify-center">
                      <span className="material-symbols-outlined text-on-surface-variant">person</span>
                    </div>
                    <div>
                      <p className="text-white font-label-caps text-[12px]">{course.instructor?.name || 'Instructor'}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-white font-code-md text-code-md">${course.price}</span>
                  </div>
                </div>
                <Link to={`/course/${course._id}`} className="block text-center w-full py-3 bg-surface-dim/70 backdrop-blur-xl border border-border-glass rounded-lg hover:bg-neon-cyan hover:text-black transition-all font-label-caps text-label-caps tracking-widest">VIEW DETAILS</Link>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full p-8 text-center text-on-surface-variant">No courses found.</div>
        )}

        {/* Bento Card (Featured Large) */}
        <div className="col-span-1 md:col-span-2 lg:col-span-3 grid grid-cols-1 lg:grid-cols-2 bg-surface-dim/70 backdrop-blur-xl border border-border-glass rounded-xl overflow-hidden hover:border-neon-cyan/50 transition-all">
          <div className="relative min-h-[300px]">
            <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCIh5GUeUucAM4C0-paXxTyxlC0uSpVEdaknf4Y1ACGlERwj26WvNDd2nWeLjKXjdsTWXtUDk0N_MWJVjgjH1ZV9u2kVJSa5S8J3aH4-LDcXwv3coaqwXrNxdMrvo98p_yfbS7hOlogYaBv2f-9S17On2fIkrYBmchLQD-X4qUxL0q-OaPW-4cx2a-Z4SWcPvWxe-6MP0_6vua0aprNs4h9qJ1bqV0X7a9rhYnQy-50BHadKgRy8R0qjFHn18P6uZtFtWab_XaXfA" alt="Quantum computing" />
            <div className="absolute inset-0 bg-gradient-to-r from-deep-charcoal via-deep-charcoal/40 to-transparent"></div>
            <div className="absolute inset-0 p-8 flex flex-col justify-end">
              <span className="inline-block w-fit px-3 py-1 bg-neon-cyan text-on-primary font-label-caps text-[12px] font-bold rounded-sm mb-4">NEW CURRICULUM</span>
              <h2 className="font-headline-xl text-headline-xl text-white max-w-md">Quantum Computing Foundations</h2>
            </div>
          </div>
          <div className="p-10 flex flex-col justify-center">
            <p className="text-on-surface-variant font-body-md text-body-md mb-8 leading-relaxed">
              The future of computation is here. Dive deep into qubits, superposition, and quantum algorithms with our most ambitious course yet. Designed specifically for senior engineers moving into the next era of tech.
            </p>
            <div className="grid grid-cols-3 gap-6 mb-10">
              <div>
                <p className="text-on-surface-variant font-label-caps text-[10px] mb-1">DURATION</p>
                <p className="text-white font-code-md text-code-md">12 Weeks</p>
              </div>
              <div>
                <p className="text-on-surface-variant font-label-caps text-[10px] mb-1">MODULES</p>
                <p className="text-white font-code-md text-code-md">24 Deep Dives</p>
              </div>
              <div>
                <p className="text-on-surface-variant font-label-caps text-[10px] mb-1">MENTORING</p>
                <p className="text-white font-code-md text-code-md">1-on-1 Labs</p>
              </div>
            </div>
            <div className="flex gap-4">
              <Link to="/signup" className="flex-1 py-4 bg-neon-cyan text-on-primary text-center font-label-caps text-label-caps font-bold transition-all hover:brightness-110">APPLY FOR COHORT</Link>
              <Link to="/course/4" className="px-8 py-4 bg-surface-dim/70 backdrop-blur-xl border border-border-glass text-white text-center font-label-caps text-label-caps transition-all hover:bg-white/5">EXPLORE CURRICULUM</Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="mt-20 py-20 relative overflow-hidden rounded-2xl bg-surface-dim/70 backdrop-blur-xl border border-border-glass text-center">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-full bg-neon-cyan/5 blur-[100px] -z-10"></div>
        <h2 className="font-headline-lg text-headline-lg text-white mb-4">Ready to accelerate your career?</h2>
        <p className="text-on-surface-variant font-body-md text-body-md mb-10 max-w-xl mx-auto">Join 10,000+ engineers from Google, Meta, and Netflix who trust CareerCode to stay ahead of the curve.</p>
        <div className="flex justify-center gap-6">
          <Link to="/signup" className="bg-neon-cyan text-on-primary px-10 py-4 rounded-sm font-label-caps text-label-caps font-bold transition-all hover:scale-105">GO PRO NOW</Link>
          <Link to="/pricing" className="bg-surface-dim/70 backdrop-blur-xl border border-border-glass text-white px-10 py-4 rounded-sm font-label-caps text-label-caps hover:bg-white/5 transition-all">VIEW ENTERPRISE PLANS</Link>
        </div>
      </section>
      
      {/* Floating Filter Trigger (Mobile Only) */}
      <button className="md:hidden fixed bottom-6 right-6 w-14 h-14 bg-neon-cyan rounded-full shadow-lg flex items-center justify-center text-on-primary z-50">
        <span className="material-symbols-outlined">filter_list</span>
      </button>
    </main>
  );
};
