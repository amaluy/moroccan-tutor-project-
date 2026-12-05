'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import Logo from '@/app/components/Logo';
import { Mail, Lock, Eye, EyeOff, ArrowRight, Loader2, AlertCircle } from 'lucide-react';
import RoleSplit from './RoleSplit';

export default function ConnexionPage() {
  const router = useRouter();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showRoles, setShowRoles] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isLoading) return;

    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail || !password) return;

    setIsLoading(true);
    setErrorMessage('');

    const genericError = 'E-mail ou mot de passe incorrect.';

    try {
      const { data, error } = await supabase
        .from('professors')
        .select('*')
        .ilike('email', cleanEmail)
        .maybeSingle();

      if (error) {
        console.error('Erreur Supabase :', error);
        setErrorMessage('Une erreur est survenue. Veuillez réessayer.');
        return;
      }

      if (!data) {
        setErrorMessage(genericError);
        return;
      }

      const storedPassword = String(data.password ?? '').trim();

      if (storedPassword === '') {
        router.push(`/set-password?email=${encodeURIComponent(cleanEmail)}`);
        return;
      }

      if (storedPassword !== password) {
        setErrorMessage(genericError);
        return;
      }

      const { password: _pw, ...safeData } = data;

      localStorage.setItem('professor_email', cleanEmail);
      localStorage.setItem('professor_id', String(data.id));
      localStorage.setItem('professor_data', JSON.stringify(safeData));

      const isAdmin =
        data.is_admin === true || String(data.is_admin).toLowerCase() === 'true';

      if (isAdmin) {
        localStorage.setItem('is_admin', 'true');
        router.replace('/admin');
      } else {
        localStorage.removeItem('is_admin');
        router.replace('/prof');
      }
    } catch (err) {
      console.error('Erreur inattendue :', err);
      setErrorMessage('Une erreur est survenue. Veuillez réessayer.');
    } finally {
      setIsLoading(false);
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
          <div className="mb-8 text-center">
            <h1 className="font-display text-[32px] font-extrabold leading-tight tracking-tight text-slate-900">
              Bon retour
            </h1>
            <p className="mt-1.5 text-sm text-slate-500">Connectez-vous pour continuer</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="relative">
              <input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
                inputMode="email"
                placeholder=" "
                value={email}
                onChange={(e) => { setEmail(e.target.value); setErrorMessage(''); }}
                className={input}
              />
              <Mail className={icon} />
              <label htmlFor="email" className={label}>Adresse e-mail</label>
            </div>

            <div className="relative">
              <input
                id="password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                required
                autoComplete="current-password"
                data-lpignore="true"
                data-form-type="other"
                placeholder=" "
                value={password}
                onChange={(e) => { setPassword(e.target.value); setErrorMessage(''); }}
                className={input}
              />
              <Lock className={icon} />
              <label htmlFor="password" className={label}>Mot de passe</label>
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-xl p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
              >
                {showPassword ? <EyeOff className="size-[18px]" /> : <Eye className="size-[18px]" />}
              </button>
            </div>

            <div className="flex justify-end">
              <Link
                href={`/set-password${email.trim() ? `?email=${encodeURIComponent(email.trim().toLowerCase())}` : ''}`}
                className="text-xs font-semibold text-slate-500 transition hover:text-brand-600"
              >
                Mot de passe oublié ?
              </Link>
            </div>

            {errorMessage && (
              <div
                role="alert"
                className="flex items-center gap-2.5 rounded-2xl border border-rose-200 bg-rose-50/90 px-4 py-3 text-[13px] font-semibold text-rose-700"
              >
                <AlertCircle className="size-4 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading || !email.trim() || !password}
              className="group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-2xl bg-gradient-to-b from-brand-500 to-brand-600 py-4 text-[15px] font-bold text-white shadow-[0_14px_30px_-12px_rgba(220,59,24,0.7)] transition-all hover:-translate-y-0.5 hover:shadow-[0_18px_36px_-12px_rgba(220,59,24,0.8)] active:translate-y-0 disabled:translate-y-0 disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none cursor-pointer"
            >
              <span aria-hidden className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              {isLoading ? (
                <Loader2 className="size-5 animate-spin" />
              ) : (
                <>
                  <span>Se connecter</span>
                  <ArrowRight className="size-[18px] transition-transform group-hover:translate-x-1" />
                </>
              )}
            </button>
          </form>
        </div>

        <p className="mt-6 text-center text-sm text-slate-500">
          Pas encore de compte ?{' '}
          <button
            type="button"
            onClick={() => setShowRoles(true)}
            className="font-bold text-brand-600 hover:underline cursor-pointer"
          >
            S&apos;inscrire
          </button>
        </p>
      </div>

      <RoleSplit open={showRoles} onClose={() => setShowRoles(false)} />
    </main>
  );
}