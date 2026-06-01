import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export const Leaderboard = () => {
  const [filter, setFilter] = useState('GLOBAL');

  return (
    <div className="max-w-[1440px] mx-auto px-4 md:px-8 py-8">
      {/* Header Section */}
      <header className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="font-display-lg text-4xl font-bold text-white mb-2">Elite Talent <span className="text-neon-cyan">Leaderboard</span></h1>
          <p className="text-gray-400 max-w-xl text-sm">
            Real-time rankings of the world's most technically proficient developers based on algorithmic performance, code quality, and kinetic contribution.
          </p>
        </div>
        <div className="flex items-center bg-surface-container-high rounded-lg p-1 border border-gray-800">
          <button 
            onClick={() => setFilter('GLOBAL')}
            className={`px-4 py-1.5 rounded-md text-sm font-bold transition-all ${filter === 'GLOBAL' ? 'bg-neon-cyan text-black shadow-[0_0_15px_rgba(0,240,255,0.3)]' : 'text-gray-400 hover:text-white'}`}
          >
            GLOBAL
          </button>
          <button 
            onClick={() => setFilter('REGIONAL')}
            className={`px-4 py-1.5 rounded-md text-sm font-bold transition-all ${filter === 'REGIONAL' ? 'bg-neon-cyan text-black shadow-[0_0_15px_rgba(0,240,255,0.3)]' : 'text-gray-400 hover:text-white'}`}
          >
            REGIONAL
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
        {/* Left Side: Leaderboard Feed */}
        <div className="xl:col-span-8 space-y-8">
          
          {/* Top 3 Showcase */}
          <section className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
            {/* Rank 2 */}
            <div className="glass-card p-6 rounded-xl text-center order-2 md:order-1 relative group hover:bg-white/5 transition-all">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gray-900 px-4 py-1 rounded-full border border-gray-700 text-xs font-bold text-white">#2</div>
              <img alt="Student" className="w-20 h-20 rounded-full mx-auto mb-4 border-2 border-gray-600" src="/placeholder.png" />
              <h3 className="font-headline-md text-lg font-bold text-white">Alex Rivera</h3>
              <p className="text-neon-cyan font-mono text-sm mb-4">9,842 KS</p>
              <div className="flex justify-center gap-1">
                <span className="w-2 h-2 rounded-full bg-neon-cyan"></span>
                <span className="w-2 h-2 rounded-full bg-neon-cyan"></span>
                <span className="w-2 h-2 rounded-full bg-gray-700"></span>
              </div>
            </div>

            {/* Rank 1 */}
            <div className="glass-card p-8 rounded-xl text-center order-1 md:order-2 relative transform md:scale-105 z-10 overflow-hidden shadow-[0_0_30px_rgba(0,240,255,0.2)] border border-neon-cyan/40">
              <div className="absolute inset-0 bg-gradient-to-t from-neon-cyan/10 to-transparent pointer-events-none"></div>
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-neon-cyan px-6 py-1 rounded-full text-black text-xs font-extrabold shadow-lg">CHAMPION</div>
              <div className="relative w-32 h-32 mx-auto mb-6">
                <img alt="Student" className="w-full h-full rounded-full border-4 border-neon-cyan p-1" src="/placeholder.png" />
                <span className="absolute -bottom-2 -right-2 material-symbols-outlined text-neon-cyan text-4xl drop-shadow-[0_0_10px_rgba(0,240,255,0.8)]" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
              </div>
              <h2 className="font-headline-lg text-2xl font-bold text-white mb-2">Sarah Jenkins</h2>
              <div className="flex items-center justify-center gap-2 mb-4">
                <span className="text-neon-cyan font-mono text-xl font-bold">12,405 KS</span>
                <span className="material-symbols-outlined text-neon-cyan animate-pulse" style={{ fontVariationSettings: "'FILL' 1" }}>trending_up</span>
              </div>
              <div className="flex flex-wrap justify-center gap-2">
                <span className="px-2 py-1 bg-neon-cyan/10 text-neon-cyan rounded border border-neon-cyan/20 text-[10px] font-bold tracking-widest">FULLSTACK</span>
                <span className="px-2 py-1 bg-neon-cyan/10 text-neon-cyan rounded border border-neon-cyan/20 text-[10px] font-bold tracking-widest">AI ARCHITECT</span>
              </div>
            </div>

            {/* Rank 3 */}
            <div className="glass-card p-6 rounded-xl text-center order-3 md:order-3 relative group hover:bg-white/5 transition-all">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gray-900 px-4 py-1 rounded-full border border-gray-700 text-xs font-bold text-white">#3</div>
              <img alt="Student" className="w-20 h-20 rounded-full mx-auto mb-4 border-2 border-gray-600" src="/placeholder.png" />
              <h3 className="font-headline-md text-lg font-bold text-white">Elena Chen</h3>
              <p className="text-neon-cyan font-mono text-sm mb-4">9,120 KS</p>
              <div className="flex justify-center gap-1">
                <span className="w-2 h-2 rounded-full bg-neon-cyan"></span>
                <span className="w-2 h-2 rounded-full bg-gray-700"></span>
                <span className="w-2 h-2 rounded-full bg-gray-700"></span>
              </div>
            </div>
          </section>

          {/* Rankings Table */}
          <div className="glass-card rounded-xl overflow-hidden border border-gray-800">
            <div className="overflow-x-auto no-scrollbar">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-900/50 border-b border-gray-800">
                    <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Rank</th>
                    <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Student</th>
                    <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Verified Skills</th>
                    <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest text-right">Kinetic Score</th>
                    <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest text-center">Trend</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800">
                  {/* Row 1 */}
                  <tr className="group hover:bg-white/5 transition-colors cursor-pointer">
                    <td className="px-6 py-4 font-mono text-gray-400">04</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-4">
                        <img alt="User" className="w-10 h-10 rounded-lg border border-gray-700" src="/placeholder.png" />
                        <div>
                          <div className="font-bold text-white group-hover:text-neon-cyan transition-colors">Marcus Thorne</div>
                          <div className="text-[10px] text-gray-400">Senior DevOps Engineer</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-1">
                        <span className="material-symbols-outlined text-[18px] text-neon-cyan">hub</span>
                        <span className="material-symbols-outlined text-[18px] text-secondary">shield</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right font-mono text-neon-cyan font-bold">8,945</td>
                    <td className="px-6 py-4 text-center">
                      <span className="material-symbols-outlined text-neon-cyan text-[20px]">arrow_drop_up</span>
                    </td>
                  </tr>

                  {/* Row 2 */}
                  <tr className="group hover:bg-white/5 transition-colors cursor-pointer">
                    <td className="px-6 py-4 font-mono text-gray-400">05</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-4">
                        <img alt="User" className="w-10 h-10 rounded-lg border border-gray-700" src="/placeholder.png" />
                        <div>
                          <div className="font-bold text-white group-hover:text-neon-cyan transition-colors">Lisa Vander</div>
                          <div className="text-[10px] text-gray-400">Frontend Architect</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-1">
                        <span className="material-symbols-outlined text-[18px] text-secondary">view_in_ar</span>
                        <span className="material-symbols-outlined text-[18px] text-neon-cyan">javascript</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right font-mono text-neon-cyan font-bold">8,720</td>
                    <td className="px-6 py-4 text-center">
                      <span className="material-symbols-outlined text-red-500 text-[20px]">arrow_drop_down</span>
                    </td>
                  </tr>

                  {/* Row 3 */}
                  <tr className="group hover:bg-white/5 transition-colors cursor-pointer">
                    <td className="px-6 py-4 font-mono text-gray-400">06</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-4">
                        <img alt="User" className="w-10 h-10 rounded-lg border border-gray-700" src="/placeholder.png" />
                        <div>
                          <div className="font-bold text-white group-hover:text-neon-cyan transition-colors">Jordan Smith</div>
                          <div className="text-[10px] text-gray-400">Backend Engineer</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-1">
                        <span className="material-symbols-outlined text-[18px] text-neon-cyan">settings_slow_motion</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right font-mono text-neon-cyan font-bold">8,410</td>
                    <td className="px-6 py-4 text-center">
                      <span className="material-symbols-outlined text-gray-400 text-[20px]">horizontal_rule</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="p-4 text-center border-t border-gray-800 bg-white/5">
              <button className="text-sm font-bold text-gray-400 hover:text-neon-cyan transition-colors flex items-center gap-2 mx-auto">
                LOAD MORE CANDIDATES
                <span className="material-symbols-outlined text-[18px]">expand_more</span>
              </button>
            </div>
          </div>

        </div>

        {/* Right Side: Sidebar Filters & User Summary */}
        <div className="xl:col-span-4 space-y-8">
          
          {/* Personal Rank Summary */}
          <div className="glass-card rounded-xl p-6 border border-neon-cyan/20 shadow-[0_0_20px_rgba(0,240,255,0.05)]">
            <h4 className="text-xs font-bold text-neon-cyan uppercase tracking-widest mb-4">My Standing</h4>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-full border-2 border-neon-cyan p-0.5">
                <img alt="Profile" className="w-full h-full rounded-full" src="/placeholder.png" />
              </div>
              <div>
                <div className="text-2xl font-bold text-white">Rank #142</div>
                <div className="text-sm text-gray-400">Top 5% Globally</div>
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-gray-400">KINETIC SCORE</span>
                  <span className="text-neon-cyan font-bold">4,120 / 5,000</span>
                </div>
                <div className="h-1.5 w-full bg-gray-800 rounded-full overflow-hidden">
                  <div className="h-full bg-neon-cyan shadow-[0_0_10px_#00f0ff]" style={{ width: '82.4%' }}></div>
                </div>
              </div>
              <div className="p-2 bg-white/5 rounded border border-gray-700 flex items-center justify-between">
                <span className="text-sm text-gray-400">To next rank (#141)</span>
                <span className="font-mono text-white font-bold">+85 KS</span>
              </div>
              <Link to="/profile">
                <button className="mt-4 w-full py-2 rounded bg-white/5 border border-gray-700 hover:bg-neon-cyan hover:text-black transition-all font-bold text-xs active:scale-95">
                  VIEW DETAILED ANALYTICS
                </button>
              </Link>
            </div>
          </div>

          {/* Filter Sidebar */}
          <div className="glass-card rounded-xl p-6 space-y-8">
            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-widest mb-4">Specialization</h4>
              <div className="space-y-2">
                <label className="flex items-center gap-4 group cursor-pointer">
                  <input defaultChecked className="w-4 h-4 bg-gray-900 border-gray-700 rounded text-neon-cyan focus:ring-neon-cyan" type="checkbox"/>
                  <span className="text-sm text-white group-hover:text-neon-cyan transition-colors">Frontend Architecture</span>
                </label>
                <label className="flex items-center gap-4 group cursor-pointer">
                  <input defaultChecked className="w-4 h-4 bg-gray-900 border-gray-700 rounded text-neon-cyan focus:ring-neon-cyan" type="checkbox"/>
                  <span className="text-sm text-white group-hover:text-neon-cyan transition-colors">Backend Systems</span>
                </label>
                <label className="flex items-center gap-4 group cursor-pointer">
                  <input className="w-4 h-4 bg-gray-900 border-gray-700 rounded text-neon-cyan focus:ring-neon-cyan" type="checkbox"/>
                  <span className="text-sm text-white group-hover:text-neon-cyan transition-colors">AI & ML Research</span>
                </label>
              </div>
            </div>

            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-widest mb-4">Timeframe</h4>
              <div className="grid grid-cols-2 gap-2">
                <button className="py-2 rounded border border-gray-700 text-sm bg-white/5 text-white font-bold">This Month</button>
                <button className="py-2 rounded border border-gray-800 text-sm text-gray-400 hover:bg-white/5">This Year</button>
                <button className="py-2 rounded border border-gray-800 text-sm text-gray-400 hover:bg-white/5">All Time</button>
                <button className="py-2 rounded border border-gray-800 text-sm text-gray-400 hover:bg-white/5">Custom</button>
              </div>
            </div>

            <button className="w-full flex items-center justify-center gap-2 py-4 rounded-xl bg-neon-cyan/10 border border-neon-cyan/30 text-neon-cyan font-bold text-xs hover:bg-neon-cyan/20 transition-all active:scale-95">
              <span className="material-symbols-outlined">restart_alt</span>
              RESET FILTERS
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
