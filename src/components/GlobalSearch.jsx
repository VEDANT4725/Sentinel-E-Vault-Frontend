import { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  Lock,
  KeyRound,
  FileText,
  Clock,
  ArrowRight,
  X,
  Command,
  Loader2,
  Shield,
  Users,
  Share2,
  LayoutDashboard,
  Settings,
  Compass,
} from 'lucide-react';
import { getVaults, getAuditLogs } from '@/Api';

// All navigable pages in the app
const PAGES = [
  { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard, keywords: ['dashboard', 'home', 'overview', 'main'] },
  { label: 'Vaults', path: '/vaults', icon: Lock, keywords: ['vaults', 'vault', 'storage', 'containers'] },
  { label: 'Secrets', path: '/secrets', icon: KeyRound, keywords: ['secrets', 'secret', 'keys', 'passwords', 'credentials'] },
  { label: 'Shared Access', path: '/shared-access', icon: Share2, keywords: ['shared', 'access', 'invites', 'sharing', 'invite'] },
  { label: 'Access Control', path: '/access-control', icon: Users, keywords: ['access', 'control', 'users', 'permissions', 'roles'] },
  { label: 'Audit Logs', path: '/audit-logs', icon: FileText, keywords: ['audit', 'logs', 'history', 'activity', 'events'] },
  { label: 'Settings', path: '/settings', icon: Settings, keywords: ['settings', 'setting', 'profile', 'account', 'preferences', 'password', 'configuration'] },
];

