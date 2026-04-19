import React from 'react';
import { X, ShieldCheck, Lock, Eye, FileText, Server, AlertTriangle, Fingerprint } from 'lucide-react';

const SecurityProtocolModal = ({ isOpen, onClose, onAccept }) => {
  if (!isOpen) return null;

  const protocols = [
    {
      icon: Lock,
      title: "End-to-End Encryption",
      desc: "All secrets stored in E-Vault are encrypted using AES-256-GCM encryption at rest. Decryption keys are derived from your master password and never stored on our servers."
    },
    {
      icon: Fingerprint,
      title: "Zero-Knowledge Architecture",
      desc: "E-Vault operates under a strict zero-knowledge model. Our servers never have access to your plaintext secrets. If you lose your master credentials, we cannot recover your data."
    },
    {
      icon: Eye,
      title: "Audit Logging & Monitoring",
      desc: "Every action performed within your vault — including reads, writes, shares, and deletions — is permanently recorded in an immutable, append-only audit log for compliance and forensic review."
    },
    {
      icon: Server,
      title: "Session & Access Control",
      desc: "Authentication sessions are managed via secure HttpOnly cookies with strict expiration policies. Concurrent sessions are monitored and can be revoked from the Settings panel at any time."
    },
    {
      icon: FileText,
      title: "Data Retention Policy",
      desc: "Your encrypted vault data is retained as long as your account is active. Upon account deletion, all associated data including secrets, audit logs, and session records are permanently purged within 30 days."
    },
    {
      icon: AlertTriangle,
      title: "Incident Response",
      desc: "In the event of a detected security breach, all active sessions are immediately invalidated, affected users are notified via email, and a mandatory password reset is enforced across the platform."
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />

      {/* Modal */}
      <div className="relative w-full max-w-2xl max-h-[85vh] bg-zinc-950 border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col animate-in fade-in zoom-in-95 duration-300">
        {/* Header */}
        <div className="p-6 border-b border-zinc-800 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              <ShieldCheck className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">Security Protocol</h2>
              <p className="text-xs text-zinc-500">Sentinel E-Vault — Operational Security Agreement</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-zinc-800 transition-colors text-zinc-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          <p className="text-sm text-zinc-400 leading-relaxed">
            By creating an account and using the Sentinel E-Vault platform, you acknowledge and agree to the following security protocols, data handling procedures, and operational commitments:
          </p>

          <div className="space-y-4">
            {protocols.map((item, i) => (
              <div key={i} className="p-4 border border-zinc-800 rounded-xl bg-zinc-900/30 flex gap-4">
                <div className="p-2 bg-primary/10 rounded-lg h-fit shrink-0">
                  <item.icon className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white mb-1">{item.title}</h3>
                  <p className="text-xs text-zinc-500 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 border border-amber-500/20 rounded-xl bg-amber-500/5">
            <p className="text-xs text-amber-400/80 leading-relaxed">
              <strong>Important:</strong> E-Vault uses a zero-knowledge encryption model. This means that if you forget your master password, we cannot recover or reset your encrypted data. You are solely responsible for maintaining access to your credentials.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-zinc-800 shrink-0">
          <button
            onClick={onAccept || onClose}
            className="w-full py-2.5 bg-primary text-black font-semibold rounded-lg text-sm hover:opacity-90 transition-opacity"
          >
            I Understand & Accept
          </button>
        </div>
      </div>
    </div>
  );
};

export default SecurityProtocolModal;
