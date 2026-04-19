import { ChevronRight, Globe, Shield, Zap, DollarSign, CheckCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CTASection from '@/components/CTASection';

const UseCases = () => {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col font-sans selection:bg-primary/30">
      <Navbar />

      <main className="relative z-10">
        {/* SECTION 1: HERO */}
        <section className="pt-32 pb-24 px-6 border-b border-white/5 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.05)_0%,transparent_50%)]">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
            <div className="flex-1">
              <span className="text-zinc-500 font-mono text-[10px] mb-6 block tracking-[0.4em] uppercase">Secrets Management</span>
              <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-[1.05] tracking-tight">
                Centrally store, <br /> access, and <br /> distribute secrets
              </h1>
              <p className="text-zinc-400 text-lg md:text-xl max-w-lg mb-12 leading-relaxed">
                Say goodbye to credential chaos and hello to streamlined security with automated secrets management.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/signup" className="px-8 py-3.5 bg-[#FFD60A] text-black font-bold rounded hover:bg-[#e6c109] transition-all">
                  Sign up for free
                </Link>
                <Link to="#" className="px-8 py-3.5 bg-white/5 border border-white/10 text-white font-bold rounded hover:bg-white/10 transition-all">
                  Contact sales
                </Link>
              </div>
            </div>
            <div className="flex-1 w-full max-w-2xl">
               <img src="/use_cases.svg" alt="Secrets Management Illustration" className="w-full h-auto drop-shadow-2xl" />
            </div>
          </div>
        </section>

        {/* SECTION 2: END-TO-END LIFECYCLE */}
        <section className="py-32 px-6">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-20">
            <div className="flex-1 order-2 md:order-1 w-full max-w-xl">
               <img src="/usecase2.svg" alt="Lifecycle Management" className="w-full h-auto drop-shadow-2xl" />
            </div>
            <div className="flex-1 order-1 md:order-2">
              <span className="text-zinc-500 font-mono text-[10px] mb-6 block tracking-[0.4em] uppercase">Solution</span>
              <h2 className="text-4xl md:text-6xl font-bold mb-8 leading-tight tracking-tight">
                End-to-end <br /> lifecycle <br /> management <br /> for secrets
              </h2>
              <p className="text-zinc-400 text-lg leading-relaxed max-w-xl">
                 E-Vault helps platform and security teams eliminate credential sprawl by centrally storing, accessing, rotating, syncing, and distributing dynamic secrets like tokens, passwords, certificates, and encryption keys.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 3: BENEFITS */}
        <section className="py-32 px-6 bg-zinc-950/20 border-y border-white/5">
          <div className="max-w-7xl mx-auto">
            <div className="mb-24 max-w-3xl text-left">
              <span className="text-zinc-500 font-mono text-[10px] mb-6 block tracking-[0.4em] uppercase">Benefits</span>
              <h2 className="text-4xl md:text-6xl font-bold mb-10 leading-tight tracking-tight">
                Manage secrets and protect sensitive data at scale
              </h2>
              <p className="text-zinc-500 text-lg">
                Our centralized secrets management isn't just about security—it's about streamlining workflows and boosting productivity across teams.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-16">
              {[
                { t: 'Reduce risk', d: 'Dynamic secrets, control groups, and other features keep your sensitive information protected in flight and at rest.', i: Shield },
                { t: 'Move faster', d: 'Centralized secrets management reduces the time required to deploy security workflows, increasing productivity.', i: Zap },
                { t: 'Cut costs', d: 'Reduce the complexities of deploying secrets and the costs associated with manual management and secret sprawl.', i: DollarSign }
              ].map((benefit, i) => (
                <div key={i} className="flex flex-col">
                  <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-8">
                    <benefit.i className="w-4 h-4 text-primary" />
                  </div>
                  <h4 className="text-xl font-bold mb-4">{benefit.t}</h4>
                  <p className="text-zinc-500 text-sm leading-relaxed">{benefit.d}</p>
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

export default UseCases;
