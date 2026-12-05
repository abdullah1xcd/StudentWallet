import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Wallet, Loader2, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { loginWithGoogle, registerWithEmail } from '../services/authService';
import { useToast } from '../context/ToastContext';
import { useAuth } from '../context/AuthContext';

function getAuthErrorMessage(error: unknown): string {
  const code =
    typeof error === 'object' && error !== null && 'code' in error
      ? String((error as { code?: unknown }).code)
      : '';

  switch (code) {
    case 'auth/email-already-in-use':
      return 'An account already exists with this email. Sign in instead.';
    case 'auth/invalid-email':
      return 'Please enter a valid email address.';
    case 'auth/weak-password':
      return 'Choose a stronger password with at least 6 characters.';
    case 'auth/network-request-failed':
      return 'Network error. Check your connection and try again.';
    default:
      return error instanceof Error ? error.message : 'Registration failed. Please try again.';
  }
}

export function RegisterPage() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [isEmailLoading, setIsEmailLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);

  const { showToast } = useToast();
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  React.useEffect(() => {
    if (currentUser) navigate('/dashboard', { replace: true });
  }, [currentUser, navigate]);

  const handleEmailRegistration = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setAuthError(null);

    if (fullName.trim().length < 2) {
      setAuthError('Please enter your full name.');
      return;
    }
    if (password.length < 6) {
      setAuthError('Password must contain at least 6 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setAuthError('Passwords do not match.');
      return;
    }

    setIsEmailLoading(true);
    try {
      await registerWithEmail(fullName.trim(), email.trim(), password);
      showToast('Your StudentWallet account has been created!', 'success');
      navigate('/dashboard', { replace: true });
    } catch (error) {
      const message = getAuthErrorMessage(error);
      setAuthError(message);
      showToast(message, 'error');
    } finally {
      setIsEmailLoading(false);
    }
  };

  const handleGoogleSignup = async () => {
    setIsGoogleLoading(true);
    setAuthError(null);
    try {
      await loginWithGoogle();
      showToast('Welcome to StudentWallet!', 'success');
      navigate('/dashboard', { replace: true });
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
        <h2 className="text-2xl sm:text-3xl font-extrabold text-[#202B29] tracking-tight">Create Student Account</h2>
        <p className="text-sm text-[#78877F]">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-[#23866B] hover:text-[#1C6C56]">Sign in</Link>
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-6 sm:px-8 shadow-xl rounded-2xl border border-[#EAE8E1] space-y-6">
          {authError && (
            <div role="alert" className="p-3.5 bg-[#FDF1F0] border border-[#E47770]/30 rounded-xl text-xs text-[#E47770] font-medium leading-relaxed">
              {authError}
            </div>
          )}

          <form onSubmit={handleEmailRegistration} className="space-y-4">
            <div>
              <label htmlFor="register-name" className="block text-sm font-semibold text-[#202B29] mb-1.5">Full name</label>
              <input id="register-name" name="name" type="text" autoComplete="name" required minLength={2} value={fullName} onChange={event => setFullName(event.target.value)} placeholder="Your full name" className="w-full rounded-xl border border-[#D8DED8] px-4 py-3 text-sm text-[#202B29] outline-none focus:border-[#23866B] focus:ring-2 focus:ring-[#23866B]/15" />
            </div>
            <div>
              <label htmlFor="register-email" className="block text-sm font-semibold text-[#202B29] mb-1.5">Email address</label>
              <input id="register-email" name="email" type="email" autoComplete="email" required value={email} onChange={event => setEmail(event.target.value)} placeholder="student@example.com" className="w-full rounded-xl border border-[#D8DED8] px-4 py-3 text-sm text-[#202B29] outline-none focus:border-[#23866B] focus:ring-2 focus:ring-[#23866B]/15" />
            </div>
            <div>
              <label htmlFor="register-password" className="block text-sm font-semibold text-[#202B29] mb-1.5">Password</label>
              <input id="register-password" name="password" type="password" autoComplete="new-password" required minLength={6} value={password} onChange={event => setPassword(event.target.value)} placeholder="At least 6 characters" className="w-full rounded-xl border border-[#D8DED8] px-4 py-3 text-sm text-[#202B29] outline-none focus:border-[#23866B] focus:ring-2 focus:ring-[#23866B]/15" />
            </div>
            <div>
              <label htmlFor="register-confirm-password" className="block text-sm font-semibold text-[#202B29] mb-1.5">Confirm password</label>
              <input id="register-confirm-password" name="confirmPassword" type="password" autoComplete="new-password" required minLength={6} value={confirmPassword} onChange={event => setConfirmPassword(event.target.value)} placeholder="Re-enter your password" className="w-full rounded-xl border border-[#D8DED8] px-4 py-3 text-sm text-[#202B29] outline-none focus:border-[#23866B] focus:ring-2 focus:ring-[#23866B]/15" />
            </div>
            <button type="submit" disabled={isEmailLoading || isGoogleLoading} className="w-full rounded-xl bg-[#102A2A] hover:bg-[#183D3B] text-white py-3.5 px-5 text-sm font-bold transition-colors disabled:opacity-50">
              {isEmailLoading ? <Loader2 className="w-5 h-5 animate-spin mx-auto" /> : 'Create account with email'}
            </button>
          </form>

          <div className="flex items-center gap-3 text-xs text-[#9AA59E]">
            <span className="h-px flex-1 bg-[#EAE8E1]" /><span>OR</span><span className="h-px flex-1 bg-[#EAE8E1]" />
          </div>

          <div className="space-y-3">
            <div className="space-y-1.5 text-center">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-[#23866B]/10 text-[#23866B] uppercase tracking-wider">
                <ShieldCheck className="w-3.5 h-3.5" /> Google Authentication
              </span>
              <p className="text-xs text-[#78877F] pt-1">Or register with your student Google or Gmail account.</p>
            </div>
            <button type="button" onClick={handleGoogleSignup} disabled={isGoogleLoading || isEmailLoading} className="w-full inline-flex justify-center items-center gap-3 py-3.5 px-5 border-2 border-[#23866B] rounded-xl bg-[#23866B] hover:bg-[#1C6C56] text-white text-sm font-bold transition-all disabled:opacity-50">
              {isGoogleLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <span className="w-6 h-6 rounded-full bg-white text-[#4285F4] flex items-center justify-center font-black">G</span>}
              Sign Up with Google / Gmail
            </button>
          </div>

          <div className="pt-4 border-t border-[#EAE8E1] space-y-2 text-xs text-[#78877F]">
            <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#35A875] shrink-0" /><span>Secure Firebase authentication</span></div>
            <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#35A875] shrink-0" /><span>EGP default currency</span></div>
            <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#35A875] shrink-0" /><span>Your own private budgeting workspace</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}
