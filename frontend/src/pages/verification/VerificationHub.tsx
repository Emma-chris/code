import { useState } from 'react';
import { Link } from 'react-router-dom';
import { VerificationSuccessModal } from '../../components/verification/VerificationSuccessModal';

export const VerificationHub = () => {
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
  return (
    <div className="max-w-[1200px] mx-auto p-4 md:p-8">
      {/* Header Section */}
      <div className="mb-xl relative">
        <div className="absolute -left-4 top-0 h-full w-1 bg-gradient-to-b from-primary-container to-transparent"></div>
        <h1 className="font-display-lg text-4xl font-bold text-primary-fixed mb-2">Verification Hub</h1>
        <p className="font-body-lg text-lg text-on-surface-variant max-w-2xl">
          Bridge the gap between learning and professional mastery. Validate your technical prowess and unlock career opportunities.
        </p>
      </div>

      {/* Global Status Bento */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        {/* Kinetic Score Card */}
        <div className="glass-card p-6 rounded-xl flex flex-col justify-between relative overflow-hidden group">
          <div className="absolute -right-4 -bottom-4 opacity-5 group-hover:opacity-10 transition-opacity">
            <span className="material-symbols-outlined text-[120px]" style={{ fontVariationSettings: "'FILL' 1" }}>bolt</span>
          </div>
          <div>
            <span className="text-on-surface-variant font-label-md text-xs uppercase tracking-wider">Kinetic Score</span>
            <div className="flex items-baseline gap-2 mt-2">
              <span className="font-display-lg text-4xl font-bold text-primary-container">2,840</span>
              <span className="text-on-surface-variant text-sm">Global Rank: #42</span>
            </div>
          </div>
          <div className="mt-6 h-1 bg-surface-variant rounded-full overflow-hidden">
            <div className="h-full bg-primary-container shadow-[0_0_20px_rgba(0,240,255,0.15)]" style={{ width: '78%' }}></div>
          </div>
        </div>

        {/* Verified Skills Card */}
        <div className="glass-card p-6 rounded-xl flex items-center gap-6">
          <div className="w-16 h-16 shrink-0 relative">
            <img alt="Verification Badge" className="w-full h-full drop-shadow-[0_0_15px_rgba(0,240,255,0.4)]" src="/placeholder.png" />
          </div>
          <div>
            <span className="text-on-surface-variant font-label-md text-xs uppercase tracking-wider">Verified Mastery</span>
            <div className="flex items-baseline gap-2 mt-2">
              <span className="font-display-lg text-4xl font-bold text-secondary">12</span>
              <span className="text-on-surface-variant text-sm">Skills Confirmed</span>
            </div>
          </div>
        </div>

        {/* Elite Status CTA */}
        <div className="bg-primary-container/10 border border-primary-container/30 p-6 rounded-xl flex flex-col justify-center relative group cursor-pointer hover:bg-primary-container/20 transition-all">
          <div className="flex items-center gap-4 mb-2">
            <span className="material-symbols-outlined text-primary-container" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
            <h4 className="font-headline-md text-xl font-bold text-primary-fixed">Unlock Elite Status</h4>
          </div>
          <p className="text-sm text-on-surface-variant mb-4">Complete 3 Senior-tier challenges to enter the Elite Talent Pool.</p>
          <div 
            onClick={() => setIsSuccessModalOpen(true)}
            className="flex items-center text-primary-container text-xs font-bold uppercase tracking-widest gap-2 group-hover:gap-4 transition-all"
          >
            View Requirements <span className="material-symbols-outlined">arrow_forward</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Main Challenges Area */}
        <div className="lg:col-span-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="font-headline-md text-2xl font-bold text-primary">Available Challenges</h2>
            <div className="flex gap-2">
              <button className="px-4 py-1 glass-card text-sm font-bold hover:bg-primary-container hover:text-black transition-all rounded">All</button>
              <button className="px-4 py-1 glass-card text-sm font-bold hover:bg-primary-container hover:text-black transition-all rounded">Frontend</button>
              <button className="px-4 py-1 glass-card text-sm font-bold hover:bg-primary-container hover:text-black transition-all rounded">Backend</button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Challenge Card 1 */}
            <div className="glass-card rounded-xl p-4 border-l-4 border-l-primary-container hover:shadow-[0_0_30px_rgba(0,240,255,0.1)] transition-all group flex flex-col h-full">
              <div className="flex justify-between mb-4">
                <span className="text-[10px] font-mono text-primary-container bg-primary-container/10 px-2 py-0.5 rounded">FRONTEND</span>
                <span className="text-[10px] font-mono text-secondary border border-secondary/30 px-2 py-0.5 rounded uppercase">Senior</span>
              </div>
              <h3 className="font-headline-md text-lg text-white mb-2 group-hover:text-primary-container transition-colors">Advanced React Optimization</h3>
              <div className="flex items-center gap-4 text-gray-400 text-sm mb-6">
                <span className="flex items-center gap-1"><span className="material-symbols-outlined text-sm">schedule</span> 45 mins</span>
                <span className="flex items-center gap-1"><span className="material-symbols-outlined text-sm">military_tech</span> Verified Badge</span>
              </div>
              <div className="flex items-center justify-between mt-auto">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-primary-container animate-pulse"></span>
                  <span className="text-xs font-bold text-primary-container">UNLOCKED</span>
                </div>
                <Link to="/workspace/react-opt">
                  <button className="px-4 py-2 bg-primary-container text-black font-bold rounded-lg hover:scale-105 active:scale-95 transition-transform text-sm">Start Challenge</button>
                </Link>
              </div>
            </div>

            {/* Challenge Card 2 */}
            <div className="glass-card rounded-xl p-4 border-l-4 border-l-gray-600 group grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all flex flex-col h-full">
              <div className="flex justify-between mb-4">
                <span className="text-[10px] font-mono text-gray-400 bg-gray-800 px-2 py-0.5 rounded">INFRASTRUCTURE</span>
                <span className="text-[10px] font-mono text-gray-400 border border-gray-600 px-2 py-0.5 rounded uppercase">Lead</span>
              </div>
              <h3 className="font-headline-md text-lg text-white mb-2">K8s Cluster Resilience Audit</h3>
              <div className="flex items-center gap-4 text-gray-400 text-sm mb-6">
                <span className="flex items-center gap-1"><span className="material-symbols-outlined text-sm">schedule</span> 120 mins</span>
                <span className="flex items-center gap-1"><span className="material-symbols-outlined text-sm">priority_high</span> Priority Hire</span>
              </div>
              <div className="flex items-center justify-between mt-auto">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-gray-400 text-sm">lock</span>
                  <span className="text-xs font-bold text-gray-400">LOCKED (Req. Lvl 20)</span>
                </div>
                <button className="px-4 py-2 border border-gray-600 text-gray-400 font-bold rounded-lg cursor-not-allowed text-sm">Locked</button>
              </div>
            </div>

            {/* Challenge Card 3 */}
            <div className="glass-card rounded-xl p-4 border-l-4 border-l-secondary group hover:shadow-[0_0_30px_rgba(209,188,255,0.1)] transition-all flex flex-col h-full">
              <div className="flex justify-between mb-4">
                <span className="text-[10px] font-mono text-secondary bg-secondary/10 px-2 py-0.5 rounded">SYSTEM DESIGN</span>
                <span className="text-[10px] font-mono text-secondary border border-secondary/30 px-2 py-0.5 rounded uppercase">Mid-Level</span>
              </div>
              <h3 className="font-headline-md text-lg text-white mb-2">Distributed Cache Consistency</h3>
              <div className="flex items-center gap-4 text-gray-400 text-sm mb-6">
                <span className="flex items-center gap-1"><span className="material-symbols-outlined text-sm">schedule</span> 60 mins</span>
                <span className="flex items-center gap-1"><span className="material-symbols-outlined text-sm">military_tech</span> Silver Seal</span>
              </div>
              <div className="flex items-center justify-between mt-auto">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-secondary"></span>
                  <span className="text-xs font-bold text-secondary">IN PROGRESS (32%)</span>
                </div>
                <button className="px-4 py-2 bg-secondary text-white font-bold rounded-lg hover:scale-105 transition-transform text-sm">Resume</button>
              </div>
            </div>

            {/* Challenge Card 4 */}
            <div className="glass-card rounded-xl p-4 border-l-4 border-l-primary-container hover:shadow-[0_0_30px_rgba(0,240,255,0.1)] transition-all group flex flex-col h-full">
              <div className="flex justify-between mb-4">
                <span className="text-[10px] font-mono text-primary-container bg-primary-container/10 px-2 py-0.5 rounded">BACKEND</span>
                <span className="text-[10px] font-mono text-secondary border border-secondary/30 px-2 py-0.5 rounded uppercase">Senior</span>
              </div>
              <h3 className="font-headline-md text-lg text-white mb-2 group-hover:text-primary-container transition-colors">Rust Memory Safety Mastery</h3>
              <div className="flex items-center gap-4 text-gray-400 text-sm mb-6">
                <span className="flex items-center gap-1"><span className="material-symbols-outlined text-sm">schedule</span> 90 mins</span>
                <span className="flex items-center gap-1"><span className="material-symbols-outlined text-sm">military_tech</span> Verified Badge</span>
              </div>
              <div className="flex items-center justify-between mt-auto">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-primary-container"></span>
                  <span className="text-xs font-bold text-primary-container">UNLOCKED</span>
                </div>
                <Link to="/workspace/rust-memory">
                  <button className="px-4 py-2 bg-primary-container text-black font-bold rounded-lg hover:scale-105 active:scale-95 transition-transform text-sm">Start Challenge</button>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar Content */}
        <div className="lg:col-span-4 space-y-8">
          {/* My Active Verifications */}
          <section className="glass-card rounded-xl p-6">
            <h2 className="text-xl font-bold text-primary mb-4 flex items-center gap-2">
              <span className="material-symbols-outlined">pending_actions</span> Active Reviews
            </h2>
            <div className="space-y-4">
              <div className="p-4 bg-surface-variant/20 rounded-lg border border-gray-800">
                <div className="flex justify-between mb-2">
                  <p className="text-sm font-bold text-white">System Architecture</p>
                  <p className="text-[10px] font-mono text-gray-400">REVIEWING</p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-1.5 bg-gray-800 rounded-full">
                    <div className="h-full bg-gray-400 rounded-full" style={{ width: '85%' }}></div>
                  </div>
                  <span className="text-[10px] font-mono text-gray-400">Est: 2h</span>
                </div>
              </div>
              <div className="p-4 bg-surface-variant/20 rounded-lg border border-gray-800">
                <div className="flex justify-between mb-2">
                  <p className="text-sm font-bold text-white">API Performance Tuning</p>
                  <p className="text-[10px] font-mono text-primary-container">UPLOADING</p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-1.5 bg-gray-800 rounded-full overflow-hidden relative">
                    <div className="absolute h-full bg-primary-container w-1/3"></div>
                  </div>
                  <span className="text-[10px] font-mono text-gray-400">42%</span>
                </div>
              </div>
            </div>
            
            <div className="mt-4">
              <Link to="/verification/review/1">
                <button className="w-full text-xs text-primary font-bold hover:underline">View Review Dashboard</button>
              </Link>
            </div>
          </section>

          {/* Verification Benefits */}
          <section className="glass-card rounded-xl p-6 relative overflow-hidden">
            <div className="absolute -top-12 -right-12 w-32 h-32 bg-primary-container/10 blur-[60px] rounded-full"></div>
            <h2 className="text-xl font-bold text-primary mb-6 relative z-10">Why Verify?</h2>
            <ul className="space-y-6 relative z-10">
              <li className="flex gap-4">
                <div className="shrink-0 w-8 h-8 rounded bg-primary-container/20 flex items-center justify-center">
                  <span className="material-symbols-outlined text-primary-container text-sm">visibility</span>
                </div>
                <div>
                  <p className="text-sm font-bold text-white">3x More Visibility</p>
                  <p className="text-xs text-gray-400 mt-1">Verified profiles are prioritized in recruiter search algorithms.</p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="shrink-0 w-8 h-8 rounded bg-secondary/20 flex items-center justify-center">
                  <span className="material-symbols-outlined text-secondary text-sm">work</span>
                </div>
                <div>
                  <p className="text-sm font-bold text-secondary-light">Elite Job Boards</p>
                  <p className="text-xs text-gray-400 mt-1">Access exclusive listings from Tier-1 tech companies.</p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="shrink-0 w-8 h-8 rounded bg-yellow-500/20 flex items-center justify-center">
                  <span className="material-symbols-outlined text-yellow-500 text-sm">payments</span>
                </div>
                <div>
                  <p className="text-sm font-bold text-yellow-500">Higher Entry Pay</p>
                  <p className="text-xs text-gray-400 mt-1">Our partners offer a 15% salary premium for verified hires.</p>
                </div>
              </li>
            </ul>
          </section>
        </div>
      </div>

      <VerificationSuccessModal 
        isOpen={isSuccessModalOpen} 
        onClose={() => setIsSuccessModalOpen(false)} 
      />
    </div>
  );
};