const GlobalSearch = () => {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState({ pages: [], vaults: [], secrets: [], logs: [] });
  const [activeIndex, setActiveIndex] = useState(-1);
  const [allData, setAllData] = useState({ vaults: [], secrets: [], logs: [] });
  const [dataLoaded, setDataLoaded] = useState(false);

  const inputRef = useRef(null);
  const dropdownRef = useRef(null);
  const containerRef = useRef(null);
  const navigate = useNavigate();

  // Flatten all results for keyboard navigation
  const flatResults = [
    ...results.pages.map((p) => ({ ...p, _type: 'page' })),
    ...results.vaults.map((v) => ({ ...v, _type: 'vault' })),
    ...results.secrets.map((s) => ({ ...s, _type: 'secret' })),
    ...results.logs.map((l) => ({ ...l, _type: 'log' })),
  ];

  // Load all data once when search is focused
  const loadAllData = useCallback(async () => {
    if (dataLoaded) return;
    setIsLoading(true);
    try {
      const [vaultsData, logsData] = await Promise.allSettled([
        getVaults(),
        getAuditLogs(),
      ]);

      const vaults = vaultsData.status === 'fulfilled' ? vaultsData.value : [];
      const logs = logsData.status === 'fulfilled' ? logsData.value : [];

      // Extract secrets from vaults (each vault may have secrets attached)
      let secrets = [];
      if (Array.isArray(vaults)) {
        vaults.forEach((vault) => {
          if (vault.secrets && Array.isArray(vault.secrets)) {
            vault.secrets.forEach((secret) => {
              secrets.push({
                ...secret,
                vaultName: vault.name,
                vaultId: vault.id,
              });
            });
          }
        });
      }

      setAllData({
        vaults: Array.isArray(vaults) ? vaults : [],
        secrets,
        logs: Array.isArray(logs) ? logs : [],
      });
      setDataLoaded(true);
    } catch (err) {
      console.error('Failed to load search data:', err);
    } finally {
      setIsLoading(false);
    }
  }, [dataLoaded]);

  // Filter results based on query
  useEffect(() => {
    if (!query.trim()) {
      setResults({ pages: [], vaults: [], secrets: [], logs: [] });
      setActiveIndex(-1);
      return;
    }

    const q = query.toLowerCase().trim();

    // Search pages/navigation
    const filteredPages = PAGES.filter(
      (p) =>
        p.label.toLowerCase().includes(q) ||
        p.keywords.some((kw) => kw.includes(q))
    );

    const filteredVaults = allData.vaults
      .filter(
        (v) =>
          v.name?.toLowerCase().includes(q) ||
          v.description?.toLowerCase().includes(q) ||
          v.type?.toLowerCase().includes(q)
      )
      .slice(0, 5);

    const filteredSecrets = allData.secrets
      .filter(
        (s) =>
          s.name?.toLowerCase().includes(q) ||
          s.type?.toLowerCase().includes(q) ||
          s.vaultName?.toLowerCase().includes(q)
      )
      .slice(0, 5);

    const filteredLogs = allData.logs
      .filter(
        (l) =>
          l.action?.toLowerCase().includes(q) ||
          l.details?.toLowerCase().includes(q) ||
          l.performedBy?.toLowerCase().includes(q) ||
          l.entityType?.toLowerCase().includes(q)
      )
      .slice(0, 5);

    setResults({
      pages: filteredPages,
      vaults: filteredVaults,
      secrets: filteredSecrets,
      logs: filteredLogs,
    });
    setActiveIndex(-1);
  }, [query, allData]);

  // Ctrl+K shortcut
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        inputRef.current?.focus();
        setIsOpen(true);
        loadAllData();
      }
      if (e.key === 'Escape') {
        setIsOpen(false);
        inputRef.current?.blur();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [loadAllData]);

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Keyboard navigation
  const handleKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => Math.min(prev + 1, flatResults.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => Math.max(prev - 1, -1));
    } else if (e.key === 'Enter' && activeIndex >= 0) {
      e.preventDefault();
      handleResultClick(flatResults[activeIndex]);
    }
  };

  // Scroll active item into view
  useEffect(() => {
    if (activeIndex >= 0 && dropdownRef.current) {
      const activeEl = dropdownRef.current.querySelector(
        `[data-index="${activeIndex}"]`
      );
      activeEl?.scrollIntoView({ block: 'nearest' });
    }
  }, [activeIndex]);

  const handleResultClick = (item) => {
    setIsOpen(false);
    setQuery('');
    if (item._type === 'page') {
      navigate(item.path);
    } else if (item._type === 'vault') {
      navigate(`/vaults`);
    } else if (item._type === 'secret') {
      navigate(`/secrets?vaultId=${item.vaultId}`);
    } else if (item._type === 'log') {
      navigate('/audit-logs');
    }
  };

  const handleFocus = () => {
    loadAllData();
    // Only show dropdown if there's already a query
    if (query.trim()) {
      setIsOpen(true);
    }
  };

  const totalResults =
    results.pages.length + results.vaults.length + results.secrets.length + results.logs.length;

  let globalIndex = -1;

  const getTypeIcon = (type) => {
    switch (type) {
      case 'PASSWORD':
      case 'API_KEY':
        return <KeyRound className="w-3.5 h-3.5" />;
      case 'CERTIFICATE':
        return <Shield className="w-3.5 h-3.5" />;
      default:
        return <KeyRound className="w-3.5 h-3.5" />;
    }
  };

  const highlightMatch = (text, searchQuery) => {
    if (!text || !searchQuery) return text;
    const idx = text.toLowerCase().indexOf(searchQuery.toLowerCase());
    if (idx === -1) return text;
    return (
      <>
        {text.slice(0, idx)}
        <span className="text-primary font-semibold">
          {text.slice(idx, idx + searchQuery.length)}
        </span>
        {text.slice(idx + searchQuery.length)}
      </>
    );
  };

  return (
    <div ref={containerRef} className="relative flex-1 max-w-md">
      {/* Search Input */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
        <input
          ref={inputRef}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            if (e.target.value.trim()) {
              setIsOpen(true);
              loadAllData();
            } else {
              setIsOpen(false);
            }
          }}
          onFocus={handleFocus}
          onKeyDown={handleKeyDown}
          className="vault-input w-full pl-9 pr-20 py-1.5 text-sm"
          placeholder="Search vaults, secrets, or logs..."
          id="global-search-input"
        />
        {query ? (
          <button
            onClick={() => {
              setQuery('');
              inputRef.current?.focus();
            }}
            className="absolute right-3 top-1/2 -translate-y-1/2 p-0.5 rounded text-muted-foreground hover:text-foreground transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        ) : (
          <div className="absolute right-3 top-1/2 -translate-y-1/2 hidden md:flex items-center gap-1 text-[10px] text-muted-foreground">
            <kbd className="px-1.5 py-0.5 rounded border border-border bg-background/60 font-mono">
              Ctrl
            </kbd>
            <kbd className="px-1.5 py-0.5 rounded border border-border bg-background/60 font-mono">
              K
            </kbd>
          </div>
        )}
      </div>

      {/* Dropdown */}
      {isOpen && (
        <div
          ref={dropdownRef}
          className="absolute top-full left-0 right-0 mt-2 rounded-xl border border-border bg-card/95 backdrop-blur-xl shadow-2xl shadow-black/40 overflow-hidden z-[100]"
          style={{
            animation: 'searchDropdownIn 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          {/* Loading state */}
          {isLoading && (
            <div className="flex items-center justify-center gap-2 py-8 text-muted-foreground text-sm">
              <Loader2 className="w-4 h-4 animate-spin" />
              Loading data...
            </div>
          )}


          {/* No results */}
          {!isLoading && query.trim() && totalResults === 0 && (
            <div className="py-10 text-center">
              <Search className="w-8 h-8 text-muted-foreground/30 mx-auto mb-3" />
              <p className="text-sm text-muted-foreground">
                No results for "
                <span className="text-foreground font-medium">{query}</span>"
              </p>
              <p className="text-xs text-muted-foreground/60 mt-1">
                Try searching with different keywords
              </p>
            </div>
          )}

          {/* Results */}
          {!isLoading && query.trim() && totalResults > 0 && (
            <div className="max-h-[400px] overflow-y-auto">
              {/* Pages */}
              {results.pages.length > 0 && (
                <div className="p-2">
                  <div className="flex items-center gap-2 px-2 py-1.5 text-xs text-muted-foreground uppercase tracking-wider">
                    <Compass className="w-3 h-3" />
                    Pages
                    <span className="ml-auto text-[10px] bg-accent px-1.5 py-0.5 rounded-full">
                      {results.pages.length}
                    </span>
                  </div>
                  {results.pages.map((page) => {
                    globalIndex++;
                    const idx = globalIndex;
                    const PageIcon = page.icon;
                    return (
                      <button
                        key={`page-${page.path}`}
                        data-index={idx}
                        onClick={() =>
                          handleResultClick({ ...page, _type: 'page' })
                        }
                        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left text-sm transition-all duration-100 group ${
                          activeIndex === idx
                            ? 'bg-primary/10 text-foreground'
                            : 'text-muted-foreground hover:text-foreground hover:bg-accent/50'
                        }`}
                      >
                        <div
                          className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                            activeIndex === idx
                              ? 'bg-primary/20 text-primary'
                              : 'bg-accent text-muted-foreground group-hover:text-primary group-hover:bg-primary/10'
                          }`}
                        >
                          <PageIcon className="w-4 h-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-foreground text-sm font-medium truncate">
                            {highlightMatch(page.label, query)}
                          </div>
                          <div className="text-xs text-muted-foreground truncate">
                            Navigate to {page.label}
                          </div>
                        </div>
                        <span className="text-[10px] text-primary/60 bg-primary/10 px-1.5 py-0.5 rounded shrink-0">
                          PAGE
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Vaults */}
              {results.vaults.length > 0 && (
                <div className="p-2">
                  <div className="flex items-center gap-2 px-2 py-1.5 text-xs text-muted-foreground uppercase tracking-wider">
                    <Lock className="w-3 h-3" />
                    Vaults
                    <span className="ml-auto text-[10px] bg-accent px-1.5 py-0.5 rounded-full">
                      {results.vaults.length}
                    </span>
                  </div>
                  {results.vaults.map((vault) => {
                    globalIndex++;
                    const idx = globalIndex;
                    return (
                      <button
                        key={`vault-${vault.id}`}
                        data-index={idx}
                        onClick={() =>
                          handleResultClick({ ...vault, _type: 'vault' })
                        }
                        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left text-sm transition-all duration-100 group ${
                          activeIndex === idx
                            ? 'bg-primary/10 text-foreground'
                            : 'text-muted-foreground hover:text-foreground hover:bg-accent/50'
                        }`}
                      >
                        <div
                          className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                            activeIndex === idx
                              ? 'bg-primary/20 text-primary'
                              : 'bg-accent text-muted-foreground group-hover:text-primary group-hover:bg-primary/10'
                          }`}
                        >
                          <Lock className="w-4 h-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-foreground text-sm font-medium truncate">
                            {highlightMatch(vault.name, query)}
                          </div>
                          <div className="text-xs text-muted-foreground truncate">
                            {vault.description || vault.type || 'Vault'}
                          </div>
                        </div>
                        <ArrowRight
                          className={`w-3.5 h-3.5 shrink-0 transition-opacity ${
                            activeIndex === idx
                              ? 'opacity-100 text-primary'
                              : 'opacity-0 group-hover:opacity-100'
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Secrets */}
              {results.secrets.length > 0 && (
                <div className="p-2 border-t border-border/50">
                  <div className="flex items-center gap-2 px-2 py-1.5 text-xs text-muted-foreground uppercase tracking-wider">
                    <KeyRound className="w-3 h-3" />
                    Secrets
                    <span className="ml-auto text-[10px] bg-accent px-1.5 py-0.5 rounded-full">
                      {results.secrets.length}
                    </span>
                  </div>
                  {results.secrets.map((secret) => {
                    globalIndex++;
                    const idx = globalIndex;
                    return (
                      <button
                        key={`secret-${secret.id}`}
                        data-index={idx}
                        onClick={() =>
                          handleResultClick({ ...secret, _type: 'secret' })
                        }
                        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left text-sm transition-all duration-100 group ${
                          activeIndex === idx
                            ? 'bg-primary/10 text-foreground'
                            : 'text-muted-foreground hover:text-foreground hover:bg-accent/50'
                        }`}
                      >
                        <div
                          className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                            activeIndex === idx
                              ? 'bg-primary/20 text-primary'
                              : 'bg-accent text-muted-foreground group-hover:text-primary group-hover:bg-primary/10'
                          }`}
                        >
                          {getTypeIcon(secret.type)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-foreground text-sm font-medium truncate">
                            {highlightMatch(secret.name, query)}
                          </div>
                          <div className="text-xs text-muted-foreground truncate">
                            {secret.vaultName
                              ? `in ${secret.vaultName}`
                              : secret.type || 'Secret'}
                          </div>
                        </div>
                        <span className="text-[10px] text-muted-foreground bg-accent px-1.5 py-0.5 rounded shrink-0">
                          {secret.type || 'SECRET'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Logs */}
              {results.logs.length > 0 && (
                <div className="p-2 border-t border-border/50">
                  <div className="flex items-center gap-2 px-2 py-1.5 text-xs text-muted-foreground uppercase tracking-wider">
                    <FileText className="w-3 h-3" />
                    Audit Logs
                    <span className="ml-auto text-[10px] bg-accent px-1.5 py-0.5 rounded-full">
                      {results.logs.length}
                    </span>
                  </div>
                  {results.logs.map((log, i) => {
                    globalIndex++;
                    const idx = globalIndex;
                    return (
                      <button
                        key={`log-${log.id || i}`}
                        data-index={idx}
                        onClick={() =>
                          handleResultClick({ ...log, _type: 'log' })
                        }
                        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left text-sm transition-all duration-100 group ${
                          activeIndex === idx
                            ? 'bg-primary/10 text-foreground'
                            : 'text-muted-foreground hover:text-foreground hover:bg-accent/50'
                        }`}
                      >
                        <div
                          className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                            activeIndex === idx
                              ? 'bg-primary/20 text-primary'
                              : 'bg-accent text-muted-foreground group-hover:text-primary group-hover:bg-primary/10'
                          }`}
                        >
                          <Clock className="w-4 h-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-foreground text-sm font-medium truncate">
                            {highlightMatch(log.action, query)}
                          </div>
                          <div className="text-xs text-muted-foreground truncate">
                            {log.details || log.performedBy || 'Audit event'}
                          </div>
                        </div>
                        <span className="text-[10px] text-muted-foreground shrink-0">
                          {log.timestamp
                            ? new Date(log.timestamp).toLocaleDateString()
                            : ''}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )
}

              {/* Footer */}
              <div className="px-3 py-2 border-t border-border/50 flex items-center justify-between text-[10px] text-muted-foreground/60">
                <span>
                  {totalResults} result{totalResults !== 1 ? 's' : ''} found
                </span>
                <div className="flex items-center gap-2">
                  <span className="flex items-center gap-1">
                    <kbd className="px-1 py-0.5 rounded border border-border bg-background/60 font-mono">
                      ↑↓
                    </kbd>{' '}
                    navigate
                  </span>
                  <span className="flex items-center gap-1">
                    <kbd className="px-1 py-0.5 rounded border border-border bg-background/60 font-mono">
                      ↵
                    </kbd>{' '}
                    select
                  </span>
                  <span className="flex items-center gap-1">
                    <kbd className="px-1 py-0.5 rounded border border-border bg-background/60 font-mono">
                      esc
                    </kbd>{' '}
                    close
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      <style>{`
        @keyframes searchDropdownIn {
          from {
            opacity: 0;
            transform: translateY(-8px) scale(0.98);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
      `}</style>
    </div>
  );
};

export default GlobalSearch;
