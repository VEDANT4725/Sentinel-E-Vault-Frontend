import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Globe, Mail } from 'lucide-react';
import TalkToUsModal from './TalkToUsModal';

const CTASection = () => {
  const [showModal, setShowModal] = useState(false);

  return (
    <section className="py-32 px-6 bg-black text-white">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-10 mb-24">
        <div className="max-w-xl">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">Take the next step</h2>
          <p className="text-zinc-500 text-lg">
            Speak with our sales team for answers to any questions you have, or try E-Vault for free on our Cloud Platform.
          </p>
        </div>
        <div className="flex flex-wrap gap-4">
          <Link to="/signup" className="flex items-center gap-2 px-8 py-3.5 bg-[#FFD60A] text-black font-extrabold rounded-md hover:bg-[#e6c109] transition-all text-sm shadow-[0_0_20px_rgba(255,214,10,0.2)] hover:shadow-[0_0_30px_rgba(255,214,10,0.3)]">
            <Globe className="w-4 h-4" /> Sign up for free
          </Link>
          <button 
            onClick={() => setShowModal(true)}
            className="flex items-center gap-2 px-8 py-3.5 bg-white text-black font-extrabold rounded-md hover:bg-zinc-200 transition-all text-sm shadow-xl cursor-pointer"
          >
            <Mail className="w-4 h-4" /> Talk to us
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-24 border-t border-zinc-900">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div className="flex flex-col gap-6">
            <h4 className="font-bold text-lg">Sign up for E-Vault news</h4>
            <div className="flex gap-2 max-w-md">
              <input 
                type="email" 
                placeholder="Business Email Address" 
                className="flex-1 bg-black border border-zinc-800 rounded px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors placeholder:text-zinc-600"
              />
              <button className="px-8 py-3 bg-[#4F95FF] text-black font-bold rounded text-sm hover:opacity-90 transition-opacity">
                Subscribe
              </button>
            </div>
            <label className="flex items-center gap-3 text-zinc-500 text-xs cursor-pointer group select-none">
              <input type="checkbox" className="w-4 h-4 bg-black border-zinc-800 rounded accent-primary" />
              <span className="group-hover:text-zinc-300 transition-colors">Send me news about E-Vault products, releases, and events.</span>
            </label>
          </div>
          
          <div className="text-[10px] text-zinc-600 leading-relaxed max-w-sm lg:ml-auto md:text-right lg:text-left">
            By submitting this form, you acknowledge and agree that E-Vault will process your personal information in accordance with the <Link to="/privacy" className="text-primary hover:underline">Privacy Policy</Link>.
          </div>
        </div>
      </div>

      <TalkToUsModal open={showModal} onOpenChange={setShowModal} />
    </section>
  );
};

export default CTASection;
