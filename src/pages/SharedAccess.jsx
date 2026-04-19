import { useState, useEffect, useCallback } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Share2, Check, X, Shield, Lock, Loader2, KeyRound, Eye, Copy, Pencil, EyeOff, Send, Inbox } from 'lucide-react';
import { getPendingInvites, acceptInvite, rejectInvite, getSharedVaults, viewSecret, updateSecret, getSentInvites } from '@/Api';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { toast } from '@/hooks/use-toast';

const SharedAccess = () => {
  const [invites, setInvites] = useState([]);
  const [loadingInvites, setLoadingInvites] = useState(true);

  const [vaults, setVaults] = useState([]);
  const [loadingVaults, setLoadingVaults] = useState(true);

  const [sentInvites, setSentInvites] = useState([]);
  const [loadingSentInvites, setLoadingSentInvites] = useState(true);

  const [activeTab, setActiveTab] = useState('received'); // 'received', 'sent', 'vaults'

  const [actionLoading, setActionLoading] = useState(null);

  // View Secret modal states
  const [viewOpen, setViewOpen] = useState(false);
  const [viewTargetId, setViewTargetId] = useState(null);
  const [viewTargetName, setViewTargetName] = useState('');
  const [viewPassword, setViewPassword] = useState('');
  const [decryptedValue, setDecryptedValue] = useState(null);
  const [viewLoading, setViewLoading] = useState(false);
  const [viewError, setViewError] = useState('');

  const handleOpenView = (id, name) => {
    setViewTargetId(id);
    setViewTargetName(name);
    setViewPassword('');
    setDecryptedValue(null);
    setViewError('');
    setViewOpen(true);
  };

  const handleViewSubmit = async (e) => {
    e.preventDefault();
    if (!viewPassword) return;

    setViewLoading(true);
    setViewError('');
    try {
      const decrypted = await viewSecret(viewTargetId, viewPassword);
      setDecryptedValue(decrypted);
    } catch (err) {
      setViewError(err.message || 'Wrong password or unauthorized');
    } finally {
      setViewLoading(false);
    }
  };

  // Edit Secret modal states
  const [editOpen, setEditOpen] = useState(false);
  const [editTargetId, setEditTargetId] = useState(null);
  const [editName, setEditName] = useState('');
  const [editValue, setEditValue] = useState('');
  const [editType, setEditType] = useState('API Key');
  const [editLoading, setEditLoading] = useState(false);
  const [editShowValue, setEditShowValue] = useState(false);

  const handleOpenEdit = (s) => {
    setEditTargetId(s.id);
    setEditName(s.key || s.name || '');

    let uiType = 'API Key';
    if (s.type) {
      const t = s.type.toLowerCase();
      if (t.includes('password')) uiType = 'Password';
      else if (t.includes('token')) uiType = 'Token';
      else if (t.includes('certificate')) uiType = 'Certificate';
    }
    setEditType(uiType);
    setEditValue(''); // Do NOT prefill value
    setEditShowValue(false);
    setEditOpen(true);
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    if (!editName) return;

    setEditLoading(true);
    try {
      const formattedType = editType.toUpperCase().replace(/\s+/g, '_');

      const payload = {
        name: editName,
        type: formattedType,
      };

      if (editValue.trim() !== '') {
        payload.value = editValue;
      }

      await updateSecret(editTargetId, payload);
      toast({ title: 'Success', description: 'Secret successfully updated.' });
      setEditOpen(false);
      loadVaults(); // Refresh the list
    } catch (err) {
      toast({ title: 'Error', description: err.message || 'Failed to update secret', variant: 'destructive' });
    } finally {
      setEditLoading(false);
    }
  };

  const loadInvites = useCallback(async () => {
    try {
      setLoadingInvites(true);
      const data = await getPendingInvites();
      setInvites(Array.isArray(data) ? data : []);
    } catch (err) {
      toast({ title: 'Error', description: err.message || 'Failed to load invites', variant: 'destructive' });
    } finally {
      setLoadingInvites(false);
    }
  }, []);

  const loadVaults = useCallback(async () => {
    try {
      setLoadingVaults(true);
      const data = await getSharedVaults();
      setVaults(Array.isArray(data) ? data : []);
    } catch (err) {
      toast({ title: 'Error', description: err.message || 'Failed to load shared vaults', variant: 'destructive' });
    } finally {
      setLoadingVaults(false);
    }
  }, []);

  const loadSentInvites = useCallback(async () => {
    try {
      setLoadingSentInvites(true);
      const data = await getSentInvites();
      setSentInvites(Array.isArray(data) ? data : []);
    } catch (err) {
      toast({ title: 'Error', description: err.message || 'Failed to load sent invites', variant: 'destructive' });
    } finally {
      setLoadingSentInvites(false);
    }
  }, []);

  useEffect(() => {
    loadInvites();
    loadVaults();
    loadSentInvites();
  }, [loadInvites, loadVaults, loadSentInvites]);

  const handleAccept = async (id) => {
    setActionLoading(`accept-${id}`);
    try {
      await acceptInvite(id);
      toast({ title: 'Success', description: 'Invite accepted.' });
      loadInvites();
      loadVaults(); // refresh vaults because we just got a new one
    } catch (err) {
      toast({ title: 'Error', description: err.message || 'Failed to accept invite', variant: 'destructive' });
    } finally {
      setActionLoading(null);
    }
  };

  const handleReject = async (id) => {
    setActionLoading(`reject-${id}`);
    try {
      await rejectInvite(id);
      toast({ title: 'Success', description: 'Invite rejected.' });
      loadInvites();
    } catch (err) {
      toast({ title: 'Error', description: err.message || 'Failed to reject invite', variant: 'destructive' });
    } finally {
      setActionLoading(null);
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-8 animate-fade-in">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Shared Access</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Manage your invitations and access secrets shared with you.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center gap-1 p-1 bg-accent/20 rounded-xl border border-border/50 max-w-fit">
          <button
            onClick={() => setActiveTab('received')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              activeTab === 'received' 
                ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/20' 
                : 'text-muted-foreground hover:text-foreground hover:bg-accent/40'
            }`}
          >
            <Inbox className="w-4 h-4" />
            Inbox
            {invites.length > 0 && (
              <span className="ml-1 px-1.5 py-0.5 text-[10px] bg-primary-foreground text-primary rounded-full font-bold">
                {invites.length}
              </span>
            )}
          </button>
          <button
            onClick={() => setActiveTab('sent')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              activeTab === 'sent' 
                ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/20' 
                : 'text-muted-foreground hover:text-foreground hover:bg-accent/40'
            }`}
          >
            <Send className="w-4 h-4" />
            Sent
            {sentInvites.length > 0 && (
              <span className={`ml-1 px-1.5 py-0.5 text-[10px] rounded-full font-bold ${activeTab === 'sent' ? 'bg-primary-foreground text-primary' : 'bg-accent text-muted-foreground'}`}>
                {sentInvites.length}
              </span>
            )}
          </button>
          <button
            onClick={() => setActiveTab('vaults')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              activeTab === 'vaults' 
                ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/20' 
                : 'text-muted-foreground hover:text-foreground hover:bg-accent/40'
            }`}
          >
            <Shield className="w-4 h-4" />
            Shared Secrets
            {vaults.length > 0 && (
              <span className={`ml-1 px-1.5 py-0.5 text-[10px] rounded-full font-bold ${activeTab === 'vaults' ? 'bg-primary-foreground text-primary' : 'bg-accent text-muted-foreground'}`}>
                {vaults.length}
              </span>
            )}
          </button>
        </div>

        {/* Tab Content */}
        <div className="mt-6">
          {activeTab === 'received' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-foreground">Pending Invites</h2>
                <span className="text-xs text-muted-foreground bg-accent/30 px-2 py-1 rounded">Received</span>
              </div>
              {loadingInvites ? (
                <div className="flex items-center gap-2 text-muted-foreground text-sm py-12 justify-center">
                  <Loader2 className="w-5 h-5 animate-spin" /> Loading invitations...
                </div>
              ) : invites.length === 0 ? (
                <div className="vault-card p-12 text-center text-muted-foreground bg-accent/10 border-dashed">
                  <Inbox className="w-12 h-12 mx-auto mb-4 opacity-20" />
                  <p className="text-sm">No incoming invitations at the moment.</p>
                </div>
              ) : (
                <div className="flex flex-col gap-3">
                  {invites.map((invite) => (
                    <div key={invite.id} className="vault-card hover-glow flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 border-white/10 bg-card/95">
                      <div className="flex items-center gap-4 flex-1">
                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                          <KeyRound className="w-5 h-5 text-primary" />
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-semibold text-foreground truncate">
                              {invite.secretNames && invite.secretNames.length > 0
                                ? invite.secretNames.join(', ')
                                : invite.vaultName || `Vault #${invite.vaultId}`}
                            </h3>
                            <span className="text-[10px] uppercase font-bold text-primary bg-primary/5 px-2 py-0.5 rounded border border-primary/30 shrink-0">
                              {invite.role}
                            </span>
                          </div>
                          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                            <p className="text-xs text-muted-foreground">
                              Invited by: <span className="text-foreground">{invite.invitedBy || 'Admin'}</span>
                            </p>
                            {invite.vaultName && (
                              <p className="text-xs text-muted-foreground">
                                Vault: <span className="text-foreground">{invite.vaultName}</span>
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 sm:shrink-0">
                        <button
                          onClick={() => handleAccept(invite.id)}
                          disabled={!!actionLoading}
                          className="px-4 py-2 bg-success text-success-foreground text-xs font-semibold rounded hover:bg-success/90 transition-all disabled:opacity-50 flex items-center gap-1.5"
                        >
                          {actionLoading === `accept-${invite.id}` ? <Loader2 className="w-3 h-3 animate-spin" /> : <Check className="w-3 h-3" />} Accept
                        </button>
                        <button
                          onClick={() => handleReject(invite.id)}
                          disabled={!!actionLoading}
                          className="px-4 py-2 bg-destructive/10 text-destructive text-xs font-semibold rounded hover:bg-destructive/20 transition-all disabled:opacity-50 flex items-center gap-1.5"
                        >
                          {actionLoading === `reject-${invite.id}` ? <Loader2 className="w-3 h-3 animate-spin" /> : <X className="w-3 h-3" />} Reject
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'sent' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-foreground">Sent Invites</h2>
                <span className="text-xs text-muted-foreground bg-accent/30 px-2 py-1 rounded">Outgoing</span>
              </div>
              {loadingSentInvites ? (
                <div className="flex items-center gap-2 text-muted-foreground text-sm py-12 justify-center">
                  <Loader2 className="w-5 h-5 animate-spin" /> Loading sent invites...
                </div>
              ) : sentInvites.length === 0 ? (
                <div className="vault-card p-12 text-center text-muted-foreground bg-accent/10 border-dashed">
                  <Send className="w-12 h-12 mx-auto mb-4 opacity-20" />
                  <p className="text-sm">You haven't sent any invitations yet.</p>
                </div>
              ) : (
                <div className="flex flex-col gap-3">
                  {sentInvites.map((invite) => {
                    const statusColor = 
                      invite.status === 'ACCEPTED' ? 'text-success bg-success/10 border-success/20' :
                      invite.status === 'REJECTED' ? 'text-destructive bg-destructive/10 border-destructive/20' :
                      'text-warning bg-warning/10 border-warning/20';
                    
                    return (
                      <div key={invite.id} className="vault-card hover-glow flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 border-white/10 bg-card/95">
                        <div className="flex items-center gap-4 flex-1">
                          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                            <KeyRound className="w-5 h-5 text-primary" />
                          </div>
                          <div className="min-w-0">
                            <h3 className="font-semibold text-foreground mb-1 truncate">
                              {invite.secretNames && invite.secretNames.length > 0
                                ? invite.secretNames.join(', ')
                                : invite.vaultName || `Vault #${invite.vaultId}`}
                            </h3>
                            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                              <p className="text-xs text-muted-foreground whitespace-nowrap">
                                Recipient: <span className="text-foreground">{invite.email}</span>
                              </p>
                              <p className="text-xs text-muted-foreground whitespace-nowrap">
                                Role: <span className="text-foreground uppercase font-medium">{invite.role}</span>
                              </p>
                              {invite.vaultName && (
                                <p className="text-xs text-muted-foreground whitespace-nowrap">
                                  Vault: <span className="text-foreground">{invite.vaultName}</span>
                                </p>
                              )}
                            </div>
                          </div>
                        </div>
                        <div className="flex flex-col items-end gap-1.5 sm:shrink-0">
                          <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded border ${statusColor.replace('bg-success/10', 'bg-success/5').replace('border-success/20', 'border-success/30')}`}>
                            {invite.status}
                          </span>
                          <span className="text-[10px] text-muted-foreground whitespace-nowrap">
                            {invite.status === 'PENDING' ? 'Awaiting response...' : `Invitation ${invite.status.toLowerCase()}`}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {activeTab === 'vaults' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-foreground">Shared Secrets</h2>
                <span className="text-xs text-muted-foreground bg-accent/30 px-2 py-1 rounded">Accessed</span>
              </div>
              {loadingVaults ? (
                <div className="flex items-center gap-2 text-muted-foreground text-sm py-12 justify-center">
                  <Loader2 className="w-5 h-5 animate-spin" /> Loading accessible secrets...
                </div>
              ) : vaults.length === 0 ? (
                <div className="vault-card p-12 text-center text-muted-foreground bg-accent/10 border-dashed">
                  <Lock className="w-12 h-12 mx-auto mb-4 opacity-20" />
                  <p className="text-sm">No vaults or secrets shared with you yet.</p>
                </div>
              ) : (
                <div className="flex flex-col gap-6">
                  {vaults.map((vault) => (
                    <div key={vault.id || vault.vaultCode || Math.random()} className="vault-card hover-glow overflow-hidden p-0 border-white/10 bg-card/95">
                      <div className="flex items-center justify-between p-4 bg-primary/5 border-b border-white/5">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                            <Lock className="w-4 h-4 text-primary" />
                          </div>
                          <div>
                            <h3 className="font-bold text-foreground">{vault.name || vault.vaultName || 'Shared Vault'}</h3>
                            <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Secure Vault Access</p>
                          </div>
                        </div>
                        <span className="text-[10px] uppercase font-bold text-warning bg-warning/5 px-2 py-0.5 rounded border border-warning/30">
                          {vault.role || 'GUEST'}
                        </span>
                      </div>

                      <div className="p-4">
                        <div className="flex items-center gap-2 mb-3 px-1">
                          <div className="h-px bg-border/50 flex-1" />
                          <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest px-2">Allowed Secrets</span>
                          <div className="h-px bg-border/50 flex-1" />
                        </div>

                        {(!vault.secrets || vault.secrets.length === 0) ? (
                          <p className="text-xs text-muted-foreground italic text-center py-4">No specific secrets allocated or accessible.</p>
                        ) : (
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            {vault.secrets.map((secret, idx) => {
                              const isObject = typeof secret === 'object' && secret !== null;
                              const secretName = isObject && (secret.name || secret.key) ? (secret.name || secret.key) : (isObject ? `Secret #${secret.id || idx}` : `Secret ID: ${secret}`);
                              return (
                                <div key={secret.id || idx} className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/5 hover:bg-white/10 transition-colors group">
                                  <div className="flex items-center gap-3 min-w-0">
                                    <div className="w-7 h-7 rounded bg-accent/50 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                                      <KeyRound className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary transition-colors" />
                                    </div>
                                    <div className="min-w-0">
                                      <p className="text-sm font-medium text-foreground truncate">{secretName}</p>
                                      <p className="text-[10px] text-muted-foreground uppercase">{secret.type || 'SECRET'}</p>
                                    </div>
                                  </div>
                                  <div className="flex items-center gap-1">
                                    {secret.id && (
                                      <button
                                        onClick={() => handleOpenView(secret.id, secretName)}
                                        className="p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-white/10 transition-all"
                                        title="View Decrypted Secret"
                                      >
                                        <Eye className="w-4 h-4" />
                                      </button>
                                    )}
                                    {secret.id && vault.role === 'EDITOR' && (
                                      <button
                                        onClick={() => handleOpenEdit(secret)}
                                        className="p-1.5 rounded-md text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all"
                                        title="Edit Secret"
                                      >
                                        <Pencil className="w-4 h-4" />
                                      </button>
                                    )}
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
      
      {/* View Secret Modal */}
      <Dialog open={viewOpen} onOpenChange={setViewOpen}>
        <DialogContent className="bg-card border-border sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-foreground">View Shared Secret</DialogTitle>
            <DialogDescription>
              Enter your password to view the secret: <span className="font-semibold text-foreground">{viewTargetName}</span>
            </DialogDescription>
          </DialogHeader>
          {!decryptedValue ? (
            <form onSubmit={handleViewSubmit} className="space-y-4 pt-2">
              <input type="password" style={{ display: 'none' }} name="fakepasswordremembered" autoComplete="current-password" />
              <div>
                <label className="vault-label mb-2 block">Your Password</label>
                <div className="relative">
                  <input
                    type="password"
                    className="vault-input w-full"
                    placeholder="Enter password..."
                    value={viewPassword}
                    onChange={(e) => setViewPassword(e.target.value)}
                    autoComplete="off"
                    autoFocus
                  />
                  <Lock className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                </div>
                {viewError && <p className="text-xs text-destructive mt-1.5">{viewError}</p>}
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setViewOpen(false)}
                  className="px-4 py-2 border border-border rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-accent transition-colors disabled:opacity-50"
                  disabled={viewLoading}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={!viewPassword || viewLoading}
                  className="flex items-center gap-1.5 px-4 py-2 bg-primary text-primary-foreground text-sm font-medium rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50"
                >
                  {viewLoading ? (
                    <><Loader2 className="w-4 h-4 animate-spin" /> Verifying...</>
                  ) : (
                    <><Eye className="w-4 h-4" /> View Secret</>
                  )}
                </button>
              </div>
            </form>
          ) : (
            <div className="space-y-4 pt-2">
              <div>
                <label className="vault-label mb-2 block">Decrypted Value</label>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    readOnly
                    className="vault-input w-full font-mono text-sm bg-accent/30"
                    value={decryptedValue}
                  />
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(decryptedValue);
                      toast({ title: 'Copied', description: 'Secret copied to clipboard.' });
                    }}
                    className="p-2 border border-border rounded-lg text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
                    title="Copy value"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="flex justify-end pt-2">
                <button
                  onClick={() => setViewOpen(false)}
                  className="px-4 py-2 bg-secondary text-secondary-foreground text-sm font-medium rounded-lg hover:bg-secondary/80 transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
      {/* Edit Secret Modal */}
      <Dialog open={editOpen} onOpenChange={setEditOpen}>
        <DialogContent className="bg-card border-border">
          <DialogHeader>
            <DialogTitle className="text-foreground">Edit Shared Secret</DialogTitle>
            <DialogDescription>Modify settings for this shared secret.</DialogDescription>
          </DialogHeader>
          <form className="space-y-4" onSubmit={handleEditSubmit} autoComplete="off">
            <input type="text" style={{ display: 'none' }} name="fakeusernameremembered" autoComplete="username" />
            <input type="password" style={{ display: 'none' }} name="fakepasswordremembered" autoComplete="current-password" />

            <div>
              <label className="vault-label mb-2 block">Secret Name</label>
              <input
                className="vault-input w-full"
                placeholder="e.g., api-key-production"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                autoComplete="off"
                data-1p-ignore
                data-lpignore="true"
              />
            </div>
            <div>
              <label className="vault-label mb-2 block">Secret Value (Optional)</label>
              <div className="relative">
                <input
                  type={editShowValue ? 'text' : 'password'}
                  className="vault-input w-full pr-10 font-mono text-sm"
                  placeholder="Leave empty to keep unchanged"
                  value={editValue}
                  onChange={(e) => setEditValue(e.target.value)}
                  autoComplete="off"
                  data-1p-ignore
                  data-lpignore="true"
                />
                <button
                  type="button"
                  onClick={() => setEditShowValue(!editShowValue)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {editShowValue ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              <p className="text-xs text-muted-foreground mt-1.5 flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5 text-primary" />
                Provide a value ONLY if you want to update it.
              </p>
            </div>
            <div>
              <label className="vault-label mb-2 block">Type</label>
              <select
                className="vault-input w-full"
                value={editType}
                onChange={(e) => setEditType(e.target.value)}
              >
                <option>API Key</option>
                <option>Password</option>
                <option>Token</option>
                <option>Certificate</option>
              </select>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setEditOpen(false)}
                className="px-4 py-2 border border-border rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-accent transition-colors disabled:opacity-50"
                disabled={editLoading}
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={!editName || editLoading}
                className="flex items-center gap-1.5 px-4 py-2 bg-primary text-primary-foreground text-sm font-medium rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50"
              >
                {editLoading ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
};

export default SharedAccess;
