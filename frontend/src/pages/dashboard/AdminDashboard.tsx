import React, { useMemo, useEffect, useState } from 'react';
import { useAuthStore } from '../../store/authStore';
import { api } from '../../lib/api';

interface IAdminStats {
  totalStudents: number;
  totalInstructors: number;
  activeCourses: number;
  totalEnrollments: number;
}

export const AdminDashboard = () => {
  const { user } = useAuthStore();
  const [stats, setStats] = useState<IAdminStats | null>(null);

  useEffect(() => {
    api.get('/users/me/admin-stats').then((res) => setStats(res.data)).catch(console.error);
  }, []);

  const heatmapCells = useMemo(() => {
    const densities = [
      'bg-surface-container-high', 'bg-neon-cyan/20', 'bg-neon-cyan/40', 
      'bg-neon-cyan/60', 'bg-neon-cyan/80', 'bg-neon-cyan'
    ];
    return Array.from({ length: 120 }).map((_, i) => {
      const randomDensity = densities[Math.floor(Math.random() * densities.length)];
      return (
        <div key={i} className={`${randomDensity} aspect-square rounded-[1px] hover:ring-1 hover:ring-white transition-all cursor-crosshair`} title={`Module engagement: ${Math.floor(Math.random() * 100)}%`}></div>
      );
    });
  }, []);

  return (
    <div className="min-h-screen relative z-10 w-full h-full">
      {/* Header Section */}
      <header className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="font-headline-lg text-headline-lg text-on-surface">Executive Dashboard</h1>
          <p className="text-on-surface-variant text-body-sm">Real-time overview of CareerCode platform health.</p>
        </div>
        <div className="flex items-center gap-4 w-full md:w-auto">
          <div className="flex items-center bg-surface-container-low border border-border-glass px-4 py-2 rounded-lg gap-3 flex-1 md:flex-none">
            <span className="material-symbols-outlined text-on-surface-variant">search</span>
            <input className="bg-transparent border-none focus:ring-0 text-body-sm text-on-surface w-full md:w-64 p-0 outline-none" placeholder="Search student or transaction..." type="text"/>
          </div>
          <button className="w-10 h-10 shrink-0 rounded-full bg-surface-container flex items-center justify-center border border-border-glass text-on-surface hover:border-neon-cyan transition-colors">
            <span className="material-symbols-outlined">notifications</span>
          </button>
          <div className="w-10 h-10 shrink-0 rounded-full border border-neon-cyan/30 p-0.5 overflow-hidden">
            <img className="w-full h-full object-cover rounded-full" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBZLMZeTUEhuE10uH-kpjqK0hxoYGWPlb_q4MX4JVw6ygeZlmtEmEi47RQ3oAWzflcfXTpGmj6S-7COWRbFEJw6SmufY6fOf8XQjsR5bVgvqXee00D5jaECkiZU8XRMIFp3E0DAnNHRkSXNnBdq-lX_VFY7vuliX7-iaXD3n6njcjy4DgzFhQsZpioDcIks3I9e3fINx1vB8O4xSHH_qUjWQWB3qSGdPAAUrh7nwnWvbka0Db26ux4Wi6GdpkJNhTBYDYEjEAQDVw" alt="Admin Profile" />
          </div>
        </div>
      </header>

      {/* KPI Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-surface-dim/70 backdrop-blur-3xl border border-border-glass p-6 rounded-xl flex flex-col gap-2 group transition-all hover:border-neon-cyan/50 shadow-[0_0_15px_rgba(0,0,0,0.2)] hover:shadow-[0_0_20px_rgba(0,240,255,0.1)]">
          <div className="flex items-center justify-between">
            <span className="text-on-surface-variant font-label-caps text-label-caps">Total Students</span>
            <span className="material-symbols-outlined text-neon-cyan">school</span>
          </div>
          <div className="text-3xl font-bold text-on-surface">{stats ? stats.totalStudents : 'N/A'}</div>
          <div className="flex items-center gap-1 text-neon-cyan text-sm">
            <span className="material-symbols-outlined text-[16px]">trending_up</span>
            <span>Registered learners</span>
          </div>
        </div>
        <div className="bg-surface-dim/70 backdrop-blur-3xl border border-border-glass p-6 rounded-xl flex flex-col gap-2 group transition-all hover:border-neon-cyan/50 shadow-[0_0_15px_rgba(0,0,0,0.2)] hover:shadow-[0_0_20px_rgba(0,240,255,0.1)]">
          <div className="flex items-center justify-between">
            <span className="text-on-surface-variant font-label-caps text-label-caps">Instructors</span>
            <span className="material-symbols-outlined text-electric-purple">person_add</span>
          </div>
          <div className="text-3xl font-bold text-on-surface">{stats ? stats.totalInstructors : 'N/A'}</div>
          <div className="flex items-center gap-1 text-electric-purple text-sm">
            <span className="material-symbols-outlined text-[16px]">verified</span>
            <span>Active educators</span>
          </div>
        </div>
        <div className="bg-surface-dim/70 backdrop-blur-3xl border border-border-glass p-6 rounded-xl flex flex-col gap-2 group transition-all hover:border-neon-cyan/50 shadow-[0_0_15px_rgba(0,0,0,0.2)] hover:shadow-[0_0_20px_rgba(0,240,255,0.1)]">
          <div className="flex items-center justify-between">
            <span className="text-on-surface-variant font-label-caps text-label-caps">Active Courses</span>
            <span className="material-symbols-outlined text-data-yellow">auto_stories</span>
          </div>
          <div className="text-3xl font-bold text-on-surface">{stats ? stats.activeCourses : 'N/A'}</div>
          <div className="flex items-center gap-1 text-data-yellow text-sm">
            <span className="material-symbols-outlined text-[16px]">public</span>
            <span>Published live</span>
          </div>
        </div>
        <div className="bg-surface-dim/70 backdrop-blur-3xl border border-border-glass p-6 rounded-xl flex flex-col gap-2 group transition-all hover:border-neon-cyan/50 shadow-[0_0_15px_rgba(0,0,0,0.2)] hover:shadow-[0_0_20px_rgba(0,240,255,0.1)]">
          <div className="flex items-center justify-between">
            <span className="text-on-surface-variant font-label-caps text-label-caps">Total Enrollments</span>
            <span className="material-symbols-outlined text-neon-cyan">groups</span>
          </div>
          <div className="text-3xl font-bold text-on-surface">{stats ? stats.totalEnrollments : 'N/A'}</div>
          <div className="flex items-center gap-1 text-neon-cyan text-sm">
            <span className="material-symbols-outlined text-[16px]">trending_up</span>
            <span>Course sign-ups</span>
          </div>
        </div>
      </section>

      {/* Charts & Performance Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Revenue Growth Chart */}
        <div className="bg-surface-dim/70 backdrop-blur-3xl border border-border-glass p-6 rounded-xl lg:col-span-2">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
            <div>
              <h3 className="text-on-surface font-semibold">Revenue Growth Trend</h3>
              <p className="text-on-surface-variant text-body-sm">Last 6 months performance analytics</p>
            </div>
            <select className="bg-surface-container-low border border-border-glass text-on-surface text-body-sm rounded px-3 py-1 outline-none focus:border-neon-cyan transition-colors">
              <option>Jan - Jun 2024</option>
              <option>Jul - Dec 2023</option>
            </select>
          </div>
          <div className="h-[280px] w-full flex items-end justify-between gap-2 sm:gap-4 px-2">
            {/* Fake Neon Line Chart Visual */}
            <div className="relative w-full h-full flex items-end">
              <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
                <div className="border-b border-border-glass w-full h-0 opacity-20"></div>
                <div className="border-b border-border-glass w-full h-0 opacity-20"></div>
                <div className="border-b border-border-glass w-full h-0 opacity-20"></div>
                <div className="border-b border-border-glass w-full h-0 opacity-20"></div>
                <div className="border-b border-border-glass w-full h-0 opacity-20"></div>
              </div>
              <div className="flex-1 flex flex-col items-center gap-2 group">
                <div className="w-full bg-gradient-to-t from-neon-cyan/20 to-neon-cyan h-[45%] rounded-t-sm shadow-[0_0_4px_rgba(0,240,255,0.4)] group-hover:from-neon-cyan/40 transition-all duration-300"></div>
                <span className="text-xs font-label-caps text-on-surface-variant">JAN</span>
              </div>
              <div className="flex-1 flex flex-col items-center gap-2 group">
                <div className="w-full bg-gradient-to-t from-neon-cyan/20 to-neon-cyan h-[62%] rounded-t-sm shadow-[0_0_4px_rgba(0,240,255,0.4)] group-hover:from-neon-cyan/40 transition-all duration-300"></div>
                <span className="text-xs font-label-caps text-on-surface-variant">FEB</span>
              </div>
              <div className="flex-1 flex flex-col items-center gap-2 group">
                <div className="w-full bg-gradient-to-t from-neon-cyan/20 to-neon-cyan h-[55%] rounded-t-sm shadow-[0_0_4px_rgba(0,240,255,0.4)] group-hover:from-neon-cyan/40 transition-all duration-300"></div>
                <span className="text-xs font-label-caps text-on-surface-variant">MAR</span>
              </div>
              <div className="flex-1 flex flex-col items-center gap-2 group">
                <div className="w-full bg-gradient-to-t from-neon-cyan/20 to-neon-cyan h-[78%] rounded-t-sm shadow-[0_0_4px_rgba(0,240,255,0.4)] group-hover:from-neon-cyan/40 transition-all duration-300"></div>
                <span className="text-xs font-label-caps text-on-surface-variant">APR</span>
              </div>
              <div className="flex-1 flex flex-col items-center gap-2 group">
                <div className="w-full bg-gradient-to-t from-neon-cyan/20 to-neon-cyan h-[92%] rounded-t-sm shadow-[0_0_4px_rgba(0,240,255,0.4)] group-hover:from-neon-cyan/40 transition-all duration-300"></div>
                <span className="text-xs font-label-caps text-on-surface-variant">MAY</span>
              </div>
              <div className="flex-1 flex flex-col items-center gap-2 group">
                <div className="w-full bg-gradient-to-t from-neon-cyan/20 to-neon-cyan h-[85%] rounded-t-sm shadow-[0_0_4px_rgba(0,240,255,0.4)] group-hover:from-neon-cyan/40 transition-all duration-300"></div>
                <span className="text-xs font-label-caps text-on-surface-variant">JUN</span>
              </div>
            </div>
          </div>
        </div>

        {/* Student Leaderboard */}
        <div className="bg-surface-dim/70 backdrop-blur-3xl border border-border-glass p-6 rounded-xl flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-on-surface font-semibold">Top Performers</h3>
            <span className="material-symbols-outlined text-on-surface-variant cursor-pointer hover:text-neon-cyan">more_vert</span>
          </div>
          <div className="space-y-4 flex-1 overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-neon-cyan/30 scrollbar-track-white/5">
            <div className="flex items-center justify-between p-3 bg-white/5 border border-white/5 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 shrink-0 rounded-full bg-neon-cyan/20 flex items-center justify-center text-neon-cyan font-bold text-xs">1</div>
                <div className="flex flex-col min-w-0">
                  <span className="text-sm font-medium text-on-surface truncate">Alex Rivera</span>
                  <span className="text-[10px] text-on-surface-variant font-label-caps truncate">FULL STACK PRO</span>
                </div>
              </div>
              <div className="text-neon-cyan font-code-md text-sm shrink-0">98.4%</div>
            </div>
            <div className="flex items-center justify-between p-3 bg-transparent border border-white/5 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 shrink-0 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant font-bold text-xs">2</div>
                <div className="flex flex-col min-w-0">
                  <span className="text-sm font-medium text-on-surface truncate">Sarah Chen</span>
                  <span className="text-[10px] text-on-surface-variant font-label-caps truncate">UX DESIGN MASTERY</span>
                </div>
              </div>
              <div className="text-on-surface-variant font-code-md text-sm shrink-0">94.2%</div>
            </div>
            <div className="flex items-center justify-between p-3 bg-transparent border border-white/5 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 shrink-0 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant font-bold text-xs">3</div>
                <div className="flex flex-col min-w-0">
                  <span className="text-sm font-medium text-on-surface truncate">Jordan Smythe</span>
                  <span className="text-[10px] text-on-surface-variant font-label-caps truncate">CLOUD ARCHITECTURE</span>
                </div>
              </div>
              <div className="text-on-surface-variant font-code-md text-sm shrink-0">91.8%</div>
            </div>
            <div className="flex items-center justify-between p-3 bg-transparent border border-white/5 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 shrink-0 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant font-bold text-xs">4</div>
                <div className="flex flex-col min-w-0">
                  <span className="text-sm font-medium text-on-surface truncate">Maria Garcia</span>
                  <span className="text-[10px] text-on-surface-variant font-label-caps truncate">CYBER SECURITY</span>
                </div>
              </div>
              <div className="text-on-surface-variant font-code-md text-sm shrink-0">89.5%</div>
            </div>
          </div>
          <button className="mt-4 w-full py-2 bg-surface-container-high border border-border-glass text-on-surface font-label-caps text-label-caps rounded hover:bg-neon-cyan hover:text-black transition-all">View All Students</button>
        </div>
      </div>

      {/* Recent Transactions Table */}
      <section className="bg-surface-dim/70 backdrop-blur-3xl border border-border-glass rounded-xl overflow-hidden mb-8">
        <div className="px-6 py-4 border-b border-border-glass flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h3 className="text-on-surface font-semibold">Recent Transactions</h3>
          <div className="flex gap-2 w-full sm:w-auto">
            <button className="flex-1 sm:flex-none px-3 py-1 text-xs font-label-caps border border-border-glass rounded text-on-surface-variant hover:border-neon-cyan transition-colors">Export CSV</button>
            <button className="flex-1 sm:flex-none px-3 py-1 text-xs font-label-caps bg-neon-cyan text-black rounded font-bold hover:brightness-110">New Payment</button>
          </div>
        </div>
        <div className="overflow-x-auto scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent pb-2">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="bg-surface-container-low text-on-surface-variant">
                <th className="px-6 py-4 font-label-caps text-[10px] uppercase tracking-wider">User</th>
                <th className="px-6 py-4 font-label-caps text-[10px] uppercase tracking-wider">Course</th>
                <th className="px-6 py-4 font-label-caps text-[10px] uppercase tracking-wider">Amount</th>
                <th className="px-6 py-4 font-label-caps text-[10px] uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 font-label-caps text-[10px] uppercase tracking-wider">Provider</th>
                <th className="px-6 py-4 font-label-caps text-[10px] uppercase tracking-wider text-right">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-glass">
              <tr className="hover:bg-white/5 transition-colors group">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-surface-container overflow-hidden">
                      <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAqpMNuuPTETc3OdD0dEdsHnSy2lhLlbV5ZMakXUvU0rskkPkubR-4tHX5qEsjo2-mE5KuQ-_TvNqxUXZbtdzTaHhgqkktJ_4fbRCcXfCILNohMDVSHH2FtdOPD1JstUtKgbPPYP8wHXXRVetH8XQErQn4S_CaPF3t3yVQYZgW6IKP1pfl-fMSR8WTisjoujRgErcA8QHQKRH4pW3UcWRxX-IAiWmEYM2sGItKuH_N59HfYyJnrBm7LhWSFDksgZxLoZlEfgNptPg" alt="Felix" />
                    </div>
                    <span className="text-sm font-medium text-on-surface">Felix Adebayo</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-on-surface-variant">Backend Engineering with Node.js</td>
                <td className="px-6 py-4 font-code-md text-sm text-on-surface">$199.00</td>
                <td className="px-6 py-4">
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-neon-cyan/10 text-neon-cyan border border-neon-cyan/20">Success</span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                    <span className="text-xs text-on-surface-variant">Paystack</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-right text-xs text-on-surface-variant">2 mins ago</td>
              </tr>
              <tr className="hover:bg-white/5 transition-colors group">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-surface-container overflow-hidden">
                      <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBt3Mp3UvQGFWAXslMkDSEFLg4EgmG86alw0wA5OYTCRl9HRQc4Q3OlvnnRuODIr0NwkyuNuKMQlEdBcp7IY4w-OPrRsOfpxEvncYyONOtuC0WRfzCzLZxm_UDZ94cZq8v2d1lIGU2JQBDJj_X_GhZ1rqsMtwiSjoj7YlSSDn3KlEssdvkb_oMUNHU94czL4EANSDMmlnwZt5rRpt1R-WFUWD2GX7-bPAwzRoYmWU37qnPqjdj5PpbDAWStu4LcpA7fY6INII-oXQ" alt="Linda" />
                    </div>
                    <span className="text-sm font-medium text-on-surface">Linda Okafor</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-on-surface-variant">Product Design Fundamentals</td>
                <td className="px-6 py-4 font-code-md text-sm text-on-surface">$249.00</td>
                <td className="px-6 py-4">
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-data-yellow/10 text-data-yellow border border-data-yellow/20">Pending</span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-orange-500"></div>
                    <span className="text-xs text-on-surface-variant">Flutterwave</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-right text-xs text-on-surface-variant">15 mins ago</td>
              </tr>
              <tr className="hover:bg-white/5 transition-colors group border-none">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-surface-container overflow-hidden">
                      <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC9VjKtejv9PDJebNPlykley4f0LjhEbJr8mrEhgkvgxu5zhQzyWNwpt9RzU26Ql1sbIUodDr5XfWJNekZ5tecbVia4NqzWUU7OElXzuIxbLNh_WCFbJ1pnL9c0hXbiY112c7XZZ2KAz99iTm2eYdq_tuNlEZxG4sAbW0cxP_csJRXINCo3h8d8pOIchh8-pamJu5YlbrGPjq1OZSNMho9sbfVOVR2qVlbLIWZTVaEVkQO2kpXy1rs8lvKcilSL0u4l1LpIaJN6CA" alt="Sarah" />
                    </div>
                    <span className="text-sm font-medium text-on-surface">Sarah Zhang</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-on-surface-variant">React Native for Enterprise</td>
                <td className="px-6 py-4 font-code-md text-sm text-on-surface">$299.00</td>
                <td className="px-6 py-4">
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-error/10 text-error border border-error/20">Failed</span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                    <span className="text-xs text-on-surface-variant">Paystack</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-right text-xs text-on-surface-variant">3 hours ago</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Course Performance Heatmap */}
      <section className="bg-surface-dim/70 backdrop-blur-3xl border border-border-glass p-6 rounded-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
          <div>
            <h3 className="text-on-surface font-semibold">Active Learning Engagement</h3>
            <p className="text-on-surface-variant text-body-sm">Student activity density across course modules (24h period)</p>
          </div>
          <div className="flex items-center gap-4 text-xs font-label-caps text-on-surface-variant self-start sm:self-auto">
            <div className="flex items-center gap-1.5"><div className="w-3 h-3 bg-surface-container-high border border-border-glass rounded-sm"></div> Low</div>
            <div className="flex items-center gap-1.5"><div className="w-3 h-3 bg-neon-cyan/40 border border-neon-cyan/50 rounded-sm"></div> Medium</div>
            <div className="flex items-center gap-1.5"><div className="w-3 h-3 bg-neon-cyan rounded-sm shadow-[0_0_8px_rgba(0,240,255,0.8)]"></div> High</div>
          </div>
        </div>
        <div className="grid grid-cols-12 md:grid-cols-24 gap-1.5">
          {heatmapCells}
        </div>
      </section>
    </div>
  );
};
