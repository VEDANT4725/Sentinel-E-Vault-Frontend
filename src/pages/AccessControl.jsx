import DashboardLayout from '@/components/DashboardLayout';
import { UserPlus, CheckCircle, XCircle, Loader2, ShieldCheck, ShieldAlert, ShieldMinus } from 'lucide-react';
import { useState, useEffect } from 'react';
import { getSentInvites } from '@/Api';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';

// Mock data removed for real-time mapping

const permissions = [
  { action: 'View Secrets', admin: true, editor: true, viewer: true },
  { action: 'Add Secrets', admin: true, editor: true, viewer: false },
  { action: 'Delete Secrets', admin: true, editor: false, viewer: false },
  { action: 'Share Vault', admin: true, editor: false, viewer: false },
];

const AccessControl = () => {
  const [addUserOpen, setAddUserOpen] = useState(false);
  const [tokens, setTokens] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadAccessData = async () => {
      try {
        setLoading(true);
        const invites = await getSentInvites();
        const list = Array.isArray(invites) ? invites : [];

        // Group by unique email
        const grouped = list.reduce((acc, invite) => {
          const email = invite.email;
          if (!acc[email]) {
            acc[email] = {
              email: email,
              name: email.split('@')[0], // Extract name from email as fallback
              roles: new Set(),
              lastActive: 'Active', // Mocking activity as backend might not have it
              status: invite.status
            };
          }
          acc[email].roles.add(invite.role.toUpperCase());
          return acc;
        }, {});

        const processed = Object.values(grouped).map(u => {
          const rolesArray = Array.from(u.roles).sort();
          const hasEditor = u.roles.has('EDITOR');
          const hasViewer = u.roles.has('VIEWER');

          let access = 'Read';
          let accessDot = 'bg-primary';
          
          if (hasEditor && hasViewer) {
            access = 'Full';
            accessDot = 'bg-success';
          } else if (hasViewer && !hasEditor) {
            access = 'Limited';
            accessDot = 'bg-muted-foreground';
          } else if (hasEditor) {
            access = 'Advanced';
            accessDot = 'bg-warning';
          }

          return {
            ...u,
            displayRole: rolesArray.join(' / '),
            access: access,
            accessDot: accessDot,
            avatar: u.name.substring(0, 2).toUpperCase()
          };
        });

        setTokens(processed);
      } catch (err) {
        console.error('Failed to load access tokens:', err);
      } finally {
        setLoading(false);
      }
    };
    loadAccessData();
  }, []);

  return (
    <DashboardLayout>
      <div className="space-y-8 animate-fade-in">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Access Control</h1>
            <p className="text-sm text-muted-foreground mt-1">
              Manage who can access your vaults and secrets with granular precision.
            </p>
          </div>
          <button
            onClick={() => setAddUserOpen(true)}
            className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground text-sm font-medium rounded-lg hover:opacity-90 transition-opacity self-start"
          >
            <UserPlus className="w-4 h-4" /> Add User
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Users Table */}
          <div className="lg:col-span-2 vault-card">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-foreground">Active Access Tokens</h3>
              <span className="vault-badge border border-border text-[10px] font-bold text-muted-foreground uppercase tracking-widest bg-accent/30">
                {tokens.length} Total {tokens.length === 1 ? 'User' : 'Users'}
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[500px]">
                <thead>
                  <tr className="border-b border-border">
                    <th className="vault-label text-left pb-3">User Name</th>
                    <th className="vault-label text-left pb-3">Role</th>
                    <th className="vault-label text-left pb-3">Access Level</th>
                    <th className="vault-label text-left pb-3">Last Active</th>
                    <th className="vault-label text-left pb-3">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    <tr>
                      <td colSpan="5" className="py-12 text-center text-muted-foreground">
                        <Loader2 className="w-6 h-6 animate-spin mx-auto mb-2 opacity-50" />
                        Analyzing active access tokens...
                      </td>
                    </tr>
                  ) : tokens.length === 0 ? (
                    <tr>
                      <td colSpan="5" className="py-12 text-center text-muted-foreground italic">
                        No active access tokens found. Invite users to see them here.
                      </td>
                    </tr>
                  ) : (
                    tokens.map((u) => (
                      <tr
                        key={u.email}
                        className="border-b border-border/50 hover:bg-accent/30 transition-colors"
                      >
                        <td className="py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-[10px] font-bold text-primary border border-primary/20">
                              {u.avatar}
                            </div>
                            <div className="min-w-0">
                              <p className="text-sm font-semibold text-foreground truncate">{u.name}</p>
                              <p className="text-[10px] text-muted-foreground truncate">{u.email}</p>
                            </div>
                          </div>
                        </td>
                        <td className="py-4">
                          <span className={`px-2 py-0.5 rounded text-[9px] font-bold border border-white/5 bg-accent/50 text-foreground uppercase tracking-wider`}>
                            {u.displayRole}
                          </span>
                        </td>
                        <td className="py-4">
                          <span className="flex items-center gap-1.5 text-xs font-medium text-foreground">
                            <span className={`w-1.5 h-1.5 rounded-full ${u.accessDot}`} /> {u.access}
                          </span>
                        </td>
                        <td className="py-4 text-xs text-muted-foreground">{u.lastActive}</td>
                        <td className="py-4">
                          <button className="text-[10px] font-bold uppercase tracking-widest text-primary hover:text-primary-foreground hover:bg-primary px-2 py-1 rounded transition-all">
                            Manage
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Permissions Matrix */}
          <div className="vault-card">
            <h3 className="font-semibold text-foreground mb-1">Permissions Matrix</h3>
            <p className="text-xs text-muted-foreground mb-4">Role-based access definitions.</p>
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="vault-label text-left pb-2 text-[10px]">Action</th>
                  <th className="vault-label text-center pb-2 text-[10px]">ADM</th>
                  <th className="vault-label text-center pb-2 text-[10px]">EDI</th>
                  <th className="vault-label text-center pb-2 text-[10px]">VIE</th>
                </tr>
              </thead>
              <tbody>
                {permissions.map((p) => (
                  <tr key={p.action} className="border-b border-border/30">
                    <td className="py-2 text-xs text-muted-foreground">{p.action}</td>
                    {[p.admin, p.editor, p.viewer].map((v, i) => (
                      <td key={i} className="py-2 text-center">
                        {v ? (
                          <CheckCircle className="w-4 h-4 text-primary mx-auto" />
                        ) : (
                          <XCircle className="w-4 h-4 text-muted-foreground/40 mx-auto" />
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="mt-4 p-3 bg-accent/50 rounded-lg flex items-start gap-2">
              <span className="text-primary text-xs mt-0.5">ℹ</span>
              <p className="text-xs text-muted-foreground">
                Changes to the matrix will apply immediately to all users assigned to those specific
                roles.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Add User Modal */}
      <Dialog open={addUserOpen} onOpenChange={setAddUserOpen}>
        <DialogContent className="bg-card border-border">
          <DialogHeader>
            <DialogTitle className="text-foreground">Add New User</DialogTitle>
            <DialogDescription>Invite a team member to access vault resources.</DialogDescription>
          </DialogHeader>
          <form
            className="space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              setAddUserOpen(false);
            }}
          >
            <div>
              <label className="vault-label mb-2 block">Full Name</label>
              <input className="vault-input w-full" placeholder="e.g., Jane Smith" />
            </div>
            <div>
              <label className="vault-label mb-2 block">Email Address</label>
              <input className="vault-input w-full" type="email" placeholder="user@company.com" />
            </div>
            <div>
              <label className="vault-label mb-2 block">Role</label>
              <select className="vault-input w-full">
                <option>Viewer</option>
                <option>Editor</option>
                <option>Admin</option>
              </select>
            </div>
            <div>
              <label className="vault-label mb-2 block">Access Level</label>
              <select className="vault-input w-full">
                <option>Limited</option>
                <option>Read</option>
                <option>Full</option>
              </select>
            </div>
            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setAddUserOpen(false)}
                className="px-4 py-2 border border-border rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-primary text-primary-foreground text-sm font-medium rounded-lg hover:opacity-90 transition-opacity"
              >
                Add User
              </button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
};

export default AccessControl;
