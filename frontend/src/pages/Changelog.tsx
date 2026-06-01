import React from 'react';

export const Changelog = () => {
  const updates = [
    {
      version: "v2.4.0",
      date: "October 15, 2024",
      title: "Quantum Computing Foundations",
      type: "New Course",
      description: "We've just launched our most ambitious course yet: Quantum Computing Foundations. Dive deep into qubits, superposition, and quantum algorithms."
    },
    {
      version: "v2.3.5",
      date: "September 28, 2024",
      title: "Enhanced Mentorship Dashboard",
      type: "Feature",
      description: "Mentors can now schedule 1-on-1 sessions directly through the platform. Students can sync these sessions with their Google Calendar or Outlook."
    },
    {
      version: "v2.3.0",
      date: "September 10, 2024",
      title: "Interactive Code Editor 2.0",
      type: "Improvement",
      description: "The in-browser code editor now supports real-time collaboration. Pair program with your mentor or peers without leaving the platform."
    },
    {
      version: "v2.2.1",
      date: "August 22, 2024",
      title: "Performance Optimizations",
      type: "Fix",
      description: "Reduced video loading times by 40% globally. Fixed an issue where the course progress bar would occasionally fail to update."
    }
  ];

  return (
    <main className="pt-32 pb-24 px-margin-mobile md:px-margin-desktop max-w-2xl mx-auto">
      <div className="mb-20 relative">
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-96 bg-neon-cyan/5 blur-[120px] rounded-full -z-10"></div>
        <h1 className="font-headline-xl text-headline-xl mb-4 tracking-tighter">Changelog</h1>
        <p className="font-body-md text-body-md text-on-surface-variant">Stay up to date with the latest features, courses, and improvements to CareerCode Academy.</p>
      </div>

      <div className="space-y-16">
        {updates.map((update, index) => (
          <div key={index} className="relative pl-8 md:pl-0">
            {/* Timeline Line (Mobile) */}
            <div className="md:hidden absolute left-0 top-2 bottom-[-4rem] w-px bg-border-glass"></div>
            
            <div className="flex flex-col md:flex-row gap-6 md:gap-12">
              {/* Date Column */}
              <div className="md:w-1/4 shrink-0 relative pt-1">
                {/* Timeline Dot */}
                <div className="absolute left-[-37px] md:left-auto md:-right-6 top-2.5 w-3 h-3 rounded-full bg-neon-cyan ring-4 ring-deep-charcoal z-10"></div>
                {/* Timeline Line (Desktop) */}
                <div className="hidden md:block absolute -right-[18px] top-2 bottom-[-4rem] w-px bg-border-glass"></div>

                <span className="text-on-surface-variant font-label-caps text-[12px] uppercase tracking-widest">{update.date}</span>
              </div>
              
              {/* Content Column */}
              <div className="md:w-3/4 pb-8 border-b border-border-glass last:border-0">
                <div className="flex items-center gap-3 mb-3">
                  <span className="font-code-md text-code-md text-white bg-white/10 px-2 py-0.5 rounded">{update.version}</span>
                  <span className={`font-label-caps text-[10px] uppercase tracking-widest px-2 py-0.5 rounded border ${
                    update.type === 'New Course' ? 'border-electric-purple text-electric-purple' :
                    update.type === 'Feature' ? 'border-neon-cyan text-neon-cyan' :
                    update.type === 'Fix' ? 'border-error text-error' :
                    'border-data-yellow text-data-yellow'
                  }`}>
                    {update.type}
                  </span>
                </div>
                <h2 className="font-headline-lg-mobile text-headline-lg-mobile text-white mb-4">{update.title}</h2>
                <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">{update.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
};
