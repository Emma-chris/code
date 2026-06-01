import { useState } from 'react';

export const ContactSupport = () => {
  const [isTransmitting, setIsTransmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsTransmitting(true);
    
    setTimeout(() => {
      setIsTransmitting(false);
      setIsSuccess(true);
      
      // Reset after some time
      setTimeout(() => {
        setIsSuccess(false);
        (e.target as HTMLFormElement).reset();
      }, 3000);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-dark-bg text-white overflow-hidden relative">
      {/* Glowing Background Atmosphere */}
      <div className="absolute top-[-10%] right-[-5%] w-[300px] h-[300px] bg-neon-cyan/10 rounded-full blur-[40px] -z-10"></div>
      <div className="absolute bottom-[10%] left-[-5%] w-[300px] h-[300px] bg-neon-cyan/10 rounded-full blur-[40px] -z-10"></div>
      
      <main className="pt-20 pb-20 px-4 md:px-10 max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <header className="mb-16 text-center md:text-left max-w-2xl">
          <h1 className="font-headline-xl text-5xl font-bold mb-4 text-white">Initiate <span className="text-neon-cyan">Connection</span>.</h1>
          <p className="text-gray-400 text-lg">Our engineering team and support specialists are on standby to resolve your technical hurdles or discuss curriculum details.</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Contact Form Section */}
          <section className="lg:col-span-7 glass-card p-8 md:p-12 rounded-sm bg-white/5 border border-gray-800">
            <form className="space-y-8" onSubmit={handleFormSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold tracking-widest text-gray-400 uppercase">Full Name</label>
                  <div className="relative border border-gray-700 bg-gray-900 overflow-hidden group focus-within:border-neon-cyan focus-within:shadow-[0_0_8px_rgba(0,240,255,0.3)] transition-all">
                    <input className="w-full bg-transparent border-none focus:ring-0 px-4 py-3 text-white placeholder:text-gray-600 outline-none" placeholder="John Doe" required type="text" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold tracking-widest text-gray-400 uppercase">Email Address</label>
                  <div className="relative border border-gray-700 bg-gray-900 overflow-hidden group focus-within:border-neon-cyan focus-within:shadow-[0_0_8px_rgba(0,240,255,0.3)] transition-all">
                    <input className="w-full bg-transparent border-none focus:ring-0 px-4 py-3 text-white placeholder:text-gray-600 outline-none" placeholder="john@example.com" required type="email" />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold tracking-widest text-gray-400 uppercase">Inquiry Type</label>
                <div className="relative border border-gray-700 bg-gray-900 overflow-hidden group focus-within:border-neon-cyan focus-within:shadow-[0_0_8px_rgba(0,240,255,0.3)] transition-all">
                  <select className="w-full bg-transparent border-none focus:ring-0 px-4 py-3 text-white appearance-none outline-none">
                    <option className="bg-gray-900">Course Curriculum</option>
                    <option className="bg-gray-900">Enterprise Training</option>
                    <option className="bg-gray-900">Technical Support</option>
                    <option className="bg-gray-900">Billing & Pro Plan</option>
                  </select>
                  <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">expand_more</span>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold tracking-widest text-gray-400 uppercase">Message</label>
                <div className="relative border border-gray-700 bg-gray-900 overflow-hidden group focus-within:border-neon-cyan focus-within:shadow-[0_0_8px_rgba(0,240,255,0.3)] transition-all">
                  <textarea className="w-full bg-transparent border-none focus:ring-0 px-4 py-3 text-white placeholder:text-gray-600 resize-none outline-none" placeholder="Describe your technical inquiry..." required rows={5}></textarea>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4">
                <div className={`text-sm text-neon-cyan transition-opacity ${isSuccess ? 'opacity-100' : 'opacity-0'}`}>
                  Message transmitted successfully.
                </div>
                
                {isTransmitting ? (
                  <button disabled className="bg-gray-800 text-neon-cyan px-8 py-3 font-medium flex items-center gap-2 cursor-not-allowed">
                    <span className="material-symbols-outlined animate-spin">sync</span> Transmitting...
                  </button>
                ) : isSuccess ? (
                  <button disabled className="bg-gray-800 text-neon-cyan px-8 py-3 font-medium flex items-center gap-2 cursor-not-allowed border border-neon-cyan/20">
                    <span className="material-symbols-outlined">check_circle</span> Signal Sent
                  </button>
                ) : (
                  <button className="bg-neon-cyan text-black px-8 py-3 font-medium transition-all active:scale-95 flex items-center gap-2 group hover:brightness-110" type="submit">
                    Transmit Signal
                    <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">send</span>
                  </button>
                )}
              </div>
            </form>
          </section>

          {/* Support & Info Section */}
          <aside className="lg:col-span-5 space-y-8">
            {/* Support Channels */}
            <div className="glass-card p-8 rounded-sm space-y-6 bg-white/5 border border-gray-800">
              <h3 className="text-xs font-bold tracking-widest text-neon-cyan uppercase">Direct Channels</h3>
              
              <div className="space-y-4">
                {/* WhatsApp Integration */}
                <a className="flex items-center justify-between p-4 bg-gray-900 hover:bg-gray-800 transition-colors group cursor-pointer border border-transparent hover:border-gray-700">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 flex items-center justify-center bg-[#25D366]/10 text-[#25D366] rounded">
                      <span className="material-symbols-outlined">chat</span>
                    </div>
                    <div>
                      <p className="text-white font-medium">WhatsApp Support</p>
                      <p className="text-sm text-gray-400">Instant technical triage</p>
                    </div>
                  </div>
                  <span className="material-symbols-outlined text-gray-500 group-hover:text-neon-cyan">open_in_new</span>
                </a>
                
                {/* Live Chat Status */}
                <div className="flex items-center justify-between p-4 bg-gray-900 border border-transparent">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 flex items-center justify-center bg-neon-cyan/10 text-neon-cyan rounded">
                      <span className="material-symbols-outlined">support_agent</span>
                    </div>
                    <div>
                      <p className="text-white font-medium">Live Chat</p>
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 bg-neon-cyan rounded-full animate-pulse shadow-[0_0_8px_rgba(0,240,255,0.8)]"></span>
                        <p className="text-sm text-neon-cyan font-medium">Operators Online</p>
                      </div>
                    </div>
                  </div>
                  <button className="text-xs font-bold tracking-widest text-gray-400 hover:text-white transition-colors border border-gray-700 px-3 py-1 rounded hover:border-gray-500 uppercase">Start</button>
                </div>
                
                {/* Email Support */}
                <a className="flex items-center justify-between p-4 bg-gray-900 hover:bg-gray-800 transition-colors group cursor-pointer border border-transparent hover:border-gray-700" href="mailto:support@careercode.academy">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 flex items-center justify-center bg-electric-purple/10 text-electric-purple rounded">
                      <span className="material-symbols-outlined">mail</span>
                    </div>
                    <div>
                      <p className="text-white font-medium">Email Protocol</p>
                      <p className="text-sm text-gray-400">support@careercode.academy</p>
                    </div>
                  </div>
                  <span className="material-symbols-outlined text-gray-500 group-hover:text-neon-cyan">content_copy</span>
                </a>
              </div>
            </div>

            {/* Office & Social */}
            <div className="glass-card p-8 rounded-sm space-y-8 bg-white/5 border border-gray-800">
              <div>
                <h3 className="text-xs font-bold tracking-widest text-gray-400 uppercase mb-4">Base Operations</h3>
                <div className="flex gap-4">
                  <span className="material-symbols-outlined text-neon-cyan">location_on</span>
                  <div className="text-sm text-gray-400 leading-relaxed">
                    101 Innovation Way, Suite 500<br />
                    San Francisco, CA 94105<br />
                    United States
                  </div>
                </div>
                <div className="mt-4 h-32 w-full bg-gray-900 relative overflow-hidden rounded-sm group border border-gray-800">
                  <img alt="Map Location" className="w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform duration-700" src="/placeholder.png" />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent"></div>
                </div>
              </div>
              
              <div>
                <h3 className="text-xs font-bold tracking-widest text-gray-400 uppercase mb-4">Connect Sync</h3>
                <div className="flex gap-4">
                  <a className="w-12 h-12 flex items-center justify-center border border-gray-700 rounded text-gray-400 hover:text-neon-cyan hover:border-neon-cyan transition-all duration-300 bg-gray-900" href="#">
                    <span className="material-symbols-outlined">terminal</span>
                  </a>
                  <a className="w-12 h-12 flex items-center justify-center border border-gray-700 rounded text-gray-400 hover:text-neon-cyan hover:border-neon-cyan transition-all duration-300 bg-gray-900" href="#">
                    <span className="material-symbols-outlined">share</span>
                  </a>
                  <a className="w-12 h-12 flex items-center justify-center border border-gray-700 rounded text-gray-400 hover:text-neon-cyan hover:border-neon-cyan transition-all duration-300 bg-gray-900" href="#">
                    <span className="material-symbols-outlined">code</span>
                  </a>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
};
