import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { ShieldCheck, Fingerprint, Lock, KeyRound, ServerCog, ScanEye } from 'lucide-react';

const Security = () => {
  const layers = [
    { icon: Lock, title: "AES-256 Encryption", desc: "Every secret is encrypted at rest using military-grade AES-256-GCM encryption with unique per-record initialization vectors." },
    { icon: Fingerprint, title: "Zero-Knowledge Architecture", desc: "Our servers never see your plaintext data. Decryption only happens client-side or within isolated, tenant-bound compute enclaves." },
    { icon: KeyRound, title: "Master Key Derivation", desc: "User passwords are never stored. We use PBKDF2-HMAC-SHA512 with 600,000 iterations to derive cryptographic master keys." },
    { icon: ServerCog, title: "Infrastructure Isolation", desc: "Each tenant's vault data is logically isolated at the database, network, and encryption key layer to prevent cross-contamination." },
    { icon: ScanEye, title: "Real-Time Threat Detection", desc: "Integrated anomaly detection monitors for brute-force attempts, unusual access patterns, and credential stuffing attacks 24/7." },
    { icon: ShieldCheck, title: "Immutable Audit Trail", desc: "Every read, write, share, and delete operation is permanently logged to an append-only audit ledger for forensic compliance." },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-black text-zinc-300 font-sans">
      <Navbar />

      <main className="flex-1 w-full pb-32">
        <section className="pt-24 pb-16 md:pt-32 md:pb-24 px-6 text-center flex flex-col items-center relative overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[300px] bg-primary/5 rounded-full blur-[100px] opacity-70 pointer-events-none" />

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 mb-6 animate-in fade-in slide-in-from-bottom-4 duration-700 relative z-10">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-primary">Defense in Depth</span>
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.1] bg-gradient-to-br from-white via-zinc-200 to-zinc-600 bg-clip-text text-transparent mb-6 animate-in fade-in slide-in-from-bottom-6 duration-700 delay-100 relative z-10">
            Security Model
          </h1>

          <p className="text-zinc-400 text-lg max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200 relative z-10">
            Six hardened layers of cryptographic defense stand between your secrets and the outside world.
          </p>

          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent mt-12 mb-4" />
        </section>

        <div className="max-w-5xl mx-auto px-6 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {layers.map((layer, i) => (
            <div key={i} className="p-8 border border-zinc-800 bg-zinc-950/50 rounded-2xl flex flex-col gap-4">
              <div className="p-3 bg-primary/10 rounded-lg w-fit">
                <layer.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-white">{layer.title}</h3>
              <p className="text-sm text-zinc-500 leading-relaxed">{layer.desc}</p>
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Security;
