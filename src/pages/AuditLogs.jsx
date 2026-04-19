import { useState, useEffect, useCallback } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Search, Download, Eye, Plus, Trash2, Pencil, Share2, Check, X, Shield, Loader2, KeyRound, Monitor, User } from 'lucide-react';
import { getAuditLogs } from '@/Api';
import { toast } from '@/hooks/use-toast';

const AuditLogs = () => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 6;

  const fetchLogs = useCallback(async () => {
    try {
      setLoading(true);
      const data = await getAuditLogs();
      setLogs(Array.isArray(data) ? data : []);
      setCurrentPage(1); // Reset to first page on refresh
    } catch (err) {
      toast({ 
      title: 'Error', 
      description: err.message || 'Failed to load audit logs', 
      variant: 'destructive' 
      });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchLogs();
  }, [fetchLogs]);

  const getLogConfig = (action) => {
    switch (action) {
      case 'VAULT_CREATED':
        return { icon: Shield, color: 'bg-indigo-500/20 text-indigo-400', label: 'Vault Created' };
      case 'SECRET_CREATED':
        return { icon: Plus, color: 'bg-emerald-500/20 text-emerald-400', label: 'Secret Added' };
      case 'SECRET_VIEWED':
        return { icon: Eye, color: 'bg-sky-500/20 text-sky-400', label: 'Secret Viewed' };
      case 'SECRET_UPDATED':
        return { icon: Pencil, color: 'bg-amber-500/20 text-amber-400', label: 'Secret Updated' };
      case 'SECRET_DELETED':
        return { icon: Trash2, color: 'bg-rose-500/20 text-rose-400', label: 'Secret Deleted' };
      case 'INVITE_SENT':
        return { icon: Share2, color: 'bg-violet-500/20 text-violet-400', label: 'Invite Sent' };
      case 'INVITE_ACCEPTED':
        return { icon: Check, color: 'bg-green-500/20 text-green-400', label: 'Invite Accepted' };
      case 'INVITE_REJECTED':
        return { icon: X, color: 'bg-red-500/20 text-red-400', label: 'Invite Rejected' };
      case 'LOGIN_SUCCESS':
        return { icon: Monitor, color: 'bg-cyan-500/20 text-cyan-400', label: 'Login Success' };
      case 'LOGIN_FAILED':
        return { icon: Shield, color: 'bg-red-500/20 text-red-400', label: 'Login Failed' };
      case 'PROFILE_UPDATED':
        return { icon: User, color: 'bg-blue-500/20 text-blue-400', label: 'Profile Updated' };
      case 'PASSWORD_CHANGED':
        return { icon: KeyRound, color: 'bg-orange-500/20 text-orange-400', label: 'Password Changed' };
      case 'USER_SIGNUP':
        return { icon: Plus, color: 'bg-purple-500/20 text-purple-400', label: 'New Signup' };
      case 'SESSION_REVOKED':
        return { icon: Monitor, color: 'bg-zinc-500/20 text-zinc-400', label: 'Session Revoked' };
      default:
        return { icon: KeyRound, color: 'bg-slate-500/20 text-slate-400', label: action };
    }
  };

  const filteredLogs = logs.filter(log => 
    log.action?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    log.resource?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    log.userEmail?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Pagination Logic
  const totalPages = Math.ceil(filteredLogs.length / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const paginatedLogs = filteredLogs.slice(startIndex, startIndex + pageSize);

  const formatTime = (timestamp) => {
    if (!timestamp) return 'Unknown';
    const date = new Date(timestamp);
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  return (
    <DashboardLayout>
      <div className="space-y-8 animate-fade-in">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Audit Logs</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Track all activities and security events in your vault system
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[200px] max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input 
              className="vault-input w-full pl-9 text-sm" 
              placeholder="Search by action, resource or user..." 
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1); // Reset to first page on search
              }}
            />
          </div>
          <button 
            onClick={fetchLogs}
            className="flex items-center gap-2 px-4 py-2 border border-border rounded-lg text-sm text-foreground hover:bg-accent transition-colors"
          >
            <Loader2 className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} /> Refresh
          </button>
        </div>

        {/* Logs Table */}
        <div className="vault-card p-0 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[650px]">
              <thead>
                <tr className="border-b border-border">
                  <th className="vault-label text-left px-6 py-4">Action</th>
                  <th className="vault-label text-left px-4 py-4">User</th>
                  <th className="vault-label text-left px-4 py-4">Resource</th>
                  <th className="vault-label text-left px-4 py-4">Timestamp</th>
                  <th className="vault-label text-left px-4 py-4">Status</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="5" className="px-6 py-12 text-center text-muted-foreground">
                      <div className="flex flex-col items-center gap-3">
                        <Loader2 className="w-8 h-8 animate-spin text-primary" />
                        <p>Fetching activity logs...</p>
                      </div>
                    </td>
                  </tr>
                ) : paginatedLogs.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="px-6 py-12 text-center text-muted-foreground">
                      <div className="flex flex-col items-center gap-3">
                        <Shield className="w-12 h-12 opacity-20" />
                        <p>No activity logs found matching your criteria.</p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  paginatedLogs.map((log) => {
                    const config = getLogConfig(log.action);
                    const Icon = config.icon || KeyRound;
                    return (
                      <tr
                        key={log.id}
                        className="border-b border-border/50 hover:bg-accent/30 transition-colors"
                      >
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div
                              className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${config.color}`}
                            >
                              <Icon className="w-4 h-4" />
                            </div>
                            <span className="text-sm font-medium text-foreground">{config.label}</span>
                          </div>
                        </td>
                        <td className="px-4 py-4">
                          <div className="flex items-center gap-2">
                            <div className="w-7 h-7 rounded-full bg-accent flex items-center justify-center text-[10px] text-foreground font-semibold shrink-0">
                              {log.userEmail?.charAt(0).toUpperCase()}
                            </div>
                            <span className="text-sm text-muted-foreground">{log.userEmail}</span>
                          </div>
                        </td>
                        <td className="px-4 py-4">
                          <code className="text-xs bg-accent px-2 py-1 rounded text-muted-foreground">
                            {log.resource || 'N/A'}
                          </code>
                        </td>
                        <td className="px-4 py-4 text-sm text-muted-foreground whitespace-nowrap">
                          {formatTime(log.timestamp)}
                        </td>
                        <td className="px-4 py-4">
                          <span
                            className={`vault-badge border border-border text-xs ${log.status === 'SUCCESS' ? 'text-success' : 'text-danger'}`}
                          >
                            <span
                              className={`status-dot ${log.status === 'SUCCESS' ? 'bg-success' : 'bg-destructive'}`}
                            />
                            {log.status}
                          </span>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
          
          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="px-6 py-4 border-t border-border flex items-center justify-between">
              <span className="text-sm text-muted-foreground">
                Showing {startIndex + 1} to {Math.min(startIndex + pageSize, filteredLogs.length)} of {filteredLogs.length} logs
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="px-3 py-1.5 border border-border rounded-lg text-sm text-foreground hover:bg-accent disabled:opacity-50 transition-colors"
                >
                  Previous
                </button>
                <div className="flex items-center">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={`w-8 h-8 text-sm rounded-lg transition-colors ${
                        currentPage === page ? 'bg-primary text-primary-foreground font-medium' : 'text-muted-foreground hover:text-foreground hover:bg-accent'
                      }`}
                    >
                      {page}
                    </button>
                  ))}
                </div>
                <button
                  onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                  className="px-3 py-1.5 border border-border rounded-lg text-sm text-foreground hover:bg-accent disabled:opacity-50 transition-colors"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AuditLogs;
