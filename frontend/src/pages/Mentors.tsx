import { Link } from 'react-router-dom';

export const Mentors = () => {
  const mentors = [
    {
      name: "Alex Rivera",
      role: "Staff Engineer at Google",
      expertise: "Distributed Systems, Kubernetes, Kafka",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD9L_MDeyP_WzZnFfNyD5SzqKq_7mg0bHcZ6FcPAEWsi19JELE4EdWbodpyu14PlX_VAvVGICTQsLoYFPO5A_TTL3Y2Dxw_TpiyUAnPNgOWaI084y6fsks_XxjPLhBJN5EZWgTQHsTnL2uWgr0ptYbjg4h2f15R5iv0OORuoY-FDj3xaiHQQpdLJEgV1cmuL-f9dnJlaQuanW68LqLWLu9OORODgm9kDELCNoaKFdyYU1EZ1onBHg3S9MVQ4yKVa7e4b20ufLSJ6g"
    },
    {
      name: "Sarah Chen",
      role: "Head of AI @ Vercel",
      expertise: "Generative AI, Vector DBs, LangChain",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBMCej0nA2d3LTPT5NNh8weS1mx4qf-5AvFcxdqEwGsxv90rOaH_rT5G3nVG4oUWGfZZkNjNh3shAiwhvErP2rZ2TK9cDa68brGrVkSwoRhNqLpV1KTBfQf5su9mgDtQmvcc2mWZCcq241KxY1FFh1meeXfaDkOuANeC6SDRMI6xY_GMuuPNtZHtmWHOMp_tkyMuPNE6lZuIEFfc0N7Lsn_BKYO2my7CqQ443piP2XG7PUwisFE9H_MpitobOTYnUE9COm0Fu_CHA"
    },
    {
      name: "Jordan Smith",
      role: "Cloud Architect at AWS",
      expertise: "DevOps, Terraform, GitHub Actions",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDSw7s5wzgbr02GsTESoak_BODq4UeKXuoXj6DDtKmpCpe94Gm8z7U74ljDhkepmMJ3CszcVMe2bu3ZnxKqQ9zt41DWT8VPx8IevT7VdIA4uGV4ZdOn6CGEQfM4Jf0r6h-UPxfFrTklyMngWzT6QvfESpUWDF2SXHJUxbKE9aFpMu03TIc9GKQD0m6mFFto_xfmGaGsKrOHiS7Cks14WJe-9mv4CTI15qLmOzKyJgG4lyxY5rzDXDoF6UmCkVfwdZ3NL05onoXnnQ"
    }
  ];

  return (
    <main className="pt-32 pb-24 px-margin-mobile md:px-margin-desktop max-w-max-width mx-auto">
      <div className="text-center mb-20 relative">
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-96 bg-electric-purple/10 blur-[120px] rounded-full -z-10"></div>
        <div className="inline-block px-3 py-1 bg-surface-container-high border border-border-glass rounded-full mb-6">
          <span className="font-label-caps text-label-caps text-electric-purple uppercase tracking-widest">Elite Instructors</span>
        </div>
        <h1 className="font-headline-xl text-headline-xl mb-6 tracking-tighter">Learn from the <span className="text-electric-purple">best in the industry</span>.</h1>
        <p className="font-body-md text-body-md text-on-surface-variant max-w-xl mx-auto">Our mentors aren't just teachers; they are active engineering leaders at top tech companies. Get guidance from the people building the future.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
        {mentors.map((mentor, index) => (
          <div key={index} className="glass-card bg-surface-dim/70 backdrop-blur-3xl border border-border-glass p-6 rounded-xl hover:border-electric-purple/50 transition-all duration-300">
            <div className="h-64 w-full mb-6 rounded-lg overflow-hidden">
              <img src={mentor.image} alt={mentor.name} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" />
            </div>
            <h3 className="font-headline-lg-mobile text-headline-lg-mobile text-white mb-1">{mentor.name}</h3>
            <p className="font-label-caps text-label-caps text-neon-cyan mb-4">{mentor.role}</p>
            <div className="mb-6">
              <span className="text-on-surface-variant text-[10px] font-label-caps uppercase tracking-widest block mb-2">Expertise</span>
              <p className="font-body-sm text-body-sm text-on-surface">{mentor.expertise}</p>
            </div>
            <Link to="/courses" className="block text-center w-full py-3 border border-border-glass hover:bg-electric-purple hover:text-white transition-colors font-body-md font-medium rounded-sm">View Courses</Link>
          </div>
        ))}
      </div>

      <section className="mt-32 glass-card bg-surface-dim/70 backdrop-blur-3xl border border-border-glass rounded-xl p-12 overflow-hidden relative text-center">
        <h2 className="font-headline-lg text-headline-lg mb-6">Become a Mentor</h2>
        <p className="font-body-md text-body-md text-on-surface-variant mb-8 max-w-2xl mx-auto">Are you a senior engineer looking to give back to the community? Join our elite network of mentors and help shape the next generation of tech talent.</p>
        <a className="inline-block bg-white text-black px-10 py-4 rounded-sm font-label-caps text-label-caps font-bold transition-all hover:bg-white/80" href="mailto:mentors@careercode.com">Apply Now</a>
      </section>
    </main>
  );
};
