import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const CookiePolicy = () => {
  return (
    <div className="min-h-screen flex flex-col bg-black text-zinc-300 font-sans">
      <Navbar />

      <main className="flex-1 max-w-4xl mx-auto px-6 py-24 md:py-32 w-full">
        <div className="mb-20 text-center flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 mb-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-primary">Legal & Compliance</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.1] bg-gradient-to-br from-white via-zinc-200 to-zinc-600 bg-clip-text text-transparent mb-6 animate-in fade-in slide-in-from-bottom-6 duration-700 delay-100">
            Cookie Policy
          </h1>
          
          <p className="text-zinc-500 font-medium tracking-wide animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
            Effective Date: <span className="text-zinc-300">April 2026</span>
          </p>
          
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent mt-12 mb-4" />
        </div>

        <div className="space-y-12 text-zinc-400 leading-relaxed text-lg">
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-white tracking-tight">1. What are Cookies?</h2>
            <p>
              Cookies are small text files that are stored on your device when you visit our Sentinel E-Vault website. They serve as a memory for the website, allowing it to remember your device, preferences, and secure login session tokens when you navigate between pages.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-white tracking-tight">2. How We Use Cookies</h2>
            <p>As a security infrastructure application, we utilize cookies strictly to ensure operational integrity and robust platform security. We categorize our cookies as follows:</p>
            <ul className="list-disc pl-6 space-y-2 text-zinc-400">
              <li><strong>Essential Auth Cookies:</strong> Necessary for remembering your JWT access tokens, CSRF protection, and keeping your session strictly encrypted while navigating the vault.</li>
              <li><strong>Performance Monitoring:</strong> Used internally to detect anomalous access patterns or DDoS attempts attempting to bypass our firewalls.</li>
              <li><strong>Functional Data:</strong> Maintains your UI state preferences, such as keeping "Dark Mode" active or your preferred layout active across re-logs.</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-white tracking-tight">3. Third-Party Tracking</h2>
            <p>
              Given our stringent Zero-Knowledge Vault architecture, we <strong>do not</strong> use third-party advertising cookies or tracking pixels inside authenticated environments. Your secrets management console is completely isolated from analytical marketing trackers.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-white tracking-tight">4. Managing Your Cookie Preferences</h2>
            <p>
              You can control and manage cookies through your browser settings. Be advised that disabling <em>Essential Auth Cookies</em> will forcibly disconnect your secure connection and prevent you from authenticating completely into the Sentinel E-Vault system. By continuing to log securely into your vault, you explicitly consent to these strictly necessary security cookies.
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default CookiePolicy;
