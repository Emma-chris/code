import { useState } from 'react';

export const Forum = () => {
  const [activeTab, setActiveTab] = useState('Latest');

  return (
    <div className="flex-1 px-margin-mobile md:px-lg py-lg bg-background min-h-screen">
      <div className="flex flex-col xl:flex-row gap-lg max-w-[1400px] mx-auto mt-8">
        {/* Discussion Feed */}
        <div className="flex-1 max-w-content mx-auto w-full">
          <div className="flex items-center justify-between mb-lg">
            <h1 className="font-headline-md text-headline-md text-on-surface">Recent Discussions</h1>
            <div className="flex gap-sm">
              <button 
                onClick={() => setActiveTab('Latest')}
                className={`${activeTab === 'Latest' ? 'bg-surface-container text-primary border-white/5' : 'hover:bg-surface-container text-on-surface-variant'} px-md py-xs rounded-full border border-transparent text-label-md font-label-md`}
              >
                Latest
              </button>
              <button 
                onClick={() => setActiveTab('Top')}
                className={`${activeTab === 'Top' ? 'bg-surface-container text-primary border-white/5' : 'hover:bg-surface-container text-on-surface-variant'} px-md py-xs rounded-full border border-transparent text-label-md font-label-md`}
              >
                Top
              </button>
            </div>
          </div>

          {/* Feed Cards */}
          <div className="space-y-md">
            {/* Card 1 */}
            <article className="glass-level-1 rounded-xl p-lg cursor-pointer transition-all duration-300 cyan-glow-hover group">
              <div className="flex gap-md">
                <div className="flex flex-col items-center gap-xs">
                  <button className="material-symbols-outlined text-primary-container group-hover:scale-110 transition-transform">keyboard_arrow_up</button>
                  <span className="font-code-md text-code-md text-on-surface">142</span>
                  <button className="material-symbols-outlined text-on-surface-variant">keyboard_arrow_down</button>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-sm mb-xs">
                    <div className="h-6 w-6 rounded-full overflow-hidden border border-white/10">
                      <img alt="Author" className="h-full w-full object-cover" src="/placeholder.png" />
                    </div>
                    <span className="text-body-sm text-on-surface-variant font-medium">alex_dev88</span>
                    <span className="text-body-sm text-on-surface-variant/50">• 2h ago</span>
                    <span className="ml-auto bg-primary/10 text-primary px-xs py-[2px] rounded text-[10px] font-bold border border-primary/20">#React</span>
                  </div>
                  <h3 className="font-headline-md text-headline-md text-primary group-hover:text-primary-container transition-colors mb-sm">Optimizing Next.js 14 Server Components for high-traffic dashboards</h3>
                  <p className="text-body-md text-on-surface-variant line-clamp-2 mb-md">I've been experimenting with the new cache() patterns and partial pre-rendering. Here are the performance benchmarks we observed when scaling to 50k concurrent users...</p>
                  <div className="flex items-center gap-lg">
                    <div className="flex items-center gap-xs text-on-surface-variant">
                      <span className="material-symbols-outlined text-[18px]">chat_bubble_outline</span>
                      <span className="font-label-md text-label-md">24 comments</span>
                    </div>
                    <div className="flex items-center gap-xs text-on-surface-variant">
                      <span className="material-symbols-outlined text-[18px]">share</span>
                      <span className="font-label-md text-label-md">Share</span>
                    </div>
                    <div className="flex items-center gap-xs text-on-surface-variant ml-auto">
                      <span className="material-symbols-outlined text-[18px]">bookmark_border</span>
                    </div>
                  </div>
                </div>
              </div>
            </article>

            {/* Card 2 */}
            <article className="glass-level-1 rounded-xl p-lg cursor-pointer transition-all duration-300 cyan-glow-hover group">
              <div className="flex gap-md">
                <div className="flex flex-col items-center gap-xs">
                  <button className="material-symbols-outlined text-on-surface-variant">keyboard_arrow_up</button>
                  <span className="font-code-md text-code-md text-on-surface">89</span>
                  <button className="material-symbols-outlined text-on-surface-variant">keyboard_arrow_down</button>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-sm mb-xs">
                    <div className="h-6 w-6 rounded-full overflow-hidden border border-white/10">
                      <img alt="Author" className="h-full w-full object-cover" src="/placeholder.png" />
                    </div>
                    <span className="text-body-sm text-on-surface-variant font-medium">sarah_codes</span>
                    <span className="text-body-sm text-on-surface-variant/50">• 5h ago</span>
                    <span className="ml-auto bg-tertiary-container/10 text-tertiary-container px-xs py-[2px] rounded text-[10px] font-bold border border-tertiary-container/20">#CareerAdvice</span>
                  </div>
                  <h3 className="font-headline-md text-headline-md text-primary group-hover:text-primary-container transition-colors mb-sm">How I negotiated a $40k increase during my mid-level promotion</h3>
                  <p className="text-body-md text-on-surface-variant line-clamp-2 mb-md">Many developers overlook the power of internal leverage. I've documented my step-by-step strategy for tracking impact and presenting a data-driven case for market adjustment...</p>
                  <div className="flex items-center gap-lg">
                    <div className="flex items-center gap-xs text-on-surface-variant">
                      <span className="material-symbols-outlined text-[18px]">chat_bubble_outline</span>
                      <span className="font-label-md text-label-md">56 comments</span>
                    </div>
                    <div className="flex items-center gap-xs text-on-surface-variant">
                      <span className="material-symbols-outlined text-[18px]">share</span>
                      <span className="font-label-md text-label-md">Share</span>
                    </div>
                    <div className="flex items-center gap-xs text-on-surface-variant ml-auto">
                      <span className="material-symbols-outlined text-[18px]">bookmark_border</span>
                    </div>
                  </div>
                </div>
              </div>
            </article>

            {/* Card 3 (Trending Pulsing) */}
            <article className="glass-level-1 rounded-xl p-lg cursor-pointer transition-all duration-300 border-l-4 border-l-primary-container/40 cyan-glow-hover group">
              <div className="flex gap-md">
                <div className="flex flex-col items-center gap-xs">
                  <button className="material-symbols-outlined text-primary-container">keyboard_arrow_up</button>
                  <span className="font-code-md text-code-md text-on-surface">312</span>
                  <button className="material-symbols-outlined text-on-surface-variant">keyboard_arrow_down</button>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-sm mb-xs">
                    <div className="flex items-center gap-1 animate-pulse">
                      <span className="h-2 w-2 rounded-full bg-primary-container shadow-[0_0_8px_rgba(0,240,255,0.8)]"></span>
                      <span className="text-[10px] text-primary-container font-black uppercase tracking-tighter">Trending Now</span>
                    </div>
                    <span className="text-body-sm text-on-surface-variant font-medium ml-sm">tech_lead_juan</span>
                    <span className="text-body-sm text-on-surface-variant/50">• 1h ago</span>
                    <span className="ml-auto bg-primary-container/10 text-primary-container px-xs py-[2px] rounded text-[10px] font-bold border border-primary-container/20 font-code-md">#Showcase</span>
                  </div>
                  <h3 className="font-headline-md text-headline-md text-primary group-hover:text-primary-container transition-colors mb-sm">Unveiling "Nebula": A high-performance 2D physics engine written in Rust</h3>
                  <p className="text-body-md text-on-surface-variant line-clamp-2 mb-md">After 6 months of development, I'm open-sourcing my custom physics engine. It uses spatial partitioning and SIMD for extreme performance on low-end hardware. Check out the demo!</p>
                  <div className="flex items-center gap-lg">
                    <div className="flex items-center gap-xs text-on-surface-variant">
                      <span className="material-symbols-outlined text-[18px]">chat_bubble_outline</span>
                      <span className="font-label-md text-label-md">112 comments</span>
                    </div>
                    <div className="flex items-center gap-xs text-on-surface-variant">
                      <span className="material-symbols-outlined text-[18px]">terminal</span>
                      <span className="font-label-md text-label-md">4.2k stars</span>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>

        {/* Right Sidebar Widgets */}
        <aside className="w-full xl:w-80 flex flex-col gap-lg">
          {/* Trending Topics */}
          <section className="glass-level-2 rounded-xl p-lg">
            <div className="flex items-center gap-sm mb-md">
              <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>trending_up</span>
              <h2 className="font-headline-sm text-on-surface font-bold text-[18px]">Trending Topics</h2>
            </div>
            <div className="space-y-sm">
              <a className="flex items-center justify-between group p-sm hover:bg-white/5 rounded transition-all" href="#">
                <span className="font-code-md text-body-sm text-on-surface-variant group-hover:text-primary">#RustLang</span>
                <span className="text-[11px] text-on-surface-variant/50">1.2k posts</span>
              </a>
              <a className="flex items-center justify-between group p-sm hover:bg-white/5 rounded transition-all" href="#">
                <span className="font-code-md text-body-sm text-on-surface-variant group-hover:text-primary">#WebAssembly</span>
                <span className="text-[11px] text-on-surface-variant/50">843 posts</span>
              </a>
              <a className="flex items-center justify-between group p-sm hover:bg-white/5 rounded transition-all" href="#">
                <span className="font-code-md text-body-sm text-on-surface-variant group-hover:text-primary">#SystemDesign</span>
                <span className="text-[11px] text-on-surface-variant/50">2.1k posts</span>
              </a>
              <a className="flex items-center justify-between group p-sm hover:bg-white/5 rounded transition-all" href="#">
                <span className="font-code-md text-body-sm text-on-surface-variant group-hover:text-primary">#AIOps</span>
                <span className="text-[11px] text-on-surface-variant/50">530 posts</span>
              </a>
            </div>
            <button className="w-full mt-md text-primary font-label-md text-label-md hover:underline">Explore all tags</button>
          </section>

          {/* Top Contributors */}
          <section className="glass-level-3 rounded-xl p-lg border-t-2 border-t-primary/20">
            <div className="flex items-center gap-sm mb-md">
              <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>workspace_premium</span>
              <h2 className="font-headline-sm text-on-surface font-bold text-[18px]">Top Contributors</h2>
            </div>
            <div className="space-y-md">
              <div className="flex items-center gap-md">
                <div className="relative">
                  <div className="h-10 w-10 rounded-full overflow-hidden border-2 border-primary shadow-[0_0_10px_rgba(0,240,255,0.5)]">
                    <img alt="Contributor" className="h-full w-full object-cover" src="/placeholder.png" />
                  </div>
                  <span className="absolute -bottom-1 -right-1 bg-primary text-on-primary text-[8px] font-black h-4 w-4 flex items-center justify-center rounded-full">1</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-label-md text-label-md text-on-surface truncate">marcus_architect</p>
                  <p className="text-[10px] text-primary font-bold uppercase tracking-widest">Level 50 Mentor</p>
                </div>
                <div className="text-right">
                  <p className="font-code-md text-label-md text-primary-container">12.4k</p>
                  <p className="text-[8px] text-on-surface-variant">PTS</p>
                </div>
              </div>
              <div className="flex items-center gap-md">
                <div className="relative">
                  <div className="h-10 w-10 rounded-full overflow-hidden border-2 border-secondary shadow-[0_0_10px_rgba(112,0,255,0.3)]">
                    <img alt="Contributor" className="h-full w-full object-cover" src="/placeholder.png" />
                  </div>
                  <span className="absolute -bottom-1 -right-1 bg-secondary text-white text-[8px] font-black h-4 w-4 flex items-center justify-center rounded-full">2</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-label-md text-label-md text-on-surface truncate">elara_codes</p>
                  <p className="text-[10px] text-secondary font-bold uppercase tracking-widest">Elite Contributor</p>
                </div>
                <div className="text-right">
                  <p className="font-code-md text-label-md text-on-surface">10.1k</p>
                  <p className="text-[8px] text-on-surface-variant">PTS</p>
                </div>
              </div>
              <div className="flex items-center gap-md opacity-70">
                <div className="relative">
                  <div className="h-10 w-10 rounded-full overflow-hidden border-2 border-white/20">
                    <img alt="Contributor" className="h-full w-full object-cover" src="/placeholder.png" />
                  </div>
                  <span className="absolute -bottom-1 -right-1 bg-surface-variant text-white text-[8px] font-black h-4 w-4 flex items-center justify-center rounded-full">3</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-label-md text-label-md text-on-surface truncate">dev_dave</p>
                  <p className="text-[10px] text-on-surface-variant font-bold uppercase tracking-widest">Active Member</p>
                </div>
                <div className="text-right">
                  <p className="font-code-md text-label-md text-on-surface">8.7k</p>
                  <p className="text-[8px] text-on-surface-variant">PTS</p>
                </div>
              </div>
            </div>
            <button className="w-full mt-lg border border-primary/30 text-primary py-xs rounded font-bold text-label-md hover:bg-primary/10 transition-colors">View Leaderboard</button>
          </section>
        </aside>
      </div>
    </div>
  );
};
