import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Activity, CheckCircle2, AlertTriangle, XCircle, Clock } from 'lucide-react';

const Status = () => {
  const getStatusIcon = (status) => {
    switch (status) {
      case 'operational': return <CheckCircle2 className="w-5 h-5 text-emerald-500" />;
      case 'degraded': return <AlertTriangle className="w-5 h-5 text-yellow-500" />;
      case 'outage': return <XCircle className="w-5 h-5 text-red-500" />;
      default: return null;
    }
  };

  const systems = [
    { name: "Global Identity API", status: "operational", uptime: "99.99%" },
    { name: "Cryptographic Vault Engine", status: "operational", uptime: "100.00%" },
    { name: "Web Application Console", status: "operational", uptime: "99.98%" },
    { name: "Asynchronous Audit Logging", status: "degraded", uptime: "98.50%" },
    { name: "Email Notification Delivery", status: "operational", uptime: "99.95%" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-black text-zinc-300 font-sans">
      <Navbar />

      <main className="flex-1 w-full pb-32">
        <section className="pt-24 pb-16 md:pt-32 md:pb-24 px-6 relative overflow-hidden text-center flex flex-col items-center">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-xl h-[300px] bg-emerald-500/10 rounded-full blur-[100px] opacity-50 pointer-events-none" />

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 mb-6 animate-in fade-in slide-in-from-bottom-4 duration-700 relative z-10">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-emerald-500">All Systems Operational</span>
          </div>

          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.1] bg-gradient-to-br from-white via-zinc-200 to-zinc-600 bg-clip-text text-transparent mb-6 animate-in fade-in slide-in-from-bottom-6 duration-700 delay-100 relative z-10">
            System Status
          </h1>
          
          <p className="text-zinc-500 font-medium tracking-wide animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
            Last updated: <span className="text-zinc-300">Just now</span>
          </p>
        </section>

        <div className="max-w-4xl mx-auto px-6">
          <div className="mb-12 border border-zinc-800 bg-zinc-950/50 rounded-2xl overflow-hidden shadow-2xl">
            <div className="p-6 border-b border-zinc-800 flex items-center justify-between">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <Activity className="w-5 h-5 text-primary" />
                Infrastructure Metrics
              </h2>
              <span className="text-xs text-zinc-500 uppercase tracking-wider font-semibold">Uptime (90 Days)</span>
            </div>
            <div className="divide-y divide-zinc-800/50">
              {systems.map((sys, idx) => (
                <div key={idx} className="p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-zinc-900/30 transition-colors">
                  <div className="flex items-center gap-4">
                    {getStatusIcon(sys.status)}
                    <div>
                      <h3 className="text-zinc-200 font-medium">{sys.name}</h3>
                      <p className="text-xs text-zinc-500 capitalize mt-1">{sys.status}</p>
                    </div>
                  </div>
                  <div className="flex items-center sm:justify-end gap-2">
                    <span className="text-sm font-mono text-zinc-400">{sys.uptime}</span>
                    <div className="w-24 h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full ${sys.status === 'operational' ? 'bg-emerald-500' : sys.status === 'degraded' ? 'bg-yellow-500' : 'bg-red-500'}`}
                        style={{ width: sys.uptime }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-xl font-bold text-white mb-6 border-b border-zinc-800 pb-4">Past Incidents</h2>
            <div className="border border-zinc-800 rounded-xl p-8 bg-zinc-950/30 text-center">
              <Clock className="w-8 h-8 text-zinc-600 mx-auto mb-3" />
              <p className="text-zinc-400 font-medium">No incidents reported in the last 14 days.</p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Status;
