import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Lock,
  KeyRound,
  Users,
  FileText,
  Settings,
  Shield,
  LogOut,
  X,
  Share2
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { toast } from 'sonner';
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

const sidebarLinks = [
  { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
  { label: 'Vaults', path: '/vaults', icon: Lock },
  { label: 'Secrets', path: '/secrets', icon: KeyRound },
  { label: 'Shared Access', path: '/shared-access', icon: Share2 },
  { label: 'Access Control', path: '/access-control', icon: Users },
  { label: 'Audit Logs', path: '/audit-logs', icon: FileText },
  { label: 'Settings', path: '/settings', icon: Settings },
];

const DashboardSidebar = ({ onClose }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
      toast.success('Logout successful', {
        description: 'Your session has been securely closed.',
      });
      navigate('/login');
    } catch (error) {
      toast.error('Logout failed', {
        description: 'We couldn\'t close your session properly, but clearing local data.',
      });
      navigate('/login');
    }
  };

  return (
    <aside className="w-56 h-full border-r border-border bg-sidebar flex flex-col overflow-y-auto">
      <div className="p-5 border-b border-border flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <Shield className="w-5 h-5 text-primary" />
          <div>
            <span className="text-foreground font-bold text-sm block">E-Vault</span>
            <span className="text-[10px] uppercase tracking-widest text-primary">
              Security Layer
            </span>
          </div>
        </Link>
        {onClose && (
          <button
            onClick={onClose}
            className="lg:hidden p-1 text-muted-foreground hover:text-foreground"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      <nav className="flex-1 p-3 space-y-1 mt-2">
        {sidebarLinks.map((link) => {
          const Icon = link.icon;
          const active = location.pathname === link.path || location.pathname.startsWith(link.path + '/');
          return (
            <Link
              key={link.path}
              to={link.path}
              onClick={onClose}
              className={active ? 'sidebar-link-active' : 'sidebar-link'}
            >
              <Icon className="w-4 h-4" />
              {link.label}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-border">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary text-xs font-semibold uppercase border border-primary/30 overflow-hidden">
            {user?.profileImage ? (
              <img 
                src={`http://localhost:8080/uploads/profiles/${user.profileImage}`} 
                alt="Profile" 
                className="w-full h-full object-cover" 
              />
            ) : (
              user?.name?.charAt(0) || 'U'
            )}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-foreground truncate">{user?.name || 'User'}</p>
            <p className="text-[10px] uppercase tracking-widest text-muted-foreground truncate opacity-70">SecOps Identity</p>
          </div>
          
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <button className="p-2 text-muted-foreground hover:text-red-500 hover:bg-red-500/10 rounded-lg transition-all">
                <LogOut className="w-4 h-4" />
              </button>
            </AlertDialogTrigger>
            <AlertDialogContent className="bg-zinc-950 border-zinc-800">
              <AlertDialogHeader>
                <AlertDialogTitle className="text-white">Secure Logout</AlertDialogTitle>
                <AlertDialogDescription className="text-zinc-400">
                  Are you sure you want to end your session? Your technical access will be revoked until your next login.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel className="bg-transparent border-zinc-800 text-zinc-400 hover:bg-zinc-900">
                  Stay Signed In
                </AlertDialogCancel>
                <AlertDialogAction 
                  onClick={handleLogout}
                  className="bg-red-600 text-white hover:bg-red-700 font-bold"
                >
                  Logout
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </div>
    </aside>
  );
};

export default DashboardSidebar;
