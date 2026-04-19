import { Link, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { Shield, ArrowLeft } from 'lucide-react';

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error('404 Error: User attempted to access non-existent route:', location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="text-center">
        <Shield className="w-12 h-12 text-primary mx-auto mb-6" />
        <h1 className="mb-2 text-5xl font-bold text-foreground">404</h1>
        <p className="mb-2 text-lg text-foreground">Access Denied</p>
        <p className="mb-8 text-sm text-muted-foreground">
          The requested resource could not be found in the vault system.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-2.5 bg-primary text-primary-foreground text-sm font-medium rounded-lg hover:opacity-90 transition-opacity"
        >
          <ArrowLeft className="w-4 h-4" /> Return to Base
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
