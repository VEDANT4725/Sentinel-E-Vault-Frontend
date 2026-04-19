import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getAuditLogs } from '@/Api';
import { Shield, Eye, Plus, Trash2, Pencil, Share2, Check, X, KeyRound, Monitor, User, Clock, Loader2 } from 'lucide-react';

const NotificationPopover = ({ onClose }) => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRecentLogs = async () => {
      try {
        setLoading(true);
        const data = await getAuditLogs();
        const sortedLogs = Array.isArray(data) ? data : [];
        setLogs(sortedLogs.slice(0, 3));
      } catch (err) {
        console.error('Failed to fetch notifications:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchRecentLogs();
  }, []);

  const getLogConfig = (action) => {
    switch (action) {
      case 'VAULT_CREATED': return { icon: Shield, color: 'text-indigo-400' };
      case 'SECRET_CREATED': return { icon: Plus, color: 'text-emerald-400' };
      case 'SECRET_VIEWED': return { icon: Eye, color: 'text-sky-400' };
      case 'SECRET_UPDATED': return { icon: Pencil, color: 'text-amber-400' };
      case 'SECRET_DELETED': return { icon: Trash2, color: 'text-rose-400' };
      case 'INVITE_SENT': return { icon: Share2, color: 'text-violet-400' };
      case 'LOGIN_SUCCESS': return { icon: Monitor, color: 'text-cyan-400' };
      case 'PROFILE_UPDATED': return { icon: User, color: 'text-blue-400' };
      default: return { icon: KeyRound, color: 'text-slate-400' };
    }
  };

  const formatRelativeTime = (timestamp) => {
    if (!timestamp) return '';
    const now = new Date();
    const then = new Date(timestamp);
    const diffInSeconds = Math.floor((now - then) / 1000);

    if (diffInSeconds < 60) return 'Just now';
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
    return `${Math.floor(diffInSeconds / 86400)}d ago`;
  };

  return (
    <div className="absolute right-0 mt-2 w-80 bg-card border border-border rounded-xl shadow-2xl z-50 overflow-hidden animate-in fade-in zoom-in duration-200">
      <div className="p-4 border-b border-border flex items-center justify-between bg-accent/30">
        <h3 className="text-sm font-semibold text-foreground">Recent Activity</h3>
        <span className="text-[10px] uppercase tracking-wider text-primary font-bold">Live Feed</span>
      </div>

      <div className="max-h-[320px] overflow-y-auto">
        {loading ? (
          <div className="p-8 flex flex-col items-center justify-center gap-2 text-muted-foreground">
            <Loader2 className="w-5 h-5 animate-spin text-primary" />
            <p className="text-xs">Updating logs...</p>
          </div>
        ) : logs.length === 0 ? (
          <div className="p-8 text-center text-muted-foreground">
            <Clock className="w-8 h-8 opacity-20 mx-auto mb-2" />
            <p className="text-xs">No recent activity detected.</p>
          </div>
        ) : (
          <div className="divide-y divide-border/50">
            {logs.map((log) => {
              const { icon: Icon, color } = getLogConfig(log.action);
              return (
                <div key={log.id} className="p-3 hover:bg-accent/50 transition-colors cursor-default">
                  <div className="flex gap-3">
                    <div className={`mt-0.5 ${color}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-foreground line-clamp-1">
                        {log.action?.replace(/_/g, ' ')}
                      </p>
                      <p className="text-[10px] text-muted-foreground mt-0.5 line-clamp-1">
                        {log.resource || 'System Event'} • {log.userEmail?.split('@')[0]}
                      </p>
                      <p className="text-[10px] text-primary mt-1 font-medium">
                        {formatRelativeTime(log.timestamp)}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <Link
        to="/audit-logs"
        onClick={onClose}
        className="block p-3 text-center text-xs font-medium text-primary hover:bg-primary/10 transition-colors border-t border-border"
      >
        View All Audit Logs
      </Link>
    </div>
  );
};

export default NotificationPopover;
