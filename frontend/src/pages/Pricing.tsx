import { Link } from 'react-router-dom';

export const Pricing = () => {
  return (
    <main className="pt-32 pb-24 px-margin-mobile md:px-margin-desktop max-w-max-width mx-auto">
      {/* Hero Section */}
      <div className="text-center mb-20 relative">
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-96 bg-neon-cyan/10 blur-[120px] rounded-full -z-10"></div>
        <div className="inline-block px-3 py-1 bg-surface-container-high border border-border-glass rounded-full mb-6">
          <span className="font-label-caps text-label-caps text-neon-cyan uppercase tracking-widest">Elevate your craft</span>
        </div>
        <h1 className="font-headline-xl text-headline-xl mb-6 tracking-tighter">Precision pricing for <br className="hidden md:block"/> Elite Engineers.</h1>
        <p className="font-body-md text-body-md text-on-surface-variant max-w-xl mx-auto">Choose the tier that matches your career velocity. From solo learning to enterprise-level workforce transformation.</p>
      </div>

      {/* Pricing Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
        {/* Basic Tier */}
        <div className="glass-card bg-surface-dim/70 backdrop-blur-3xl border border-border-glass p-8 rounded-lg flex flex-col h-full hover:border-white/20 transition-all duration-300">
          <div className="mb-8">
            <h3 className="font-headline-lg text-headline-lg mb-2">Basic</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">For curious explorers.</p>
          </div>
          <div className="mb-8">
            <span className="font-headline-xl text-headline-xl">$0</span>
            <span className="text-on-surface-variant">/forever</span>
          </div>
          <ul className="space-y-4 mb-10 flex-grow">
            <li className="flex items-start gap-3 text-on-surface-variant">
              <span className="material-symbols-outlined text-neon-cyan text-sm mt-1">check_circle</span>
              <span className="font-body-sm">Access to starter modules</span>
            </li>
            <li className="flex items-start gap-3 text-on-surface-variant">
              <span className="material-symbols-outlined text-neon-cyan text-sm mt-1">check_circle</span>
              <span className="font-body-sm">Community forum access</span>
            </li>
            <li className="flex items-start gap-3 text-on-surface-variant">
              <span className="material-symbols-outlined text-neon-cyan text-sm mt-1">check_circle</span>
              <span className="font-body-sm">Basic coding challenges</span>
            </li>
          </ul>
          <Link to="/signup" className="block text-center w-full py-3 border border-border-glass text-on-surface hover:bg-white/5 transition-colors font-body-md font-medium rounded-sm">Start Learning</Link>
        </div>

        {/* Pro Tier (Highlighted) */}
        <div className="relative glass-card bg-surface-dim/70 backdrop-blur-3xl p-8 rounded-lg border-neon-cyan ring-1 ring-neon-cyan/50 glow-cyan shadow-[0_0_20px_rgba(0,240,255,0.15)] flex flex-col h-full transform scale-105 z-10">
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-neon-cyan text-on-primary font-label-caps text-[10px] px-3 py-1 rounded-full uppercase tracking-widest font-bold">Most Popular</div>
          <div className="mb-8">
            <h3 className="font-headline-lg text-headline-lg mb-2">Pro</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">For career accelerators.</p>
          </div>
          <div className="mb-8">
            <span className="font-headline-xl text-headline-xl text-neon-cyan">$49</span>
            <span className="text-on-surface-variant">/month</span>
          </div>
          <ul className="space-y-4 mb-10 flex-grow">
            <li className="flex items-start gap-3">
              <span className="material-symbols-outlined text-neon-cyan text-sm mt-1">verified</span>
              <span className="font-body-sm">Certificate of Completion</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="material-symbols-outlined text-neon-cyan text-sm mt-1">verified</span>
              <span className="font-body-sm">1-on-1 Mentorship Sessions</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="material-symbols-outlined text-neon-cyan text-sm mt-1">verified</span>
              <span className="font-body-sm">Advanced Project Reviews</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="material-symbols-outlined text-neon-cyan text-sm mt-1">verified</span>
              <span className="font-body-sm">Priority Job Referrals</span>
            </li>
          </ul>
          <Link to="/signup" className="block text-center w-full py-3 bg-neon-cyan text-on-primary font-body-md font-bold rounded-sm shadow-[0_0_15px_rgba(0,240,255,0.4)] hover:opacity-90 transition-all">Go Pro Now</Link>
        </div>

        {/* Enterprise Tier */}
        <div className="glass-card bg-surface-dim/70 backdrop-blur-3xl border border-border-glass p-8 rounded-lg flex flex-col h-full hover:border-white/20 transition-all duration-300">
          <div className="mb-8">
            <h3 className="font-headline-lg text-headline-lg mb-2">Enterprise</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">For high-performance teams.</p>
          </div>
          <div className="mb-8">
            <span className="font-headline-xl text-headline-xl">$999</span>
            <span className="text-on-surface-variant">/year</span>
          </div>
          <ul className="space-y-4 mb-10 flex-grow">
            <li className="flex items-start gap-3 text-on-surface-variant">
              <span className="material-symbols-outlined text-neon-cyan text-sm mt-1">group</span>
              <span className="font-body-sm">Team Dashboard & Analytics</span>
            </li>
            <li className="flex items-start gap-3 text-on-surface-variant">
              <span className="material-symbols-outlined text-neon-cyan text-sm mt-1">group</span>
              <span className="font-body-sm">Custom Curriculum Paths</span>
            </li>
            <li className="flex items-start gap-3 text-on-surface-variant">
              <span className="material-symbols-outlined text-neon-cyan text-sm mt-1">group</span>
              <span className="font-body-sm">Job Placement Support</span>
            </li>
            <li className="flex items-start gap-3 text-on-surface-variant">
              <span className="material-symbols-outlined text-neon-cyan text-sm mt-1">group</span>
              <span className="font-body-sm">Dedicated Success Manager</span>
            </li>
          </ul>
          <a href="mailto:sales@careercode.com" className="block text-center w-full py-3 border border-border-glass text-on-surface hover:bg-white/5 transition-colors font-body-md font-medium rounded-sm">Contact Sales</a>
        </div>
      </div>

      {/* Trust Section */}
      <div className="mt-32 pt-16 border-t border-border-glass flex flex-col items-center">
        <h4 className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-[0.2em] mb-12">Secured Payments by Industry Leaders</h4>
        <div className="flex flex-wrap justify-center items-center gap-12 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-500">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center">
              <span className="material-symbols-outlined text-white">account_balance_wallet</span>
            </div>
            <span className="font-headline-lg-mobile text-white font-bold tracking-tight">Flutterwave</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center">
              <span className="material-symbols-outlined text-white">payments</span>
            </div>
            <span className="font-headline-lg-mobile text-white font-bold tracking-tight">Paystack</span>
          </div>
        </div>
      </div>

      {/* FAQ CTA Section */}
      <section className="mt-32 glass-card bg-surface-dim/70 backdrop-blur-3xl border border-border-glass rounded-xl p-12 overflow-hidden relative">
        <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-electric-purple/10 blur-[100px] rounded-full"></div>
        <div className="max-w-2xl">
          <h2 className="font-headline-lg text-headline-lg mb-6">Need a custom plan?</h2>
          <p className="font-body-md text-body-md text-on-surface-variant mb-8">We offer tailored solutions for universities, non-profits, and large-scale engineering departments. Let's build a program that scales with your ambition.</p>
          <div className="flex flex-wrap gap-4">
            <a className="inline-flex items-center gap-2 text-neon-cyan font-body-md font-medium group" href="mailto:advisor@careercode.com">
              Talk to an advisor
              <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
};
