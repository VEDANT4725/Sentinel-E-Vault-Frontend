import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Terminal, Copy, ChevronRight } from 'lucide-react';

const ApiReference = () => {
  const endpoints = [
    { method: 'POST', path: '/api/auth/signup', desc: 'Register a new user account with email verification.' },
    { method: 'POST', path: '/api/auth/login', desc: 'Authenticate and receive a secure HttpOnly session cookie.' },
    { method: 'POST', path: '/api/auth/logout', desc: 'Invalidate the current session and destroy the cookie.' },
    { method: 'GET', path: '/api/user/me', desc: 'Fetch the authenticated user profile.' },
    { method: 'GET', path: '/api/vaults', desc: 'List all vaults owned by the authenticated user.' },
    { method: 'POST', path: '/api/vaults', desc: 'Create a new encrypted vault with a custom name.' },
    { method: 'GET', path: '/api/secrets/{vaultId}', desc: 'List all secrets stored inside a specific vault.' },
    { method: 'POST', path: '/api/secrets', desc: 'Create a new encrypted secret inside a vault.' },
    { method: 'POST', path: '/api/secrets/view/{id}', desc: 'Decrypt and view a secret (requires master password).' },
    { method: 'DELETE', path: '/api/secrets/{id}', desc: 'Permanently delete an encrypted secret.' },
    { method: 'POST', path: '/api/invites', desc: 'Share vault access by sending an invite to another user.' },
    { method: 'GET', path: '/api/audit', desc: 'Retrieve the immutable audit log for all operations.' },
  ];

  const getMethodColor = (method) => {
    switch (method) {
      case 'GET': return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20';
      case 'POST': return 'text-blue-400 bg-blue-500/10 border-blue-500/20';
      case 'PUT': return 'text-amber-400 bg-amber-500/10 border-amber-500/20';
      case 'DELETE': return 'text-red-400 bg-red-500/10 border-red-500/20';
      default: return 'text-zinc-400 bg-zinc-500/10 border-zinc-500/20';
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-black text-zinc-300 font-sans">
      <Navbar />

      <main className="flex-1 w-full pb-32">
        <section className="pt-24 pb-16 md:pt-32 md:pb-24 px-6 text-center flex flex-col items-center relative overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[300px] bg-primary/5 rounded-full blur-[100px] opacity-70 pointer-events-none" />

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 mb-6 animate-in fade-in slide-in-from-bottom-4 duration-700 relative z-10">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-primary">Developer Tools</span>
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.1] bg-gradient-to-br from-white via-zinc-200 to-zinc-600 bg-clip-text text-transparent mb-6 animate-in fade-in slide-in-from-bottom-6 duration-700 delay-100 relative z-10">
            API Reference
          </h1>

          <p className="text-zinc-400 text-lg max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200 relative z-10">
            Programmatically interface with Sentinel E-Vault. Authenticate, manage vaults, and orchestrate secrets via RESTful endpoints.
          </p>

          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent mt-12 mb-4" />
        </section>

        {/* Base URL */}
        <div className="max-w-5xl mx-auto px-6 mb-12">
          <div className="p-4 border border-zinc-800 rounded-xl bg-zinc-950 flex items-center gap-4">
            <Terminal className="w-5 h-5 text-primary shrink-0" />
            <code className="text-sm text-zinc-300 font-mono flex-1">Base URL: <span className="text-primary">http://localhost:8080</span></code>
          </div>
        </div>

        {/* Endpoints Table */}
        <div className="max-w-5xl mx-auto px-6">
          <div className="border border-zinc-800 rounded-2xl bg-zinc-950/50 overflow-hidden">
            <div className="p-6 border-b border-zinc-800">
              <h2 className="text-xl font-bold text-white">Available Endpoints</h2>
              <p className="text-sm text-zinc-500 mt-1">All authenticated endpoints require a valid <code className="text-primary text-xs">jwt_session</code> HttpOnly cookie.</p>
            </div>

            <div className="divide-y divide-zinc-800/50">
              {endpoints.map((ep, i) => (
                <div key={i} className="p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 hover:bg-zinc-900/30 transition-colors">
                  <span className={`text-xs font-bold font-mono px-2.5 py-1 rounded border w-fit ${getMethodColor(ep.method)}`}>
                    {ep.method}
                  </span>
                  <code className="text-sm font-mono text-zinc-300 sm:min-w-[260px]">{ep.path}</code>
                  <p className="text-sm text-zinc-500 flex-1">{ep.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ApiReference;
