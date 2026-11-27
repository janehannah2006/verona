import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AlertCircle, ArrowLeft, CheckCircle2, Lock, Mail, Phone, User } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export function LoginPage() {
  const { signIn } = useStore();
  const navigate = useNavigate();

  const [email, setEmail] = useState('meera@example.com');
  const [password, setPassword] = useState('veloura123');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 4) {
      setError('Password must be at least 4 characters.');
      return;
    }
    setError('');
    signIn(email, email === 'meera@example.com' ? 'Meera K' : undefined, 'customer');
    navigate('/account');
  };

  return (
    <div className="mx-auto max-w-md px-4 py-14 sm:py-20">
      <div className="rounded-2xl border border-[#E8E4E0] bg-[#FFFCF9] p-7 sm:p-9 shadow-xs">
        <div className="text-center mb-6">
          <h1 className="font-serif text-3xl font-semibold text-[#292725]">Welcome Back</h1>
          <p className="mt-1.5 text-sm text-[#6E6A67]">
            Sign in to view your Veloura orders, saved addresses, and wishlist.
          </p>
        </div>

        {error && (
          <div className="mb-4 flex items-center gap-2 rounded-lg border border-[#E6B8AF] bg-[#FDF3F1] p-3 text-xs text-[#B43C2E]">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="login-email" className="block text-xs font-semibold text-[#292725] mb-1.5">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#85817E]" />
              <input
                id="login-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-lg border border-[#E8E4E0] bg-[#F4F3F1] py-2.5 pl-9 pr-3 text-sm text-[#292725] focus:border-[#F49A78] focus:bg-[#FFFCF9] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label htmlFor="login-password" className="text-xs font-semibold text-[#292725]">
                Password
              </label>
              <Link to="/forgot-password" className="text-xs font-medium text-[#C9623D] hover:underline">
                Forgot password?
              </Link>
            </div>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#85817E]" />
              <input
                id="login-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-lg border border-[#E8E4E0] bg-[#F4F3F1] py-2.5 pl-9 pr-3 text-sm text-[#292725] focus:border-[#F49A78] focus:bg-[#FFFCF9] focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-[#F49A78] py-3 text-sm font-semibold text-white transition-colors hover:bg-[#EA8762]"
          >
            Sign In
          </button>
        </form>

        <div className="mt-5 pt-5 border-t border-[#E8E4E0] space-y-2.5">
          <button
            type="button"
            onClick={() => {
              signIn('admin@veloura.in', 'Veloura Admin', 'admin');
              navigate('/admin');
            }}
            className="w-full rounded-lg border border-[#E8E4E0] bg-[#F4F3F1] py-2.5 text-xs font-semibold text-[#292725] hover:bg-[#FCE1D5]"
          >
            Sign In to Admin Dashboard
          </button>
          <p className="text-center text-xs text-[#6E6A67]">
            New to Veloura?{' '}
            <Link to="/register" className="font-semibold text-[#C9623D] hover:underline">
              Create Account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export function RegisterPage() {
  const { registerAccount } = useStore();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    const res = registerAccount(name, email, phone);
    if (!res.ok) {
      setError(res.message);
      return;
    }
    navigate('/account');
  };

  return (
    <div className="mx-auto max-w-md px-4 py-14 sm:py-20">
      <div className="rounded-2xl border border-[#E8E4E0] bg-[#FFFCF9] p-7 sm:p-9 shadow-xs">
        <div className="text-center mb-6">
          <h1 className="font-serif text-3xl font-semibold text-[#292725]">Create Account</h1>
          <p className="mt-1.5 text-sm text-[#6E6A67]">
            Save your measurements, addresses, and favourite Veloura styles.
          </p>
        </div>

        {error && (
          <div className="mb-4 flex items-center gap-2 rounded-lg border border-[#E6B8AF] bg-[#FDF3F1] p-3 text-xs text-[#B43C2E]">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="reg-name" className="block text-xs font-semibold text-[#292725] mb-1.5">
              Full Name
            </label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#85817E]" />
              <input
                id="reg-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Meera K"
                className="w-full rounded-lg border border-[#E8E4E0] bg-[#F4F3F1] py-2.5 pl-9 pr-3 text-sm text-[#292725] focus:border-[#F49A78] focus:bg-[#FFFCF9] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="reg-email" className="block text-xs font-semibold text-[#292725] mb-1.5">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#85817E]" />
              <input
                id="reg-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="meera@example.com"
                className="w-full rounded-lg border border-[#E8E4E0] bg-[#F4F3F1] py-2.5 pl-9 pr-3 text-sm text-[#292725] focus:border-[#F49A78] focus:bg-[#FFFCF9] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="reg-phone" className="block text-xs font-semibold text-[#292725] mb-1.5">
              Phone Number
            </label>
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#85817E]" />
              <input
                id="reg-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98765 43210"
                className="w-full rounded-lg border border-[#E8E4E0] bg-[#F4F3F1] py-2.5 pl-9 pr-3 text-sm text-[#292725] focus:border-[#F49A78] focus:bg-[#FFFCF9] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="reg-password" className="block text-xs font-semibold text-[#292725] mb-1.5">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#85817E]" />
              <input
                id="reg-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimum 6 characters"
                className="w-full rounded-lg border border-[#E8E4E0] bg-[#F4F3F1] py-2.5 pl-9 pr-3 text-sm text-[#292725] focus:border-[#F49A78] focus:bg-[#FFFCF9] focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-[#F49A78] py-3 text-sm font-semibold text-white transition-colors hover:bg-[#EA8762]"
          >
            Create Account
          </button>
        </form>

        <p className="mt-5 text-center text-xs text-[#6E6A67]">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-[#C9623D] hover:underline">
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
}

export function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      setError('Enter a valid email address.');
      return;
    }
    setError('');
    setSent(true);
  };

  return (
    <div className="mx-auto max-w-md px-4 py-14 sm:py-20">
      <div className="rounded-2xl border border-[#E8E4E0] bg-[#FFFCF9] p-7 sm:p-9 shadow-xs">
        <Link
          to="/login"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6E6A67] hover:text-[#292725] mb-5"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Sign In</span>
        </Link>

        <h1 className="font-serif text-3xl font-semibold text-[#292725]">Reset Password</h1>
        <p className="mt-1.5 text-sm text-[#6E6A67]">
          Enter your registered email address to receive password reset instructions.
        </p>

        {sent ? (
          <div className="mt-6 rounded-xl border border-[#CBE0CF] bg-[#F2F8F3] p-4 flex items-start gap-3">
            <CheckCircle2 className="h-5 w-5 text-[#2E6F40] shrink-0 mt-0.5" />
            <div className="text-xs text-[#292725]">
              <p className="font-semibold">Reset Instructions Sent</p>
              <p className="mt-1 text-[#5C5855]">
                Check your inbox at <strong>{email}</strong> for a link to reset your password.
              </p>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {error && <p className="text-xs font-medium text-[#B43C2E]">{error}</p>}
            <div>
              <label htmlFor="reset-email" className="block text-xs font-semibold text-[#292725] mb-1.5">
                Registered Email Address
              </label>
              <input
                id="reset-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="meera@example.com"
                className="w-full rounded-lg border border-[#E8E4E0] bg-[#F4F3F1] px-3.5 py-2.5 text-sm text-[#292725] focus:border-[#F49A78] focus:bg-[#FFFCF9] focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-lg bg-[#F49A78] py-3 text-sm font-semibold text-white hover:bg-[#EA8762]"
            >
              Send Reset Link
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
