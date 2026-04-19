import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { BookOpen, Rocket, Lock, Share2, Settings, ShieldAlert, ChevronRight } from 'lucide-react';

const Documentation = () => {
  const guides = [
    { icon: Rocket, title: "Quick Start Guide", desc: "Go from zero to a fully encrypted production vault in under 5 minutes.", tag: "Beginner" },
    { icon: Lock, title: "Encryption Deep Dive", desc: "Understand the AES-256-GCM encryption model, key derivation, and initialization vectors.", tag: "Advanced" },
    { icon: Share2, title: "Vault Sharing & Invites", desc: "Share individual secrets with team members using granular role-based permissions.", tag: "Intermediate" },
    { icon: Settings, title: "Configuration Reference", desc: "Environment variables, SMTP setup, database configuration, and CORS policies.", tag: "DevOps" },
    { icon: ShieldAlert, title: "Security Best Practices", desc: "Hardening checklist: key rotation, session management, and audit compliance.", tag: "Security" },
    { icon: BookOpen, title: "API Integration Guide", desc: "Authenticate, manage vaults, and orchestrate secrets using RESTful API calls.", tag: "Developer" },
  ];

  const getTagColor = (tag) => {
    switch (tag) {
      case 'Beginner': return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20';
      case 'Advanced': return 'text-red-400 bg-red-500/10 border-red-500/20';
      case 'Intermediate': return 'text-blue-400 bg-blue-500/10 border-blue-500/20';
      case 'DevOps': return 'text-purple-400 bg-purple-500/10 border-purple-500/20';
      case 'Security': return 'text-amber-400 bg-amber-500/10 border-amber-500/20';
      case 'Developer': return 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20';
      default: return 'text-zinc-400 bg-zinc-500/10 border-zinc-500/20';
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-black text-zinc-300 font-sans">
      <Navbar />

      <main className="flex-1 w-full pb-32">
        <section className="pt-24 pb-16 md:pt-32 md:pb-24 px-6 text-center flex flex-col items-center relative overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[300px] bg-primary/5 rounded-full blur-[100px] opacity-70 pointer-events-none" />

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 mb-6 animate-in fade-in slide-in-from-bottom-4 duration-700 relative z-10">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-primary">Knowledge Base</span>
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.1] bg-gradient-to-br from-white via-zinc-200 to-zinc-600 bg-clip-text text-transparent mb-6 animate-in fade-in slide-in-from-bottom-6 duration-700 delay-100 relative z-10">
            Documentation
          </h1>

          <p className="text-zinc-400 text-lg max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200 relative z-10">
            Everything you need to deploy, configure, and master Sentinel E-Vault for your organization.
          </p>

          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent mt-12 mb-4" />
        </section>

        <div className="max-w-5xl mx-auto px-6 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {guides.map((guide, i) => (
            <div key={i} className="p-8 border border-zinc-800 bg-zinc-950/50 rounded-2xl flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <div className="p-3 bg-primary/10 rounded-lg w-fit">
                  <guide.icon className="w-6 h-6 text-primary" />
                </div>
                <span className={`text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-full border ${getTagColor(guide.tag)}`}>
                  {guide.tag}
                </span>
              </div>
              <h3 className="text-xl font-bold text-white">{guide.title}</h3>
              <p className="text-sm text-zinc-500 leading-relaxed flex-1">{guide.desc}</p>
              <div className="pt-4 border-t border-zinc-800">
                <span className="text-xs font-semibold text-zinc-600 bg-zinc-900 px-3 py-1 rounded-full">Coming Soon</span>
              </div>
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Documentation;
