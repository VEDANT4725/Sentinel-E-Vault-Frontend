import { Shield, Lock, Eye, Zap, Layers, Activity, ChevronRight, Binary, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const SvgIllustration = ({ type }) => {
  if (type === 'structural') return (
    <svg viewBox="0 0 400 300" className="w-full h-full opacity-80 group-hover:opacity-100 transition-opacity duration-700">
      <defs>
        <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: '#3b82f6', stopOpacity: 0.2 }} />
          <stop offset="100%" style={{ stopColor: 'transparent', stopOpacity: 0 }} />
        </linearGradient>
      </defs>
      <path d="M200 50 L350 120 L350 250 L200 320 L50 250 L50 120 Z" fill="url(#grad1)" stroke="#3b82f6" strokeWidth="0.5" strokeDasharray="4 4" />
      <rect x="150" y="120" width="100" height="100" fill="none" stroke="#3b82f6" strokeWidth="2" rx="8">
         <animate attributeName="stroke-dasharray" from="0,500" to="500,0" dur="3s" repeatCount="indefinite" />
      </rect>
      <circle cx="200" cy="170" r="20" fill="none" stroke="#3b82f6" strokeWidth="1" />
      <path d="M100 150 L300 150" stroke="#333" strokeWidth="1" />
      <path d="M200 80 L200 260" stroke="#333" strokeWidth="1" />
    </svg>
  );

  if (type === 'identity') return (
    <svg viewBox="0 0 400 300" className="w-full h-full opacity-80 group-hover:opacity-100 transition-opacity duration-700">
      <circle cx="200" cy="150" r="80" fill="none" stroke="#3b82f6" strokeWidth="0.5" strokeDasharray="8 8" />
      <path d="M160 150 A40 40 0 1 1 240 150" fill="none" stroke="#3b82f6" strokeWidth="3" strokeLinecap="round" />
      <rect x="185" y="140" width="30" height="40" rx="4" fill="#3b82f6" />
      {[...Array(8)].map((_, i) => (
        <line key={i} x1="200" y1="150" x2={200 + 120 * Math.cos(i * Math.PI / 4)} y2={150 + 120 * Math.sin(i * Math.PI / 4)} stroke="#222" strokeWidth="1" />
      ))}
    </svg>
  );

  if (type === 'audit') return (
    <svg viewBox="0 0 400 300" className="w-full h-full opacity-80 group-hover:opacity-100 transition-opacity duration-700">
      <path d="M50 200 L100 200 L120 100 L160 250 L200 150 L240 200 L350 200" fill="none" stroke="#3b82f6" strokeWidth="2">
        <animate attributeName="stroke-dasharray" from="0,1000" to="1000,0" dur="4s" repeatCount="indefinite" />
      </path>
      <rect x="50" y="50" width="300" height="200" fill="none" stroke="#222" strokeWidth="1" />
      <line x1="50" y1="100" x2="350" y2="100" stroke="#111" strokeWidth="1" />
      <line x1="50" y1="150" x2="350" y2="150" stroke="#111" strokeWidth="1" />
    </svg>
  );
};

