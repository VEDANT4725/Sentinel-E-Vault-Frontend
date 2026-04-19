import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const TermsOfService = () => {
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
            Terms of Service
          </h1>
          
          <p className="text-zinc-500 font-medium tracking-wide animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
            Effective Date: <span className="text-zinc-300">April 2026</span>
          </p>
          
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent mt-12 mb-4" />
        </div>

        <div className="space-y-12 text-zinc-400 leading-relaxed text-lg">
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-white tracking-tight">1. Acceptance of Terms</h2>
            <p>
              By accessing and using the Sentinel E-Vault platform, you accept and agree to be bound by the terms and provision of this agreement. Any participation in this service will constitute acceptance of this agreement. If you do not agree to abide by the above, please do not use this service.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-white tracking-tight">2. Provision of Services</h2>
            <p>
              Sentinel E-Vault provides a digital vault infrastructure intended to securely store encrypted credentials, API keys, certificates, and passwords. We reserve the right to constantly innovate and change our platform. You acknowledge and agree that the form and nature of the services which we provide may change from time to time without prior notice to you.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-white tracking-tight">3. User Responsibilities & Security</h2>
            <ul className="list-disc pl-6 space-y-2 text-zinc-400">
              <li>You must take reasonable security measures to protect your E-Vault Master Password and any Authentication Tokens.</li>
              <li> Sentinel E-Vault operates under a "Zero Knowledge" operational strategy for user secrets. If you lose your master credentials, we cannot decrypt or recover your data for you.</li>
              <li>You agree not to use the platform to store illegal, non-consensual material, or any data that directly violates federal law.</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-white tracking-tight">4. Service Level & Data Availability</h2>
            <p>
              While we strive for a 99.99% uptime, we do not guarantee that the service will be uninterrupted or completely error-free. You should always maintain a secure offline backup of your critical production secrets. We are not liable for any disruption or loss of encrypted data due to unforeseeable infrastructure catastrophes.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-white tracking-tight">5. Intellectual Property</h2>
            <p>
              All content included on the Sentinel E-Vault website and platform, such as text, graphics, logos, images, software, and the underlying vault encryption algorithms, is the exclusive property of Sentinel E-Vault and is protected by international copyright and patent laws.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-white tracking-tight">6. Limitation of Liability</h2>
            <p>
              In no event shall Sentinel E-Vault, nor its directors, employees, partners, or agents, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from (i) your access to or use of or inability to access or use the Service; (ii) any unauthorized access, use or alteration of your transmissions or content.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-white tracking-tight">7. Termination</h2>
            <p>
              We may terminate or suspend access to our service immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Terms of Service. All provisions of the Terms which by their nature should survive termination shall survive, including ownership provisions, warranty disclaimers, indemnity, and limitations of liability.
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default TermsOfService;
