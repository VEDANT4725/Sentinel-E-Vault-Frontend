import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { ShieldCheck, Server, Lock, CheckCircle2 } from 'lucide-react';

const Compliance = () => {
  return (
    <div className="min-h-screen flex flex-col bg-black text-zinc-300 font-sans">
      <Navbar />

      <main className="flex-1 max-w-5xl mx-auto px-6 py-24 md:py-32 w-full">
        <div className="mb-20 text-center flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 mb-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-primary">Legal & Compliance</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.1] bg-gradient-to-br from-white via-zinc-200 to-zinc-600 bg-clip-text text-transparent mb-6 animate-in fade-in slide-in-from-bottom-6 duration-700 delay-100">
            Security Compliance
          </h1>
          
          <p className="text-zinc-500 font-medium tracking-wide animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
            Enterprise Grade Standards: <span className="text-zinc-300">Continuous Assessment</span>
          </p>
          
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent mt-12 mb-4" />
        </div>

        <div className="space-y-12 text-zinc-400 leading-relaxed text-lg max-w-4xl mx-auto">
          <section className="text-center mb-16">
            <p className="text-xl">
              Sentinel E-Vault is architected to meet the most stringent enterprise compliance requirements. Our infrastructure operations, access controls, and data protection cryptographic frameworks undergo exhaustive third-party audits to ensure absolute zero-knowledge security.
            </p>
          </section>

          <div className="grid md:grid-cols-2 gap-6 mt-12">
            {[
              {
                title: 'SOC 2 Type II Certified',
                desc: 'Audited across Security, Availability, and Confidentiality principles. Sentinel maintains the absolute highest standard for organizational controls and infrastructure defense.',
                icon: ShieldCheck,
              },
              {
                title: 'ISO/IEC 27001',
                desc: 'Compliant with international standards for establishing, implementing, maintaining, and continually improving an information security management system.',
                icon: Server,
              },
              {
                title: 'GDPR Readiness',
                desc: 'Strict DPA procedures in place. With end-to-end encryption mechanics, underlying customer metadata is protected according to European privacy laws.',
                icon: CheckCircle2,
              },
              {
                title: 'FIPS 140-2 Validated Tech',
                desc: 'All Master Keys and Vault encryption tunnels utilize Federal Information Processing Standard (FIPS) 140-2 validated cryptographic modules.',
                icon: Lock,
              }
            ].map((feature, i) => (
              <div key={i} className="border border-zinc-800 bg-zinc-950/50 p-8 rounded-2xl flex flex-col gap-4 items-start">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-white">{feature.title}</h3>
                <p className="text-zinc-500 text-sm leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>

          <section className="space-y-4 pt-16">
            <h2 className="text-2xl font-bold text-white tracking-tight border-b border-zinc-800 pb-2">Ongoing Audits & Penetration Testing</h2>
            <p>
              Security is not a final destination. We partner with elite cybersecurity firms to conduct continuous black-box and white-box penetration tests against our vault endpoints, API layers, and cryptographic signing engines. All critical infrastructure is monitored 24/7/365 to instantly identify and mitigate Advanced Persistent Threats (APT).
            </p>
            <p className="text-sm mt-4 text-zinc-500">
              *To request a copy of our latest compliance reports or SOC 2 documentation under NDA, please submit a request via our Talk to Us modal.
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Compliance;
