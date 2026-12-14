import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Eye, EyeOff, Lock, Mail, Sparkles, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/Button';

export function Login() {
  const { login, loginDemoGuest, forgotPassword, isDemoMode, loading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from || '/';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  // Forgot password modal/panel state
  const [showForgot, setShowForgot] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [resetStatus, setResetStatus] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    try {
      await login({ email, password });
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(err.message || 'Unable to sign in.');
    }
  };

  const handleQuickDemo = async () => {
    setError('');
    await loginDemoGuest();
    navigate(redirectTo, { replace: true });
  };

  const handleForgotSubmit = async (e) => {
    e.preventDefault();
    setResetStatus('');
    try {
      const res = await forgotPassword(resetEmail);
      setResetStatus(res.message);
    } catch (err) {
      setResetStatus(err.message);
    }
  };

  return (
    <div className="min-h-screen pt-28 pb-20 px-6 flex items-center justify-center bg-[#17110E]">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="w-full max-w-md glass-panel rounded-3xl p-7 sm:p-9 shadow-2xl"
      >
        <div className="text-center">
          {isDemoMode && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#C6A16B]/15 border border-[#C6A16B]/35 text-[10px] uppercase tracking-[0.2em] text-[#C6A16B]">
              <Sparkles className="w-3 h-3" /> Simulated Demo Auth
            </span>
          )}
          <h1 className="mt-4 font-display text-3xl sm:text-4xl text-[#FFFFFF]">
            Welcome Back
          </h1>
          <p className="mt-2 text-sm text-[#E9DCC7]/70">
            {redirectTo === '/checkout'
              ? 'Sign in to complete your AARSA order checkout.'
              : 'Sign in to access your AARSA Reserve profile.'}
          </p>
        </div>

        {error && (
          <div
            role="alert"
            className="mt-5 p-3.5 rounded-xl bg-red-950/60 border border-red-400/35 text-xs text-red-200"
          >
            {error}
          </div>
        )}

        {!showForgot ? (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
            <div>
              <label
                htmlFor="login-email"
                className="block text-xs uppercase tracking-[0.16em] text-[#E9DCC7]/80 mb-2"
              >
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[#C6A16B]/70 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="login-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="connoisseur@example.com"
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#17110E]/85 border border-[#C6A16B]/25 text-sm text-[#FFFFFF] placeholder:text-[#E9DCC7]/35 focus:border-[#C6A16B] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label
                  htmlFor="login-password"
                  className="block text-xs uppercase tracking-[0.16em] text-[#E9DCC7]/80"
                >
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => {
                    setShowForgot(true);
                    setResetStatus('');
                  }}
                  className="text-xs text-[#C6A16B] hover:underline cursor-pointer"
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#C6A16B]/70 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full pl-10 pr-11 py-3 rounded-xl bg-[#17110E]/85 border border-[#C6A16B]/25 text-sm text-[#FFFFFF] placeholder:text-[#E9DCC7]/35 focus:border-[#C6A16B] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#E9DCC7]/60 hover:text-[#C6A16B] p-1 cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              variant="primary"
              className="w-full mt-2"
              disabled={loading}
            >
              {loading ? 'Signing In...' : 'Sign In'} <ArrowRight className="w-4 h-4" />
            </Button>

            {isDemoMode && (
              <div className="pt-3 border-t border-[#C6A16B]/15">
                <Button
                  type="button"
                  variant="secondary"
                  className="w-full"
                  onClick={handleQuickDemo}
                  disabled={loading}
                >
                  Quick Demo Sign-In (Guest)
                </Button>
                <p className="mt-2.5 text-[11px] text-center text-[#E9DCC7]/55">
                  Demo mode stores only salted hashes &amp; session metadata—never
                  plaintext passwords.
                </p>
              </div>
            )}
          </form>
        ) : (
          <form onSubmit={handleForgotSubmit} className="mt-6 space-y-4">
            <p className="text-sm text-[#E9DCC7]/75">
              Enter your email address to preview the simulated password reset flow.
            </p>
            <div>
              <label
                htmlFor="reset-email"
                className="block text-xs uppercase tracking-[0.16em] text-[#E9DCC7]/80 mb-2"
              >
                Account Email
              </label>
              <input
                id="reset-email"
                type="email"
                required
                value={resetEmail}
                onChange={(e) => setResetEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-4 py-3 rounded-xl bg-[#17110E]/85 border border-[#C6A16B]/25 text-sm text-[#FFFFFF] focus:border-[#C6A16B] focus:outline-none"
              />
            </div>

            {resetStatus && (
              <p className="text-xs text-[#C6A16B] bg-[#302018]/60 border border-[#C6A16B]/25 rounded-xl p-3">
                {resetStatus}
              </p>
            )}

            <div className="flex gap-3">
              <Button
                type="button"
                variant="secondary"
                className="flex-1"
                onClick={() => setShowForgot(false)}
              >
                Back
              </Button>
              <Button type="submit" variant="primary" className="flex-1">
                Send Reset
              </Button>
            </div>
          </form>
        )}

        <p className="mt-6 text-center text-sm text-[#E9DCC7]/70">
          New to AARSA?{' '}
          <Link
            to="/signup"
            state={{ from: redirectTo }}
            className="text-[#C6A16B] hover:underline font-medium"
          >
            Create an account
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
