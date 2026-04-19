import DashboardLayout from '@/components/DashboardLayout';
import { Search, Plus, Eye, EyeOff, Copy, Trash2, Star, Shield, AlertTriangle, Clock, Lock, ArrowLeft, Inbox, Loader2, Pencil, Share2 } from 'lucide-react';
import { useState, useEffect, useCallback } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { getVaults, getSecretsByVault, createSecret, viewSecret, updateSecret, deleteSecret, sendInvite, getSentInvites } from '@/Api';
import { toast } from '@/hooks/use-toast';

const timeAgo = (dateStr) => {
  if (!dateStr) return 'Unknown';
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.max(0, Math.floor(diff / 60000));
  if (mins < 60) return `${mins} mins ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours} hours ago`;
  const days = Math.floor(hours / 24);
  if (days === 1) return 'Yesterday';
  return `${days} days ago`;
};

const getStatusInfo = (expiryTime) => {
  if (!expiryTime) return { label: 'Encrypted', colorClass: 'text-success', dotClass: 'bg-success' };

  const now = new Date();
  const expiry = new Date(expiryTime);
  const diffTime = expiry - now;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays < 0) return { label: 'Expired', colorClass: 'text-destructive', dotClass: 'bg-destructive' };
  if (diffDays <= 5) return { label: 'Expiring Soon', colorClass: 'text-warning', dotClass: 'bg-warning' };
  return { label: 'Encrypted', colorClass: 'text-success', dotClass: 'bg-success' };
};

const getTypeColor = (type) => {
  const t = (type || '').toLowerCase();
  if (t.includes('password')) return 'bg-warning/20 text-warning';
  if (t.includes('token')) return 'bg-success/20 text-success';
  if (t.includes('api')) return 'bg-primary/20 text-primary';
  return 'bg-muted/20 text-muted-foreground';
};

