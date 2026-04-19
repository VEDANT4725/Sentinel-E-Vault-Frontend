import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const PrivacyPolicy = () => {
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
            Privacy Policy
          </h1>
          
          <p className="text-zinc-500 font-medium tracking-wide animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
            Effective Date: <span className="text-zinc-300">April 2026</span>
          </p>
          
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent mt-12 mb-4" />
        </div>

        <div className="space-y-12 text-zinc-400 leading-relaxed text-lg">
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-white tracking-tight">1. Introduction</h2>
            <p>
              Welcome to Sentinel E-Vault. We are committed to protecting your privacy and ensuring you have a positive experience on our website and in using our products and services.
            </p>
            <p>
              This Privacy Policy applies to our website and the Sentinel E-Vault platform. It governs our data collection, processing, and usage practices. It also describes your choices regarding use, access, and correction of your personal information.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-white tracking-tight">2. Information We Collect</h2>
            <p>
              <strong>Personal Information:</strong> When you register for our services, request a demo, or contact us via "Talk to Us", we collect personal information such as your name, email address, company name, and related technical inquiries.
            </p>
            <p>
              <strong>Navigational Information:</strong> We collect information about your computer and your visits to this website such as your IP address, geographical location, browser type, referral source, length of visit and pages viewed.
            </p>
            <p>
              <strong>Encrypted Secrets:</strong> As a security vault, we store encrypted secrets, keys, and credentials on your behalf. We do not have access to the unencrypted contents of these records under our standard operating procedures, as decryption happens at the client or is heavily isolated by tenant keys.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-white tracking-tight">3. How We Use Information</h2>
            <ul className="list-disc pl-6 space-y-2 text-zinc-400">
              <li>To provide, operate, and maintain our platform securely.</li>
              <li>To respond to your inquiries and support requests efficiently.</li>
              <li>To send you transactional emails, such as password resets and vault invitations.</li>
              <li>To monitor and analyze trends, usage, and activities to improve performance.</li>
              <li>To strictly detect, investigate and prevent fraudulent transactions and other illegal activities.</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-white tracking-tight">4. Data Security</h2>
            <p>
              Sentinel E-Vault was built on the foundation of trust and absolute security. We use a variety of industry-standard security technologies and procedures to help protect your Personal Information and vault data from unauthorized access, use, or disclosure. We secure the personal information you provide on computer servers in a controlled, secure environment, protected from unauthorized access.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-white tracking-tight">5. Third-Party Sharing</h2>
            <p>
              We do not sell, rent or trade your Personal Information to third parties. We may share data with trusted service providers to help us perform statistical analysis, provide customer support, or arrange for cloud infrastructure hosting. These third parties are explicitly prohibited from using your Personal Information except to provide these services to us.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-white tracking-tight">6. Your Data Rights</h2>
            <p>
              You have the right to request access to the personal information we hold about you, to request that we correct any inaccuracies, to request deletion, and to restrict or object to our processing. To exercise these rights, please contact our privacy desk directly through the dashboard or our "Talk to Us" form.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-white tracking-tight">7. Changes to this Policy</h2>
            <p>
              We may periodically update this Privacy Policy. We will post any privacy policy changes on this page and, if the changes are significant, we will provide a more prominent notice by sending you an email notification.
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default PrivacyPolicy;
