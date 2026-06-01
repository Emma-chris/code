import { useState, useMemo } from 'react';
import { useAuthStore } from '../../store/authStore';
import { ShareProfileModal } from '../../components/profile/ShareProfileModal';

export const UserProfile = () => {
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const { user } = useAuthStore();

  // Generate a random heatmap for demonstration
  const heatmapGrid = useMemo(() => {
    const weeks = 52;
    const days = 7;
    const grid = [];
    
    for (let w = 0; w < weeks; w++) {
      const col = [];
      for (let d = 0; d < days; d++) {
        const intensity = ((w * 13 + d * 7) % 10) / 10;
        let bgClass = "bg-surface-container-highest"; // 0
        if (intensity > 0.8) bgClass = "bg-neon-cyan"; // 4
        else if (intensity > 0.6) bgClass = "bg-neon-cyan/70"; // 3
        else if (intensity > 0.4) bgClass = "bg-neon-cyan/40"; // 2
        else if (intensity > 0.2) bgClass = "bg-neon-cyan/20"; // 1
        
        col.push(
          <div key={`${w}-${d}`} className={`w-3 h-3 rounded-sm ${bgClass} transition-all hover:ring-1 hover:ring-neon-cyan cursor-pointer`}></div>
        );
      }
      grid.push(<div key={w} className="flex flex-col gap-1">{col}</div>);
    }
    return grid;
  }, []);

  return (
    <div className="max-w-[1200px] mx-auto p-4 md:p-8">
      {/* Profile Header */}
      <section className="glass-card rounded-2xl overflow-hidden relative mb-8">
        <div className="absolute inset-0 bg-gradient-to-br from-neon-cyan/5 to-electric-purple/5 opacity-50"></div>
        {/* Profile Decorative Background */}
        <div className="h-48 w-full bg-gray-900 relative overflow-hidden border-b border-gray-800">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-neon-cyan/10 rounded-full blur-[120px] -mr-64 -mt-64"></div>
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-electric-purple/5 rounded-full blur-[100px] -ml-32 -mb-32"></div>
        </div>
        <div className="px-8 pb-8 -mt-20 relative flex flex-col md:flex-row items-end gap-6">
          <div className="relative group">
            <div className="w-40 h-40 rounded-2xl bg-gray-900 border-4 border-[#131314] overflow-hidden shadow-[0_0_15px_rgba(0,240,255,0.2)]">
              <img alt="User profile" className="w-full h-full object-cover" src="/placeholder.png" />
            </div>
            <div className="absolute -bottom-2 -right-2 bg-neon-cyan text-black rounded-full p-2 border-4 border-[#131314]">
              <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
            </div>
          </div>
          <div className="flex-1 pb-2">
            <h1 className="font-headline-xl text-4xl font-bold text-white mb-1">Alex Rivera</h1>
            <p className="text-neon-cyan font-medium flex items-center gap-2 mb-3 text-sm">
                Senior Lead at Vercel
                <span className="w-1.5 h-1.5 rounded-full bg-gray-400"></span>
                <span className="text-gray-400 font-normal">San Francisco, CA</span>
            </p>
            <p className="max-w-2xl text-gray-400 leading-relaxed text-sm">
                Full-stack architect focusing on performance, developer experience, and modular system design. Building the next generation of the web with a focus on edge computing and reactive primitives. CareerCode mentor for Advanced React & Node.js.
            </p>
          </div>
          <div className="flex gap-3 pb-2">
            <button className="bg-neon-cyan text-black px-6 py-2.5 rounded font-bold hover:brightness-110 transition-all flex items-center gap-2">
              <span className="material-symbols-outlined text-[20px]">mail</span>
              Message
            </button>
            <button className="glass-card px-4 py-2.5 rounded font-medium hover:bg-white/5 transition-all text-white border border-gray-700">
              <span className="material-symbols-outlined text-[20px]">more_horiz</span>
            </button>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="glass-card p-6 rounded-2xl flex flex-col items-center justify-center text-center">
              <span className="text-[32px] font-bold text-white font-headline-lg">24</span>
              <span className="text-gray-400 text-[12px] uppercase tracking-widest font-bold mt-1">Courses</span>
            </div>
            <div className="glass-card p-6 rounded-2xl flex flex-col items-center justify-center text-center">
              <span className="text-[32px] font-bold text-neon-cyan font-headline-lg">158</span>
              <span className="text-gray-400 text-[12px] uppercase tracking-widest font-bold mt-1">Skills Mastered</span>
            </div>
            <div className="glass-card p-6 rounded-2xl flex flex-col items-center justify-center text-center">
              <span className="text-[32px] font-bold text-white font-headline-lg">12.4k</span>
              <span className="text-gray-400 text-[12px] uppercase tracking-widest font-bold mt-1">Total XP</span>
            </div>
            <div className="glass-card p-6 rounded-2xl flex flex-col items-center justify-center text-center border-b-2 border-b-neon-cyan/50">
              <span className="text-[32px] font-bold text-white font-headline-lg">42</span>
              <span className="text-gray-400 text-[12px] uppercase tracking-widest font-bold mt-1">Day Streak</span>
            </div>
          </div>

          {/* Portfolio Showcase */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h2 className="font-headline-lg text-2xl font-bold text-white">Featured Projects</h2>
              <a className="text-neon-cyan text-sm font-medium hover:underline cursor-pointer">View All Projects</a>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Project 1 */}
              <div className="glass-card rounded-2xl overflow-hidden group">
                <div className="h-40 overflow-hidden relative">
                  <img alt="Nebula Physics Engine" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src="/placeholder.png" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-white mb-2">Nebula Physics Engine</h3>
                  <p className="text-gray-400 text-sm mb-4 line-clamp-2">A high-performance particle system for web browsers using WebGL and Rust WASM. Optimized for 60fps at 100k particles.</p>
                  <div className="flex items-center justify-between">
                    <div className="flex gap-2">
                      <span className="px-2 py-1 rounded bg-white/5 text-[10px] uppercase font-bold text-gray-400 border border-gray-700">Rust</span>
                      <span className="px-2 py-1 rounded bg-white/5 text-[10px] uppercase font-bold text-gray-400 border border-gray-700">WebGL</span>
                    </div>
                    <a className="text-gray-400 hover:text-neon-cyan transition-colors cursor-pointer">
                      <span className="material-symbols-outlined">link</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Project 2 */}
              <div className="glass-card rounded-2xl overflow-hidden group">
                <div className="h-40 overflow-hidden relative">
                  <img alt="CareerCode IDE" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src="/placeholder.png" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-white mb-2">CCX: Custom IDE</h3>
                  <p className="text-gray-400 text-sm mb-4 line-clamp-2">The browser-based IDE powering CareerCode Academy. Built with Monaco and custom LSP integration.</p>
                  <div className="flex items-center justify-between">
                    <div className="flex gap-2">
                      <span className="px-2 py-1 rounded bg-white/5 text-[10px] uppercase font-bold text-gray-400 border border-gray-700">TypeScript</span>
                      <span className="px-2 py-1 rounded bg-white/5 text-[10px] uppercase font-bold text-gray-400 border border-gray-700">Monaco</span>
                    </div>
                    <a className="text-gray-400 hover:text-neon-cyan transition-colors cursor-pointer">
                      <span className="material-symbols-outlined">link</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Activity Heatmap */}
          <div className="glass-card rounded-2xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-bold text-white text-xl">Coding Activity</h2>
              <span className="text-gray-400 text-[12px] font-bold uppercase tracking-widest">Last 12 Months</span>
            </div>
            <div className="overflow-x-auto hide-scrollbar">
              <div className="flex gap-1 min-w-max pb-2">
                {heatmapGrid}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Achievements & Skills */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <div className="glass-card rounded-2xl p-6">
            <h2 className="font-bold text-white text-xl mb-4">Top Skills</h2>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-white">React.js</span>
                  <span className="text-neon-cyan">Level 99</span>
                </div>
                <div className="h-2 w-full bg-gray-800 rounded-full overflow-hidden">
                  <div className="h-full bg-neon-cyan w-[98%]"></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-white">TypeScript</span>
                  <span className="text-neon-cyan">Level 92</span>
                </div>
                <div className="h-2 w-full bg-gray-800 rounded-full overflow-hidden">
                  <div className="h-full bg-neon-cyan w-[92%]"></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-white">Node.js</span>
                  <span className="text-neon-cyan">Level 85</span>
                </div>
                <div className="h-2 w-full bg-gray-800 rounded-full overflow-hidden">
                  <div className="h-full bg-neon-cyan w-[85%]"></div>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6">
             <h2 className="font-bold text-white text-xl mb-4">Badges</h2>
             <div className="flex gap-4">
              <button 
                onClick={() => setIsShareModalOpen(true)}
                className="w-12 h-12 rounded-full border-2 border-gray-800 flex items-center justify-center text-gray-400 hover:text-neon-cyan hover:border-neon-cyan/50 transition-colors"
              >
                <span className="material-symbols-outlined">share</span>
              </button>
              <div className="w-12 h-12 rounded-full bg-yellow-500/20 border border-yellow-500/50 flex items-center justify-center" title="Top 1% Contributor">
                  <span className="material-symbols-outlined text-yellow-500">emoji_events</span>
                </div>
                <div className="w-12 h-12 rounded-full bg-purple-500/20 border border-purple-500/50 flex items-center justify-center" title="Open Source Hero">
                  <span className="material-symbols-outlined text-purple-500">code</span>
                </div>
                <div className="w-12 h-12 rounded-full bg-blue-500/20 border border-blue-500/50 flex items-center justify-center" title="Mentor">
                  <span className="material-symbols-outlined text-blue-500">school</span>
                </div>
             </div>
          </div>
        </div>
      </div>

      <ShareProfileModal 
        isOpen={isShareModalOpen} 
        onClose={() => setIsShareModalOpen(false)} 
        username={user?.name?.toLowerCase().replace(/\s+/g, '-') || 'user'} 
      />
    </div>
  );
};
