import { Link } from 'react-router-dom';

export const SubmissionReview = () => {
  return (
    <div className="max-w-[1200px] mx-auto p-4 md:p-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Verification Content */}
        <div className="lg:col-span-8 flex flex-col gap-8">
          
          {/* Verification Status Panel */}
          <section className="glass-panel rounded-xl p-6 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-neon-cyan/5 blur-3xl -mr-16 -mt-16 group-hover:bg-neon-cyan/10 transition-all"></div>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
              <div>
                <h1 className="font-headline-md text-2xl font-bold text-white mb-2">Technical Assessment Complete</h1>
                <p className="text-sm text-gray-400">Submitted 4 hours ago • System ID: #VX-90210</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="bg-secondary/20 text-secondary px-3 py-1 rounded-full text-xs font-semibold border border-secondary/30 flex items-center gap-1.5">
                  <span className="w-2 h-2 bg-secondary rounded-full animate-pulse"></span>
                  Pending Mentor Review
                </span>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-gray-900/50 border border-gray-800 p-4 rounded-lg">
                <div className="text-gray-400 text-xs uppercase tracking-widest mb-2">Execution Time</div>
                <div className="font-mono text-neon-cyan text-lg">142ms</div>
              </div>
              <div className="bg-gray-900/50 border border-gray-800 p-4 rounded-lg">
                <div className="text-gray-400 text-xs uppercase tracking-widest mb-2">Test Coverage</div>
                <div className="font-mono text-neon-cyan text-lg">98.4%</div>
              </div>
              <div className="bg-gray-900/50 border border-gray-800 p-4 rounded-lg">
                <div className="text-gray-400 text-xs uppercase tracking-widest mb-2">Complexity</div>
                <div className="font-mono text-neon-cyan text-lg">O(log n)</div>
              </div>
            </div>
          </section>

          {/* Automated Test Results Section */}
          <section className="glass-panel rounded-xl p-6">
            <div className="flex items-center justify-between mb-8">
              <h2 className="font-headline-md text-xl font-bold text-white flex items-center gap-2">
                <span className="material-symbols-outlined text-neon-cyan">bug_report</span>
                Automated Test Results
              </h2>
              <span className="font-mono text-xs text-gray-400 bg-gray-800 px-2 py-1 rounded">JEST v29.5.0</span>
            </div>

            <div className="flex flex-col gap-6">
              {/* Test Item */}
              <div className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="w-6 h-6 rounded-full border border-neon-cyan/50 flex items-center justify-center bg-neon-cyan/10">
                    <span className="material-symbols-outlined text-neon-cyan text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>check</span>
                  </div>
                  <div className="w-px h-full bg-gradient-to-b from-neon-cyan to-transparent mt-2"></div>
                </div>
                <div className="flex-grow">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-base font-bold text-white">Performance Audit: Passed</span>
                    <span className="font-mono text-xs text-gray-400">24ms</span>
                  </div>
                  <div className="bg-gray-900 font-mono text-xs p-4 rounded-lg text-gray-400 border border-gray-800 overflow-x-auto">
                    <span className="text-neon-cyan">$</span> node audit --env=production<br/>
                    <span className="text-secondary">[OK]</span> Heap memory usage within limits (14.2MB / 64MB)<br/>
                    <span className="text-secondary">[OK]</span> Garbage collection cycles: 0 detected during execution
                  </div>
                </div>
              </div>

              {/* Test Item */}
              <div className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="w-6 h-6 rounded-full border border-neon-cyan/50 flex items-center justify-center bg-neon-cyan/10">
                    <span className="material-symbols-outlined text-neon-cyan text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>check</span>
                  </div>
                  <div className="w-px h-full bg-gradient-to-b from-neon-cyan to-transparent mt-2"></div>
                </div>
                <div className="flex-grow">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-base font-bold text-white">Memory Management: Optimized</span>
                    <span className="font-mono text-xs text-gray-400">42ms</span>
                  </div>
                  <div className="bg-gray-900 font-mono text-xs p-4 rounded-lg text-gray-400 border border-gray-800">
                    <span className="text-neon-cyan">$</span> leak-check --strict<br/>
                    <span className="text-secondary">[OK]</span> No memory leaks found in closure scope<br/>
                    <span className="text-secondary">[OK]</span> Buffer allocations correctly released
                  </div>
                </div>
              </div>

              {/* Test Item */}
              <div className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="w-6 h-6 rounded-full border border-red-500/50 flex items-center justify-center bg-red-500/10">
                    <span className="material-symbols-outlined text-red-500 text-sm">close</span>
                  </div>
                </div>
                <div className="flex-grow">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-base font-bold text-white">Edge Case Handling: Failed</span>
                    <span className="font-mono text-xs text-gray-400">12ms</span>
                  </div>
                  <div className="bg-gray-900 font-mono text-xs p-4 rounded-lg text-red-400 border border-red-900/50">
                    <span className="text-neon-cyan">$</span> test-cases --subset=edge-cases<br/>
                    <span className="text-red-500">[FAIL]</span> Input "NaN" triggered uncaught TypeError<br/>
                    <span className="text-red-500">[FAIL]</span> Recursive depth limit exceeded for nested objects
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Right Column: Sidebar */}
        <div className="lg:col-span-4 flex flex-col gap-8">
          
          {/* Next Steps Sidebar */}
          <section className="glass-panel rounded-xl p-6 flex flex-col gap-6 sticky top-24">
            <div>
              <h3 className="font-headline-md text-xl font-bold text-white mb-2">Next Steps</h3>
              <p className="text-sm text-gray-400">While your mentor reviews the submission, you can proceed with these actions.</p>
            </div>
            
            <div className="flex flex-col gap-4">
              <button className="w-full bg-primary-container text-black py-3 rounded-lg font-bold flex items-center justify-center gap-2 hover:scale-[1.02] transition-all shadow-[0_0_20px_rgba(0,240,255,0.15)]">
                <span className="material-symbols-outlined text-sm">share</span>
                Share Preliminary Results
              </button>
              <Link to="/verification">
                <button className="w-full border border-gray-600 text-white py-3 rounded-lg font-bold flex items-center justify-center gap-2 hover:bg-white/5 transition-all">
                  <span className="material-symbols-outlined text-sm">explore</span>
                  Browse More Challenges
                </button>
              </Link>
            </div>
            
            <hr className="border-gray-800" />
            
            <div>
              <h4 className="text-xs uppercase tracking-widest text-gray-400 font-bold mb-4">Mentor Profile</h4>
              <div className="flex items-center gap-4 bg-gray-900/50 p-4 rounded-lg border border-gray-800">
                <img alt="Mentor" className="w-12 h-12 rounded-full ring-2 ring-neon-cyan/20" src="/placeholder.png" />
                <div>
                  <div className="text-base font-bold text-white">Alex Rivero</div>
                  <div className="text-xs text-neon-cyan flex items-center gap-1">
                    <span className="material-symbols-outlined text-[12px]" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
                    Senior Reviewer
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gray-900 border border-gray-800 p-4 rounded-lg relative group">
              <div className="absolute -left-1 top-4 w-1 h-8 bg-gradient-to-b from-neon-cyan to-transparent"></div>
              <div className="text-xs text-gray-400 mb-2">Expected Response</div>
              <div className="text-sm font-bold text-white">Within 24-48 hours</div>
            </div>
          </section>

          {/* Recommendation Card */}
          <section className="glass-panel rounded-xl p-4 overflow-hidden relative">
            <img className="w-full h-32 object-cover rounded-lg mb-4 opacity-60" src="/placeholder.png" alt="Recommendation" />
            <h4 className="text-base font-bold text-white">Advanced Refactoring</h4>
            <p className="text-xs text-gray-400 mb-4">Master the art of clean code with our upcoming module.</p>
            <a className="text-neon-cyan text-xs font-bold flex items-center gap-1 hover:underline cursor-pointer">
              Notify me when available
              <span className="material-symbols-outlined text-sm">chevron_right</span>
            </a>
          </section>
        </div>
      </div>
    </div>
  );
};
