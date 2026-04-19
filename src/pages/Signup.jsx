import { Link, useNavigate } from 'react-router-dom';
import { Lock, Eye, EyeOff, ArrowRight, ShieldCheck, AlertCircle, CheckCircle2 } from 'lucide-react';
import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { signupApi } from '@/Api';
import { useAuth } from '@/context/AuthContext';
import SecurityProtocolModal from '@/components/SecurityProtocolModal';

const Signup = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const [showProtocol, setShowProtocol] = useState(false);
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      navigate('/dashboard', { replace: true });
    }
  }, [user, navigate]);

  const handleSignup = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);
    try {
      await signupApi({
        name,
        email,
        password,
        confirmPassword,
        acceptedTerms: agreed
      });
      setSuccess('Check your email to verify your account.');
      setTimeout(() => navigate('/login'), 2000);
    } catch (err) {
      setError(err.message || 'Signup failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const getStrength = (pw) => {
    let s = 0;
    if (pw.length >= 8) s++;
    if (/[A-Z]/.test(pw)) s++;
    if (/[0-9]/.test(pw)) s++;
    if (/[^A-Za-z0-9]/.test(pw)) s++;
    return s;
  };

  const strength = getStrength(password);
  const strengthLabel = ['Weak', 'Fair', 'Good', 'Optimal'][strength - 1] || 'Very Weak';

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <div className="flex-1 flex flex-col items-center justify-center px-4 py-12">
        <div className="flex items-center gap-2 mb-8">
          <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
            <Lock className="w-5 h-5 text-primary" />
          </div>
          <span className="text-foreground font-bold text-lg">E-Vault</span>
        </div>

        <div className="vault-card w-full max-w-md">
          <h2 className="text-xl font-bold text-foreground">Initialize Identity</h2>
          <p className="text-sm text-muted-foreground mt-1 mb-6">
            Establish your encrypted security credentials to access the bastion.
          </p>

          <form className="space-y-5" onSubmit={handleSignup}>
            {error && (
              <div className="p-3 rounded-lg bg-destructive/10 border border-destructive/20 flex items-center gap-2 text-destructive">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span className="text-sm">{error}</span>
              </div>
            )}
            {success && (
              <div className="p-3 rounded-lg bg-success/10 border border-success/20 flex items-center gap-2 text-success">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span className="text-sm">{success}</span>
              </div>
            )}
            <div>
              <label className="vault-label mb-2 block">Full Name</label>
              <input 
                className="vault-input w-full" 
                placeholder="FullName" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                required 
              />
            </div>
            <div>
              <label className="vault-label mb-2 block">Corporate Email</label>
              <input
                className="vault-input w-full"
                placeholder="identity@corp.secure"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="vault-label mb-2 block">Create Password</label>
              <div className="relative">
                <input
                  className="vault-input w-full pr-10"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter a password"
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
              {password.length > 0 && (
                <>
                  <div className="flex gap-1 mt-2">
                    {[1, 2, 3, 4].map((i) => (
                      <div
                        key={i}
                        className={`h-1 flex-1 rounded-full transition-colors ${i <= strength ? 'bg-primary' : 'bg-muted'
                          }`}
                      />
                    ))}
                  </div>
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-xs text-primary uppercase tracking-wider">
                      Strength: {strengthLabel}
                    </span>
                    {strength >= 3 && <ShieldCheck className="w-4 h-4 text-primary" />}
                  </div>
                </>
              )}
            </div>
            <div>
              <label className="vault-label mb-2 block">Confirm Password</label>
              <input
                className="vault-input w-full"
                type="password"
                placeholder="Re-enter your password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>

            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={agreed}
                onChange={() => setAgreed(!agreed)}
                className="mt-1 w-4 h-4 rounded border-border bg-input text-primary focus:ring-ring"
                required
              />

              <span className="text-sm text-muted-foreground">
                I acknowledge the{' '}
                <button
                  type="button"
                  onClick={(e) => { e.preventDefault(); setShowProtocol(true); }}
                  className="text-primary hover:underline font-medium"
                >
                  Security Protocol
                </button>{' '}
                and consent to automated audit logging for compliance requirements.
              </span>
            </label>

            <SecurityProtocolModal isOpen={showProtocol} onClose={() => setShowProtocol(false)} onAccept={() => { setAgreed(true); setShowProtocol(false); }} />

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 py-3 bg-primary text-primary-foreground font-medium rounded-lg hover:opacity-90 transition-opacity text-sm disabled:opacity-50"
            >
              {loading ? 'Processing...' : 'Create Account'} <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="border-t border-border mt-6 pt-4">
            <p className="text-center text-sm text-muted-foreground">
              Already have access?{' '}
              <Link
                to="/login"
                className="text-foreground font-semibold hover:text-primary transition-colors"
              >
                Login to Vault
              </Link>
            </p>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Signup;
