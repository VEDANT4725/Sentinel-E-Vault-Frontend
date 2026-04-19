import { useState, useRef, useEffect } from 'react';
import { Bell, Search, User, Menu } from 'lucide-react';
import { Link } from 'react-router-dom';
import NotificationPopover from './NotificationPopover';
import GlobalSearch from './GlobalSearch';

const DashboardNavbar = ({ onMenuToggle }) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const notificationRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (notificationRef.current && !notificationRef.current.contains(event.target)) {
        setShowNotifications(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 h-14 border-b border-border bg-background/95 backdrop-blur-sm flex items-center justify-between px-4 md:px-8 z-40">
      <div className="flex items-center gap-4 flex-1">
        <button
          onClick={onMenuToggle}
          className="lg:hidden p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div className="hidden sm:block flex-1 max-w-lg">
          <GlobalSearch />
        </div>
      </div>
      <div className="flex items-center gap-3">
        <button className="sm:hidden p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-accent transition-colors">
          <Search className="w-4 h-4" />
        </button>
        
        {/* Notifications */}
        <div className="relative" ref={notificationRef}>
          <button 
            onClick={() => setShowNotifications(!showNotifications)}
            className={`p-2 rounded-lg transition-colors relative ${showNotifications ? 'bg-accent text-foreground' : 'text-muted-foreground hover:text-foreground hover:bg-accent'}`}
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-warning rounded-full border border-background shadow-glow" />
          </button>
          
          {showNotifications && (
            <div className="absolute right-0 mt-1 origin-top-right">
              <NotificationPopover onClose={() => setShowNotifications(false)} />
            </div>
          )}
        </div>

        <Link
          to="/settings"
          className="w-8 h-8 rounded-full bg-accent flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
        >
          <User className="w-4 h-4" />
        </Link>
      </div>
    </header>
  );
};

export default DashboardNavbar;
