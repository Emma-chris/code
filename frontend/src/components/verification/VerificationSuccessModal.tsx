import { useEffect, useState } from 'react';


interface VerificationSuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const VerificationSuccessModal = ({ isOpen, onClose }: VerificationSuccessModalProps) => {
  const [particles, setParticles] = useState<Array<{ id: number; left: number; top: number; size: number; delay: number; duration: number }>>([]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const interval = setInterval(() => {
      setParticles(prev => {
        // Keep max 20 particles
        const current = prev.length > 20 ? prev.slice(1) : prev;
        return [...current, {
          id: Date.now(),
          left: Math.random() * 100,
          top: Math.random() * 100,
          size: Math.random() * 4 + 2,
          delay: Math.random() * 2,
          duration: Math.random() * 3 + 2
        }];
      });
    }, 500);

    return () => clearInterval(interval);
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-dark-bg/90 backdrop-blur-md z-[100] flex items-center justify-center p-4 overflow-hidden">
      {/* Background Ambient Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-neon-cyan/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-electric-purple/5 rounded-full blur-[100px] pointer-events-none"></div>

      {/* Particle Container */}
      <div className="absolute inset-0 pointer-events-none">
        {particles.map(p => (
          <div
            key={p.id}
            className="absolute bg-neon-cyan rounded-full opacity-60 animate-float"
            style={{
              width: `${p.size}px`,
              height: `${p.size}px`,
              left: `${p.left}%`,
              top: `${p.top}%`,
              animationDuration: `${p.duration}s`,
              animationDelay: `${p.delay}s`
            }}
          />
        ))}
      </div>

      <div className="w-full max-w-4xl max-h-[90vh] overflow-y-auto no-scrollbar relative z-10 animate-in fade-in zoom-in duration-500">
        
        {/* Hero Section */}
        <section className="text-center mb-12 relative">
          <div className="relative inline-block mb-8 animate-float">
            <div className="absolute inset-0 bg-neon-cyan/30 blur-[40px] rounded-full scale-110"></div>
            <img alt="Verified Achievement Badge" className="relative w-40 h-40 md:w-56 md:h-56 object-contain rounded-xl shadow-[0_0_40px_rgba(0,240,255,0.15)]" src="/placeholder.png" />
          </div>
          <h1 className="font-headline-lg text-4xl md:text-5xl font-bold mb-4 text-neon-cyan tracking-tight">
            Achievement Unlocked: CareerCode Verified
          </h1>
          <p className="font-body-lg text-lg text-gray-400 max-w-2xl mx-auto">
            Your technical proficiency has been audited and verified by our senior instructors. You are now part of the elite tier of developers.
          </p>
        </section>

        {/* Bento Layout Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          
          {/* Skill Breakdown Card */}
          <div className="glass-card rounded-xl p-8 flex flex-col gap-6 bg-white/5 border border-white/10">
            <h3 className="font-headline-md text-2xl font-bold text-neon-cyan">Verified Skills</h3>
            <ul className="space-y-4">
              <li className="flex items-center gap-3">
                <span className="material-symbols-outlined text-neon-cyan" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                <span className="font-body-md text-white">React Performance Optimization</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="material-symbols-outlined text-neon-cyan" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                <span className="font-body-md text-white">System Design & Scalability</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="material-symbols-outlined text-neon-cyan" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                <span className="font-body-md text-white">Advanced Debugging Patterns</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="material-symbols-outlined text-neon-cyan" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                <span className="font-body-md text-white">Cloud Native Architecture</span>
              </li>
            </ul>
            <div className="mt-auto pt-6 border-t border-white/10">
              <div className="flex items-center gap-2 text-neon-cyan">
                <span className="material-symbols-outlined text-sm">verified</span>
                <span className="font-label-md text-xs font-bold uppercase tracking-widest">Audit ID: CC-9921-XF</span>
              </div>
            </div>
          </div>

          {/* Stats Section */}
          <div className="grid grid-rows-3 gap-6">
            
            {/* Stat Item */}
            <div className="glass-card rounded-xl p-6 flex justify-between items-center group hover:bg-white/10 transition-all bg-white/5 border border-white/10">
              <div>
                <p className="font-label-md text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Global Percentile</p>
                <p className="font-headline-md text-2xl text-neon-cyan font-bold">Top 2%</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-neon-cyan/10 flex items-center justify-center text-neon-cyan group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined">trending_up</span>
              </div>
            </div>
            
            {/* Stat Item */}
            <div className="glass-card rounded-xl p-6 flex justify-between items-center group hover:bg-white/10 transition-all bg-white/5 border border-white/10">
              <div>
                <p className="font-label-md text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Audit Score</p>
                <p className="font-headline-md text-2xl text-neon-cyan font-bold">98/100</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-neon-cyan/10 flex items-center justify-center text-neon-cyan group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined">assessment</span>
              </div>
            </div>
            
            {/* Stat Item */}
            <div className="glass-card rounded-xl p-6 flex justify-between items-center group hover:bg-white/10 transition-all bg-white/5 border border-white/10">
              <div>
                <p className="font-label-md text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Verification Date</p>
                <p className="font-headline-md text-2xl text-neon-cyan font-bold">
                  {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }).toUpperCase()}
                </p>
              </div>
              <div className="w-12 h-12 rounded-full bg-neon-cyan/10 flex items-center justify-center text-neon-cyan group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined">calendar_today</span>
              </div>
            </div>
          </div>
        </div>

        {/* Action Cluster */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-4">
          <button className="w-full md:w-auto px-8 h-14 bg-neon-cyan text-black font-bold rounded-lg flex items-center justify-center gap-2 hover:brightness-110 transition-all active:scale-95 shadow-[0_4px_20px_rgba(0,240,255,0.3)]">
            <span className="material-symbols-outlined">share</span>
            Share Achievement
          </button>
          <button onClick={onClose} className="w-full md:w-auto px-8 h-14 bg-transparent border border-neon-cyan text-neon-cyan font-bold rounded-lg flex items-center justify-center gap-2 hover:bg-neon-cyan/10 transition-all active:scale-95">
            <span className="material-symbols-outlined">dashboard</span>
            Return to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
};
