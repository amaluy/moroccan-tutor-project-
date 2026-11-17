'use client';

import { Suspense, useEffect, useMemo, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import Logo from '@/app/components/Logo';
import {
  Mail, Lock, Eye, EyeOff, ArrowRight, ArrowLeft, Loader2,
  AlertCircle, CheckCircle2, KeyRound
} from 'lucide-react';

// Masque le texte en CSS (au lieu de type="password") pour que Chrome
// n'affiche pas sa bulle « mot de passe sécurisé ».
const maskStyle = { WebkitTextSecurity: 'disc' } as React.CSSProperties;
const noManager = {
  autoComplete: 'off',
  autoCorrect: 'off',
  autoCapitalize: 'off',
  spellCheck: false,
  'data-lpignore': 'true',
  'data-1p-ignore': true,
  'data-form-type': 'other',
} as const;

function SetPasswordInner() {
  const router = useRouter();
  const params = useSearchParams();

  const [step, setStep] = useState<'email' | 'code' | 'done'>('email');
  const [email, setEmail] = useState(params.get('email') || '');
  const [code, setCode] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [cooldown, setCooldown] = useState(0);

  useEffect(() => {
    if (cooldown <= 0) return;
    const t = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [cooldown]);

  const strength = useMemo(() => {
    let s = 0;
    if (password.length >= 8) s++;
    if (/[A-Z]/.test(password) && /[a-z]/.test(password)) s++;
    if (/\d/.test(password)) s++;
    if (/[^A-Za-z0-9]/.test(password) || password.length >= 12) s++;
    return s;
  }, [password]);

  const strengthLabel = ['Trop court', 'Faible', 'Moyen', 'Bon', 'Excellent'][password ? strength : 0];
  const strengthColor = ['bg-slate-200', 'bg-rose-500', 'bg-amber-500', 'bg-lime-500', 'bg-emerald-500'][password ? strength : 0];

  const sendCode = async () => {
    const clean = email.trim().toLowerCase();
    if (!clean || loading) return;
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/password/request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: clean }),
      });
      if (!res.ok) throw new Error();
      setStep('code');
      setCooldown(60);
    } catch {
      setError("Impossible d'envoyer le code. Réessayez.");
    } finally {
      setLoading(false);
    }
  };

  const submitReset = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    setError('');

    if (password.length < 8) return setError('Le mot de passe doit contenir au moins 8 caractères.');
    if (password !== confirm) return setError('Les mots de passe ne correspondent pas.');

    setLoading(true);
    try {
      const res = await fetch('/api/password/confirm', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim().toLowerCase(), code, password }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || 'Code invalide ou expiré.');
        return;
      }
      router.replace('/connexion');
      return;
    } catch {
      setError('Une erreur est survenue. Réessayez.');
    } finally {
      setLoading(false);
    }
  };

  const input =
    'peer w-full rounded-2xl border border-slate-200 bg-white/80 pl-12 pr-12 pt-6 pb-2.5 text-[15px] font-medium text-slate-900 placeholder-transparent shadow-sm transition-all focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-brand-500/15';
  const label =
    'pointer-events-none absolute left-12 top-1/2 -translate-y-1/2 text-sm text-slate-400 transition-all duration-200 ' +
    'peer-focus:top-3 peer-focus:translate-y-0 peer-focus:text-[11px] peer-focus:font-bold peer-focus:text-brand-600 ' +
    'peer-[:not(:placeholder-shown)]:top-3 peer-[:not(:placeholder-shown)]:translate-y-0 peer-[:not(:placeholder-shown)]:text-[11px] peer-[:not(:placeholder-shown)]:font-bold';
  const icon =
    'pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-slate-400 transition-colors peer-focus:text-brand-600';
  const primaryBtn =
    'group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-2xl bg-gradient-to-b from-brand-500 to-brand-600 py-4 text-[15px] font-bold text-white shadow-[0_14px_30px_-12px_rgba(220,59,24,0.7)] transition-all hover:-translate-y-0.5 active:translate-y-0 disabled:translate-y-0 disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none cursor-pointer';

  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-50 flex items-center justify-center px-4 py-10">
      <style>{`
        @keyframes pm-float-a { 0%,100% { transform: translate(0,0) scale(1) } 50% { transform: translate(40px,-30px) scale(1.08) } }
        @keyframes pm-float-b { 0%,100% { transform: translate(0,0) scale(1) } 50% { transform: translate(-50px,30px) scale(1.1) } }
        @keyframes pm-rise { from { opacity: 0; transform: translateY(18px) } to { opacity: 1; transform: translateY(0) } }
        .pm-rise { animation: pm-rise .6s cubic-bezier(.2,.7,.2,1) both }
        @media (prefers-reduced-motion: reduce) { .pm-rise, .pm-orb { animation: none !important } }
      `}</style>

      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0 opacity-[0.55]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #e2e8f0 1px, transparent 1px), linear-gradient(to bottom, #e2e8f0 1px, transparent 1px)',
            backgroundSize: '56px 56px',
            maskImage: 'radial-gradient(ellipse 60% 60% at 50% 45%, #000 20%, transparent 75%)',
            WebkitMaskImage: 'radial-gradient(ellipse 60% 60% at 50% 45%, #000 20%, transparent 75%)',
          }}
        />
        <div className="pm-orb absolute -top-32 -left-24 size-[28rem] rounded-full bg-brand-400/40 blur-3xl" style={{ animation: 'pm-float-a 14s ease-in-out infinite' }} />
        <div className="pm-orb absolute -bottom-40 -right-24 size-[32rem] rounded-full bg-brand-300/40 blur-3xl" style={{ animation: 'pm-float-b 17s ease-in-out infinite' }} />
      </div>

      <div className="pm-rise relative z-10 w-full max-w-[440px]">
        <div className="mb-8 flex justify-center">
          <Logo href="/" size="lg" />
        </div>

        <div className="rounded-[2rem] border border-white/80 bg-white/70 p-8 sm:p-10 shadow-[0_30px_80px_-30px_rgba(15,23,42,0.35)] backdrop-blur-2xl">

          {/* Indicateur d'étapes */}
          {step !== 'done' && (
            <div className="mb-7 flex items-center justify-center gap-2" aria-hidden>
              {['email', 'code'].map((s) => (
                <span
                  key={s}
                  className={`h-1.5 rounded-full transition-all duration-300 ${step === s ? 'w-10 bg-brand-600' : s === 'email' && step === 'code' ? 'w-6 bg-brand-300' : 'w-6 bg-slate-200'}`}
                />
              ))}
            </div>
          )}

          {/* ÉTAPE 1 : e-mail */}
          {step === 'email' && (
            <>
              <div className="mb-8 text-center">
                <div className="mx-auto mb-4 grid size-14 place-items-center rounded-2xl bg-brand-50 text-brand-600 border border-brand-100">
                  <KeyRound className="size-6" />
                </div>
                <h1 className="font-display text-[30px] font-extrabold leading-tight tracking-tight text-slate-900">
                  Mot de passe oublié ?
                </h1>
                <p className="mt-1.5 text-sm text-slate-500">
                  Nous vous envoyons un code de vérification par e-mail.
                </p>
              </div>

              <form onSubmit={(e) => { e.preventDefault(); sendCode(); }} className="space-y-4">
                <div className="relative">
                  <input
                    id="email" type="email" required autoComplete="email" inputMode="email" placeholder=" "
                    value={email}
                    onChange={(e) => { setEmail(e.target.value); setError(''); }}
                    className={input}
                  />
                  <Mail className={icon} />
                  <label htmlFor="email" className={label}>Adresse e-mail</label>
                </div>

                {error && (
                  <div role="alert" className="flex items-center gap-2.5 rounded-2xl border border-rose-200 bg-rose-50/90 px-4 py-3 text-[13px] font-semibold text-rose-700">
                    <AlertCircle className="size-4 shrink-0" /><span>{error}</span>
                  </div>
                )}

                <button type="submit" disabled={loading || !email.trim()} className={primaryBtn}>
                  {loading ? <Loader2 className="size-5 animate-spin" /> : (<><span>Envoyer le code</span><ArrowRight className="size-[18px] transition-transform group-hover:translate-x-1" /></>)}
                </button>
              </form>
            </>
          )}

          {/* ÉTAPE 2 : code + nouveau mot de passe */}
          {step === 'code' && (
            <>
              <div className="mb-7 text-center">
                <div className="mx-auto mb-4 grid size-14 place-items-center rounded-2xl bg-brand-50 text-brand-600 border border-brand-100">
                  <Mail className="size-6" />
                </div>
                <h1 className="font-display text-[30px] font-extrabold leading-tight tracking-tight text-slate-900">
                  Vérifiez votre e-mail
                </h1>
                <p className="mt-1.5 text-sm text-slate-500">
                  Code envoyé à <span className="font-bold text-slate-800">{email.trim().toLowerCase()}</span>
                </p>
              </div>

              <form onSubmit={submitReset} className="space-y-4">
                <input
                  aria-label="Code à 6 chiffres"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  maxLength={6}
                  required
                  autoFocus
                  value={code}
                  onChange={(e) => { setCode(e.target.value.replace(/\D/g, '').slice(0, 6)); setError(''); }}
                  placeholder="······"
                  className="w-full rounded-2xl border border-slate-200 bg-white/80 py-4 text-center text-3xl font-extrabold tracking-[0.5em] text-slate-900 placeholder:text-slate-300 shadow-sm transition-all focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-brand-500/15"
                />

                <div className="relative">
                  <input
                    id="password" name="pm-new-secret" type="text" required {...noManager}
                    style={showPassword ? undefined : maskStyle} placeholder=" "
                    value={password}
                    onChange={(e) => { setPassword(e.target.value); setError(''); }}
                    className={input}
                  />
                  <Lock className={icon} />
                  <label htmlFor="password" className={label}>Nouveau mot de passe</label>
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label={showPassword ? 'Masquer' : 'Afficher'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-xl p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="size-[18px]" /> : <Eye className="size-[18px]" />}
                  </button>
                </div>

                {/* Force du mot de passe */}
                <div className="space-y-1.5 -mt-1">
                  <div className="flex gap-1.5">
                    {[1, 2, 3, 4].map((i) => (
                      <span key={i} className={`h-1.5 flex-1 rounded-full transition-colors ${password && strength >= i ? strengthColor : 'bg-slate-200'}`} />
                    ))}
                  </div>
                  <p className="text-[11px] font-semibold text-slate-400">{strengthLabel}</p>
                </div>

                <div className="relative">
                  <input
                    id="confirm" name="pm-confirm-secret" type="text" required {...noManager}
                    style={showPassword ? undefined : maskStyle} placeholder=" "
                    value={confirm}
                    onChange={(e) => { setConfirm(e.target.value); setError(''); }}
                    className={input}
                  />
                  <Lock className={icon} />
                  <label htmlFor="confirm" className={label}>Confirmer le mot de passe</label>
                  {confirm && password === confirm && (
                    <CheckCircle2 className="absolute right-4 top-1/2 size-5 -translate-y-1/2 text-emerald-500" />
                  )}
                </div>

                {error && (
                  <div role="alert" className="flex items-center gap-2.5 rounded-2xl border border-rose-200 bg-rose-50/90 px-4 py-3 text-[13px] font-semibold text-rose-700">
                    <AlertCircle className="size-4 shrink-0" /><span>{error}</span>
                  </div>
                )}

                <button type="submit" disabled={loading || code.length !== 6 || !password || !confirm} className={primaryBtn}>
                  {loading ? <Loader2 className="size-5 animate-spin" /> : (<><span>Valider</span><ArrowRight className="size-[18px] transition-transform group-hover:translate-x-1" /></>)}
                </button>

                <div className="flex items-center justify-between pt-1 text-xs font-semibold">
                  <button type="button" onClick={() => { setStep('email'); setCode(''); setError(''); }} className="flex items-center gap-1 text-slate-500 hover:text-slate-800 cursor-pointer">
                    <ArrowLeft className="size-3.5" />Changer d&apos;e-mail
                  </button>
                  <button type="button" onClick={sendCode} disabled={cooldown > 0 || loading} className="text-brand-600 hover:underline disabled:cursor-not-allowed disabled:text-slate-400 disabled:no-underline cursor-pointer">
                    {cooldown > 0 ? `Renvoyer (${cooldown}s)` : 'Renvoyer le code'}
                  </button>
                </div>
              </form>
            </>
          )}

          {/* ÉTAPE 3 : succès */}
          {step === 'done' && (
            <div className="py-6 text-center">
              <div className="mx-auto mb-5 grid size-16 place-items-center rounded-full bg-emerald-50 text-emerald-500 border border-emerald-100">
                <CheckCircle2 className="size-8" />
              </div>
              <h1 className="font-display text-[28px] font-extrabold tracking-tight text-slate-900">Mot de passe mis à jour</h1>
              <p className="mt-1.5 text-sm text-slate-500">Redirection vers la connexion…</p>
            </div>
          )}
        </div>

        <p className="mt-6 text-center text-sm text-slate-500">
          <Link href="/connexion" className="font-bold text-brand-600 hover:underline">
            Retour à la connexion
          </Link>
        </p>
      </div>
    </main>
  );
}

export default function SetPasswordPage() {
  return (
    <Suspense fallback={null}>
      <SetPasswordInner />
    </Suspense>
  );
}