// ── Vault Selection View ──────────────────────────────────
const VaultSelectionView = () => {
  const navigate = useNavigate();
  const [vaults, setVaults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  const loadVaults = useCallback(async () => {
    try {
      setLoading(true);
      const data = await getVaults();
      const vaultList = Array.isArray(data) ? data : [];

      // Fetch sent invites for member count mapping
      let acceptedInvites = [];
      try {
        const invites = await getSentInvites();
        acceptedInvites = Array.isArray(invites) ? invites.filter(i => i.status === 'ACCEPTED') : [];
      } catch (e) {
        console.warn('Failed to fetch invites for selection mapping', e);
      }

      // Fetch secret counts and calculate member counts (excluding self)
      const enrichedVaults = await Promise.all(
        vaultList.map(async (v) => {
          try {
            const secrets = await getSecretsByVault(v.id || v.vaultCode);
            const collaborators = new Set(
              acceptedInvites
                .filter(i => {
                  const vId = String(v.id || '').toLowerCase();
                  const vCode = String(v.vaultCode || '').toLowerCase();
                  const invVId = String(i.vaultId || '').toLowerCase();
                  const invVCode = String(i.vaultCode || '').toLowerCase();
                  return (invVId === vId && vId !== '') || (invVCode === vCode && vCode !== '') || (i.vaultName === v.name && v.name !== '');
                })
                .map(i => i.email)
            ).size;

            return { 
              ...v, 
              secretsCount: Array.isArray(secrets) ? secrets.length : (v.secretsCount ?? 0),
              membersCount: collaborators
            };
          } catch (e) {
            return { ...v, secretsCount: v.secretsCount ?? 0, membersCount: v.membersCount ?? 0 };
          }
        })
      );

      setVaults(enrichedVaults);
    } catch (err) {
      console.error('Failed to load vaults:', err);
      if (err.message?.includes('401') || err.message?.includes('403')) {
        localStorage.removeItem('token');
        navigate('/login');
        return;
      }
      toast({
        title: 'Error',
        description: err.message || 'Failed to load vaults',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  }, [navigate]);

  useEffect(() => {
    loadVaults();
  }, [loadVaults]);

  const filteredVaults = vaults.filter((v) => {
    if (!search) return true;
    return (
      (v.name || '').toLowerCase().includes(search.toLowerCase()) ||
      (v.description || '').toLowerCase().includes(search.toLowerCase())
    );
  });

  const getStatusColor = (status) => {
    switch ((status || '').toUpperCase()) {
      case 'ACTIVE': return 'text-success';
      case 'LOCKED': return 'text-destructive';
      default: return 'text-muted-foreground';
    }
  };

  const getVaultIcon = (v) => {
    if ((v.status || '').toUpperCase() === 'LOCKED') return Shield;
    return Lock;
  };

  const pad = (n) => String(n).padStart(2, '0');

  const handleVaultClick = (v) => {
    const status = (v.status || '').toUpperCase();
    if (status === 'LOCKED') {
      toast({
        title: 'Vault Locked 🔒',
        description: `"${v.name}" is currently locked. Unlock it from the Vaults page to access secrets.`,
        variant: 'destructive',
      });
      return;
    }
    const id = v.id || v.vaultCode;
    navigate(`/secrets?vaultId=${id}`);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Select a Vault</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Choose a vault to view and manage its secrets.
        </p>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <input
          className="vault-input w-full pl-9 text-sm"
          placeholder="Search vaults..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Loading Skeleton */}
      {loading && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="vault-card animate-pulse">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-4 h-4 bg-muted rounded" />
                <div className="h-4 w-32 bg-muted rounded" />
              </div>
              <div className="h-3 w-full bg-muted rounded mb-4" />
              <div className="flex items-center gap-2 mb-4">
                <div className="flex-1 h-14 bg-muted rounded-lg" />
                <div className="flex-1 h-14 bg-muted rounded-lg" />
                <div className="flex-1 h-14 bg-muted rounded-lg" />
              </div>
              <div className="h-2 w-48 bg-muted rounded" />
            </div>
          ))}
        </div>
      )}

      {/* Empty State */}
      {!loading && filteredVaults.length === 0 && (
        <div className="vault-card flex flex-col items-center justify-center py-16 text-center">
          <Inbox className="w-12 h-12 text-muted-foreground mb-4" />
          <h3 className="text-lg font-semibold text-foreground mb-1">No vaults found</h3>
          <p className="text-sm text-muted-foreground mb-6 max-w-sm">
            {vaults.length === 0
              ? 'No vaults exist yet. Create a vault first from the Vaults page.'
              : 'No vaults match your search. Try a different keyword.'}
          </p>
          {vaults.length === 0 && (
            <Link
              to="/vaults"
              className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground text-sm font-medium rounded-lg hover:opacity-90 transition-opacity"
            >
              Go to Vaults
            </Link>
          )}
        </div>
      )}

      {/* Vault Cards */}
      {!loading && filteredVaults.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredVaults.map((v) => {
            const Icon = getVaultIcon(v);
            const statusColor = getStatusColor(v.status);
            const displayStatus = (v.status || 'UNKNOWN').toUpperCase();
            const isLocked = displayStatus === 'LOCKED';
            return (
              <div
                key={v.vaultCode || v.id || v.name}
                onClick={() => handleVaultClick(v)}
                className={`vault-card group cursor-pointer block transition-opacity ${isLocked ? 'opacity-60' : ''}`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <Icon className="w-4 h-4 text-primary" />
                    <h3 className="font-semibold text-foreground">{v.name}</h3>
                  </div>
                  {isLocked && (
                    <span className="text-xs text-destructive font-medium">🔒 Locked</span>
                  )}
                  {!isLocked && <Star className="w-4 h-4 text-warning fill-warning" />}
                </div>
                <p className="text-xs text-muted-foreground mb-4 line-clamp-2">
                  {v.description || 'No description provided.'}
                </p>
                <div className="flex items-center gap-2 mb-4">
                  {[
                    { label: 'Secrets', value: v.secretsCount ?? 0 },
                    { label: 'Members', value: pad(v.membersCount ?? 0) },
                    { label: 'Status', value: displayStatus },
                  ].map((m) => (
                    <div
                      key={m.label}
                      className="flex-1 text-center border border-border rounded-lg py-2"
                    >
                      <p className="vault-label text-[10px]">{m.label}</p>
                      <p
                        className={`text-sm font-semibold mt-0.5 ${m.label === 'Status' ? statusColor : 'text-foreground'
                          }`}
                      >
                        {m.label === 'Status' ? `• ${m.value}` : m.value}
                      </p>
                    </div>
                  ))}
                </div>
                <p className="text-[10px] text-muted-foreground uppercase tracking-wider">
                  ID: {v.vaultCode || '—'}
                </p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

// ── Secrets Detail View (existing UI) ─────────────────────
const SecretsDetailView = ({ vaultId }) => {
  const navigate = useNavigate();
  const [filter, setFilter] = useState('All');
  const [searchSecret, setSearchSecret] = useState('');
  const [copiedId, setCopiedId] = useState(null);
  const [addOpen, setAddOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [vaultName, setVaultName] = useState('');
  const [vaultStatus, setVaultStatus] = useState('ACTIVE');
  const [vaultEncryption, setVaultEncryption] = useState('AES-256-GCM');
  const [loadingVault, setLoadingVault] = useState(true);

  const [secrets, setSecrets] = useState([]);
  const [loadingSecrets, setLoadingSecrets] = useState(true);

  // Add Secret modal states
  const [secretName, setSecretName] = useState('');
  const [secretValue, setSecretValue] = useState('');
  const [secretType, setSecretType] = useState('API Key');
  const [secretExpiry, setSecretExpiry] = useState('30');
  const [showValue, setShowValue] = useState(false);
  const [saving, setSaving] = useState(false);

  // View Secret modal states
  const [viewOpen, setViewOpen] = useState(false);
  const [viewTargetId, setViewTargetId] = useState(null);
  const [viewTargetName, setViewTargetName] = useState('');
  const [viewPassword, setViewPassword] = useState('');
  const [decryptedValue, setDecryptedValue] = useState(null);
  const [viewLoading, setViewLoading] = useState(false);
  const [viewError, setViewError] = useState('');

  // Edit Secret modal states
  const [editOpen, setEditOpen] = useState(false);
  const [editTargetId, setEditTargetId] = useState(null);
  const [editName, setEditName] = useState('');
  const [editValue, setEditValue] = useState('');
  const [editType, setEditType] = useState('API Key');
  const [editExpiry, setEditExpiry] = useState('30');
  const [editLoading, setEditLoading] = useState(false);
  const [editShowValue, setEditShowValue] = useState(false);

  // Share Vault modal states
  const [shareOpen, setShareOpen] = useState(false);
  const [shareEmail, setShareEmail] = useState('');
  const [shareRole, setShareRole] = useState('VIEWER');
  const [shareScope, setShareScope] = useState('FULL');
  const [shareSelectedIds, setShareSelectedIds] = useState([]);
  const [shareLoading, setShareLoading] = useState(false);

  const resetForm = () => {
    setSecretName('');
    setSecretValue('');
    setSecretType('API Key');
    setSecretExpiry('30');
    setShowValue(false);
    setSaving(false);
  };

  const handleModalChange = (open) => {
    setAddOpen(open);
    if (!open) resetForm();
  };

  const handleShareModalChange = (open) => {
    setShareOpen(open);
    if (!open) {
      setShareEmail('');
      setShareRole('VIEWER');
      setShareScope('FULL');
      setShareSelectedIds([]);
    }
  };

  const handleShareSubmit = async (e) => {
    e.preventDefault();
    if (!shareEmail) return;

    setShareLoading(true);
    try {
      await sendInvite({
        email: shareEmail,
        role: shareRole,
        scope: shareScope,
        secretIds: shareScope === 'FULL' ? [] : shareSelectedIds,
        vaultId: parseInt(vaultId, 10) || vaultId
      });
      toast({ title: 'Success', description: 'Invite sent successfully.' });
      handleShareModalChange(false);
    } catch (err) {
      toast({ title: 'Error', description: err.message || 'Failed to send invite', variant: 'destructive' });
    } finally {
      setShareLoading(false);
    }
  };

  const toggleSecretSelection = (id) => {
    setShareSelectedIds(prev => 
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  const loadSecrets = useCallback(async () => {
    try {
      setLoadingSecrets(true);
      const data = await getSecretsByVault(vaultId);
      setSecrets(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('Failed to load secrets:', err);
      toast({
        title: 'Error',
        description: err.message || 'Failed to load secrets',
        variant: 'destructive',
      });
    } finally {
      setLoadingSecrets(false);
    }
  }, [vaultId]);

  useEffect(() => {
    if (vaultId) {
      loadSecrets();
    }
  }, [vaultId, loadSecrets]);

  const handleSaveSecret = async (e) => {
    e.preventDefault();
    if (!secretName || !secretValue) return;

    setSaving(true);
    try {
      // Format type to backend ENUM format (e.g. "API Key" -> "API_KEY")
      const formattedType = secretType.toUpperCase().replace(/\s+/g, '_');

      await createSecret({
        name: secretName,
        value: secretValue,
        type: formattedType,
        expiryDays: parseInt(secretExpiry, 10),
        vaultId: parseInt(vaultId, 10) || vaultId
      });
      toast({ title: 'Success', description: 'Secret successfully created.' });
      handleModalChange(false);
      loadSecrets(); // Refresh the list
    } catch (err) {
      toast({ title: 'Error', description: err.message || 'Failed to create secret', variant: 'destructive' });
    } finally {
      setSaving(false);
    }
  };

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

  const handleOpenEdit = (s) => {
    setEditTargetId(s.id);
    setEditName(s.name || '');

    // Format type from ENUM back to UI if possible
    let uiType = 'API Key';
    if (s.type) {
      const t = s.type.toLowerCase();
      if (t.includes('password')) uiType = 'Password';
      else if (t.includes('token')) uiType = 'Token';
      else if (t.includes('certificate')) uiType = 'Certificate';
    }
    setEditType(uiType);
    setEditExpiry('30'); // Default fallback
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
        expiryDays: parseInt(editExpiry, 10)
      };

      if (editValue.trim() !== '') {
        payload.value = editValue;
      }

      await updateSecret(editTargetId, payload);
      toast({ title: 'Success', description: 'Secret successfully updated.' });
      setEditOpen(false);
      loadSecrets(); // Refresh the list
    } catch (err) {
      toast({ title: 'Error', description: err.message || 'Failed to update secret', variant: 'destructive' });
    } finally {
      setEditLoading(false);
    }
  };

  const handleDeleteSubmit = async (e) => {
    if (e) e.preventDefault();
    if (!deleteTarget || !deleteTarget.id) return;

    setDeleteLoading(true);
    try {
      await deleteSecret(deleteTarget.id);
      toast({ title: 'Success', description: 'Secret successfully deleted.' });
      setDeleteTarget(null);
      loadSecrets(); // Refresh the list
    } catch (err) {
      toast({ title: 'Error', description: err.message || 'Failed to delete secret', variant: 'destructive' });
    } finally {
      setDeleteLoading(false);
    }
  };

  const isFormValid = secretName.trim().length > 0 && secretValue.trim().length > 0;

  // Fetch vault info to display name
  useEffect(() => {
    const fetchVaultInfo = async () => {
      try {
        setLoadingVault(true);
        const data = await getVaults();
        const list = Array.isArray(data) ? data : [];
        const found = list.find(
          (v) => String(v.id) === String(vaultId) || v.vaultCode === vaultId
        );
        if (found) {
          setVaultName(found.name || 'Unknown Vault');
          setVaultStatus((found.status || 'ACTIVE').toUpperCase());
          setVaultEncryption(found.encryptionType || 'AES-256-GCM');
        } else {
          setVaultName('Unknown Vault');
        }
      } catch (err) {
        console.error('Failed to fetch vault info:', err);
        setVaultName('Vault');
      } finally {
        setLoadingVault(false);
      }
    };
    fetchVaultInfo();
  }, [vaultId]);

  const handleCopy = (name) => {
    setCopiedId(name);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const statusBadge =
    vaultStatus === 'ACTIVE'
      ? 'bg-success/20 text-success'
      : 'bg-destructive/20 text-destructive';

  const filteredSecrets = secrets.filter(s => {
    if (filter === 'All') return true;
    const typeStr = (s.type || '').toLowerCase().replace(/_/g, ' ');
    if (filter === 'Passwords' && typeStr.includes('password')) return true;
    if (filter === 'API Keys' && typeStr.includes('api key')) return true;
    if (filter === 'Tokens' && typeStr.includes('token')) return true;
    return false;
  }).filter(s => {
    if (!searchSecret) return true;
    return (s.name || '').toLowerCase().includes(searchSecret.toLowerCase());
  });

  return (
    <>
      <div className="space-y-6 animate-fade-in">
        {/* Breadcrumb + Back Button */}
        <div>
          <div className="flex items-center gap-2 mb-1">
            <button
              onClick={() => navigate('/secrets')}
              className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Vaults
            </button>
          </div>
          <p className="vault-label mb-1">
            <Link to="/secrets" className="hover:text-foreground transition-colors">Vaults</Link>
            {' > '}
            {loadingVault ? '...' : vaultName}
          </p>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold text-foreground">
                {loadingVault ? (
                  <span className="inline-flex items-center gap-2">
                    <Loader2 className="w-5 h-5 animate-spin" /> Loading...
                  </span>
                ) : (
                  vaultName
                )}
              </h1>
              {!loadingVault && (
                <span className={`vault-badge ${statusBadge} text-xs`}>
                  ● {vaultStatus}
                </span>
              )}
            </div>
            <div className="flex items-center gap-2 self-start">
              <button
                onClick={() => setShareOpen(true)}
                className="flex items-center gap-2 px-4 py-2 bg-secondary text-secondary-foreground text-sm font-medium rounded-lg hover:bg-secondary/80 transition-colors border border-border"
              >
                <Share2 className="w-4 h-4" /> Share Vault
              </button>
              <button
                onClick={() => setAddOpen(true)}
                className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground text-sm font-medium rounded-lg hover:opacity-90 transition-opacity"
              >
                <Plus className="w-4 h-4" /> Add Secret
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Secrets Table */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  className="vault-input w-full pl-9 text-sm"
                  placeholder="Search secrets..."
                  value={searchSecret}
                  onChange={(e) => setSearchSecret(e.target.value)}
                />
              </div>
              <div className="flex items-center border border-border rounded-lg overflow-hidden self-start">
                {['All', 'Passwords', 'API Keys', 'Tokens'].map((f) => (
                  <button
                    key={f}
                    onClick={() => setFilter(f)}
                    className={`px-3 py-1.5 text-xs transition-colors ${filter === f
                      ? 'bg-accent text-foreground'
                      : 'text-muted-foreground hover:text-foreground'
                      }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>

            <div className="vault-card p-0 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[550px]">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="vault-label text-left px-6 py-3">Secret Name</th>
                      <th className="vault-label text-left px-4 py-3">Type</th>
                      <th className="vault-label text-left px-4 py-3">Last Updated</th>
                      <th className="vault-label text-left px-4 py-3">Status</th>
                      <th className="vault-label text-left px-4 py-3">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {loadingSecrets && (
                      <tr>
                        <td colSpan="5" className="px-6 py-8 text-center text-muted-foreground">
                          <Loader2 className="w-6 h-6 animate-spin mx-auto mb-2" />
                          Loading secrets...
                        </td>
                      </tr>
                    )}
                    {!loadingSecrets && filteredSecrets.length === 0 && (
                      <tr>
                        <td colSpan="5" className="px-6 py-8 text-center text-muted-foreground">
                          No secrets found.
                        </td>
                      </tr>
                    )}
                    {!loadingSecrets && filteredSecrets.map((s) => {
                      const statInfo = getStatusInfo(s.expiryTime);
                      const tColor = getTypeColor(s.type);
                      return (
                        <tr
                          key={s.id || s.name}
                          className="border-b border-border/50 hover:bg-accent/30 transition-colors group"
                        >
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-2">
                              <Star className={`w-3.5 h-3.5 ${s.starred ? 'text-warning fill-warning' : 'text-muted-foreground/30'}`} />
                              <span className="text-sm font-medium text-foreground">{s.name}</span>
                            </div>
                          </td>
                          <td className="px-4 py-4">
                            <span className={`vault-badge ${tColor} text-[10px]`}>{s.type || 'Unknown'}</span>
                          </td>
                          <td className="px-4 py-4 text-sm text-muted-foreground">{timeAgo(s.createdAt)}</td>
                          <td className="px-4 py-4">
                            <span className={`flex items-center gap-1.5 text-sm ${statInfo.colorClass}`}>
                              <span className={`status-dot ${statInfo.dotClass}`} />
                              {statInfo.label}
                            </span>
                          </td>
                          <td className="px-4 py-4">
                            <div className="flex items-center gap-1">
                              <button
                                onClick={() => handleOpenView(s.id, s.name)}
                                className="p-1.5 rounded text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
                                title="View"
                              >
                                <Eye className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => handleOpenEdit(s)}
                                className="p-1.5 rounded text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
                                title="Edit"
                              >
                                <Pencil className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => handleCopy(s.name)}
                                className="p-1.5 rounded text-muted-foreground hover:text-foreground hover:bg-accent transition-colors relative"
                                title="Copy"
                              >
                                <Copy className="w-4 h-4" />
                                {copiedId === s.name && (
                                  <span className="absolute -top-7 left-1/2 -translate-x-1/2 text-[10px] bg-success text-success-foreground px-2 py-0.5 rounded whitespace-nowrap animate-fade-in">
                                    Copied!
                                  </span>
                                )}
                              </button>
                              <button
                                onClick={() => setDeleteTarget({ id: s.id, name: s.name })}
                                className="p-1.5 rounded text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
                                title="Delete"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Sidebar Info */}
          <div className="space-y-4">
            <div className="vault-card">
              <h3 className="vault-label mb-4">Vault Summary</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Shield className="w-4 h-4 text-primary" /> Total Secrets
                  </span>
                  <span className="text-sm font-bold text-foreground">{loadingSecrets ? '...' : secrets.length}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-sm text-muted-foreground">
                    <AlertTriangle className="w-4 h-4 text-warning" /> Expiring Soon
                  </span>
                  <span className="text-sm font-bold text-warning">{loadingSecrets ? '...' : secrets.filter(s => getStatusInfo(s.expiryTime).label === 'Expiring Soon').length}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="w-4 h-4 text-muted-foreground" /> Last Activity
                  </span>
                  <span className="text-sm font-bold text-foreground">2m ago</span>
                </div>
              </div>
            </div>

            <div className="vault-card">
              <h3 className="vault-label mb-3">Active Policy</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                This vault is governed by the{' '}
                <span className="text-primary">Enterprise-Standard</span> policy which requires
                256-bit AES encryption and 90-day rotation.
              </p>
              <button className="w-full mt-4 py-2 border border-border rounded-lg text-xs uppercase tracking-wider text-muted-foreground hover:text-foreground hover:bg-accent transition-colors">
                View Compliance
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Share Vault Modal */}
      <Dialog open={shareOpen} onOpenChange={handleShareModalChange}>
        <DialogContent className="bg-card border-border sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-foreground">Share Vault</DialogTitle>
            <DialogDescription>Invite a user to access this vault's secrets.</DialogDescription>
          </DialogHeader>
          <form className="space-y-4 pt-2" onSubmit={handleShareSubmit}>
            <div>
              <label className="vault-label mb-2 block">User Email</label>
              <input
                type="email"
                required
                className="vault-input w-full"
                placeholder="user@example.com"
                value={shareEmail}
                onChange={(e) => setShareEmail(e.target.value)}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="vault-label mb-2 block">Role</label>
                <select
                  className="vault-input w-full"
                  value={shareRole}
                  onChange={(e) => setShareRole(e.target.value)}
                >
                  <option value="VIEWER">Viewer</option>
                  <option value="EDITOR">Editor</option>
                </select>
              </div>
              <div>
                <label className="vault-label mb-2 block">Scope</label>
                <select
                  className="vault-input w-full"
                  value={shareScope}
                  onChange={(e) => {
                    setShareScope(e.target.value);
                    if (e.target.value === 'FULL') {
                      setShareSelectedIds([]);
                    }
                  }}
                >
                  <option value="FULL">Full Vault</option>
                  <option value="SELECTED">Selected Secrets</option>
                </select>
              </div>
            </div>

            {shareScope === 'SELECTED' && (
              <div className="border border-border rounded-lg p-3 max-h-48 overflow-y-auto bg-accent/30">
                <p className="vault-label mb-2">Select Secrets</p>
                {secrets.length === 0 ? (
                  <p className="text-sm text-muted-foreground">No secrets in this vault.</p>
                ) : (
                  <div className="space-y-2">
                    {secrets.map(s => (
                      <label key={s.id} className="flex items-center gap-2 cursor-pointer group">
                        <input
                          type="checkbox"
                          className="w-4 h-4 rounded border-input bg-background accent-primary text-primary focus:ring-primary cursor-pointer"
                          checked={shareSelectedIds.includes(s.id)}
                          onChange={() => toggleSecretSelection(s.id)}
                        />
                        <span className="text-sm text-foreground group-hover:text-primary transition-colors line-clamp-1">
                          {s.name}
                        </span>
                      </label>
                    ))}
                  </div>
                )}
              </div>
            )}

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => handleShareModalChange(false)}
                className="px-4 py-2 border border-border rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-accent transition-colors disabled:opacity-50"
                disabled={shareLoading}
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={shareLoading || !shareEmail || (shareScope === 'SELECTED' && shareSelectedIds.length === 0)}
                className="flex items-center gap-1.5 px-4 py-2 bg-primary text-primary-foreground text-sm font-medium rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {shareLoading ? (
                  <><Loader2 className="w-4 h-4 animate-spin" /> Sending...</>
                ) : (
                  <><Share2 className="w-4 h-4" /> Send Invite</>
                )}
              </button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Add Secret Modal */}
      <Dialog open={addOpen} onOpenChange={handleModalChange}>
        <DialogContent className="bg-card border-border">
          <DialogHeader>
            <DialogTitle className="text-foreground">Add New Secret</DialogTitle>
            <DialogDescription>Store a new encrypted secret in this vault.</DialogDescription>
          </DialogHeader>
          <form className="space-y-4" onSubmit={handleSaveSecret} autoComplete="off">
            {/* Hidden honeypot fields to trap browser autofill and password managers */}
            <input type="text" style={{ display: 'none' }} name="fakeusernameremembered" autoComplete="username" />
            <input type="password" style={{ display: 'none' }} name="fakepasswordremembered" autoComplete="current-password" />

            <div>
              <label className="vault-label mb-2 block">Secret Name</label>
              <input
                className="vault-input w-full"
                placeholder="e.g., api-key-production"
                value={secretName}
                onChange={(e) => setSecretName(e.target.value)}
                autoComplete="off"
                data-1p-ignore
                data-lpignore="true"
              />
            </div>
            <div>
              <label className="vault-label mb-2 block">Secret Value</label>
              <div className="relative">
                <input
                  type={showValue ? 'text' : 'password'}
                  className="vault-input w-full pr-10 font-mono text-sm"
                  placeholder="Enter secret value..."
                  value={secretValue}
                  onChange={(e) => setSecretValue(e.target.value)}
                  autoComplete="off"
                  data-1p-ignore
                  data-lpignore="true"
                />
                <button
                  type="button"
                  onClick={() => setShowValue(!showValue)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showValue ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              <p className="text-xs text-muted-foreground mt-1.5 flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5 text-primary" />
                This value will be securely encrypted.
              </p>
            </div>
            <div>
              <label className="vault-label mb-2 block">Type</label>
              <select
                className="vault-input w-full"
                value={secretType}
                onChange={(e) => setSecretType(e.target.value)}
              >
                <option>API Key</option>
                <option>Password</option>
                <option>Token</option>
                <option>Certificate</option>
              </select>
            </div>
            <div>
              <label className="vault-label mb-2 block">Expiration</label>
              <select
                className="vault-input w-full"
                value={secretExpiry}
                onChange={(e) => setSecretExpiry(e.target.value)}
              >
                <option value="30">30 days</option>
                <option value="60">60 days</option>
                <option value="90">90 days</option>
                <option value="180">180 days</option>
                <option value="365">1 year</option>
                <option value="-1">Never</option>
              </select>
              <p className="text-xs text-muted-foreground mt-1.5">
                Shorter expiry improves security.
              </p>
            </div>
            {/* Vault Context Info */}
            <div className="flex items-center justify-between px-4 py-3 bg-accent/50 border border-border rounded-lg">
              <div className="flex items-center gap-2">
                <Lock className="w-4 h-4 text-primary" />
                <span className="text-sm text-foreground font-medium">Vault:</span>
                <span className="text-sm text-muted-foreground">{vaultName}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-sm text-foreground font-medium">Encryption:</span>
                <span className="text-sm text-muted-foreground">{vaultEncryption}</span>
                <span>🔐</span>
              </div>
            </div>
            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => handleModalChange(false)}
                className="px-4 py-2 border border-border rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-accent transition-colors disabled:opacity-50"
                disabled={saving}
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={!isFormValid || saving}
                className="flex items-center gap-1.5 px-4 py-2 bg-primary text-primary-foreground text-sm font-medium rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {saving ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Saving...
                  </>
                ) : (
                  'Save Secret 🔥'
                )}
              </button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation */}
      <AlertDialog open={!!deleteTarget} onOpenChange={(open) => !open && setDeleteTarget(null)}>
        <AlertDialogContent className="bg-card border-border">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-foreground">Delete Secret</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to permanently delete{' '}
              <span className="text-foreground font-medium">{deleteTarget?.name}</span>? This action
              cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={deleteLoading} className="border-border text-muted-foreground hover:text-foreground hover:bg-accent">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteSubmit}
              disabled={deleteLoading}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90 disabled:opacity-50"
            >
              {deleteLoading ? 'Deleting...' : 'Delete'}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Edit Secret Modal */}
      <Dialog open={editOpen} onOpenChange={setEditOpen}>
        <DialogContent className="bg-card border-border">
          <DialogHeader>
            <DialogTitle className="text-foreground">Edit Secret</DialogTitle>
            <DialogDescription>Modify settings for this secret.</DialogDescription>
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
            <div>
              <label className="vault-label mb-2 block">Expiration</label>
              <select
                className="vault-input w-full"
                value={editExpiry}
                onChange={(e) => setEditExpiry(e.target.value)}
              >
                <option value="30">30 days</option>
                <option value="60">60 days</option>
                <option value="90">90 days</option>
                <option value="180">180 days</option>
                <option value="365">1 year</option>
                <option value="-1">Never</option>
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
                className="flex items-center gap-1.5 px-4 py-2 bg-primary text-primary-foreground text-sm font-medium rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {editLoading ? 'Updating...' : 'Update Secret'}
              </button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* View Secret Modal */}
      <Dialog open={viewOpen} onOpenChange={setViewOpen}>
        <DialogContent className="bg-card border-border sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-foreground">View Secret</DialogTitle>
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
    </>
  );
};

// ── Main Page Component ─────────────────────────────────
const VaultDetail = () => {
  const [searchParams] = useSearchParams();
  const vaultId = searchParams.get('vaultId');

  return (
    <DashboardLayout>
      {vaultId ? (
        <SecretsDetailView vaultId={vaultId} />
      ) : (
        <VaultSelectionView />
      )}
    </DashboardLayout>
  );
};

export default VaultDetail;
