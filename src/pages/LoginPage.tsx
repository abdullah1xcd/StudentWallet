import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Wallet, Loader2, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { loginWithGoogle, loginWithEmail, sendResetPassword } from '../services/authService';
import { useToast } from '../context/ToastContext';
import { useAuth } from '../context/AuthContext';

function authMessage(error: any): string {
  switch (error?.code) {
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'Email or password is incorrect. Please try again.';
    case 'auth/too-many-requests':
      return 'Too many attempts. Please wait and try again.';
    case 'auth/invalid-email':
      return 'Please enter a valid email address.';
    case 'auth/user-disabled':
      return 'This account has been disabled. Contact support.';
    default:
      return error?.message || 'Sign-in failed. Please try again.';
  }
}

export function LoginPage() {
  const [authError, setAuthError] = useState<string | null>(null);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [isEmailLoading, setIsEmailLoading] = useState(false);
  const [isResetLoading, setIsResetLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const { showToast } = useToast();
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as any)?.from?.pathname || '/dashboard';

  React.useEffect(() => {
    if (currentUser) navigate(from, { replace: true });
  }, [currentUser, from, navigate]);

  const handleEmailLogin = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setAuthError(null);
    setIsEmailLoading(true);
    try {
      await loginWithEmail(email.trim(), password);
      showToast('Signed in successfully!', 'success');
      navigate(from, { replace: true });
    } catch (err: any) {
      setAuthError(authMessage(err));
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
    } catch (err: any) {
      if (err.code !== 'auth/popup-closed-by-user') setAuthError(authMessage(err));
    } finally {
      setIsGoogleLoading(false);
    }
  };

  const handlePasswordReset = async () => {
    if (!email.trim()) {
      setAuthError('Enter your email address first to receive a password reset link.');
      return;
    }
    setIsResetLoading(true);
    setAuthError(null);
    try {
      await sendResetPassword(email.trim());
      showToast('If an account exists for this email, a reset link has been sent.', 'success');
    } catch (err: any) {
      setAuthError(authMessage(err));
    } finally {
      setIsResetLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F3ED] flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center space-y-3">
        <Link to="/" className="inline-flex items-center gap-2.5">
          <div className="w-11 h-11 rounded-xl bg-[#102A2A] flex items-center justify-center text-[#C6A76A] shadow-md shadow-[#102A2A]/20 border border-[#C6A76A]/30">
            <Wallet className="w-6 h-6 text-[#C6A76A]" />
          </div>
          <span className="text-2xl font-black text-[#202B29] tracking-tight">Student<span className="text-[#23866B]">Wallet</span></span>
        </Link>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-[#202B29] tracking-tight">Student Portal Sign In</h2>
        <p className="text-sm text-[#78877F]">Access your personalized budget, expenses, and campus finances.</p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-6 sm:px-8 shadow-xl rounded-2xl border border-[#EAE8E1] space-y-6">
          {authError && <div role="alert" className="p-3.5 bg-[#FDF1F0] border border-[#E47770]/30 rounded-xl text-xs text-[#B94740] font-medium leading-relaxed">{authError}</div>}

          <form onSubmit={handleEmailLogin} className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="login-email" className="block text-sm font-semibold text-[#202B29]">Email address</label>
              <input id="login-email" type="email" autoComplete="email" required value={email} onChange={e => setEmail(e.target.value)} className="w-full rounded-xl border border-[#D8DED8] px-4 py-3 text-sm outline-none focus:border-[#23866B] focus:ring-2 focus:ring-[#23866B]/15" placeholder="student@example.com" />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="login-password" className="block text-sm font-semibold text-[#202B29]">Password</label>
              <input id="login-password" type="password" autoComplete="current-password" required minLength={6} value={password} onChange={e => setPassword(e.target.value)} className="w-full rounded-xl border border-[#D8DED8] px-4 py-3 text-sm outline-none focus:border-[#23866B] focus:ring-2 focus:ring-[#23866B]/15" placeholder="Enter your password" />
            </div>
            <button type="submit" disabled={isEmailLoading || isGoogleLoading} className="w-full inline-flex justify-center items-center gap-2 py-3.5 px-5 rounded-xl bg-[#102A2A] hover:bg-[#1A4140] text-white text-sm font-bold transition-colors disabled:opacity-50">
              {isEmailLoading && <Loader2 className="w-4 h-4 animate-spin" />} Sign in with email
            </button>
            <div className="text-right">
              <button type="button" onClick={handlePasswordReset} disabled={isResetLoading} className="text-xs font-semibold text-[#23866B] hover:underline disabled:opacity-50">
                {isResetLoading ? 'Sending reset link…' : 'Forgot password?'}
              </button>
            </div>
          </form>

          <div className="flex items-center gap-3 text-xs text-[#9AA49D]"><div className="h-px flex-1 bg-[#EAE8E1]" /><span>OR</span><div className="h-px flex-1 bg-[#EAE8E1]" /></div>

          <div className="space-y-3 text-center">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-[#23866B]/10 text-[#23866B] uppercase tracking-wider"><ShieldCheck className="w-3.5 h-3.5" /> Google Authentication</span>
            <p className="text-xs text-[#78877F]">Sign in with your Google or University Gmail account.</p>
          </div>
          <button type="button" onClick={handleGoogleLogin} disabled={isGoogleLoading || isEmailLoading} className="w-full inline-flex justify-center items-center gap-3 py-3.5 px-5 border-2 border-[#23866B] rounded-xl bg-[#23866B] hover:bg-[#1C6C56] text-white text-base font-bold transition-all disabled:opacity-50">
            {isGoogleLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <span className="w-6 h-6 rounded-full bg-white text-[#4285F4] flex items-center justify-center font-black">G</span>}
            Continue with Google / Gmail
          </button>

          <p className="text-center text-sm text-[#78877F]">New to StudentWallet? <Link to="/register" className="font-semibold text-[#23866B] hover:underline">Create an account</Link></p>

          <div className="pt-4 border-t border-[#EAE8E1] space-y-2 text-xs text-[#78877F]">
            <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#35A875] shrink-0" /><span>Secure Firebase authentication</span></div>
            <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#35A875] shrink-0" /><span>Private, user-specific wallet data</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}
