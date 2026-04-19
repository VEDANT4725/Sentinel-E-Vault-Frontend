import { Link } from 'react-router-dom';
import { Shield, Key, ShieldCheck, Lock, ArrowRight, Copy } from 'lucide-react';
import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CTASection from '@/components/CTASection';

const Landing = () => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen flex flex-col bg-black">
      <Navbar />

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 py-20 md:py-32 grid md:grid-cols-2 gap-8 md:gap-12 items-center">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
            <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-primary">Unified Security Standard</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] bg-gradient-to-b from-white via-white to-white/40 bg-clip-text text-transparent">
            Secure your<br />
            <span className="text-primary italic">secrets</span>, keys &<br />
            credentials.
          </h1>
          <p className="mt-6 text-base md:text-lg text-zinc-400 leading-relaxed max-w-lg">
            Centrally manage and tightly control access to tokens, passwords, certificates, and
            encryption keys for any modern infrastructure.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-5">
            <Link
              to="/signup"
              className="px-8 py-3.5 bg-primary text-primary-foreground text-base font-semibold rounded-xl shadow-lg shadow-primary/20 hover:shadow-primary/40 hover:-translate-y-0.5 transition-all duration-300"
            >
              Get Started
            </Link>
            <Link
              to="/overview"
              className="group px-6 py-3.5 flex items-center gap-2 text-base font-medium text-foreground hover:text-primary transition-colors rounded-xl hover:bg-white/5"
            >
              Platform Overview <ArrowRight className="w-4 h-4 text-primary transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        {/* Hero Image */}
        <div className="relative mx-auto w-full max-w-[600px] md:max-w-none flex items-center justify-center">
          <img
            src="/placeholder2.svg"
            alt="Platform Preview"
            className="w-full h-auto object-contain object-center drop-shadow-2xl"
          />
        </div>
      </section>

      {/* Trusted By Marquee */}
      <section className="border-y border-border/50 bg-background/30 overflow-hidden py-12 relative px-4 md:px-12">
        <div className="max-w-7xl mx-auto mb-8">
          <p className="vault-label text-center text-xs tracking-[0.25em] text-muted-foreground font-semibold uppercase">
            Trusted by leading organizations
          </p>
        </div>

        <div className="relative flex w-full flex-col items-center justify-center overflow-hidden max-w-6xl mx-auto">
          {/* Gradient Fades for Marquee */}
          <div className="absolute left-0 top-0 z-10 h-full w-[40px] md:w-[80px] bg-gradient-to-r from-background to-transparent pointer-events-none" />
          <div className="absolute right-0 top-0 z-10 h-full w-[40px] md:w-[80px] bg-gradient-to-l from-background to-transparent pointer-events-none" />

          <div className="group flex overflow-hidden w-full">
            {[...Array(2)].map((_, i) => (
              <div
                key={i}
                aria-hidden={i === 1}
                className="flex shrink-0 animate-marquee items-center justify-start gap-12 md:gap-20 pr-12 md:pr-20 min-w-full group-hover:[animation-play-state:paused]"
              >
                {[
                  ...[
                    { name: 'Lufthansa', icon: 'lufthansa' },
                    { name: 'Indeed', icon: 'indeed' },
                    { name: 'GSK', icon: 'gsk' },
                    { name: 'Deutsche Bank', icon: 'deutschebank' },
                    { name: 'Airbnb', icon: 'airbnb' },
                    { name: 'Cisco', icon: 'cisco' },
                    { name: 'Palo Alto', icon: 'paloaltonetworks' },
                    { name: 'MongoDB', icon: 'mongodb' },
                  ],
                  ...[
                    { name: 'Lufthansa', icon: 'lufthansa' },
                    { name: 'Indeed', icon: 'indeed' },
                    { name: 'GSK', icon: 'gsk' },
                    { name: 'Deutsche Bank', icon: 'deutschebank' },
                    { name: 'Airbnb', icon: 'airbnb' },
                    { name: 'Cisco', icon: 'cisco' },
                    { name: 'Palo Alto', icon: 'paloaltonetworks' },
                    { name: 'MongoDB', icon: 'mongodb' },
                  ]
                ].map((org, index) => (
                  <div
                    key={`${i}-${index}`}
                    className="flex shrink-0 items-center justify-center opacity-40 hover:opacity-100 transition-opacity duration-300 w-[100px] md:w-[140px]"
                  >
                    <img
                      src={`https://cdn.simpleicons.org/${org.icon}/FFFFFF`}
                      alt={org.name}
                      className="h-7 md:h-10 w-auto object-contain drop-shadow-sm"
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Foundation of Trust */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-20">
        <h2 className="text-2xl font-bold text-foreground">Foundation of Trust</h2>
        <div className="w-12 h-1 bg-primary rounded mt-3 mb-12" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: Key,
              title: 'Secrets',
              desc: 'Securely store and tightly control access to tokens, passwords, and API keys.',
            },
            {
              icon: Shield,
              title: 'Tokens',
              desc: 'Dynamic infrastructure credentials that expire automatically after use.',
            },
            {
              icon: ShieldCheck,
              title: 'Certificates',
              desc: 'Automate the generation and distribution of X.509 certificates and SSH keys.',
            },
            {
              icon: Lock,
              title: 'Data Protection',
              desc: 'Encrypt application data at rest and in transit using high-level cryptographic APIs.',
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="group relative overflow-hidden rounded-2xl border border-border/50 bg-background/50 p-6 sm:p-8 transition-all duration-300 hover:border-primary/30 hover:bg-card">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="relative z-10">
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 transition-colors duration-300 group-hover:bg-primary/20">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="mb-3 text-lg font-semibold text-foreground">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Secure Applications Section */}
      <section className="w-full bg-black py-20 md:py-32 my-16 md:my-32">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-8 grid md:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left Side: Text */}
          <div className="order-1 md:order-1 flex flex-col justify-center">
            <h2 className="text-4xl md:text-5xl lg:text-[3.5rem] font-extrabold text-white leading-[1.15] tracking-tight mb-8">
              Secure applications identities and protect sensitive data
            </h2>
            <p className="text-lg md:text-xl text-gray-400 leading-relaxed max-w-lg mb-8">
              Manage access to secrets and stop credentials from falling into the wrong hands with identity-based security.{' '}
              <Link to="/signup" className="text-blue-500 hover:text-blue-400 hover:underline transition-colors font-medium">
                Get started with a $500 trial credit.
              </Link>
            </p>
          </div>

          {/* Right Side: Image */}
          <div className="order-2 md:order-2 flex justify-center md:justify-end">
            <img
              src="/1716321410-group-164402.webp"
              alt="Secure Applications Identity Dashboard"
              className="w-full max-w-[450px] lg:max-w-[550px] h-auto object-contain drop-shadow-[0_0_40px_rgba(255,255,255,0.05)]"
            />
          </div>
        </div>
      </section>

      {/* Code Block */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 pt-4 pb-12 md:pb-20">
        <div className="vault-card max-w-2xl mx-auto font-mono text-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-destructive" />
              <span className="w-3 h-3 rounded-full bg-warning" />
              <span className="w-3 h-3 rounded-full bg-success" />
            </div>
            <span className="text-xs text-muted-foreground hidden sm:block">
              api.evault.security/v1/kv/data/config
            </span>
          </div>
          <div className="space-y-0.5 text-xs overflow-x-auto">
            <p>
              <span className="text-muted-foreground">01</span>{' '}
              <span className="text-success">GET</span>{' '}
              <span className="text-primary">/v1/secret/data/production/db-creds</span>
            </p>
            <p>
              <span className="text-muted-foreground">02</span> {'{'}
            </p>
            <p>
              <span className="text-muted-foreground">03</span> "data": {'{'}
            </p>
            <p>
              <span className="text-muted-foreground">04</span> "username":{' '}
              <span className="text-success">"admin_sv_db"</span>,
            </p>
            <p>
              <span className="text-muted-foreground">05</span> "password":{' '}
              <span className="text-warning">"&lt;encrypted:vault:v1:9s2...&gt;"</span>,
            </p>
            <p>
              <span className="text-muted-foreground">06</span> "ttl":{' '}
              <span className="text-warning">"3600s"</span>
            </p>
            <p>
              <span className="text-muted-foreground">07</span> {'}'},
            </p>
            <p>
              <span className="text-muted-foreground">08</span> "lease_id":{' '}
              <span className="text-success">"auth.token.7x2k..."</span>
            </p>
            <p>
              <span className="text-muted-foreground">09</span> {'}'}
            </p>
          </div>
        </div>
        <p className="text-center text-sm text-muted-foreground italic mt-8 max-w-lg mx-auto">
          Built for engineers, designed for absolute security. Integrated with your existing CI/CD
          pipelines and cloud native workflows.
        </p>
      </section>

      <CTASection />
      <Footer />
    </div>
  );
};

export default Landing;
