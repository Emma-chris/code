import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';

export const Workspace = () => {
  useParams(); // suppress unused
  const [thinking, setThinking] = useState(false);

  const handleGenerate = () => {
    setThinking(true);
    setTimeout(() => setThinking(false), 3000);
  };

  return (
    <div className="font-body-md text-on-surface overflow-hidden h-screen flex bg-background w-full">
      {/* Left Sidebar: SideNavBar */}
      <aside className="h-screen w-64 flex flex-col bg-deep-charcoal border-r border-border-glass z-50 shrink-0">
        <div className="flex flex-col h-full py-6 px-4 gap-2">
          <div className="mb-8 flex items-center gap-3 px-2">
            <div className="w-8 h-8 bg-neon-cyan flex items-center justify-center rounded-lg">
              <span className="material-symbols-outlined text-deep-charcoal" style={{ fontVariationSettings: "'FILL' 1" }}>terminal</span>
            </div>
            <div>
              <Link to="/"><h1 className="font-headline-lg text-headline-lg text-neon-cyan leading-none hover:underline">Academy</h1></Link>
              <p className="text-[10px] text-on-surface-variant font-label-caps uppercase tracking-widest mt-1">Pro Plan</p>
            </div>
          </div>
          <nav className="flex-1 flex flex-col gap-1">
            <Link to="/student" className="flex items-center gap-3 px-3 py-2.5 rounded transition-all duration-150 text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface group">
              <span className="material-symbols-outlined text-[20px]">dashboard</span>
              <span className="font-label-caps text-label-caps">Dashboard</span>
            </Link>
            <Link to="#" className="flex items-center gap-3 px-3 py-2.5 rounded bg-surface-container-high text-neon-cyan border-l-2 border-neon-cyan active:scale-95 duration-150">
              <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>terminal</span>
              <span className="font-label-caps text-label-caps">Assignments</span>
            </Link>
            <Link to="#" className="flex items-center gap-3 px-3 py-2.5 rounded transition-all duration-150 text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface">
              <span className="material-symbols-outlined text-[20px]">school</span>
              <span className="font-label-caps text-label-caps">My Courses</span>
            </Link>
            <Link to="#" className="flex items-center gap-3 px-3 py-2.5 rounded transition-all duration-150 text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface">
              <span className="material-symbols-outlined text-[20px]">folder_open</span>
              <span className="font-label-caps text-label-caps">Resources</span>
            </Link>
          </nav>
          
          <div className="mt-auto pt-6 border-t border-border-glass flex flex-col gap-1">
            <div className="bg-surface-container/50 p-4 rounded-xl border border-border-glass mb-4 group cursor-pointer hover:border-neon-cyan/50 transition-colors">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-label-caps text-neon-cyan uppercase">Storage Usage</span>
                <span className="text-[10px] font-label-caps text-on-surface-variant">82%</span>
              </div>
              <div className="h-1 w-full bg-surface-container-highest rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-neon-cyan to-electric-purple w-[82%]"></div>
              </div>
              <button className="mt-4 w-full py-2 bg-surface-container-high hover:bg-surface-container-highest text-white font-label-caps text-[11px] rounded transition-colors">
                  Upgrade to Plus
              </button>
            </div>
            <Link to="#" className="flex items-center gap-3 px-3 py-2 text-on-surface-variant hover:text-on-surface transition-colors">
              <span className="material-symbols-outlined text-[20px]">help</span>
              <span className="font-label-caps text-label-caps">Support</span>
            </Link>
            <Link to="/login" className="flex items-center gap-3 px-3 py-2 text-on-surface-variant hover:text-on-surface transition-colors">
              <span className="material-symbols-outlined text-[20px]">logout</span>
              <span className="font-label-caps text-label-caps">Logout</span>
            </Link>
          </div>
        </div>
      </aside>

      {/* Main Workspace Layout */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden relative">
        
        {/* Background Atmospheric Glows */}
        <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-neon-cyan/5 rounded-full blur-[120px] pointer-events-none z-0"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[30%] h-[30%] bg-electric-purple/5 rounded-full blur-[100px] pointer-events-none z-0"></div>
        
        {/* Top Toolbar */}
        <header className="h-14 glass-panel flex items-center justify-between px-6 z-40 shrink-0">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-on-surface-variant">code</span>
              <span className="font-label-caps text-label-caps text-on-surface-variant tracking-wider">PROJECT: AUTH_MODULE.JSX</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="relative group">
                <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-surface-container border border-border-glass hover:border-neon-cyan/50 transition-all">
                  <span className="font-label-caps text-[11px]">React</span>
                  <span className="material-symbols-outlined text-sm">expand_more</span>
                </button>
              </div>
              <button className="flex items-center gap-2 px-4 py-1.5 rounded-lg bg-neon-cyan text-deep-charcoal hover:bg-white transition-all font-semibold active:scale-95">
                <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>play_arrow</span>
                <span className="font-label-caps text-[12px] uppercase">Run Code</span>
              </button>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2 text-on-surface-variant hover:text-neon-cyan transition-colors">
              <span className="material-symbols-outlined">search</span>
            </button>
            <button className="p-2 text-on-surface-variant hover:text-neon-cyan transition-colors relative">
              <span className="material-symbols-outlined">notifications</span>
              <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-neon-cyan rounded-full"></span>
            </button>
            <div className="h-8 w-[1px] bg-border-glass mx-2"></div>
            <div className="flex items-center gap-3">
              <div className="text-right hidden sm:block">
                <p className="text-[12px] font-semibold leading-tight">Alex Rivera</p>
                <p className="text-[10px] text-on-surface-variant font-label-caps">Senior Dev</p>
              </div>
              <img alt="User profile" className="w-9 h-9 rounded-full border border-neon-cyan/30" src="/placeholder.png" />
            </div>
          </div>
        </header>

        {/* IDE Panes */}
        <div className="flex-1 flex overflow-hidden z-10">
          
          {/* File Explorer Pane */}
          <aside className="w-60 flex flex-col bg-deep-charcoal border-r border-border-glass h-full shrink-0">
            <div className="px-4 py-3 border-b border-border-glass flex items-center justify-between">
              <span className="text-[11px] font-label-caps text-on-surface-variant tracking-widest uppercase">Explorer</span>
              <div className="flex gap-1">
                <button className="p-1 text-on-surface-variant hover:text-white">
                  <span className="material-symbols-outlined text-[16px]">create_new_folder</span>
                </button>
                <button className="p-1 text-on-surface-variant hover:text-white">
                  <span className="material-symbols-outlined text-[16px]">note_add</span>
                </button>
              </div>
            </div>
            <div className="flex-1 overflow-y-auto py-2">
              <div className="flex flex-col">
                <div className="flex items-center gap-2 px-4 py-1.5 hover:bg-surface-container/50 cursor-pointer transition-colors group">
                  <span className="material-symbols-outlined text-[18px] text-on-surface-variant">keyboard_arrow_down</span>
                  <span className="material-symbols-outlined text-[18px] text-data-yellow">folder_open</span>
                  <span className="text-sm text-on-surface">src</span>
                </div>
                <div className="pl-4 flex flex-col">
                  <div className="flex items-center gap-2 px-4 py-1.5 hover:bg-surface-container/50 cursor-pointer transition-colors group">
                    <span className="material-symbols-outlined text-[18px] text-on-surface-variant">keyboard_arrow_right</span>
                    <span className="material-symbols-outlined text-[18px] text-on-surface-variant">folder</span>
                    <span className="text-sm text-on-surface-variant group-hover:text-on-surface">components</span>
                  </div>
                  <div className="flex flex-col">
                    <div className="flex items-center gap-2 px-4 py-1.5 hover:bg-surface-container/50 cursor-pointer transition-colors group">
                      <span className="material-symbols-outlined text-[18px] text-on-surface-variant">keyboard_arrow_down</span>
                      <span className="material-symbols-outlined text-[18px] text-on-surface-variant">folder_open</span>
                      <span className="text-sm text-on-surface">hooks</span>
                    </div>
                    <div className="pl-4 flex flex-col">
                      <div className="flex items-center gap-2 px-4 py-1.5 hover:bg-surface-container/50 cursor-pointer transition-colors group">
                        <span className="material-symbols-outlined text-[18px] text-electric-purple">javascript</span>
                        <span className="text-sm text-on-surface-variant group-hover:text-on-surface">useAuth.ts</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 px-4 py-1.5 bg-neon-cyan/5 border-r-2 border-neon-cyan cursor-pointer transition-colors">
                    <span className="material-symbols-outlined text-[18px] text-neon-cyan">javascript</span>
                    <span className="text-sm text-neon-cyan">AuthModule.jsx</span>
                  </div>
                  <div className="flex items-center gap-2 px-4 py-1.5 hover:bg-surface-container/50 cursor-pointer transition-colors group">
                    <span className="material-symbols-outlined text-[18px] text-blue-400">terminal</span>
                    <span className="text-sm text-on-surface-variant group-hover:text-on-surface">App.tsx</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 px-4 py-1.5 hover:bg-surface-container/50 cursor-pointer transition-colors group mt-2">
                <span className="material-symbols-outlined text-[18px] text-on-surface-variant">css</span>
                <span className="text-sm text-on-surface-variant group-hover:text-on-surface">index.css</span>
              </div>
            </div>
          </aside>

          {/* Center Pane: Code Editor */}
          <section className="flex-1 flex flex-col bg-deep-charcoal border-r border-border-glass relative min-w-0">
            <div className="flex items-center bg-surface-container-lowest border-b border-border-glass shrink-0">
              <div className="px-4 py-3 bg-surface-container text-neon-cyan border-t-2 border-neon-cyan flex items-center gap-2">
                <span className="text-[12px] font-code-md">AuthModule.jsx</span>
                <span className="material-symbols-outlined text-sm opacity-50 hover:opacity-100 cursor-pointer">close</span>
              </div>
              <div className="px-4 py-3 text-on-surface-variant hover:bg-surface-container/30 flex items-center gap-2 cursor-pointer transition-colors">
                <span className="text-[12px] font-code-md">useAuth.ts</span>
              </div>
            </div>
            <div className="flex-1 flex font-code-md text-code-md leading-relaxed overflow-y-auto p-6 bg-[#0E0E0F]">
              <div className="mr-6 text-on-surface-variant/30 text-right select-none">
                1<br/>2<br/>3<br/>4<br/>5<br/>6<br/>7<br/>8<br/>9<br/>10<br/>11<br/>12<br/>13<br/>14<br/>15<br/>16<br/>17<br/>18<br/>19<br/>20
              </div>
              <div className="flex-1 text-on-surface">
                <p><span className="text-electric-purple">import</span> React, {'{'} useState {'}'} <span className="text-electric-purple">from</span> <span className="text-data-yellow">'react'</span>;</p>
                <p><span className="text-electric-purple">import</span> {'{'} supabase {'}'} <span className="text-electric-purple">from</span> <span className="text-data-yellow">'@/lib/supabase'</span>;</p>
                <br />
                <p><span className="text-electric-purple">export const</span> <span className="text-neon-cyan">AuthModule</span> = () =&gt; {'{'}</p>
                <p>&nbsp;&nbsp;<span className="text-electric-purple">const</span> [loading, setLoading] = <span className="text-neon-cyan">useState</span>(<span className="text-electric-purple">false</span>);</p>
                <p>&nbsp;&nbsp;<span className="text-electric-purple">const</span> [error, setError] = <span className="text-neon-cyan">useState</span>(<span className="text-electric-purple">null</span>);</p>
                <br />
                <p>&nbsp;&nbsp;<span className="text-on-surface-variant/50">// Handle sign in interaction</span></p>
                <p>&nbsp;&nbsp;<span className="text-electric-purple">async function</span> <span className="text-neon-cyan">handleSignIn</span>(email, password) {'{'}</p>
                <p>&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-neon-cyan">setLoading</span>(<span className="text-electric-purple">true</span>);</p>
                <p>&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-electric-purple">const</span> {'{'} data, error {'}'} = <span className="text-electric-purple">await</span> supabase.auth.<span className="text-neon-cyan">signInWithPassword</span>({'{'}</p>
                <p>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;email,</p>
                <p>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;password</p>
                <p>&nbsp;&nbsp;&nbsp;&nbsp;{'}'});</p>
                <br />
                <p>&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-electric-purple">if</span> (error) <span className="text-neon-cyan">setError</span>(error.message);</p>
                <p>&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-neon-cyan">setLoading</span>(<span className="text-electric-purple">false</span>);</p>
                <p>&nbsp;&nbsp;{'}'}</p>
                <br />
                <p>&nbsp;&nbsp;<span className="text-electric-purple">return</span> (</p>
                <p>&nbsp;&nbsp;&nbsp;&nbsp;&lt;div className=<span className="text-data-yellow">"p-4 glass-panel"</span>&gt;</p>
                <p>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{'{'}/* Implementation continues... */{'}'}</p>
                <p>&nbsp;&nbsp;&nbsp;&nbsp;&lt;/div&gt;</p>
                <p>&nbsp;&nbsp;);</p>
                <p>{'}'};</p>
              </div>
            </div>
            <div className="h-8 border-t border-border-glass bg-surface-container-lowest px-4 flex items-center justify-between text-[10px] text-on-surface-variant font-label-caps tracking-widest shrink-0">
              <div className="flex gap-4">
                <span>UTF-8</span>
                <span>LN 12, COL 42</span>
                <span className="text-neon-cyan flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-neon-cyan rounded-full"></span>
                  CONNECTED
                </span>
              </div>
              <div className="flex gap-4">
                <span>PRETTIER</span>
                <span>ESLINT</span>
              </div>
            </div>
          </section>

          {/* Right Pane: CodePulse AI Assistant */}
          <section className="w-96 flex flex-col glass-panel border-l-0 shrink-0 border-r-0 border-y-0 h-full relative z-20 bg-background">
            <div className="p-4 border-b border-border-glass flex items-center justify-between shrink-0 bg-surface-container/50">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className={`w-10 h-10 rounded-full bg-gradient-to-br from-neon-cyan to-electric-purple flex items-center justify-center shadow-[0_0_20px_rgba(0,240,255,0.3)] transition-all ${thinking ? 'animate-pulse scale-95' : ''}`}>
                    <span className="material-symbols-outlined text-deep-charcoal text-[24px]" style={{ fontVariationSettings: "'FILL' 1" }}>bolt</span>
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-green-500 border-2 border-deep-charcoal rounded-full"></div>
                </div>
                <div>
                  <h3 className="font-bold text-sm tracking-tight">CodePulse <span className="text-on-surface-variant font-normal">AI</span></h3>
                  <p className="text-[10px] text-neon-cyan font-label-caps">OPTIMIZING MODULE</p>
                </div>
              </div>
              <button className="p-2 hover:bg-white/5 rounded-full transition-colors">
                <span className="material-symbols-outlined text-on-surface-variant">more_vert</span>
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <div className="p-4 rounded-2xl rounded-tl-none bg-surface-container border border-border-glass max-w-[90%]">
                  <p className="text-sm leading-relaxed">Hello Alex! I see you're working on the Supabase authentication module. Would you like me to analyze the security pattern or add a password reset flow?</p>
                </div>
                <span className="text-[10px] text-on-surface-variant ml-2 font-label-caps">10:24 AM</span>
              </div>

              <div className="flex flex-col gap-2 items-end">
                <div className="p-4 rounded-2xl rounded-tr-none bg-neon-cyan/10 border border-neon-cyan/20 text-on-surface max-w-[90%]">
                  <p className="text-sm leading-relaxed">Can you help me implement a custom hook for this that handles persistence?</p>
                </div>
                <span className="text-[10px] text-on-surface-variant mr-2 font-label-caps">10:25 AM</span>
              </div>

              <div className="flex flex-col gap-3">
                <div className="p-4 rounded-2xl rounded-tl-none bg-surface-container border border-border-glass max-w-[100%]">
                  <p className="text-sm mb-3">Certainly. A custom hook `useAuthSession` would be ideal for managing persistent session states. Here's a concise implementation:</p>
                  <div className="bg-deep-charcoal rounded-lg p-3 overflow-x-auto text-[12px] font-code-md border border-border-glass mb-4 text-on-surface">
                    <p><span className="text-electric-purple">const</span> <span className="text-neon-cyan">useAuthSession</span> = () =&gt; {'{'}</p>
                    <p>&nbsp;&nbsp;<span className="text-neon-cyan">useEffect</span>(() =&gt; {'{'}</p>
                    <p>&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-electric-purple">const</span> {'{'} data {'}'} = supabase.auth</p>
                    <p>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;.<span className="text-neon-cyan">onAuthStateChange</span>(...)</p>
                    <p>&nbsp;&nbsp;{'}'}, []);</p>
                    <p>{'}'};</p>
                  </div>
                  <div className="flex gap-2">
                    <button className="flex-1 flex items-center justify-center gap-2 py-2 bg-surface-container-high hover:bg-surface-container-highest rounded border border-border-glass text-[11px] font-label-caps transition-all">
                      <span className="material-symbols-outlined text-[16px]">visibility</span> EXPLAIN
                    </button>
                    <button className="flex-1 flex items-center justify-center gap-2 py-2 bg-surface-container-high hover:bg-surface-container-highest rounded border border-border-glass text-[11px] font-label-caps transition-all">
                      <span className="material-symbols-outlined text-[16px]">bug_report</span> DEBUG
                    </button>
                  </div>
                </div>
                <span className="text-[10px] text-on-surface-variant ml-2 font-label-caps">10:26 AM</span>
              </div>
            </div>

            <div className="p-4 border-t border-border-glass bg-surface-container-lowest shrink-0">
              <div className="relative">
                <textarea 
                  className="w-full bg-deep-charcoal border border-border-glass focus:border-neon-cyan focus:ring-0 rounded-xl p-4 text-sm resize-none transition-all placeholder-on-surface-variant/40" 
                  placeholder="Ask CodePulse to generate code..." 
                  rows={3}
                ></textarea>
                <div className="absolute bottom-3 right-3 flex items-center gap-2">
                  <button className="p-1.5 text-on-surface-variant hover:text-white transition-colors">
                    <span className="material-symbols-outlined text-[20px]">attach_file</span>
                  </button>
                  <button 
                    onClick={handleGenerate}
                    className="px-4 py-1.5 bg-neon-cyan text-deep-charcoal rounded-lg font-bold text-[11px] font-label-caps hover:bg-white transition-all shadow-[0_0_15px_rgba(0,240,255,0.2)]"
                  >
                    GENERATE CODE
                  </button>
                </div>
              </div>
            </div>
          </section>

        </div>
      </main>
    </div>
  );
};
