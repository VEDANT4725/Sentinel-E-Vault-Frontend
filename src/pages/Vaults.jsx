import DashboardLayout from '@/components/DashboardLayout';
import { Lock, Search, Plus, Star, Grid3X3, List, Clock, Shield, Inbox, Loader2, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState, useEffect, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { getVaults, createVault, getSecretsByVault, getSentInvites } from '@/Api';
import { toast } from '@/hooks/use-toast';

const ITEMS_PER_PAGE = 3;

const Vaults = () => {
  const navigate = useNavigate();
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [createOpen, setCreateOpen] = useState(false);
  const [vaults, setVaults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [viewMode, setViewMode] = useState('grid');

  // Form state
  const [formName, setFormName] = useState('');
  const [formDesc, setFormDesc] = useState('');
  const [formEncryption, setFormEncryption] = useState('AES-256-GCM');

  // ── Fetch vaults ──────────────────────────────────────
  const loadVaults = useCallback(async () => {
    try {
      setLoading(true);
      const data = await getVaults();
      const vaultList = Array.isArray(data) ? data : [];
      
      // Fetch sent invites to calculate real members count
      let acceptedInvites = [];
      try {
        const invites = await getSentInvites();
        acceptedInvites = Array.isArray(invites) ? invites.filter(i => i.status === 'ACCEPTED') : [];
      } catch (e) {
        console.warn('Failed to fetch invites for member mapping', e);
      }

      // Fetch secret counts and calculate member counts for each vault
      const enrichedVaults = await Promise.all(
        vaultList.map(async (v) => {
          try {
            const secrets = await getSecretsByVault(v.id || v.vaultCode);
            // Members = 1 (Owner) + Unique Emails who accepted an invite for this vault
            const collaborators = new Set(
              acceptedInvites
                .filter(i => {
                  const vId = String(v.id || '').toLowerCase();
                  const vCode = String(v.vaultCode || '').toLowerCase();
                  const invVId = String(i.vaultId || '').toLowerCase();
                  const invVCode = String(i.vaultCode || '').toLowerCase();
                  
                  return (invVId === vId && vId !== '') || 
                         (invVCode === vCode && vCode !== '') ||
                         (i.vaultName === v.name && v.name !== '');
                })
                .map(i => i.email)
            ).size;

            return { 
              ...v, 
              secretsCount: Array.isArray(secrets) ? secrets.length : (v.secretsCount ?? 0),
              membersCount: collaborators
            };
          } catch (e) {
            console.warn(`Failed to enrich vault ${v.id}`, e);
            return { ...v, secretsCount: v.secretsCount ?? 0, membersCount: v.membersCount ?? 1 };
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

  // ── Create vault handler ──────────────────────────────
  const handleCreate = async (e) => {
    e.preventDefault();
    if (!formName.trim()) return;

    try {
      setCreating(true);
      await createVault({
        name: formName.trim(),
        description: formDesc.trim(),
        encryptionType: formEncryption,
      });
      toast({
        title: 'Vault Created',
        description: `"${formName}" has been created successfully.`,
      });
      setCreateOpen(false);
      setFormName('');
      setFormDesc('');
      setFormEncryption('AES-256-GCM');
      await loadVaults();
    } catch (err) {
      console.error('Create vault error:', err);
      if (err.message?.includes('401') || err.message?.includes('403')) {
        localStorage.removeItem('token');
        navigate('/login');
        return;
      }
      toast({
        title: 'Creation Failed',
        description: err.message || 'Could not create vault',
        variant: 'destructive',
      });
    } finally {
      setCreating(false);
    }
  };

  // ── Filter + Search ───────────────────────────────────
  const filteredVaults = vaults.filter((v) => {
    const statusMatch =
      filter === 'All' ||
      (v.status || '').toUpperCase() === filter.toUpperCase();
    const searchMatch =
      !search ||
      (v.name || '').toLowerCase().includes(search.toLowerCase()) ||
      (v.description || '').toLowerCase().includes(search.toLowerCase()) ||
      (v.vaultCode || '').toLowerCase().includes(search.toLowerCase());
    return statusMatch && searchMatch;
  });

  // ── Pagination ────────────────────────────────────────
  const totalPages = Math.max(1, Math.ceil(filteredVaults.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedVaults = filteredVaults.slice(
    (safePage - 1) * ITEMS_PER_PAGE,
    safePage * ITEMS_PER_PAGE
  );

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [filter, search]);

  // ── Stats from real data ──────────────────────────────
  const totalCount = vaults.length;
  const activeCount = vaults.filter((v) => (v.status || '').toUpperCase() === 'ACTIVE').length;
  const lockedCount = vaults.filter((v) => (v.status || '').toUpperCase() === 'LOCKED').length;

  // ── Helpers ───────────────────────────────────────────
  const getVaultIcon = (v) => {
    if ((v.status || '').toUpperCase() === 'LOCKED') return Shield;
    return Lock;
  };

  const getStatusColor = (status) => {
    switch ((status || '').toUpperCase()) {
      case 'ACTIVE': return 'text-success';
      case 'LOCKED': return 'text-destructive';
      default: return 'text-muted-foreground';
    }
  };

  const pad = (n) => String(n).padStart(2, '0');

  return (
    <DashboardLayout>
      <div className="space-y-8 animate-fade-in">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Vaults Management</h1>
            <p className="text-sm text-muted-foreground mt-1">
              Orchestrate and monitor your cryptographic bastions.
            </p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 border border-border rounded-lg text-sm text-foreground hover:bg-accent transition-colors self-start">
            ↓ Export Registry
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { label: 'Total Vaults', value: pad(totalCount), sub: `${totalCount} registered` },
            { label: 'Active Vaults', value: pad(activeCount), sub: totalCount ? `${((activeCount / totalCount) * 100).toFixed(1)}% capacity` : '0% capacity' },
            { label: 'Locked Vaults', value: pad(lockedCount), sub: 'Requires MFA' },
          ].map((s) => (
            <div key={s.label} className="vault-card">
              <p className="vault-label">{s.label}</p>
              <p className="text-3xl font-bold text-foreground mt-1">
                {s.value} <span className="text-xs font-normal text-muted-foreground">{s.sub}</span>
              </p>
            </div>
          ))}
        </div>

        {/* Search & Filters */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[200px] max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              className="vault-input w-full pl-9 text-sm"
              placeholder="Search vaults..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="flex items-center border border-border rounded-lg overflow-hidden">
            {['All', 'Active', 'Locked'].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3 py-1.5 text-xs transition-colors ${
                  filter === f
                    ? 'bg-accent text-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
          <div className="flex items-center border border-border rounded-lg overflow-hidden">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 transition-colors ${viewMode === 'grid' ? 'bg-accent text-foreground' : 'text-muted-foreground hover:text-foreground'}`}
            >
              <Grid3X3 className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-1.5 transition-colors ${viewMode === 'list' ? 'bg-accent text-foreground' : 'text-muted-foreground hover:text-foreground'}`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
          <button
            onClick={() => setCreateOpen(true)}
            className="flex items-center gap-2 px-4 py-1.5 bg-primary text-primary-foreground text-sm font-medium rounded-lg hover:opacity-90 transition-opacity"
          >
            <Plus className="w-4 h-4" /> Create Vault
          </button>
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
                ? 'You haven\'t created any vaults yet. Create your first vault to start securing your secrets.'
                : 'No vaults match your current filters. Try adjusting your search or filter criteria.'}
            </p>
            {vaults.length === 0 && (
              <button
                onClick={() => setCreateOpen(true)}
                className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground text-sm font-medium rounded-lg hover:opacity-90 transition-opacity"
              >
                <Plus className="w-4 h-4" /> Create Your First Vault
              </button>
            )}
          </div>
        )}

        {/* Vault Cards / List */}
        {!loading && paginatedVaults.length > 0 && (
          <>
            {viewMode === 'grid' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {paginatedVaults.map((v) => {
                  const Icon = getVaultIcon(v);
                  const statusColor = getStatusColor(v.status);
                  const displayStatus = (v.status || 'UNKNOWN').toUpperCase();
                  return (
                    <Link to={`/secrets?vaultId=${v.id || v.vaultCode}`} key={v.vaultCode || v.id || v.name} className="vault-card group cursor-pointer block">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <Icon className="w-4 h-4 text-primary" />
                          <h3 className="font-semibold text-foreground">{v.name}</h3>
                        </div>
                        <Star className="w-4 h-4 text-warning fill-warning" />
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
                              className={`text-sm font-semibold mt-0.5 ${
                                m.label === 'Status' ? statusColor : 'text-foreground'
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
                    </Link>
                  );
                })}
              </div>
            ) : (
              /* ── List View ──────────────────────────────── */
              <div className="vault-card p-0 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[600px]">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="vault-label text-left px-6 py-3">Vault</th>
                        <th className="vault-label text-left px-4 py-3 hidden sm:table-cell">Description</th>
                        <th className="vault-label text-center px-4 py-3">Secrets</th>
                        <th className="vault-label text-center px-4 py-3">Members</th>
                        <th className="vault-label text-center px-4 py-3">Status</th>
                        <th className="vault-label text-left px-4 py-3 hidden md:table-cell">ID</th>
                      </tr>
                    </thead>
                    <tbody>
                      {paginatedVaults.map((v) => {
                        const Icon = getVaultIcon(v);
                        const statusColor = getStatusColor(v.status);
                        const displayStatus = (v.status || 'UNKNOWN').toUpperCase();
                        return (
                          <tr
                            key={v.vaultCode || v.id || v.name}
                            className="border-b border-border/50 hover:bg-accent/50 transition-colors cursor-pointer"
                            onClick={() => window.location.href = `/secrets?vaultId=${v.id || v.vaultCode}`}
                          >
                            <td className="px-6 py-4">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center shrink-0">
                                  <Icon className="w-4 h-4 text-primary" />
                                </div>
                                <span className="text-sm font-semibold text-foreground truncate max-w-[160px]">{v.name}</span>
                              </div>
                            </td>
                            <td className="px-4 py-4 hidden sm:table-cell">
                              <p className="text-xs text-muted-foreground truncate max-w-[200px]">
                                {v.description || '—'}
                              </p>
                            </td>
                            <td className="px-4 py-4 text-center text-sm text-foreground font-medium">
                              {v.secretsCount ?? 0}
                            </td>
                            <td className="px-4 py-4 text-center text-sm text-foreground font-medium">
                              {pad(v.membersCount ?? 0)}
                            </td>
                            <td className="px-4 py-4 text-center">
                              <span className={`inline-flex items-center gap-1.5 text-sm font-semibold ${statusColor}`}>
                                <span className={`w-2 h-2 rounded-full ${displayStatus === 'ACTIVE' ? 'bg-success' : 'bg-destructive'}`} />
                                {displayStatus}
                              </span>
                            </td>
                            <td className="px-4 py-4 hidden md:table-cell">
                              <code className="text-xs bg-accent px-2 py-1 rounded text-muted-foreground">
                                {v.vaultCode || '—'}
                              </code>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 pt-2">
                <button
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  disabled={safePage <= 1}
                  className="flex items-center gap-1 px-3 py-1.5 border border-border rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-accent transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <ChevronLeft className="w-4 h-4" /> Previous
                </button>
                <div className="flex items-center gap-1">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={`w-8 h-8 rounded-lg text-sm font-medium transition-colors ${
                        page === safePage
                          ? 'bg-primary text-primary-foreground'
                          : 'text-muted-foreground hover:text-foreground hover:bg-accent'
                      }`}
                    >
                      {page}
                    </button>
                  ))}
                </div>
                <button
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  disabled={safePage >= totalPages}
                  className="flex items-center gap-1 px-3 py-1.5 border border-border rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-accent transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Next <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </>
        )}

        {/* Audit Trail + Vault Health */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 vault-card">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-muted-foreground" />
                <h3 className="font-semibold text-foreground">Recent Audit Trail</h3>
              </div>
              <Link to="/audit-logs" className="vault-label text-primary hover:underline">
                View Full Logs
              </Link>
            </div>
            <div className="space-y-3">
              {vaults.length === 0 && !loading ? (
                <p className="text-sm text-muted-foreground text-center py-4">No activity yet.</p>
              ) : (
                <p className="text-sm text-muted-foreground text-center py-4">Audit trail will appear here.</p>
              )}
            </div>
          </div>

          <div className="vault-card">
            <h3 className="font-semibold text-foreground mb-2">Vault Health</h3>
            <p className="text-xs text-muted-foreground mb-4">
              System-wide diagnostic based on key rotation frequency and policy adherence.
            </p>
            <div className="mb-2">
              <div className="flex items-center justify-between mb-1">
                <span className="vault-label text-primary">Optimization Level</span>
                <span className="text-sm font-bold text-foreground">
                  {totalCount > 0 ? `${Math.round((activeCount / totalCount) * 100)}%` : '—'}
                </span>
              </div>
              <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary rounded-full transition-all duration-500"
                  style={{ width: totalCount > 0 ? `${Math.round((activeCount / totalCount) * 100)}%` : '0%' }}
                />
              </div>
            </div>
            <button className="w-full mt-4 py-2 bg-card border border-border rounded-lg text-xs uppercase tracking-wider text-foreground hover:bg-accent transition-colors">
              Run Diagnostic
            </button>
          </div>
        </div>
      </div>

      {/* Create Vault Modal */}
      <Dialog open={createOpen} onOpenChange={setCreateOpen}>
        <DialogContent className="bg-card border-border">
          <DialogHeader>
            <DialogTitle className="text-foreground">Create New Vault</DialogTitle>
            <DialogDescription>
              Configure a new cryptographic vault for secret storage.
            </DialogDescription>
          </DialogHeader>
          <form className="space-y-4" onSubmit={handleCreate}>
            <div>
              <label className="vault-label mb-2 block">Vault Name</label>
              <input
                className="vault-input w-full"
                placeholder="e.g., Production-Secrets"
                value={formName}
                onChange={(e) => setFormName(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="vault-label mb-2 block">Description</label>
              <textarea
                className="vault-input w-full min-h-[80px] resize-none"
                placeholder="Describe vault purpose..."
                value={formDesc}
                onChange={(e) => setFormDesc(e.target.value)}
              />
            </div>
            <div>
              <label className="vault-label mb-2 block">Encryption Standard</label>
              <select
                className="vault-input w-full"
                value={formEncryption}
                onChange={(e) => setFormEncryption(e.target.value)}
              >
                <option>AES-256-GCM</option>
                <option>ChaCha20-Poly1305</option>
                <option>RSA-4096</option>
              </select>
            </div>
            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setCreateOpen(false)}
                className="px-4 py-2 border border-border rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={creating}
                className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground text-sm font-medium rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50"
              >
                {creating && <Loader2 className="w-4 h-4 animate-spin" />}
                {creating ? 'Creating...' : 'Create Vault'}
              </button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
};

export default Vaults;
