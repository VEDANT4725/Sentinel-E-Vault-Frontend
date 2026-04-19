import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Search, Book, FileText, PlayCircle, MessageCircle, ChevronRight } from 'lucide-react';

const HelpCenter = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { title: "Getting Started", icon: Book, desc: "Setup your first vault and understand core concepts.", count: 12 },
    { title: "Vault Management", icon: FileText, desc: "Learn about permissions, sharing, and access control.", count: 24 },
    { title: "Video Tutorials", icon: PlayCircle, desc: "Step-by-step visual guides for complex operations.", count: 8 },
    { title: "Troubleshooting", icon: MessageCircle, desc: "Solutions for common errors and connectivity issues.", count: 18 }
  ];

  const popularArticles = [
    "How to rotate a compromised Master Key securely",
    "Understanding the Zero-Knowledge Encryption Model",
    "Integrating E-Vault with CI/CD Pipelines via API",
    "Configuring Multi-Factor Authentication (MFA)",
    "Resolving 'Decryption Failed' sync errors"
  ];

  return (
    <div className="min-h-screen flex flex-col bg-black text-zinc-300 font-sans">
      <Navbar />

      <main className="flex-1 w-full pb-32">
        {/* Header Hero */}
        <section className="pt-24 pb-16 md:pt-32 md:pb-24 px-6 bg-zinc-950 border-b border-zinc-900 relative overflow-hidden">
          {/* Subtle background glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[300px] bg-primary/5 rounded-full blur-[100px] opacity-70 pointer-events-none" />

          <div className="max-w-4xl mx-auto text-center relative z-10 flex flex-col items-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 mb-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-primary">Support Base</span>
            </div>

            <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.1] bg-gradient-to-br from-white via-zinc-200 to-zinc-600 bg-clip-text text-transparent mb-8 animate-in fade-in slide-in-from-bottom-6 duration-700 delay-100">
              How can we help you?
            </h1>

            {/* Search Bar */}
            <div className="w-full max-w-2xl relative animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
              <input
                type="text"
                placeholder="Search documentation, tutorials, and guides..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-zinc-900/50 border border-zinc-800 rounded-xl text-white placeholder-zinc-500 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-all"
              />
            </div>
          </div>
        </section>

        <div className="max-w-6xl mx-auto px-6 mt-16 md:mt-24 grid lg:grid-cols-3 gap-12">
          {/* Categories Grid */}
          <div className="lg:col-span-2 space-y-8">
            <h2 className="text-2xl font-bold text-white tracking-tight border-b border-zinc-800 pb-4">Knowledge Base Categories</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {categories.map((cat, i) => (
                <div key={i} className="p-6 border border-zinc-800 rounded-xl bg-zinc-950 flex flex-col h-full">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <cat.icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{cat.title}</h3>
                  <p className="text-sm text-zinc-500 flex-1">{cat.desc}</p>
                  <div className="mt-4 pt-4 border-t border-zinc-800">
                    <span className="text-xs font-semibold text-zinc-600 bg-zinc-900 px-3 py-1 rounded-full">Coming Soon</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-12">
            <div className="p-6 border border-zinc-800 rounded-xl bg-zinc-950">
              <h3 className="text-lg font-bold text-white mb-6">Popular Articles</h3>
              <ul className="space-y-4">
                {popularArticles.map((article, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <ChevronRight className="w-4 h-4 text-zinc-700 shrink-0 mt-0.5" />
                    <span className="text-sm text-zinc-500 leading-snug">{article}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 pt-4 border-t border-zinc-800 text-center">
                <span className="text-xs font-semibold text-zinc-600 bg-zinc-900 px-3 py-1 rounded-full">Coming Soon</span>
              </div>
            </div>

            <div className="p-6 border border-primary/20 rounded-xl bg-primary/5 text-center">
              <h3 className="text-lg font-bold text-white mb-2">Still need help?</h3>
              <p className="text-sm text-zinc-400 mb-6">Our dedicated security engineers are on standby to assist you.</p>
              <span className="text-sm font-semibold text-zinc-600 bg-zinc-900 px-3 py-1 rounded-full">Coming Soon</span>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default HelpCenter;
