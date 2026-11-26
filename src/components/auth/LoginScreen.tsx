import React, { useEffect, useState } from 'react';
import { ArrowLeft, BookOpen, KeyRound, Mail, Moon, ShieldCheck, Sun } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export function LoginScreen() {
  const { requestEmailOtp, verifyEmailOtp, authError, clearAuthError } = useAuth();
  const [step, setStep] = useState<'email' | 'otp'>('email');
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [cooldown, setCooldown] = useState(0);
  const [isDark, setIsDark] = useState(() =>
    typeof document !== 'undefined' ? document.documentElement.classList.contains('dark') : false
  );

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = window.setInterval(() => {
      setCooldown((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [cooldown]);

  const toggleDark = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle('dark', next);
  };

  const handleRequestCode = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    const res = await requestEmailOtp(email);
    setSubmitting(false);
    if (res.ok) {
      setStep('otp');
      setCooldown(60);
      setCode('');
    }
  };

  const handleResend = async () => {
    if (cooldown > 0 || submitting) return;
    setSubmitting(true);
    const res = await requestEmailOtp(email);
    setSubmitting(false);
    if (res.ok) {
      setCooldown(60);
    }
  };

  const handleVerifyCode = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    await verifyEmailOtp(email, code);
    setSubmitting(false);
  };

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center bg-[#FAF8F5] px-4 py-10 text-[#1E2430] transition-colors dark:bg-[#0F141F] dark:text-[#E8ECF4]">
      <button
        type="button"
        onClick={toggleDark}
        aria-label="Toggle color theme"
        className="absolute right-4 top-4 rounded-xl border border-[#E6E1D6] bg-white p-2.5 text-slate-700 shadow-xs hover:bg-slate-50 dark:border-[#283349] dark:bg-[#161D2C] dark:text-slate-200"
      >
        {isDark ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4 text-[#1B2A4A]" />}
      </button>

      <div className="w-full max-w-md rounded-3xl border border-[#E6E1D6] bg-white p-6 shadow-sm sm:p-8 dark:border-[#283349] dark:bg-[#161D2C]">
        <div className="flex flex-col items-center text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#1B2A4A] text-white shadow-sm dark:bg-amber-600">
            <BookOpen className="h-6 w-6" />
          </div>
          <span className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-[#E6E1D6] bg-[#FAF8F5] px-3 py-1 text-[11px] font-semibold text-[#1B2A4A] dark:border-[#283349] dark:bg-[#0F141F] dark:text-amber-300">
            <ShieldCheck className="h-3.5 w-3.5" />
            Private Workbook · Email OTP Access
          </span>
          <h1 className="mt-3 font-serif text-2xl font-bold tracking-tight text-[#1B2A4A] dark:text-white">
            Grammar &amp; Use of English
          </h1>
          <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            {step === 'email'
              ? 'Enter your authorized email to receive a one-time verification code and sync your B1–C2 workbook across devices.'
              : `Enter the verification code sent to ${email.trim().toLowerCase()}.`}
          </p>
        </div>

        {authError && (
          <div
            role="alert"
            className="mt-5 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-800 dark:border-rose-800/60 dark:bg-rose-950/40 dark:text-rose-200"
          >
            {authError}
          </div>
        )}

        {step === 'email' ? (
          <form onSubmit={handleRequestCode} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="login-email"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400"
              >
                Email Address
              </label>
              <div className="relative mt-1.5">
                <Mail className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                <input
                  id="login-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (authError) clearAuthError();
                  }}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-[#E6E1D6] bg-[#FAF8F5] py-2.5 pl-10 pr-3.5 text-sm text-slate-900 outline-none transition focus:border-[#1B2A4A] focus:ring-2 focus:ring-[#1B2A4A]/15 dark:border-[#283349] dark:bg-[#0F141F] dark:text-slate-100 dark:focus:border-amber-500"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#1B2A4A] py-3 text-sm font-semibold text-white shadow-xs transition hover:bg-[#273B66] disabled:opacity-60 dark:bg-amber-600 dark:hover:bg-amber-500"
            >
              {submitting ? 'Sending code...' : 'Send Verification Code'}
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerifyCode} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="login-otp"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400"
              >
                Verification Code
              </label>
              <div className="relative mt-1.5">
                <KeyRound className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
                <input
                  id="login-otp"
                  type="text"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  pattern="[0-9]*"
                  maxLength={8}
                  required
                  autoFocus
                  value={code}
                  onChange={(e) => {
                    const digits = e.target.value.replace(/\D/g, '').slice(0, 8);
                    setCode(digits);
                    if (authError) clearAuthError();
                  }}
                  placeholder="123456"
                  className="w-full rounded-xl border border-[#E6E1D6] bg-[#FAF8F5] py-2.5 pl-10 pr-4 text-center font-mono text-lg font-bold tracking-[0.35em] text-slate-900 outline-none transition focus:border-[#1B2A4A] focus:ring-2 focus:ring-[#1B2A4A]/15 dark:border-[#283349] dark:bg-[#0F141F] dark:text-slate-100 dark:focus:border-amber-500"
                />
              </div>
              <p className="mt-1.5 text-[11px] text-slate-500 dark:text-slate-400">
                Check your inbox (or spam folder) for the numeric code or sign-in link.
              </p>
            </div>

            <button
              type="submit"
              disabled={submitting || code.length < 6}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#1B2A4A] py-3 text-sm font-semibold text-white shadow-xs transition hover:bg-[#273B66] disabled:opacity-60 dark:bg-amber-600 dark:hover:bg-amber-500"
            >
              {submitting ? 'Verifying...' : 'Verify & Sign In'}
            </button>

            <div className="flex items-center justify-between pt-1 text-xs">
              <button
                type="button"
                onClick={() => {
                  setStep('email');
                  setCode('');
                  clearAuthError();
                }}
                className="inline-flex items-center gap-1 font-medium text-slate-600 hover:text-[#1B2A4A] dark:text-slate-300 dark:hover:text-white"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Change email
              </button>

              <button
                type="button"
                disabled={cooldown > 0 || submitting}
                onClick={() => void handleResend()}
                className="font-semibold text-[#1B2A4A] hover:underline disabled:text-slate-400 disabled:no-underline dark:text-amber-400"
              >
                {cooldown > 0 ? `Resend in ${cooldown}s` : 'Resend code'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