const Overview = () => {
  const PILLARS = [
    {
      title: 'Structural Integrity',
      icon: Layers,
      desc: 'Architected for zero-trust environments. Every secret is isolated and protected by multi-layered encryption.',
      type: 'structural'
    },
    {
      title: 'Identity-Centric',
      icon: Shield,
      desc: 'Shift from static passwords to dynamic identity. AuthN and AuthZ are baked into the core protocol.',
      type: 'identity'
    },
    {
      title: 'Audit Visibility',
      icon: Activity,
      desc: 'Real-time telemetry for every cryptographic operation. Complete transparency for compliance and security.',
      type: 'audit'
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white flex flex-col selection:bg-primary/30 selection:text-primary">
      {/* Blueprint Grid Background */}
      <div className="fixed inset-0 z-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-repeat" />
      <div className="fixed inset-0 z-0 opacity-10 pointer-events-none" 
           style={{ backgroundImage: 'linear-gradient(to right, #333 1px, transparent 1px), linear-gradient(to bottom, #333 1px, transparent 1px)', backgroundSize: '60px 60px' }} />

      <Navbar />

      <main className="relative z-10">
        {/* Hero Section */}
        <section className="pt-32 pb-24 px-6 overflow-hidden">
          <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
            <div className="flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-md mb-8 animate-fade-in">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              <span className="text-[10px] font-bold tracking-[0.3em] uppercase opacity-70">Unified Security Standard</span>
            </div>
            
            <h1 className="text-6xl md:text-8xl font-extrabold tracking-tighter leading-[0.9] mb-10 max-w-5xl bg-gradient-to-b from-white via-white to-white/40 bg-clip-text text-transparent">
              Security that scales<br />with your <span className="text-primary italic">vision</span>.
            </h1>

            <p className="text-lg md:text-xl text-zinc-400 max-w-2xl mb-12 font-medium leading-relaxed">
              Sentinel E-Vault provides the structural foundation for modern application security. Manage secrets, protect data, and unify access across any cloud or infrastructure.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-6">
              <Link to="/signup" className="px-10 py-4 bg-primary text-black font-bold rounded-full hover:scale-105 transition-all duration-300 shadow-[0_0_40px_rgba(59,130,246,0.2)]">
                Get Started
              </Link>
              <Link to="/docs" className="group flex items-center gap-2 text-zinc-300 hover:text-white transition-colors py-4">
                Documentation <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </section>

        {/* Technical Showcase */}
        <section className="py-24 px-6 border-b border-white/5 bg-zinc-950/30 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-3 gap-1px bg-white/5 border border-white/5 rounded-3xl overflow-hidden shadow-2xl">
              {PILLARS.map((pillar, i) => (
                <div key={i} className="bg-black p-10 flex flex-col hover:bg-zinc-900/50 transition-colors duration-500">
                  <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-10">
                    <pillar.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">{pillar.title}</h3>
                  <p className="text-zinc-500 text-sm leading-relaxed mb-10">
                    {pillar.desc}
                  </p>
                  <div className="mt-auto aspect-video rounded-xl bg-zinc-900/50 border border-white/5 overflow-hidden flex items-center justify-center p-4 group">
                    <SvgIllustration type={pillar.type} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* New "Add" Workflow Section - Minimalist Style */}
        <section className="py-32 px-6">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16 lg:gap-24">
            <div className="flex-1">
              <span className="text-primary font-mono text-[10px] mb-6 block tracking-[0.3em] uppercase opacity-70">Security Lifecycle Management</span>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 leading-[1.1] tracking-tight">
                Take control of your <br />
                security estate.
              </h2>
              <p className="text-zinc-500 text-lg leading-relaxed mb-10 max-w-xl">
                Trust no one. Instead, use identity-based controls to protect, inspect, connect, and manage the lifecycle of your secrets, users, and services.
              </p>
              
              <div className="flex flex-wrap gap-8 mb-12">
                <Link to="#" className="group flex items-center gap-2 text-sm font-bold text-white hover:text-primary transition-colors">
                  Download the white paper <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link to="#" className="group flex items-center gap-2 text-sm font-bold text-white hover:text-primary transition-colors">
                  Read the blog <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>

              <div className="w-full h-px bg-gradient-to-r from-primary/30 to-transparent mb-10" />

              <div className="flex flex-wrap gap-4">
                {[
                  { n: 'Vault', i: Shield },
                  { n: 'Boundary', i: Lock },
                  { n: 'Consul', i: Binary }
                ].map(item => (
                  <div key={item.n} className="px-4 py-2 rounded border border-white/5 bg-white/5 flex items-center gap-2 hover:bg-white/10 transition-colors cursor-pointer">
                    <item.i className="w-3 h-3 text-primary" />
                    <span className="text-[10px] font-bold uppercase tracking-wider">{item.n}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="flex-1 w-full max-w-xl">
               <div className="relative group">
                 <div className="absolute inset-0 bg-primary/10 blur-[100px] rounded-full opacity-30 group-hover:opacity-50 transition-opacity" />
                 <img 
                  src="/add.webp" 
                  alt="Take Control" 
                  className="relative z-10 w-full h-auto drop-shadow-[0_0_30px_rgba(0,0,0,0.5)] transition-transform duration-700 group-hover:scale-[1.02]" 
                 />
               </div>
            </div>
          </div>
        </section>

        {/* Final Professional CTA Section */}
        <section className="bg-zinc-950/50 border-t border-white/5 py-24 px-6 mt-20">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-10 mb-24">
            <div className="max-w-xl">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">Get started with E-Vault</h2>
              <p className="text-zinc-500 text-lg">
                Start securing and simplifying workflows for secret lifecycle management in minutes.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link to="/signup" className="flex items-center gap-2 px-6 py-3 bg-[#FFD60A] text-black font-bold rounded-md hover:bg-[#e6c109] transition-all text-sm">
                <Globe className="w-4 h-4" /> Get started
              </Link>
              <Link to="#" className="flex items-center gap-2 px-6 py-3 bg-white text-black font-bold rounded-md hover:bg-zinc-200 transition-all text-sm">
                Compare pricing <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="max-w-7xl mx-auto pt-24 border-t border-white/5">
            <div className="grid lg:grid-cols-2 gap-16 items-start">
              <div className="flex flex-col gap-6">
                <h4 className="font-bold text-lg">Sign up for E-Vault news</h4>
                <div className="flex gap-2 max-w-md">
                   <input 
                    type="email" 
                    placeholder="Business Email Address" 
                    className="flex-1 bg-black border border-zinc-800 rounded px-4 py-2.5 text-sm focus:outline-none focus:border-primary transition-colors"
                   />
                   <button className="px-6 py-2.5 bg-primary text-black font-bold rounded text-sm hover:opacity-90 transition-opacity">
                    Subscribe
                   </button>
                </div>
                <label className="flex items-center gap-3 text-zinc-500 text-xs cursor-pointer group">
                  <input type="checkbox" className="w-4 h-4 bg-black border-zinc-800 rounded accent-primary" />
                  <span className="group-hover:text-zinc-300 transition-colors">Send me news about E-Vault products, releases, and events.</span>
                </label>
              </div>
              
              <div className="text-[10px] text-zinc-600 leading-relaxed max-w-md lg:ml-auto">
                By submitting this form, you acknowledge and agree that E-Vault will process your personal information in accordance with the <Link to="#" className="text-primary hover:underline">Privacy Policy</Link>.
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Overview;
