import DashboardLayout from '@/components/DashboardLayout';
import { User, Shield, Monitor, Save, Loader2 } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { getSessions, revokeSession, updateProfile, updatePassword, uploadAvatarApi, removeAvatarApi } from '@/Api';
import { Camera, Trash2 } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

const Settings = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const { user, refreshUser } = useAuth();

  // Profile state
  const [newName, setNewName] = useState('');
  const [profileLoading, setProfileLoading] = useState(false);

  // Security state
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [securityLoading, setSecurityLoading] = useState(false);

  // Sessions state
  const [sessions, setSessions] = useState([]);
  const [sessionsLoading, setSessionsLoading] = useState(false);
  const [sessionsError, setSessionsError] = useState('');
  const [revokingId, setRevokingId] = useState(null);

  // Avatar state
  const [avatarLoading, setAvatarLoading] = useState(false);

  useEffect(() => {
    if (user) {
      setNewName(user.name || '');
    }
  }, [user]);

  // Fetch sessions when sessions tab is active
  const fetchSessions = async () => {
    setSessionsLoading(true);
    setSessionsError('');
    try {
      const data = await getSessions();
      setSessions(data);
    } catch (err) {
      setSessionsError(err.message || 'Failed to load sessions');
    } finally {
      setSessionsLoading(false);
    }
  };

  useEffect(() => {
    if (activeTab === 'sessions') {
      fetchSessions();
    }
  }, [activeTab]);

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    if (!newName.trim()) return;
    setProfileLoading(true);
    try {
      await updateProfile({ name: newName });
      toast({ title: 'Success', description: 'Profile updated successfully' });
      if (refreshUser) refreshUser();
    } catch (err) {
      toast({ title: 'Error', description: err.message || 'Failed to update profile', variant: 'destructive' });
    } finally {
      setProfileLoading(false);
    }
  };

  const handleUpdatePassword = async (e) => {
    e.preventDefault();
    if (!currentPassword || !newPassword) return;
    setSecurityLoading(true);
    try {
      await updatePassword({ currentPassword, newPassword });
      toast({ title: 'Success', description: 'Password updated successfully' });
      setCurrentPassword('');
      setNewPassword('');
    } catch (err) {
      toast({ title: 'Error', description: err.message || 'Failed to update password', variant: 'destructive' });
    } finally {
      setSecurityLoading(false);
    }
  };

  // Revoke a session and refresh the list
  const handleRevoke = async (id) => {
    setRevokingId(id);
    try {
      await revokeSession(id);
      toast({ title: 'Success', description: 'Session revoked successfully' });
      await fetchSessions();
    } catch (err) {
      setSessionsError(err.message || 'Failed to revoke session');
    } finally {
      setRevokingId(null);
    }
  };

  const handleAvatarUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Check file size (e.g., 2MB limit)
    if (file.size > 2 * 1024 * 1024) {
      toast({ title: 'Error', description: 'File size should be less than 2MB', variant: 'destructive' });
      return;
    }

    setAvatarLoading(true);
    try {
      await uploadAvatarApi(file);
      toast({ title: 'Success', description: 'Profile picture updated' });
      if (refreshUser) await refreshUser();
    } catch (err) {
      toast({ title: 'Error', description: err.message || 'Failed to upload image', variant: 'destructive' });
    } finally {
      setAvatarLoading(false);
    }
  };

  const handleRemoveAvatar = async () => {
    if (!user?.profileImage) return;
    
    setAvatarLoading(true);
    try {
      await removeAvatarApi();
      toast({ title: 'Success', description: 'Profile picture removed' });
      if (refreshUser) await refreshUser();
    } catch (err) {
      toast({ title: 'Error', description: err.message || 'Failed to remove image', variant: 'destructive' });
    } finally {
      setAvatarLoading(false);
    }
  };

  const getAvatarUrl = () => {
    if (user?.profileImage) {
      return `http://localhost:8080/uploads/profiles/${user.profileImage}`;
    }
    return null;
  };

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'sessions', label: 'Sessions', icon: Monitor },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-8 animate-fade-in">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Settings</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Manage your account preferences, security, and integrations.
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-6">
          {/* Desktop Tabs */}
          <div className="w-48 shrink-0 space-y-1 hidden md:block">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm transition-all duration-200 ${
                    activeTab === tab.id
                      ? 'text-foreground bg-accent border-l-2 border-primary'
                      : 'text-muted-foreground hover:text-foreground hover:bg-accent'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Mobile tabs */}
          <div className="md:hidden w-full">
            <div className="flex items-center gap-1 border border-border rounded-lg overflow-hidden overflow-x-auto">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3 py-2 text-xs whitespace-nowrap transition-colors ${
                    activeTab === tab.id ? 'bg-accent text-foreground' : 'text-muted-foreground'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            {activeTab === 'profile' && (
              <form onSubmit={handleUpdateProfile} className="vault-card space-y-6">
                <h3 className="text-lg font-semibold text-foreground">Profile Information</h3>
                <div className="flex items-center gap-6 mb-4">
                  <div className="relative group">
                    <div className="w-20 h-20 rounded-full bg-primary/20 border-2 border-primary/10 overflow-hidden flex items-center justify-center text-primary text-2xl font-bold uppercase relative">
                      {avatarLoading ? (
                        <Loader2 className="w-6 h-6 animate-spin" />
                      ) : getAvatarUrl() ? (
                        <img src={getAvatarUrl()} alt="Avatar" className="w-full h-full object-cover" />
                      ) : (
                        user?.name?.charAt(0) || 'U'
                      )}
                    </div>
                    <label className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity rounded-full cursor-pointer">
                      <Camera className="w-6 h-6 text-white" />
                      <input type="file" className="hidden" accept="image/*" onChange={handleAvatarUpload} />
                    </label>
                    {avatarLoading && (
                      <div className="absolute inset-0 flex items-center justify-center bg-black/20 rounded-full">
                        <Loader2 className="w-6 h-6 animate-spin text-white" />
                      </div>
                    )}
                  </div>
                  <div className="flex flex-col gap-1">
                    <p className="text-foreground font-medium text-lg">{user?.name || 'User'}</p>
                    <p className="text-sm text-primary/80 font-medium tracking-tight mb-1">SecOps Operator</p>
                    {user?.profileImage && (
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <button 
                            type="button"
                            disabled={avatarLoading}
                            className="flex items-center gap-1.5 text-xs text-destructive hover:text-red-400 transition-colors w-fit"
                          >
                            <Trash2 className="w-3 h-3" />
                            Remove Photo
                          </button>
                        </AlertDialogTrigger>
                        <AlertDialogContent className="bg-zinc-950 border-zinc-800">
                          <AlertDialogHeader>
                            <AlertDialogTitle className="text-white font-bold">Delete Profile Photo?</AlertDialogTitle>
                            <AlertDialogDescription className="text-zinc-400">
                              This action will permanently remove your current profile picture from the E-Vault servers. You can upload a new one at any time.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel className="bg-transparent border-zinc-800 text-zinc-400 hover:bg-zinc-900 border">
                              Cancel
                            </AlertDialogCancel>
                            <AlertDialogAction 
                              onClick={handleRemoveAvatar}
                              className="bg-red-600 text-white hover:bg-red-700 font-bold"
                            >
                              Delete Photo
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    )}
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="vault-label mb-2 block">Full Name</label>
                    <input 
                      className="vault-input w-full" 
                      value={newName} 
                      onChange={(e) => setNewName(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="vault-label mb-2 block">Email Address</label>
                    <input
                      className="vault-input w-full bg-accent/30 cursor-not-allowed opacity-70"
                      value={user?.email || ''}
                      type="email"
                      readOnly
                      title="Email cannot be changed"
                    />
                  </div>
                </div>
                <button 
                  type="submit"
                  disabled={profileLoading || newName === user?.name}
                  className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground text-sm font-medium rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50"
                >
                  {profileLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                  Save Changes
                </button>
              </form>
            )}

            {activeTab === 'security' && (
              <div className="space-y-4">
                <form onSubmit={handleUpdatePassword} className="vault-card">
                  <h3 className="text-lg font-semibold text-foreground mb-4">Update Password</h3>
                  <div className="space-y-4 max-w-md">
                    <div>
                      <label className="vault-label mb-2 block">Current Password</label>
                      <input
                        className="vault-input w-full"
                        type="password"
                        placeholder="••••••••"
                        value={currentPassword}
                        onChange={(e) => setCurrentPassword(e.target.value)}
                        required
                      />
                    </div>
                    <div>
                      <label className="vault-label mb-2 block">New Password</label>
                      <input
                        className="vault-input w-full"
                        type="password"
                        placeholder="••••••••"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        required
                      />
                    </div>
                    <button 
                      type="submit"
                      disabled={securityLoading || !currentPassword || !newPassword}
                      className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground text-sm font-medium rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50"
                    >
                      {securityLoading && <Loader2 className="w-4 h-4 animate-spin" />}
                      Update Password
                    </button>
                  </div>
                </form>
                <div className="vault-card opacity-60">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-semibold text-foreground">
                        Two-Factor Authentication
                      </h3>
                      <p className="text-sm text-muted-foreground mt-1">
                        Add an extra layer of security to your account.
                      </p>
                    </div>
                    <span className="vault-badge bg-success/20 text-success text-xs">
                      ● Coming Soon
                    </span>
                  </div>
                </div>
              </div>
            )}



            {activeTab === 'sessions' && (
              <div className="vault-card">
                <h3 className="text-lg font-semibold text-foreground mb-4">Active Sessions</h3>

                {sessionsError && (
                  <div className="p-3 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive text-sm mb-4">
                    {sessionsError}
                  </div>
                )}

                {sessionsLoading ? (
                  <div className="flex items-center justify-center py-8 text-muted-foreground">
                    <Loader2 className="w-5 h-5 animate-spin mr-2" />
                    Loading sessions...
                  </div>
                ) : sessions.length === 0 ? (
                  <p className="text-sm text-muted-foreground py-4">No active sessions found.</p>
                ) : (
                  <div className="space-y-3">
                    {sessions.map((s) => (
                      <div
                        key={s.id}
                        className="flex items-center justify-between p-3 rounded-lg bg-accent/50 border border-border/50"
                      >
                        <div className="flex items-center gap-3">
                          <Monitor className="w-5 h-5 text-muted-foreground" />
                          <div>
                            <p className="text-sm font-medium text-foreground">
                              {s.device}{' '}
                              {s.currentSession && (
                                <span className="text-xs text-success ml-1">(Current Session)</span>
                              )}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {s.ipAddress} · {s.loginTime ? new Date(s.loginTime).toLocaleString() : 'Unknown'}
                            </p>
                          </div>
                        </div>
                        {!s.currentSession && (
                          <button
                            onClick={() => handleRevoke(s.id)}
                            disabled={revokingId === s.id}
                            className="text-xs text-destructive hover:underline disabled:opacity-50"
                          >
                            {revokingId === s.id ? 'Revoking...' : 'Revoke'}
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Settings;
