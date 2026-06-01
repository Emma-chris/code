

export const ForumThread = () => {
  return (
    <div className="flex flex-col lg:flex-row gap-8 py-8 max-w-[1440px] mx-auto px-4 md:px-8 relative w-full">
      {/* Discussion Content Canvas */}
      <section className="flex-1 max-w-4xl mx-auto w-full">
        {/* Thread Header */}
        <div className="mb-8">
          <div className="flex gap-2 mb-4">
            <span className="bg-gray-800 px-2 py-1 rounded font-code-md text-xs text-neon-cyan">#typescript</span>
            <span className="bg-gray-800 px-2 py-1 rounded font-code-md text-xs text-gray-400">#architecture</span>
          </div>
          <h2 className="font-headline-lg text-4xl font-bold text-neon-cyan mb-4 leading-tight">Optimizing Large-Scale State Management in Next.js 14 with Server Actions</h2>
          
          {/* Post Meta */}
          <div className="flex items-center gap-4">
            <img alt="Author" className="w-12 h-12 rounded-full border-2 border-neon-cyan/30" src="/placeholder.png" />
            <div>
              <div className="flex items-center gap-2">
                <span className="font-label-md text-sm font-bold text-white">Alex Rivera</span>
                <span className="bg-neon-cyan/20 text-neon-cyan text-[10px] px-1 rounded border border-neon-cyan/30 uppercase tracking-widest font-bold">Pro</span>
              </div>
              <span className="text-sm text-gray-400 opacity-60">Posted 4 hours ago • 12 min read</span>
            </div>
          </div>
        </div>

        {/* Original Post Body */}
        <article className="glass-card rounded-xl p-8 mb-10 shadow-xl border border-gray-800 bg-white/5">
          <div className="font-body-md text-gray-300 space-y-4 leading-relaxed">
            <p>Over the past few weeks, our team has been migrating our legacy Redux store to a more localized state management pattern leveraging React Server Components and Next.js 14 Server Actions. The performance gains are massive, but the architectural shift requires a new mental model.</p>
            <h3 className="font-headline-md text-2xl font-bold text-neon-cyan mt-8 mb-4">The Hydration Problem</h3>
            <p>Traditional SPAs often suffer from "hydration bloat". By shifting validation and initial fetching to the server, we've reduced our client-side bundle size by roughly 45%.</p>
            
            {/* Code Block Example */}
            <div className="font-code-md bg-[#0e0e10] border-l-2 border-neon-cyan rounded-lg p-4 my-6 overflow-x-auto">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs text-gray-500">actions.ts</span>
                <button className="material-symbols-outlined text-sm text-gray-500 hover:text-neon-cyan transition-colors">content_copy</button>
              </div>
              <pre className="text-sm leading-6 text-gray-400"><code><span className="text-electric-purple">export async function</span> <span className="text-neon-cyan">updateUserPreferences</span>(formData: <span className="text-pink-400">FormData</span>) {'{'}
  <span className="text-electric-purple">"use server"</span>;
  
  <span className="text-blue-400">const</span> rawData = {'{'}
    theme: formData.get(<span className="text-green-400">'theme'</span>),
    notifications: formData.get(<span className="text-green-400">'enabled'</span>) === <span className="text-green-400">'on'</span>
  {'}'};

  <span className="text-blue-400">const</span> validated = <span className="text-neon-cyan">PreferenceSchema</span>.safeParse(rawData);
  <span className="text-electric-purple">if</span> (!validated.success) <span className="text-electric-purple">return</span> {'{'} <span className="text-red-400">error</span>: <span className="text-green-400">'Invalid Data'</span> {'}'};

  <span className="text-electric-purple">await</span> <span className="text-neon-cyan">db.user.update</span>({'{'}
    where: {'{'} id: <span className="text-neon-cyan">session.user.id</span> {'}'},
    data: validated.data
  {'}'});

  <span className="text-neon-cyan">revalidatePath</span>(<span className="text-green-400">'/settings'</span>);
{'}'}</code></pre>
            </div>
            <p>The beauty of this approach is the automatic revalidation. No more manual cache invalidation logic scattered across your components. Have any of you found edge cases with concurrent mutations in this pattern?</p>
          </div>
          
          {/* Social Actions */}
          <div className="mt-10 pt-6 border-t border-gray-800 flex items-center gap-8">
            <button className="flex items-center gap-2 text-gray-400 hover:text-neon-cyan transition-colors group">
              <span className="material-symbols-outlined group-active:scale-125 transition-transform">thumb_up</span>
              <span className="font-label-md text-sm font-bold">124</span>
            </button>
            <button className="flex items-center gap-2 text-gray-400 hover:text-neon-cyan transition-colors">
              <span className="material-symbols-outlined">forum</span>
              <span className="font-label-md text-sm font-bold">32 Replies</span>
            </button>
            <button className="flex items-center gap-2 text-gray-400 hover:text-neon-cyan transition-colors">
              <span className="material-symbols-outlined">bookmark</span>
              <span className="font-label-md text-sm font-bold">Save</span>
            </button>
            <button className="ml-auto material-symbols-outlined text-gray-400 hover:text-neon-cyan transition-colors">share</button>
          </div>
        </article>

        {/* Comments Section */}
        <section className="space-y-8 mb-10">
          <div className="flex items-center justify-between mb-8">
            <h4 className="font-headline-md text-2xl font-bold text-white">Discussion <span className="text-gray-500 font-normal ml-2 text-lg opacity-50">(32)</span></h4>
            <div className="flex items-center gap-2 bg-gray-900 p-1 rounded-lg">
              <button className="px-4 py-1 bg-neon-cyan/10 text-neon-cyan rounded-md font-bold text-[11px]">HOT</button>
              <button className="px-4 py-1 text-gray-500 font-bold text-[11px] hover:text-white transition-colors">NEWEST</button>
            </div>
          </div>

          {/* Comment 1 */}
          <div className="flex gap-4 group">
            <div className="flex flex-col items-center">
              <img alt="Commenter" className="w-10 h-10 rounded-full" src="/placeholder.png" />
              <div className="w-[1px] bg-gradient-to-b from-neon-cyan to-transparent flex-1 mt-2"></div>
            </div>
            <div className="flex-1">
              <div className="glass-card rounded-xl p-4 bg-white/5 border border-gray-800">
                <div className="flex items-center gap-2 mb-2">
                  <span className="font-label-md text-sm font-bold text-neon-cyan">Sarah Chen</span>
                  <span className="text-[11px] text-gray-500 opacity-50">2 hours ago</span>
                </div>
                <p className="text-sm text-gray-300">Great write-up! One thing to note: Server Actions can sometimes lead to race conditions if the user submits multiple forms rapidly. How are you handling optimistic UI updates on the client side during the pending state?</p>
                <div className="mt-3 flex items-center gap-4">
                  <button className="text-gray-500 hover:text-neon-cyan text-xs flex items-center gap-1 font-bold">
                    <span className="material-symbols-outlined text-[16px]">thumb_up</span> 18
                  </button>
                  <button className="text-gray-500 hover:text-neon-cyan text-xs font-bold">Reply</button>
                </div>
              </div>

              {/* Nested Reply */}
              <div className="mt-4 ml-6 flex gap-4">
                <div className="flex flex-col items-center">
                  <img alt="Author" className="w-8 h-8 rounded-full border border-neon-cyan/30" src="/placeholder.png" />
                  <div className="w-[1px] bg-gradient-to-b from-neon-cyan to-transparent flex-1 mt-2 opacity-30"></div>
                </div>
                <div className="flex-1">
                  <div className="glass-card rounded-xl p-4 border border-neon-cyan/30 bg-neon-cyan/5">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="font-label-md text-sm font-bold text-white">Alex Rivera</span>
                      <span className="bg-neon-cyan/20 text-neon-cyan text-[9px] px-1 rounded font-bold">AUTHOR</span>
                      <span className="text-[11px] text-gray-500 opacity-50">1 hour ago</span>
                    </div>
                    <p className="text-sm text-gray-300">We're using the <code className="text-neon-cyan text-[12px] bg-gray-900 px-1 py-0.5 rounded">useOptimistic</code> hook provided by React. It works beautifully for simple state toggles while the action is in flight!</p>
                    <div className="mt-3 flex items-center gap-4">
                      <button className="text-gray-500 hover:text-neon-cyan text-xs flex items-center gap-1 font-bold">
                        <span className="material-symbols-outlined text-[16px]">thumb_up</span> 4
                      </button>
                      <button className="text-gray-500 hover:text-neon-cyan text-xs font-bold">Reply</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Comment 2 */}
          <div className="flex gap-4 group">
            <div className="flex flex-col items-center">
              <img alt="Commenter" className="w-10 h-10 rounded-full" src="/placeholder.png" />
              <div className="w-[1px] bg-gradient-to-b from-neon-cyan to-transparent flex-1 mt-2 opacity-0"></div>
            </div>
            <div className="flex-1">
              <div className="glass-card rounded-xl p-4 bg-white/5 border border-gray-800">
                <div className="flex items-center gap-2 mb-2">
                  <span className="font-label-md text-sm font-bold text-white">Mark J.</span>
                  <span className="bg-secondary/20 text-secondary text-[10px] px-1 rounded border border-secondary/30 uppercase font-bold">Contributor</span>
                  <span className="text-[11px] text-gray-500 opacity-50">45 mins ago</span>
                </div>
                <p className="text-sm text-gray-300">I'm still struggling with the transition from React Query. The automatic revalidation is nice, but I miss the granular control over stale times. Anyone else feeling this?</p>
                <div className="mt-3 flex items-center gap-4">
                  <button className="text-gray-500 hover:text-neon-cyan text-xs flex items-center gap-1 font-bold">
                    <span className="material-symbols-outlined text-[16px]">thumb_up</span> 9
                  </button>
                  <button className="text-gray-500 hover:text-neon-cyan text-xs font-bold">Reply</button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Persistent Reply Bar */}
        <div className="sticky bottom-6 z-40">
          <div className="glass-card rounded-full p-2 pr-4 flex items-center gap-4 border border-neon-cyan/20 shadow-[0_0_30px_rgba(0,240,255,0.1)] bg-gray-900/90 backdrop-blur-md">
            <img alt="Me" className="w-8 h-8 rounded-full ml-2" src="/placeholder.png" />
            <input className="flex-1 bg-transparent border-none text-sm text-white focus:ring-0 placeholder:text-gray-500 outline-none" placeholder="Add your contribution..." type="text" />
            <button className="material-symbols-outlined text-gray-400 hover:text-neon-cyan p-1 transition-colors">attach_file</button>
            <button className="bg-neon-cyan text-black rounded-full px-6 py-2 font-bold text-sm hover:brightness-110 active:scale-95 transition-all">
              Reply
            </button>
          </div>
        </div>
      </section>

      {/* Sidebar Widgets */}
      <aside className="w-full lg:w-80 flex flex-col gap-8">
        {/* Author Bio Card */}
        <div className="glass-card rounded-xl p-6 bg-white/5 border border-gray-800">
          <h5 className="text-xs font-bold text-gray-500 uppercase tracking-tighter mb-4 opacity-60">About the Author</h5>
          <div className="flex items-center gap-4 mb-4">
            <img alt="Author Large" className="w-16 h-16 rounded-full border-2 border-neon-cyan shadow-[0_0_15px_rgba(0,240,255,0.2)]" src="/placeholder.png" />
            <div>
              <p className="font-headline-sm text-[18px] font-bold text-neon-cyan">Alex Rivera</p>
              <p className="text-sm text-gray-400">Senior Eng @ TechFlow</p>
            </div>
          </div>
          <p className="text-sm text-gray-400 leading-relaxed mb-4">Passionate about Next.js, Rust, and building accessible high-performance web applications. Mentoring 12+ devs.</p>
          <div className="flex gap-2">
            <button className="flex-1 bg-gray-800 py-1.5 rounded font-bold text-sm text-white hover:text-neon-cyan hover:bg-gray-700 transition-colors">Follow</button>
            <button className="flex-1 border border-gray-700 py-1.5 rounded font-bold text-sm text-white hover:bg-white/5 transition-colors">Profile</button>
          </div>
        </div>

        {/* Related Discussions */}
        <div className="glass-card rounded-xl p-6 bg-white/5 border border-gray-800">
          <h5 className="text-xs font-bold text-gray-500 uppercase tracking-tighter mb-4 opacity-60">Related Discussions</h5>
          <div className="space-y-6">
            <a className="block group cursor-pointer">
              <p className="text-sm font-bold text-white group-hover:text-neon-cyan transition-colors line-clamp-2">Is partial prerendering the future of dynamic data?</p>
              <span className="text-[11px] text-gray-500 opacity-50">12 Comments • 2 days ago</span>
            </a>
            <a className="block group cursor-pointer">
              <p className="text-sm font-bold text-white group-hover:text-neon-cyan transition-colors line-clamp-2">Caching strategies for server-side generated charts</p>
              <span className="text-[11px] text-gray-500 opacity-50">45 Comments • 1 week ago</span>
            </a>
            <a className="block group cursor-pointer">
              <p className="text-sm font-bold text-white group-hover:text-neon-cyan transition-colors line-clamp-2">Server Actions vs API Routes: The Ultimate Showdown</p>
              <span className="text-[11px] text-gray-500 opacity-50">89 Comments • 3 days ago</span>
            </a>
          </div>
        </div>

        {/* Active Mentors Widget */}
        <div className="glass-card rounded-xl p-6 relative overflow-hidden bg-white/5 border border-gray-800">
          <div className="absolute top-0 right-0 w-24 h-24 bg-neon-cyan/10 blur-3xl -z-10 rounded-full"></div>
          <h5 className="text-xs font-bold text-gray-500 uppercase tracking-tighter mb-4 opacity-60">Active Mentors</h5>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="relative">
                  <img alt="Mentor" className="w-8 h-8 rounded-full" src="/placeholder.png" />
                  <div className="absolute bottom-0 right-0 w-2 h-2 bg-neon-cyan border border-dark-bg rounded-full"></div>
                </div>
                <span className="font-bold text-sm text-white">Dr. Syntax</span>
              </div>
              <span className="text-[10px] font-bold bg-neon-cyan/10 text-neon-cyan px-1.5 py-0.5 rounded">Available</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="relative">
                  <img alt="Mentor" className="w-8 h-8 rounded-full" src="/placeholder.png" />
                  <div className="absolute bottom-0 right-0 w-2 h-2 bg-neon-cyan border border-dark-bg rounded-full"></div>
                </div>
                <span className="font-bold text-sm text-white">Cloud Architect</span>
              </div>
              <span className="text-[10px] font-bold bg-neon-cyan/10 text-neon-cyan px-1.5 py-0.5 rounded">Available</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="relative opacity-50">
                  <img alt="Mentor" className="w-8 h-8 rounded-full" src="/placeholder.png" />
                </div>
                <span className="font-bold text-sm text-white opacity-50">Bug Hunter</span>
              </div>
              <span className="text-[10px] font-bold text-gray-500 opacity-50 italic">Busy</span>
            </div>
          </div>
          <button className="w-full mt-6 text-neon-cyan text-[12px] font-bold flex items-center justify-center gap-1 hover:gap-3 transition-all">
            View all mentors <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
          </button>
        </div>
      </aside>
    </div>
  );
};
