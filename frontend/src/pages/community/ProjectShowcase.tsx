

export const ProjectShowcase = () => {
  return (
    <div className="py-8 max-w-[1440px] mx-auto px-4 md:px-8 w-full">
      {/* Header Section */}
      <section className="mb-10">
        <div className="flex flex-col gap-2 mb-8">
          <h2 className="font-headline-lg text-4xl font-bold text-neon-cyan tracking-tight">Code Showcase</h2>
          <p className="font-body-md text-gray-400">Explore the latest technical innovations from the CareerCode community.</p>
        </div>
        
        {/* Filter Chips */}
        <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar">
          <button className="px-6 py-2 bg-neon-cyan text-black font-bold text-sm rounded-full whitespace-nowrap">All Projects</button>
          <button className="px-6 py-2 bg-gray-900 text-gray-400 border border-gray-700 font-bold text-sm rounded-full whitespace-nowrap hover:border-neon-cyan/50 hover:text-white transition-colors">Fullstack</button>
          <button className="px-6 py-2 bg-gray-900 text-gray-400 border border-gray-700 font-bold text-sm rounded-full whitespace-nowrap hover:border-neon-cyan/50 hover:text-white transition-colors">AI & ML</button>
          <button className="px-6 py-2 bg-gray-900 text-gray-400 border border-gray-700 font-bold text-sm rounded-full whitespace-nowrap hover:border-neon-cyan/50 hover:text-white transition-colors">Game Dev</button>
          <button className="px-6 py-2 bg-gray-900 text-gray-400 border border-gray-700 font-bold text-sm rounded-full whitespace-nowrap hover:border-neon-cyan/50 hover:text-white transition-colors">Open Source</button>
        </div>
      </section>

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pb-12">
        {/* Featured Project Card */}
        <article className="col-span-1 md:col-span-2 glass-card rounded-xl overflow-hidden shadow-[0_0_20px_rgba(0,240,255,0.15)] border border-neon-cyan/40 flex flex-col lg:flex-row group transition-all duration-300 bg-white/5">
          <div className="relative lg:w-3/5 h-64 lg:h-auto overflow-hidden">
            <img alt="Cyber Security Hub" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src="/placeholder.png" />
            <div className="absolute top-6 left-6 bg-neon-cyan text-black font-bold text-xs px-4 py-1.5 rounded-full flex items-center gap-1 shadow-lg">
              <span className="material-symbols-outlined text-[14px]">star</span>
              Featured
            </div>
          </div>
          
          <div className="p-8 lg:w-2/5 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="font-code-md text-sm font-bold text-neon-cyan opacity-70">#Security #NextJS</span>
              </div>
              <h3 className="font-headline-md text-2xl font-bold text-neon-cyan group-hover:brightness-110 transition-colors">Nexus Vault: Zero-Trust Portal</h3>
              <p className="font-body-sm text-sm text-gray-400 mt-4 leading-relaxed">A sophisticated end-to-end encrypted file sharing system built with Next.js and Rust. Features biometric authentication and immutable logs.</p>
            </div>
            
            <div className="mt-8">
              <div className="flex items-center justify-between mb-4">
                <div className="flex -space-x-2">
                  <img alt="User" className="w-8 h-8 rounded-full border-2 border-dark-bg" src="/placeholder.png" />
                  <img alt="User" className="w-8 h-8 rounded-full border-2 border-dark-bg" src="/placeholder.png" />
                  <div className="w-8 h-8 rounded-full bg-gray-800 border-2 border-dark-bg flex items-center justify-center font-bold text-[10px] text-gray-400">+12</div>
                </div>
                <span className="font-label-md text-xs font-bold text-gray-500">24 Feedback notes</span>
              </div>
              <div className="flex gap-4">
                <a className="flex-1 bg-neon-cyan text-black font-bold text-sm py-2 rounded text-center active:scale-95 transition-transform hover:brightness-110 cursor-pointer">View Live</a>
                <a className="flex-1 border border-gray-600 bg-white/5 text-white font-bold text-sm py-2 rounded text-center hover:bg-white/10 hover:border-gray-400 transition-all cursor-pointer">GitHub</a>
              </div>
            </div>
          </div>
        </article>

        {/* Standard Project Card 1 */}
        <article className="glass-card rounded-xl overflow-hidden flex flex-col group border border-gray-800 hover:border-neon-cyan/30 transition-all duration-300 bg-white/5">
          <div className="relative h-48 overflow-hidden">
            <img alt="Game Project" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src="/placeholder.png" />
            <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/80 to-transparent"></div>
            <div className="absolute bottom-4 left-4">
              <span className="font-code-md text-sm font-bold text-neon-cyan bg-dark-bg/50 backdrop-blur-md px-2 py-1 rounded">#GameDev</span>
            </div>
          </div>
          <div className="p-6 flex-grow flex flex-col">
            <h3 className="font-headline-md text-xl font-bold text-white group-hover:text-neon-cyan transition-colors mb-2">Synth-Wave Runner</h3>
            <p className="font-body-sm text-sm text-gray-400 line-clamp-2">A high-octane 2D platformer built with Unity and custom shader graphs. Optimized for mobile performance.</p>
            <div className="mt-6 pt-4 border-t border-gray-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full overflow-hidden">
                  <img alt="Author" className="w-full h-full object-cover" src="/placeholder.png" />
                </div>
                <span className="font-label-md text-xs font-bold text-gray-400">Alex Chen</span>
              </div>
              <div className="flex gap-3">
                <span className="material-symbols-outlined text-gray-500 text-[18px] cursor-pointer hover:text-neon-cyan transition-colors">chat_bubble</span>
                <span className="material-symbols-outlined text-gray-500 text-[18px] cursor-pointer hover:text-pink-500 transition-colors">favorite</span>
              </div>
            </div>
          </div>
        </article>

        {/* Standard Project Card 2 */}
        <article className="glass-card rounded-xl overflow-hidden flex flex-col group border border-gray-800 hover:border-neon-cyan/30 transition-all duration-300 bg-white/5">
          <div className="relative h-48 overflow-hidden">
            <img alt="AI Dashboard" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src="/placeholder.png" />
            <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/80 to-transparent"></div>
            <div className="absolute bottom-4 left-4">
              <span className="font-code-md text-sm font-bold text-neon-cyan bg-dark-bg/50 backdrop-blur-md px-2 py-1 rounded">#AI #Python</span>
            </div>
          </div>
          <div className="p-6 flex-grow flex flex-col">
            <h3 className="font-headline-md text-xl font-bold text-white group-hover:text-neon-cyan transition-colors mb-2">Lumina AI Editor</h3>
            <p className="font-body-sm text-sm text-gray-400 line-clamp-2">Real-time collaborative text editor with integrated LLM suggestions and automated formatting.</p>
            <div className="mt-6 pt-4 border-t border-gray-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full overflow-hidden">
                  <img alt="Author" className="w-full h-full object-cover" src="/placeholder.png" />
                </div>
                <span className="font-label-md text-xs font-bold text-gray-400">Sarah J.</span>
              </div>
              <div className="flex gap-3">
                <span className="material-symbols-outlined text-gray-500 text-[18px] cursor-pointer hover:text-neon-cyan transition-colors">chat_bubble</span>
                <span className="material-symbols-outlined text-gray-500 text-[18px] cursor-pointer hover:text-pink-500 transition-colors">favorite</span>
              </div>
            </div>
          </div>
        </article>

        {/* Standard Project Card 3 */}
        <article className="glass-card rounded-xl overflow-hidden flex flex-col group border border-gray-800 hover:border-neon-cyan/30 transition-all duration-300 bg-white/5">
          <div className="relative h-48 overflow-hidden">
            <img alt="Data viz" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src="/placeholder.png" />
            <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/80 to-transparent"></div>
            <div className="absolute bottom-4 left-4">
              <span className="font-code-md text-sm font-bold text-neon-cyan bg-dark-bg/50 backdrop-blur-md px-2 py-1 rounded">#DataViz</span>
            </div>
          </div>
          <div className="p-6 flex-grow flex flex-col">
            <h3 className="font-headline-md text-xl font-bold text-white group-hover:text-neon-cyan transition-colors mb-2">EtherFlow Visualizer</h3>
            <p className="font-body-sm text-sm text-gray-400 line-clamp-2">Real-time blockchain transaction visualizer using Three.js and WebSocket integration.</p>
            <div className="mt-6 pt-4 border-t border-gray-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full overflow-hidden">
                  <img alt="Author" className="w-full h-full object-cover" src="/placeholder.png" />
                </div>
                <span className="font-label-md text-xs font-bold text-gray-400">Marcus Lee</span>
              </div>
              <div className="flex gap-3">
                <span className="material-symbols-outlined text-gray-500 text-[18px] cursor-pointer hover:text-neon-cyan transition-colors">chat_bubble</span>
                <span className="material-symbols-outlined text-gray-500 text-[18px] cursor-pointer hover:text-pink-500 transition-colors">favorite</span>
              </div>
            </div>
          </div>
        </article>

        {/* Standard Project Card 4 */}
        <article className="glass-card rounded-xl overflow-hidden flex flex-col group border border-gray-800 hover:border-neon-cyan/30 transition-all duration-300 bg-white/5">
          <div className="relative h-48 overflow-hidden">
            <img alt="Mobile App" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src="/placeholder.png" />
            <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/80 to-transparent"></div>
            <div className="absolute bottom-4 left-4">
              <span className="font-code-md text-sm font-bold text-neon-cyan bg-dark-bg/50 backdrop-blur-md px-2 py-1 rounded">#Mobile #Flutter</span>
            </div>
          </div>
          <div className="p-6 flex-grow flex flex-col">
            <h3 className="font-headline-md text-xl font-bold text-white group-hover:text-neon-cyan transition-colors mb-2">Zenith Fitness Pro</h3>
            <p className="font-body-sm text-sm text-gray-400 line-clamp-2">Comprehensive fitness tracker with biometric API integration and social workout sharing.</p>
            <div className="mt-6 pt-4 border-t border-gray-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full overflow-hidden">
                  <img alt="Author" className="w-full h-full object-cover" src="/placeholder.png" />
                </div>
                <span className="font-label-md text-xs font-bold text-gray-400">Lena K.</span>
              </div>
              <div className="flex gap-3">
                <span className="material-symbols-outlined text-gray-500 text-[18px] cursor-pointer hover:text-neon-cyan transition-colors">chat_bubble</span>
                <span className="material-symbols-outlined text-gray-500 text-[18px] cursor-pointer hover:text-pink-500 transition-colors">favorite</span>
              </div>
            </div>
          </div>
        </article>
      </div>

      {/* Contextual FAB */}
      <button className="fixed bottom-8 right-8 w-14 h-14 bg-neon-cyan text-black rounded-full shadow-[0_0_20px_rgba(0,240,255,0.4)] flex items-center justify-center group active:scale-90 transition-transform z-50">
        <span className="material-symbols-outlined text-[28px]">upload</span>
        <span className="absolute right-full mr-4 bg-gray-900 px-4 py-2 rounded font-bold text-sm text-white opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap border border-gray-700">Upload Project</span>
      </button>
    </div>
  );
};
