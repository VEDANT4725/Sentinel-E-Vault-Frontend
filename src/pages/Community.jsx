import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Users, MessagesSquare, Github, Twitter, MapPin } from 'lucide-react';

const Community = () => {
  return (
    <div className="min-h-screen flex flex-col bg-black text-zinc-300 font-sans">
      <Navbar />

      <main className="flex-1 w-full pb-32">
        <section className="pt-24 pb-16 md:pt-32 md:pb-24 px-6 text-center flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 mb-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-primary">Global Network</span>
          </div>

          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.1] bg-gradient-to-br from-white via-zinc-200 to-zinc-600 bg-clip-text text-transparent mb-6 animate-in fade-in slide-in-from-bottom-6 duration-700 delay-100">
            Join the Community
          </h1>
          
          <p className="text-zinc-400 text-lg max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
            Connect with thousands of security professionals, developers, and vault administrators shaping the future of digital defense.
          </p>
        </section>

        <div className="max-w-5xl mx-auto px-6 grid md:grid-cols-2 lg:grid-cols-2 gap-6">
          <div className="group p-8 border border-zinc-800 bg-zinc-950/50 rounded-2xl flex flex-col items-center text-center">
            <div className="w-16 h-16 rounded-full bg-[#5865F2]/10 flex items-center justify-center mb-6">
              <MessagesSquare className="w-8 h-8 text-[#5865F2]" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Discord Server</h3>
            <p className="text-zinc-500 mb-6 flex-1">Real-time chat, technical support channels, and general discussions with the core team.</p>
            <span className="text-sm font-semibold text-zinc-600 bg-zinc-900 px-3 py-1 rounded-full">Coming Soon</span>
          </div>

          <div className="group p-8 border border-zinc-800 bg-zinc-950/50 rounded-2xl flex flex-col items-center text-center">
            <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mb-6">
              <Github className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">GitHub Discussions</h3>
            <p className="text-zinc-500 mb-6 flex-1">Propose features, report bugs, and contribute to the open-source auxiliary tooling.</p>
            <span className="text-sm font-semibold text-zinc-600 bg-zinc-900 px-3 py-1 rounded-full">Coming Soon</span>
          </div>

          <div className="group p-8 border border-zinc-800 bg-zinc-950/50 rounded-2xl flex flex-col items-center text-center">
            <div className="w-16 h-16 rounded-full bg-[#1DA1F2]/10 flex items-center justify-center mb-6">
              <Twitter className="w-8 h-8 text-[#1DA1F2]" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Twitter Updates</h3>
            <p className="text-zinc-500 mb-6 flex-1">Follow for product announcements, zero-day threat alerts, and company news.</p>
            <span className="text-sm font-semibold text-zinc-600 bg-zinc-900 px-3 py-1 rounded-full">Coming Soon</span>
          </div>

          <div className="group p-8 border border-zinc-800 bg-zinc-950/50 rounded-2xl flex flex-col items-center text-center">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-6">
              <MapPin className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Local Meetups</h3>
            <p className="text-zinc-500 mb-6 flex-1">Find or host in-person cybersecurity networking events in your city sponsored by us.</p>
            <span className="text-sm font-semibold text-zinc-600 bg-zinc-900 px-3 py-1 rounded-full">Coming Soon</span>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Community;
