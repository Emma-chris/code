import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

export const LandingPage = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    // 1. Cursor Following Effect
    const hero = heroRef.current;
    const handleMouseMove = (e: MouseEvent) => {
      if (hero) {
        const rect = hero.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        hero.style.setProperty('--mouse-x', `${x}px`);
        hero.style.setProperty('--mouse-y', `${y}px`);
      }
    };
    if (hero) {
      hero.addEventListener('mousemove', handleMouseMove);
    }

    // 2. Intersection Observer for Reveals
    const animateValue = (obj: Element, start: number, end: number, duration: number, suffix = '') => {
      let startTimestamp: number | null = null;
      const step = (timestamp: number) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const current = Math.floor(progress * (end - start) + start);
        obj.innerHTML = current + suffix;
        if (progress < 1) {
          window.requestAnimationFrame(step);
        }
      };
      window.requestAnimationFrame(step);
    };

    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          
          // Animate stats if they exist inside the revealed container
          const stats = entry.target.querySelectorAll('[id^="stat-"]');
          stats.forEach(stat => {
            if (!stat.classList.contains('counted')) {
              const val = parseInt(stat.getAttribute('data-val') || '0', 10);
              const suffix = stat.getAttribute('data-suffix') || '';
              animateValue(stat, 0, val, 2000, suffix);
              stat.classList.add('counted');
            }
          });

          // Add staggered delay for children if it's a staggered container
          if (entry.target.classList.contains('stagger-reveal')) {
            const children = entry.target.children;
            Array.from(children).forEach((child: Element, index) => {
              (child as HTMLElement).style.transitionDelay = `${index * 100}ms`;
              child.classList.add('active');
            });
          }
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

    // 5. Ambient Particles
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      
      class Particle {
        x: number = 0;
        y: number = 0;
        size: number = 0;
        speedX: number = 0;
        speedY: number = 0;
        opacity: number = 0;

        constructor() {
          this.reset();
        }
        reset() {
          if (!canvas) return;
          this.x = Math.random() * canvas.width;
          this.y = Math.random() * canvas.height;
          this.size = Math.random() * 2 + 1;
          this.speedX = (Math.random() - 0.5) * 0.5;
          this.speedY = (Math.random() - 0.5) * 0.5;
          this.opacity = Math.random() * 0.5;
        }
        update() {
          if (!canvas) return;
          this.x += this.speedX;
          this.y += this.speedY;
          if (this.x > canvas.width || this.x < 0 || this.y > canvas.height || this.y < 0) {
            this.reset();
          }
        }
        draw() {
          if (!ctx) return;
          ctx.fillStyle = `rgba(0, 240, 255, ${this.opacity})`;
          ctx.beginPath();
          ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      let particles: Particle[] = [];
      let animationFrameId: number;

      const resize = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      };

      window.addEventListener('resize', resize);
      resize();

      const initParticles = () => {
        particles = [];
        for (let i = 0; i < 50; i++) {
          particles.push(new Particle());
        }
      };

      const animateParticles = () => {
        if (!ctx || !canvas) return;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
          p.update();
          p.draw();
        });
        animationFrameId = requestAnimationFrame(animateParticles);
      };

      initParticles();
      animateParticles();

      return () => {
        if (hero) hero.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('resize', resize);
        cancelAnimationFrame(animationFrameId);
        revealObserver.disconnect();
      };
    }
  }, []);

  return (
    <div className="font-body-md text-body-md overflow-x-hidden landing-page-wrapper">
      <style>{`
        .landing-page-wrapper {
            background-color: #0A0A0B;
            background-image: linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px), 
                              linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
            background-size: 64px 64px;
            color: #e5e2e3;
        }

        .glass-panel {
            background: rgba(22, 22, 24, 0.7);
            backdrop-filter: blur(20px);
            border: 1px solid rgba(255, 255, 255, 0.08);
            transition: all 0.3s ease;
        }

        .glass-panel:hover {
            transform: scale(1.02);
            border-color: rgba(0, 240, 255, 0.3);
            box-shadow: 0 0 30px rgba(0, 240, 255, 0.1);
        }

        .neon-glow {
            box-shadow: 0 0 15px rgba(0, 240, 255, 0.3);
        }

        @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-20px); }
        }

        .animate-float {
            animation: float 6s ease-in-out infinite;
        }

        .text-gradient {
            background: linear-gradient(135deg, #dbfcff 0%, #00F0FF 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
        }

        .magnetic-glow {
            position: absolute;
            width: 100%;
            height: 100%;
            pointer-events: none;
            background: radial-gradient(
                600px circle at var(--mouse-x, 50%) var(--mouse-y, 50%),
                rgba(0, 240, 255, 0.1),
                transparent 40%
            );
            z-index: 1;
        }

        .reveal {
            opacity: 0;
            transform: translateY(30px);
            transition: opacity 0.8s ease-out, transform 0.8s ease-out;
        }

        .reveal.active {
            opacity: 1;
            transform: translateY(0);
        }

        #particle-canvas {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: 0;
        }

        section {
            position: relative;
            z-index: 2;
        }
      `}</style>
      <canvas id="particle-canvas" ref={canvasRef}></canvas>
      
      {/* Top Navigation Bar */}
      <header className="fixed top-0 w-full z-50 bg-surface-dim/70 backdrop-blur-xl border-b border-border-glass">
        <div className="flex items-center justify-between px-margin-desktop h-16 w-full max-w-max-width mx-auto">
          <div className="flex items-center gap-2">
            <img src="/logo.png" alt="CareerCode Logo" className="w-8 h-8 object-contain" />
            <span className="font-headline-lg-mobile text-headline-lg-mobile font-bold tracking-tighter">CareerCode</span>
          </div>
          <nav className="hidden md:flex items-center gap-8 font-label-caps text-label-caps uppercase tracking-wider">
            <Link className="text-neon-cyan border-b-2 border-neon-cyan py-5" to="/courses">Curriculum</Link>
            <Link className="text-on-surface-variant hover:text-on-surface transition-colors py-5" to="/mentors">Mentors</Link>
            <Link className="text-on-surface-variant hover:text-on-surface transition-colors py-5" to="/pricing">Pricing</Link>
            <Link className="text-on-surface-variant hover:text-on-surface transition-colors py-5" to="/changelog">Changelog</Link>
          </nav>
          <div className="flex items-center gap-6">
            <button className="text-on-surface-variant hover:text-on-surface transition-colors">
              <span className="material-symbols-outlined text-xl">search</span>
            </button>
            <Link to="/signup" className="bg-neon-cyan text-on-primary font-bold px-6 py-2 rounded-sm hover:brightness-110 transition-all font-label-caps text-label-caps tracking-wider">Go Pro</Link>
          </div>
        </div>
      </header>
      
      <main className="pt-16">
        {/* Hero Section */}
        <section ref={heroRef} className="relative min-h-[90vh] flex flex-col items-center justify-center px-margin-mobile md:px-margin-desktop overflow-hidden" id="hero">
          <div className="magnetic-glow"></div>
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-neon-cyan/10 blur-[120px] rounded-full pointer-events-none"></div>
          <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-electric-purple/10 blur-[100px] rounded-full pointer-events-none"></div>
          <div className="text-center z-10 max-w-4xl reveal">
            <div className="inline-flex items-center gap-2 px-3 py-1 glass-panel rounded-full mb-8 border-neon-cyan/20">
              <span className="w-2 h-2 rounded-full bg-neon-cyan animate-pulse"></span>
              <span className="font-label-caps text-label-caps text-neon-cyan uppercase">Now Enrolling for AI Winter 2024</span>
            </div>
            <h1 className="font-headline-xl text-headline-xl md:text-[80px] md:leading-[1] mb-6 tracking-tight font-extrabold text-gradient">
              Become a Job-Ready<br/>Developer.
            </h1>
            <p className="text-on-surface-variant text-xl md:text-2xl mb-12 max-w-2xl mx-auto">
              Master modern engineering through project-based learning. Go from "hello world" to hiring with our expert-led curriculum.
            </p>
            <div className="flex flex-col md:flex-row items-center justify-center gap-4">
              <button className="w-full md:w-auto px-8 py-4 bg-neon-cyan text-on-primary font-bold rounded-xl text-lg hover:brightness-110 transition-all shadow-[0_0_20px_rgba(0,240,255,0.2)]">
                Explore Curriculum
              </button>
              <button className="w-full md:w-auto px-8 py-4 glass-panel text-on-surface font-bold rounded-xl text-lg hover:bg-white/5 transition-all">
                View Pricing
              </button>
            </div>
          </div>
          {/* Dashboard Preview */}
          <div className="mt-20 w-full max-w-5xl mx-auto glass-panel rounded-t-2xl p-2 border-b-0 animate-float reveal">
            <div className="bg-deep-charcoal rounded-t-xl overflow-hidden aspect-video relative group">
              <img alt="Dashboard Interface" className="w-full h-full object-cover opacity-60 grayscale hover:grayscale-0 transition-all duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCoJg1ALqzb_Uuf1IoIJffd2zf1PvXLqDDRA3jFf2MrQWbptBHr4LcCkX-7JXi1RijsytZB9MUU1THeYckzWBOVUJvjAeKO2ap7TnJoqT1sBPe0qbxl1v7FzzpHCyKH-1VLRogXy4Q33MCv9CmldxbhGFdmcHBF_Rvo9A1jeiOEJQreJ6GV1szFnx8Gc5RFyeulMjqsLsCIPZ_ZjLLlKSb4SgCpSGMtZUGbkczJ187wllBAy90eMOWho1Y1SPhSWMIBhEEyNWGoZQ" />
              <div className="absolute inset-0 bg-gradient-to-t from-deep-charcoal via-transparent to-transparent"></div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <div className="w-20 h-20 glass-panel rounded-full flex items-center justify-center text-neon-cyan cursor-pointer group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>play_arrow</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Counter Section */}
        <section className="py-24 border-y border-border-glass bg-surface-container-lowest/50 reveal">
          <div className="max-w-max-width mx-auto px-margin-desktop">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="font-headline-xl text-headline-xl text-neon-cyan mb-2" data-suffix="k+" data-val="10" id="stat-1">0k+</div>
                <div className="font-label-caps text-label-caps text-on-surface-variant uppercase">Global Students</div>
              </div>
              <div className="text-center">
                <div className="font-headline-xl text-headline-xl text-neon-cyan mb-2" data-suffix="%" data-val="95" id="stat-2">0%</div>
                <div className="font-label-caps text-label-caps text-on-surface-variant uppercase">Placement Rate</div>
              </div>
              <div className="text-center">
                <div className="font-headline-xl text-headline-xl text-neon-cyan mb-2" data-suffix="+" data-val="500" id="stat-3">0+</div>
                <div className="font-label-caps text-label-caps text-on-surface-variant uppercase">Partner Companies</div>
              </div>
              <div className="text-center">
                <div className="font-headline-xl text-headline-xl text-neon-cyan mb-2" data-suffix="k" data-val="85" id="stat-4">0k</div>
                <div className="font-label-caps text-label-caps text-on-surface-variant uppercase">Avg. Grad Salary</div>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Courses (Bento Grid) */}
        <section className="py-32 px-margin-mobile md:px-margin-desktop">
          <div className="max-w-max-width mx-auto">
            <div className="flex justify-between items-end mb-16 reveal">
              <div>
                <h2 className="font-headline-lg text-headline-lg mb-4">Elite Learning Paths</h2>
                <p className="text-on-surface-variant max-w-lg">Engineered curricula designed by FAANG engineers to take you from fundamentals to advanced systems architecture.</p>
              </div>
              <button className="hidden md:block text-neon-cyan font-bold border-b border-neon-cyan/50 hover:border-neon-cyan transition-all">View All 24 Courses</button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              {/* Featured Large Course */}
              <div className="md:col-span-8 glass-panel rounded-2xl overflow-hidden group reveal">
                <div className="relative h-64 md:h-80">
                  <img className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" alt="Macro close-up of a circuit board" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBbuoHa5F_JsB3XqqWTAW1lgIOivhiRjfYDWvd1O3CIPSdMpvRvudPqVb5FSdOaKeD32QBcE7UzLFOyzoAY4vdEHJrtz5y0DQQ8v2_fqwcC5D764A1hVBp47XluelMTf3sPpXlS0iRj5y_f7q9uoZtjBbQboV6TkSFLywgyXsOAfXiqgUjZ1wMvw_gMm0HGHxAI28w66n4KbBjuy2hYUo2Xl9FQqj88DzrNQMIYhKcaegNyDf1_1K9UsLNBsbxlNt-wk9apUNN8xQ" />
                  <div className="absolute inset-0 bg-gradient-to-t from-deep-charcoal to-transparent"></div>
                  <div className="absolute top-4 left-4 bg-neon-cyan text-on-primary font-code-md text-code-md px-3 py-1 rounded">MOST POPULAR</div>
                </div>
                <div className="p-8">
                  <div className="flex items-center gap-4 mb-4">
                    <span className="text-on-surface-variant font-code-md text-code-md">40 Hours Content</span>
                    <span className="w-1 h-1 rounded-full bg-on-surface-variant"></span>
                    <span className="text-on-surface-variant font-code-md text-code-md">Certificate Included</span>
                  </div>
                  <h3 className="font-headline-lg text-headline-lg mb-4">Mastering React &amp; Modern Frontend Architecture</h3>
                  <p className="text-on-surface-variant mb-8 max-w-xl">Deep dive into Concurrent Mode, Server Components, and advanced performance patterns used in production at Scale.</p>
                  <button className="bg-surface-container-highest hover:bg-neon-cyan hover:text-on-primary transition-all px-6 py-3 rounded-lg font-bold">Enroll in Path</button>
                </div>
              </div>
              {/* Side Course 1 */}
              <div className="md:col-span-4 glass-panel rounded-2xl p-6 group reveal">
                <div className="bg-surface-dim rounded-xl h-40 mb-6 overflow-hidden">
                  <img className="w-full h-full object-cover opacity-40 group-hover:opacity-100 transition-opacity" alt="Developer workstation" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBTfmFiqJd92GLcWiAjc6uRIHDA4mjebaR5RSsWJQAE52vuYuxmgfPOycAiQzovEYgb9RnK0LHtSdHRpFYmhqlfa02kpyIend1iMCKp8O2sSVSe5QVDYDuUarwch3tMYGMNuukEDkInZWU14YAG0aQUV7pRxW_clGeQQUg5kU0HIq4U78Cut7woxNQ_HRyzhAT6etvlJMnA51hN2QXBDrW0LnRF6SfUVP-BuPE_8JO_vdGCW9wku9i_TkoWqPdiYQTuzIfPzkjpbw" />
                </div>
                <h4 className="font-headline-lg-mobile text-headline-lg-mobile mb-2">Node.js Performance Tuning</h4>
                <p className="text-on-surface-variant text-body-sm mb-6">Learn event-loop optimization, worker threads, and scalable microservices architecture.</p>
                <div className="flex items-center justify-between">
                  <span className="text-neon-cyan font-bold">$199</span>
                  <span className="material-symbols-outlined text-on-surface-variant group-hover:translate-x-2 transition-transform">arrow_forward</span>
                </div>
              </div>
              {/* Side Course 2 */}
              <div className="md:col-span-4 glass-panel rounded-2xl p-6 group reveal">
                <div className="bg-surface-dim rounded-xl h-40 mb-6 overflow-hidden">
                  <img className="w-full h-full object-cover opacity-40 group-hover:opacity-100 transition-opacity" alt="Neural network rendering" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBu487SK3zMXDWdGBiFEp2TOL5yK7spmDIg09Z-cCIpAJJwF16dPHPExHZ0v1FqJ5tKSLES7IqcNo3zrTFXuldwx8WuJ4Zb2oWkwituuk_qmvfrZGID8LvNGfAmtI9Q0dvOHGtRbMa7dDQpglrWYQGH0pbPc4Tosc5bnvGJW5AKzu-qGXNlNifFFtzTdtzqqgjYEI2lD6n8lP-AQEWHPUu_jSBSjD9D8-kDr4Q4e6F51jILYOy2Rw9JQw4lajYpucDQZn2q-OZMSw" />
                </div>
                <h4 className="font-headline-lg-mobile text-headline-lg-mobile mb-2">AI Engineering &amp; LLMs</h4>
                <p className="text-on-surface-variant text-body-sm mb-6">Build production-grade AI agents using LangChain, OpenAI, and Vector Databases.</p>
                <div className="flex items-center justify-between">
                  <span className="text-electric-purple font-bold">PRO ONLY</span>
                  <span className="material-symbols-outlined text-on-surface-variant group-hover:translate-x-2 transition-transform">arrow_forward</span>
                </div>
              </div>
              {/* Mini CTA Course */}
              <div className="md:col-span-8 bg-gradient-to-r from-neon-cyan/10 to-electric-purple/10 border border-neon-cyan/20 rounded-2xl p-8 flex flex-col justify-center reveal">
                <h3 className="font-headline-lg text-headline-lg mb-2">Unlimited Access with Plus</h3>
                <p className="text-on-surface-variant mb-6">Get all 24+ courses, private Discord access, and weekly live office hours for one monthly price.</p>
                <button className="w-fit bg-white text-on-surface-lowest px-8 py-3 rounded-lg font-bold hover:bg-neon-cyan transition-colors">Start 7-Day Trial</button>
              </div>
            </div>
          </div>
        </section>

        {/* Partner Logos */}
        <section className="py-16 border-t border-border-glass overflow-hidden reveal">
          <div className="max-w-max-width mx-auto px-margin-desktop text-center">
            <p className="font-label-caps text-label-caps text-on-surface-variant mb-10 uppercase tracking-[0.2em]">Our Graduates Work At</p>
            <div className="flex flex-wrap justify-center items-center gap-12 opacity-50 grayscale hover:grayscale-0 transition-all duration-700">
              <span className="font-headline-lg text-on-surface italic">Zeelin</span>
              <span className="font-headline-lg font-bold">META</span>
              <span className="font-headline-lg tracking-tighter">stripe</span>
              <span className="font-headline-lg font-extrabold text-neon-cyan">Vercel</span>
              <span className="font-headline-lg font-light">OpenAI</span>
            </div>
          </div>
        </section>

        {/* Student Success Stories */}
        <section className="py-32 bg-surface-container-lowest/30">
          <div className="max-w-max-width mx-auto px-margin-mobile md:px-margin-desktop">
            <div className="text-center mb-20 reveal">
              <h2 className="font-headline-lg text-headline-lg mb-4">From Zero to Engineer</h2>
              <p className="text-on-surface-variant max-w-xl mx-auto">Don't just take our word for it. Hear from the developers who changed their lives through CareerCode Academy.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Testimonial 1 */}
              <div className="glass-panel p-8 rounded-2xl relative reveal">
                <span className="material-symbols-outlined text-neon-cyan/20 absolute top-4 right-8 text-6xl">format_quote</span>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 rounded-full border-2 border-neon-cyan p-0.5">
                    <img alt="Student Avatar" className="w-full h-full object-cover rounded-full" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBstIPajjl8KM5GbjR6tgNr0Ah3DmePeKlDtNuzO8QorwNNMY-2cqQEQUnG4tjM4VvekGn5FuzC-rBHf_DLZSLRLdYTJVqcJ6_Z29bKoGbW3wdw7gUNcIYyOhJnhRAWm3JU5CC_noAlHg8aMgLVmLIOJZBVyaXY4cFMpogIqN-QpOlanjQ_1IZTnbgYxkTjYtewfuUGJBPUUfBik5fm4gBrlJTGYdVAB3BawpT79csGnFFubDK49BKUPEP35_h8YPnSrqDwNRiurw" />
                  </div>
                  <div>
                    <div className="font-bold text-on-surface">Alex Rivera</div>
                    <div className="text-body-sm text-on-surface-variant">Backend Engineer @ Stripe</div>
                  </div>
                </div>
                <p className="italic text-on-surface-variant leading-relaxed">
                  "The project-based approach at CareerCode was the turning point for my career. Building real-world microservices gave me the confidence to ace my interview at Stripe. The mentor support is unmatched."
                </p>
              </div>
              {/* Testimonial 2 */}
              <div className="glass-panel p-8 rounded-2xl relative reveal">
                <span className="material-symbols-outlined text-electric-purple/20 absolute top-4 right-8 text-6xl">format_quote</span>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 rounded-full border-2 border-electric-purple p-0.5">
                    <img alt="Student Avatar" className="w-full h-full object-cover rounded-full" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCooUvZoMZDom7m93KyrhQAxm30M5Mbh65Qv46T8MkjCtCPPOcG_60oHQF9650DNIUlnvWxu2j2Gx1K-GfVQVoEQ1Bm8rBWiYFAVc8eQlJKwFJOpy4w9OHRlYsjTOpGRASuxpTZ3NZfsJv25N42X3TCr0O9pg8dlgRvVKati7x184WPOCgIK2miTTTfMHh1RPSKSfzNHFlR3WpRuRMULgszerifu1HyL_n8nXSOKhog6j6EkFFaN4bTDGMqOxq79dI9R-nf6QKzUQ" />
                  </div>
                  <div>
                    <div className="font-bold text-on-surface">Sarah Chen</div>
                    <div className="text-body-sm text-on-surface-variant">Frontend Lead @ Vercel</div>
                  </div>
                </div>
                <p className="italic text-on-surface-variant leading-relaxed">
                  "CareerCode doesn't just teach you how to code; it teaches you how to think like an engineer. The AI Engineering course was exactly what I needed to transition into my lead role."
                </p>
              </div>
              {/* Testimonial 3 */}
              <div className="glass-panel p-8 rounded-2xl relative reveal">
                <span className="material-symbols-outlined text-neon-cyan/20 absolute top-4 right-8 text-6xl">format_quote</span>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 rounded-full border-2 border-neon-cyan p-0.5">
                    <img alt="Student Avatar" className="w-full h-full object-cover rounded-full" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDiC6g3MUmtbC99Q9Z9ejjSB0lRjF2KibTFbcD4Fv8V0Zdbf8Ly0b18ltxA1b27v7D7aYpEbmKu_u_yCqaH96jLv8dOYLt0J3K_VsxinJqbgF7l9xJIz6Dxda3_f84iw9vRHI83uXg-5McxZvMAFbSB8jcCzINs4CCLaL7bjofyq1VFArodR376YwRyuJbtCFxmyolKiG0ogoS9Phzw6WJz_jc-US4xXy3pfMaKjHBtW5reO9lD8vIhLTut86vAEXq7bfEK5mPjYw" />
                  </div>
                  <div>
                    <div className="font-bold text-on-surface">Marcus Thorne</div>
                    <div className="text-body-sm text-on-surface-variant">Fullstack Dev @ Meta</div>
                  </div>
                </div>
                <p className="italic text-on-surface-variant leading-relaxed">
                  "The curriculum is always up to date. While other schools were still teaching outdated libraries, I was learning Next.js and Server Actions here. It's the best investment I've ever made."
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-32 px-margin-mobile relative overflow-hidden reveal">
          <div className="absolute inset-0 bg-neon-cyan/5 -z-10"></div>
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-headline-xl text-headline-xl mb-6">Ready to Ship?</h2>
            <p className="text-on-surface-variant text-xl mb-12">Join 10,000+ developers building the future. Start your journey today with our free foundations course.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/signup" className="px-12 py-5 bg-neon-cyan text-on-primary font-bold rounded-xl text-xl hover:scale-105 transition-transform">Get Started Free</Link>
              <button className="px-12 py-5 glass-panel text-on-surface font-bold rounded-xl text-xl hover:bg-white/10 transition-colors">Talk to a Mentor</button>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-surface-dim pt-20 pb-10 border-t border-border-glass">
        <div className="max-w-max-width mx-auto px-margin-desktop">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center gap-2 mb-6">
                <img alt="CareerCode Logo" className="h-8 w-8 object-contain" src="/logo.png" />
                <span className="font-headline-lg-mobile text-headline-lg-mobile font-bold text-on-surface tracking-tighter">CareerCode</span>
              </div>
              <p className="text-on-surface-variant text-body-sm mb-6">
                  The premier technical academy for high-performance developers and technical leaders.
              </p>
              <div className="flex gap-4">
                <a className="w-10 h-10 glass-panel rounded-full flex items-center justify-center hover:text-neon-cyan transition-colors" href="#">
                  <i className="material-symbols-outlined text-sm">terminal</i>
                </a>
                <a className="w-10 h-10 glass-panel rounded-full flex items-center justify-center hover:text-neon-cyan transition-colors" href="#">
                  <i className="material-symbols-outlined text-sm">code</i>
                </a>
                <a className="w-10 h-10 glass-panel rounded-full flex items-center justify-center hover:text-neon-cyan transition-colors" href="#">
                  <i className="material-symbols-outlined text-sm">school</i>
                </a>
              </div>
            </div>
            <div>
              <h5 className="font-label-caps text-label-caps uppercase mb-6 text-on-surface">Curriculum</h5>
              <ul className="space-y-4 text-on-surface-variant">
                <li><a className="hover:text-neon-cyan transition-colors" href="#">Frontend Architecture</a></li>
                <li><a className="hover:text-neon-cyan transition-colors" href="#">Backend Engineering</a></li>
                <li><a className="hover:text-neon-cyan transition-colors" href="#">AI &amp; LLM Mastery</a></li>
                <li><a className="hover:text-neon-cyan transition-colors" href="#">DevOps Foundations</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-label-caps text-label-caps uppercase mb-6 text-on-surface">Resources</h5>
              <ul className="space-y-4 text-on-surface-variant">
                <li><a className="hover:text-neon-cyan transition-colors" href="#">Job Board</a></li>
                <li><a className="hover:text-neon-cyan transition-colors" href="#">Discord Community</a></li>
                <li><a className="hover:text-neon-cyan transition-colors" href="#">Tech Blog</a></li>
                <li><a className="hover:text-neon-cyan transition-colors" href="#">Open Source</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-label-caps text-label-caps uppercase mb-6 text-on-surface">Academy</h5>
              <ul className="space-y-4 text-on-surface-variant">
                <li><a className="hover:text-neon-cyan transition-colors" href="#">Our Story</a></li>
                <li><a className="hover:text-neon-cyan transition-colors" href="#">Mentors</a></li>
                <li><a className="hover:text-neon-cyan transition-colors" href="#">Pricing Plans</a></li>
                <li><a className="hover:text-neon-cyan transition-colors" href="#">Privacy Policy</a></li>
              </ul>
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center pt-10 border-t border-border-glass gap-4">
            <p className="text-on-surface-variant text-body-sm">© 2024 CareerCode Academy. All rights reserved.</p>
            <div className="flex gap-8 text-on-surface-variant text-body-sm font-code-md">
              <span>BUILDING_THE_FUTURE_v2.4</span>
              <span className="text-neon-cyan">SYSTEMS_STABLE</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
