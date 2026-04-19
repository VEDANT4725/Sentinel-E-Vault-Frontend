import { ChevronRight, Globe, Mail, Shield, Zap, Layers, Binary, Activity, Lock, Users, Cpu, Bell } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CTASection from '@/components/CTASection';

const Features = () => {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col font-sans selection:bg-primary/30">
      <Navbar />

      <main className="relative z-10">
        {/* SECTION 1: HERO - COMPACT ONE-SCREEN VIEW */}
        <section className="min-h-[85vh] flex flex-col items-center justify-center pt-16 pb-12 px-6 text-center overflow-hidden">
          <div className="max-w-7xl mx-auto flex flex-col items-center relative">
            <span className="relative z-10 text-[10px] font-bold tracking-[0.4em] uppercase text-zinc-500 mb-6">FEATURES</span>
            <h1 className="relative z-10 text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] mb-8 max-w-4xl bg-gradient-to-b from-white via-white to-white/40 bg-clip-text text-transparent">
              Improve your security <br /> posture with <span className="text-primary italic">Vault.</span>
            </h1>
            <p className="relative z-10 text-zinc-500 text-base md:text-lg max-w-xl mb-10 leading-relaxed font-medium">
              Secure access to tokens, passwords, certificates, and encryption keys with identity-based security automation.
            </p>
            <div className="relative z-10 flex flex-wrap justify-center items-center gap-6 mb-16">
              <Link to="/signup" className="flex items-center gap-2 px-8 py-3 bg-[#FFD60A] text-black font-bold rounded hover:bg-[#e6c109] transition-all shadow-lg">
                Sign up for free <ChevronRight className="w-4 h-4" />
              </Link>
              <Link to="#" className="text-sm font-bold text-white hover:text-primary transition-colors flex items-center gap-2 group">
                Request a demo <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
            
            {/* Arched Illustration - Large & Architectural */}
            <div className="relative w-full max-w-4xl px-4 mt-4">
               <svg viewBox="0 0 400 180" className="w-full h-auto">
                  <defs>
                    <linearGradient id="archGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" style={{ stopColor: '#FFD60A', stopOpacity: 1 }} />
                      <stop offset="40%" style={{ stopColor: '#ef4444', stopOpacity: 1 }} />
                      <stop offset="70%" style={{ stopColor: '#ef4444', stopOpacity: 1 }} />
                      <stop offset="100%" style={{ stopColor: '#3b82f6', stopOpacity: 1 }} />
                    </linearGradient>
                    <filter id="glow">
                      <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
                      <feMerge>
                        <feMergeNode in="coloredBlur"/>
                        <feMergeNode in="SourceGraphic"/>
                      </feMerge>
                    </filter>
                  </defs>
                  
                  {/* Grounding Base Line */}
                  <line x1="20" y1="170" x2="380" y2="170" stroke="url(#archGrad)" strokeWidth="1" opacity="0.2" />
                  
                  {[...Array(9)].map((_, i) => (
                    <path 
                      key={i}
                      d={`M ${40 + i*14} 170 Q 200 ${-20 + i*22} ${360 - i*14} 170`} 
                      fill="none" 
                      stroke="url(#archGrad)" 
                      strokeWidth="2.5" 
                      strokeLinecap="round"
                      opacity={1 - (i*0.1)}
                      filter="url(#glow)"
                    />
                  ))}
               </svg>
            </div>
          </div>
        </section>

        {/* SECTION 2: IDENTITY-BASED AUTOMATION */}
        <section className="py-32 px-6 max-w-7xl mx-auto">
          <div className="mb-20">
             <h2 className="text-4xl md:text-5xl font-bold mb-6">Adopt identity-based <br /> security automation</h2>
             <p className="text-zinc-500 text-lg">Manage all secrets and enforce policies.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-x-12 gap-y-16 border-t border-white/5 pt-16">
            {[
              { t: 'Static secrets', d: 'Centrally store, manage, deploy, and rotate static key/value pair secrets across applications, services, systems, and infrastructure.' },
              { t: 'Namespaces', d: 'Secure multi-tenancy with namespaces. Provide least-privileged access in an isolated environment that teams can self-manage.' },
              { t: 'Authentication methods', d: 'Use authentication methods to assign user policies. Vault enforces authentication as part of request processing.' },
              { t: 'Integrations', d: 'Connect to a deep ecosystem of partners and trusted identity providers to authenticate to Vault and leverage observability.' },
              { t: 'Standard access policies', d: 'Manage multiple identities across different platforms with a single policy enforcement framework for access management.' },
              { t: 'Find unmanaged secrets', d: 'Automatically discover and remediate secret sprawl by scanning existing environments for insecure credentials.' }
            ].map((f, i) => (
              <div key={i} className="flex flex-col">
                <h4 className="font-bold text-sm mb-4 tracking-wide">{f.t}</h4>
                <p className="text-zinc-500 text-[13px] leading-6">{f.d}</p>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 3: BEST PRACTICES */}
        <section className="py-32 px-6 bg-zinc-950/30 border-y border-white/5">
          <div className="max-w-7xl mx-auto">
            <div className="mb-20">
               <h2 className="text-4xl md:text-5xl font-bold mb-6">Standardize best <br /> practices across your organization</h2>
               <p className="text-zinc-500 text-lg">Streamline operations with proactive, automated lifecycle management.</p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-16 border-t border-white/5 pt-16">
              {[
                { t: 'Dynamic secrets', d: 'Reduce risk with dynamic secrets. Generated on demand, they can be configured to each unique application, machine, or user.' },
                { t: 'High availability', d: 'Enable multi-server mode for high availability (HA) for your disaster recovery strategy within your cloud infrastructure.' },
                { t: 'Secrets sync', d: 'Consolidate credentials, reduce secret sprawl across multiple cloud service providers, and automate secrets policies.' },
                { t: 'Performance replication', d: 'Deliver your Vault cluster to multiple regions in just a few steps. Support applications that are distributed globally.' },
                { t: 'Access control', d: 'Meet policy and governance requirements with configurable multi-factor authentication (MFA) to outsource secondary authentication.' },
                { t: 'Automate developer workflows', d: 'Integrate secrets management and security across your developer CI/CD pipelines, privileged access workflows, and more.' },
                { t: 'Proactively prevent sprawl', d: 'Automate the initial scanning and ongoing detection and identification of unmanaged secrets to stop sprawl before data breaches.' },
                { t: 'Events and notification', d: 'Use Vault\'s dedicated event monitoring system to detect, track, and fix secrets lifecycle issues such as failed authens.' }
              ].map((f, i) => (
                <div key={i} className="flex flex-col">
                  <h4 className="font-bold text-sm mb-4 tracking-wide">{f.t}</h4>
                  <p className="text-zinc-500 text-[13px] leading-6">{f.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <CTASection />
      </main>

      <Footer />
    </div>
  );
};

export default Features;
