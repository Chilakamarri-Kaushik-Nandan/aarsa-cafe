import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Eye, EyeOff, Lock, Mail, User, Sparkles, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/Button';

export function Signup() {
  const { signup, isDemoMode, loading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from || '/';

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    try {
      await signup({ name, email, password });
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(err.message || 'Unable to create account.');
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
              <Sparkles className="w-3 h-3" /> Simulated Demo Sign-Up
            </span>
          )}
          <h1 className="mt-4 font-display text-3xl sm:text-4xl text-[#FFFFFF]">
            Join AARSA
          </h1>
          <p className="mt-2 text-sm text-[#E9DCC7]/70">
            Create your account to order seamlessly and track your reserve bag.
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

        <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
          <div>
            <label
              htmlFor="signup-name"
              className="block text-xs uppercase tracking-[0.16em] text-[#E9DCC7]/80 mb-2"
            >
              Full Name
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-[#C6A16B]/70 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="signup-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Aarav Mehta"
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#17110E]/85 border border-[#C6A16B]/25 text-sm text-[#FFFFFF] placeholder:text-[#E9DCC7]/35 focus:border-[#C6A16B] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="signup-email"
              className="block text-xs uppercase tracking-[0.16em] text-[#E9DCC7]/80 mb-2"
            >
              Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#C6A16B]/70 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="signup-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#17110E]/85 border border-[#C6A16B]/25 text-sm text-[#FFFFFF] placeholder:text-[#E9DCC7]/35 focus:border-[#C6A16B] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="signup-password"
              className="block text-xs uppercase tracking-[0.16em] text-[#E9DCC7]/80 mb-2"
            >
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#C6A16B]/70 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="signup-password"
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimum 6 characters"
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

          <div>
            <label
              htmlFor="signup-confirm-password"
              className="block text-xs uppercase tracking-[0.16em] text-[#E9DCC7]/80 mb-2"
            >
              Confirm Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#C6A16B]/70 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="signup-confirm-password"
                type={showConfirm ? 'text' : 'password'}
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter your password"
                className="w-full pl-10 pr-11 py-3 rounded-xl bg-[#17110E]/85 border border-[#C6A16B]/25 text-sm text-[#FFFFFF] placeholder:text-[#E9DCC7]/35 focus:border-[#C6A16B] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowConfirm((prev) => !prev)}
                aria-label={showConfirm ? 'Hide confirm password' : 'Show confirm password'}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#E9DCC7]/60 hover:text-[#C6A16B] p-1 cursor-pointer"
              >
                {showConfirm ? (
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
            {loading ? 'Creating Account...' : 'Create Account'}{' '}
            <ArrowRight className="w-4 h-4" />
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-[#E9DCC7]/70">
          Already a member?{' '}
          <Link
            to="/login"
            state={{ from: redirectTo }}
            className="text-[#C6A16B] hover:underline font-medium"
          >
            Sign in
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
