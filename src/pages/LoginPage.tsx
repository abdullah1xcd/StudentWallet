import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Wallet, Loader2, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { loginWithEmail, loginWithGoogle } from '../services/authService';
import { useToast } from '../context/ToastContext';
import { useAuth } from '../context/AuthContext';

function getAuthErrorMessage(error: unknown): string {
  const code =
    typeof error === 'object' && error !== null && 'code' in error
      ? String((error as { code?: unknown }).code)
      : '';

  switch (code) {
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'Email or password is incorrect. Please try again.';
    case 'auth/email-already-in-use':
      return 'An account already exists with this email. Sign in instead.';
    case 'auth/invalid-email':
      return 'Please enter a valid email address.';
    case 'auth/weak-password':
      return 'Choose a stronger password with at least 6 characters.';
    case 'auth/too-many-requests':
      return 'Too many attempts. Please wait a moment and try again.';
    case 'auth/network-request-failed':
      return 'Network error. Check your connection and try again.';
    default:
      return error instanceof Error ? error.message : 'Authentication failed. Please try again.';
  }
}

export function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [isEmailLoading, setIsEmailLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);

  const { showToast } = useToast();
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: { pathname?: string } } | null)?.from?.pathname || '/dashboard';

  React.useEffect(() => {
    if (currentUser) navigate(from, { replace: true });
  }, [currentUser, from, navigate]);

  const handleEmailLogin = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsEmailLoading(true);
    setAuthError(null);
    try {
      await loginWithEmail(email.trim(), password);
      showToast('Signed in successfully!', 'success');
      navigate(from, { replace: true });
    } catch (error) {
      const message = getAuthErrorMessage(error);
      setAuthError(message);
      showToast(message, 'error');
    } finally {
      setIsEmailLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setIsGoogleLoading(true);
    setAuthError(null);
    try {
      await loginWithGoogle();
      showToast('Signed in with Google successfully!', 'success');
      navigate(from, { replace: true });
    } catch (error) {
      const code =
        typeof error === 'object' && error !== null && 'code' in error
          ? String((error as { code?: unknown }).code)
          : '';
      if (code !== 'auth/popup-closed-by-user') {
        const message = getAuthErrorMessage(error);
        setAuthError(message);
        showToast(message, 'error');
      }
    } finally {
      setIsGoogleLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F3ED] flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center space-y-3">
        <Link to="/" className="inline-flex items-center gap-2.5">
          <div className="w-11 h-11 rounded-xl bg-[#102A2A] flex items-center justify-center text-[#C6A76A] shadow-md shadow-[#102A2A]/20 border border-[#C6A76A]/30">
            <Wallet className="w-6 h-6 text-[#C6A76A]" />
          </div>
          <span className="text-2xl font-black text-[#202B29] tracking-tight">
            Student<span className="text-[#23866B]">Wallet</span>
          </span>
        </Link>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-[#202B29] tracking-tight">
          Student Portal Sign In
        </h2>
        <p className="text-sm text-[#78877F]">
          Access your personalized budget, expenses, and campus finances.
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-6 sm:px-8 shadow-xl rounded-2xl border border-[#EAE8E1] space-y-6">
          {authError && (
            <div role="alert" className="p-3.5 bg-[#FDF1F0] border border-[#E47770]/30 rounded-xl text-xs text-[#E47770] font-medium leading-relaxed">
              {authError}
            </div>
          )}

          <form onSubmit={handleEmailLogin} className="space-y-4">
            <div>
              <label htmlFor="login-email" className="block text-sm font-semibold text-[#202B29] mb-1.5">Email address</label>
              <input
                id="login-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={event => setEmail(event.target.value)}
                placeholder="student@example.com"
                className="w-full rounded-xl border border-[#D8DED8] px-4 py-3 text-sm text-[#202B29] outline-none focus:border-[#23866B] focus:ring-2 focus:ring-[#23866B]/15"
              />
            </div>
            <div>
              <label htmlFor="login-password" className="block text-sm font-semibold text-[#202B29] mb-1.5">Password</label>
              <input
                id="login-password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={event => setPassword(event.target.value)}
                placeholder="Enter your password"
                className="w-full rounded-xl border border-[#D8DED8] px-4 py-3 text-sm text-[#202B29] outline-none focus:border-[#23866B] focus:ring-2 focus:ring-[#23866B]/15"
              />
            </div>
            <button
              type="submit"
              disabled={isEmailLoading || isGoogleLoading}
              className="w-full rounded-xl bg-[#102A2A] hover:bg-[#183D3B] text-white py-3.5 px-5 text-sm font-bold transition-colors disabled:opacity-50"
            >
              {isEmailLoading ? <Loader2 className="w-5 h-5 animate-spin mx-auto" /> : 'Sign in with email'}
            </button>
          </form>

          <div className="flex items-center gap-3 text-xs text-[#9AA59E]">
            <span className="h-px flex-1 bg-[#EAE8E1]" />
            <span>OR</span>
            <span className="h-px flex-1 bg-[#EAE8E1]" />
          </div>

          <div className="space-y-3">
            <div className="space-y-1.5 text-center">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-[#23866B]/10 text-[#23866B] uppercase tracking-wider">
                <ShieldCheck className="w-3.5 h-3.5" />
                Google Authentication
              </span>
              <p className="text-xs text-[#78877F] pt-1">
                Or sign in with your Google or University Gmail account.
              </p>
            </div>
            <button
              type="button"
              onClick={handleGoogleLogin}
              disabled={isGoogleLoading || isEmailLoading}
              className="w-full inline-flex justify-center items-center gap-3 py-3.5 px-5 border-2 border-[#23866B] rounded-xl bg-[#23866B] hover:bg-[#1C6C56] text-white text-sm font-bold transition-all disabled:opacity-50"
            >
              {isGoogleLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : (
                <span className="w-6 h-6 rounded-full bg-white text-[#4285F4] flex items-center justify-center font-black">G</span>
              )}
              Continue with Google / Gmail
            </button>
          </div>

          <div className="pt-4 border-t border-[#EAE8E1] space-y-2 text-xs text-[#78877F]">
            <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#35A875] shrink-0" /><span>Secure authentication powered by Firebase</span></div>
            <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#35A875] shrink-0" /><span>Your personal budgets and expenses stay in your account</span></div>
          </div>

          <p className="text-center text-sm text-[#78877F]">
            New to StudentWallet?{' '}
            <Link to="/register" className="font-semibold text-[#23866B] hover:text-[#1C6C56]">Create an account</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
