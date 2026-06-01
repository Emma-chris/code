import { Link } from 'react-router-dom';

export const ForumCategories = () => {
  return (
    <div className="max-w-[1440px] mx-auto px-4 md:px-8 py-8 relative">
      {/* Hero Header */}
      <section className="mb-10">
        <div className="flex items-center gap-2 mb-2">
          <span className="w-2 h-2 rounded-full bg-neon-cyan animate-pulse shadow-[0_0_8px_rgba(0,240,255,0.8)]"></span>
          <span className="font-code-md text-neon-cyan tracking-widest uppercase">Community Hub</span>
        </div>
        <h2 className="font-headline-lg text-4xl font-bold text-white mb-4">Explore Categories</h2>
        <p className="font-body-lg text-lg text-gray-400 max-w-2xl">
          Deep dive into specialized architectural patterns, cutting-edge machine learning research, and career acceleration strategies with world-class engineers.
        </p>
      </section>

      {/* Categories Grid (Bento Style Variation) */}
      <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
        
        {/* Frontend Architecture */}
        <div className="md:col-span-4 glass-card p-8 rounded-xl relative overflow-hidden group cursor-pointer border border-gray-800 hover:border-neon-cyan transition-all">
          <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-neon-cyan to-transparent"></div>
          <div className="flex justify-between items-start mb-10">
            <div className="p-4 bg-neon-cyan/10 rounded-lg">
              <span className="material-symbols-outlined text-neon-cyan text-[32px]">layers</span>
            </div>
            <span className="font-code-md text-neon-cyan text-sm flex items-center gap-1 font-bold">
              <span className="material-symbols-outlined text-[14px]">groups</span> 12.4k Members
            </span>
          </div>
          <h3 className="font-headline-md text-2xl font-bold text-white mb-2 group-hover:text-neon-cyan transition-colors">Frontend Architecture</h3>
          <p className="font-body-md text-gray-400 mb-6">
            Master complex state management, micro-frontends, and performance optimization at scale. Discussing Next.js, React, and WASM.
          </p>
          <div className="flex flex-wrap gap-2">
            <span className="font-code-md text-xs px-3 py-1 bg-surface-container rounded border border-gray-700 text-gray-300">#system_design</span>
            <span className="font-code-md text-xs px-3 py-1 bg-surface-container rounded border border-gray-700 text-gray-300">#rendering</span>
          </div>
          <div className="absolute -right-8 -bottom-8 opacity-5 group-hover:opacity-10 transition-opacity">
            <span className="material-symbols-outlined text-[160px]">javascript</span>
          </div>
        </div>

        {/* AI & ML */}
        <div className="md:col-span-2 glass-card p-8 rounded-xl flex flex-col cursor-pointer border border-gray-800 hover:border-neon-cyan transition-all">
          <div className="mb-6">
            <div className="p-4 bg-secondary/20 rounded-lg inline-block">
              <span className="material-symbols-outlined text-secondary text-[32px]">psychology</span>
            </div>
          </div>
          <h3 className="font-headline-md text-2xl font-bold text-white mb-2">AI & ML</h3>
          <p className="font-body-sm text-sm text-gray-400 mb-8 flex-grow">
            Neural networks, LLM integration, and ethical AI development for modern products.
          </p>
          <div className="mt-auto flex items-center justify-between">
            <span className="font-code-md text-secondary text-sm font-bold">8.1k Active</span>
            <span className="material-symbols-outlined text-gray-400 group-hover:translate-x-1 group-hover:text-white transition-all">arrow_forward</span>
          </div>
        </div>

        {/* Backend Systems */}
        <div className="md:col-span-3 glass-card p-8 rounded-xl relative group cursor-pointer border border-gray-800 hover:border-neon-cyan transition-all">
          <div className="flex items-center gap-4 mb-6">
            <div className="p-4 bg-neon-cyan/10 rounded-lg">
              <span className="material-symbols-outlined text-neon-cyan text-[32px]">dns</span>
            </div>
            <div>
              <h3 className="font-headline-md text-xl font-bold text-white">Backend Systems</h3>
              <span className="font-code-md text-neon-cyan text-xs font-bold">9.8k Members</span>
            </div>
          </div>
          <p className="font-body-md text-gray-400 mb-6">
            Distributed systems, Kubernetes orchestration, and database scaling strategies for high-traffic applications.
          </p>
          <div className="w-full h-1 bg-gray-800 rounded-full overflow-hidden">
            <div className="h-full bg-neon-cyan shadow-[0_0_10px_rgba(0,240,255,0.5)]" style={{ width: '75%' }}></div>
          </div>
          <p className="text-sm text-gray-400 mt-2 font-medium">75% Growth this month</p>
        </div>

        {/* Career Growth */}
        <div className="md:col-span-3 glass-card p-8 rounded-xl group cursor-pointer border border-gray-800 hover:border-neon-cyan transition-all">
          <div className="flex justify-between items-start mb-6">
            <div className="p-4 bg-blue-500/10 rounded-lg">
              <span className="material-symbols-outlined text-blue-400 text-[32px]">trending_up</span>
            </div>
            <div className="flex -space-x-2">
              <img alt="User" className="w-8 h-8 rounded-full border-2 border-dark-bg" src="/placeholder.png" />
              <img alt="User" className="w-8 h-8 rounded-full border-2 border-dark-bg" src="/placeholder.png" />
              <img alt="User" className="w-8 h-8 rounded-full border-2 border-dark-bg" src="/placeholder.png" />
              <div className="w-8 h-8 rounded-full border-2 border-dark-bg bg-gray-700 flex items-center justify-center text-[10px] font-bold text-white">+5k</div>
            </div>
          </div>
          <h3 className="font-headline-md text-xl font-bold text-white mb-2">Career Growth</h3>
          <p className="font-body-md text-gray-400">
            Resume reviews, interview prep for FAANG+, and transition strategies from junior to staff engineer roles.
          </p>
        </div>

        {/* Showcase */}
        <Link to="/community/showcase" className="md:col-span-6 glass-card p-8 rounded-xl group cursor-pointer flex flex-col md:flex-row items-center gap-8 border-dashed border-2 border-neon-cyan/20 hover:border-neon-cyan/50 transition-all bg-white/5">
          <div className="flex-grow">
            <div className="flex items-center gap-4 mb-4">
              <span className="text-xs px-4 py-1 bg-neon-cyan text-black rounded-full uppercase tracking-tighter font-bold">New Submissions</span>
              <span className="font-code-md text-neon-cyan animate-pulse font-bold">Live Now</span>
            </div>
            <h3 className="font-headline-md text-2xl font-bold text-white mb-2">Code Showcase</h3>
            <p className="font-body-md text-gray-400 max-w-2xl">
              The digital gallery of CareerCode. Present your side projects, open-source contributions, and get peer reviews from industry veterans.
            </p>
          </div>
          <div className="w-full md:w-64 h-40 rounded-lg overflow-hidden border border-gray-700 relative">
            <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt="Showcase" src="/placeholder.png" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-4">
              <span className="text-sm font-bold text-white">42 Active Projects</span>
            </div>
          </div>
        </Link>
      </div>

      {/* Pagination/Footer Actions */}
      <div className="mt-10 flex flex-col md:flex-row justify-between items-center py-6 border-t border-gray-800 gap-4">
        <p className="text-sm text-gray-400 font-medium">Showing 5 of 24 Specialized Domains</p>
        <div className="flex gap-4">
          <button className="px-6 py-2.5 text-sm text-neon-cyan border border-neon-cyan/30 rounded-full hover:bg-neon-cyan/10 transition-all font-bold">Load More Communities</button>
        </div>
      </div>

      {/* FAB (Floating Action Button) */}
      <button className="fixed bottom-8 right-8 w-14 h-14 bg-neon-cyan rounded-full flex items-center justify-center text-black shadow-[0_0_15px_rgba(0,240,255,0.4)] hover:scale-110 active:scale-95 transition-all group z-50">
        <span className="material-symbols-outlined text-[28px] group-hover:rotate-90 transition-transform">add</span>
      </button>
    </div>
  );
};
