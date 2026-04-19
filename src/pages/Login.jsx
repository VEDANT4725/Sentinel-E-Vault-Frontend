import { Link, useNavigate } from 'react-router-dom';
import { Shield, Lock, Mail, Eye, EyeOff, LogIn, AlertCircle } from 'lucide-react';
import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { loginApi } from '@/Api';
import { useAuth } from '@/context/AuthContext';

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { user, loadUser } = useAuth();

  useEffect(() => {
    if (user) {
      navigate('/dashboard', { replace: true });
    }
  }, [user, navigate]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await loginApi({ email, password });
      
      // Cookie is automatically set by the server now, just load the user profile
      
      const success = await loadUser(true);
      if (!success) {
        throw new Error('User profile load unsuccessful.');
      }
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'An unexpected error occurred during login.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <div className="flex-1 flex flex-col items-center justify-center px-4 py-12">
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center mx-auto mb-4">
            <Lock className="w-6 h-6 text-primary" />
          </div>
          <h1 className="text-xl font-bold text-foreground">E-Vault</h1>
          <p className="vault-label mt-1 tracking-[0.2em]">Security Layer</p>
        </div>

        <div className="vault-card w-full max-w-md">
          <h2 className="text-lg font-bold text-foreground">Access Control</h2>
          <p className="text-sm text-muted-foreground mt-1 mb-6">
            Authenticate to decrypt your vault data.
          </p>

          <form className="space-y-5" onSubmit={handleLogin}>
            {error && (
              <div className="p-3 rounded-lg bg-destructive/10 border border-destructive/20 flex items-center gap-2 text-destructive">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span className="text-sm">{error}</span>
              </div>
            )}
            <div>
              <label className="vault-label flex items-center gap-2 mb-2">
                <Mail className="w-3.5 h-3.5" /> Email Address
              </label>
              <input
                className="vault-input w-full"
                placeholder="name@enterprise.com"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="vault-label flex items-center gap-2">
                  <Shield className="w-3.5 h-3.5" /> Master Password
                </label>
                <Link to="/forgot-password" size="sm" className="text-xs text-primary hover:underline">
                  Forgot Password?
                </Link>
              </div>
              <div className="relative">
                <input
                  className="vault-input w-full pr-10"
                  type={showPassword ? 'text' : 'password'}
                  placeholder='Password'
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:opacity-90 transition-opacity uppercase tracking-wider text-sm disabled:opacity-50"
            >
              {loading ? 'Authenticating...' : 'Login'} <LogIn className="w-4 h-4" />
            </button>
          </form>

          <p className="text-center text-sm text-muted-foreground mt-6">
            New Operator?{' '}
            <Link
              to="/signup"
              className="text-foreground font-semibold hover:text-primary transition-colors"
            >
              Sign Up
            </Link>
          </p>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Login;
