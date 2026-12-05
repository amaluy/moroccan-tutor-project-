'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Logo from '@/app/components/Logo';
import {
  ArrowLeft, ArrowRight, BookOpen, CheckCircle2,
  GraduationCap, X,
} from 'lucide-react';

type Role = 'student' | 'prof' | null;

const STUDENT_POINTS = [
  'Recherche 100 % gratuite, sans compte',
  'Contactez directement le professeur',
  'Cours à domicile ou en ligne',
];

const PROF_POINTS = [
  'Recevez des demandes d’élèves qualifiées',
  'Vous fixez librement vos tarifs',
  '0 % de commission sur vos cours',
];

export default function RoleSplit({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [hover, setHover] = useState<Role>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  if (!open) return null;

  const grow = (r: Exclude<Role, null>) =>
    hover === null ? 1 : hover === r ? 1.35 : 0.8;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Choisissez votre profil"
      className="fixed inset-0 z-50 flex flex-col lg:flex-row overflow-hidden bg-white"
    >
      <style>{`
        @keyframes pm-from-left  { from { transform: translateX(-100%) } to { transform: translateX(0) } }
        @keyframes pm-from-right { from { transform: translateX(100%) }  to { transform: translateX(0) } }
        @keyframes pm-from-top   { from { transform: translateY(-100%) } to { transform: translateY(0) } }
        @keyframes pm-from-bottom{ from { transform: translateY(100%) }  to { transform: translateY(0) } }
        @keyframes pm-fade-up    { from { opacity: 0; transform: translateY(16px) } to { opacity: 1; transform: none } }
        .pm-left  { animation: pm-from-top .55s cubic-bezier(.2,.8,.2,1) both }
        .pm-right { animation: pm-from-bottom .55s cubic-bezier(.2,.8,.2,1) both }
        @media (min-width: 1024px) {
          .pm-left  { animation-name: pm-from-left }
          .pm-right { animation-name: pm-from-right }
        }
        .pm-content > * { animation: pm-fade-up .6s .35s cubic-bezier(.2,.8,.2,1) both }
        .pm-content > *:nth-child(2) { animation-delay: .45s }
        .pm-content > *:nth-child(3) { animation-delay: .55s }
        .pm-content > *:nth-child(4) { animation-delay: .65s }
        @media (prefers-reduced-motion: reduce) {
          .pm-left, .pm-right, .pm-content > * { animation: none !important }
        }
      `}</style>

      {/* Logo + fermer */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-center justify-between p-5 sm:p-7">
        <button
          onClick={onClose}
          className="pointer-events-auto inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white/90 px-3.5 py-2 text-xs font-bold text-slate-700 shadow-sm backdrop-blur transition hover:bg-white cursor-pointer"
        >
          <ArrowLeft className="size-4" />
          <span className="hidden sm:inline">Retour à la connexion</span>
        </button>

        <div className="pointer-events-auto rounded-2xl bg-white/90 px-4 py-2 shadow-sm backdrop-blur">
          <Logo size="md" />
        </div>

        <button
          onClick={onClose}
          aria-label="Fermer"
          className="pointer-events-auto grid size-10 place-items-center rounded-xl border border-slate-200 bg-white/90 text-slate-700 shadow-sm backdrop-blur transition hover:bg-white cursor-pointer"
        >
          <X className="size-5" />
        </button>
      </div>

      {/* Pastille centrale */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 z-20 grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-4 border-white bg-slate-900 text-xs font-extrabold uppercase tracking-wider text-white shadow-xl"
      >
        ou
      </div>

      {/* ============ MOITIÉ ÉTUDIANT ============ */}
      <section
        onMouseEnter={() => setHover('student')}
        onMouseLeave={() => setHover(null)}
        onFocusCapture={() => setHover('student')}
        onBlurCapture={() => setHover(null)}
        style={{ flexGrow: grow('student') }}
        className="pm-left relative flex flex-1 basis-0 items-center justify-center overflow-hidden bg-slate-50 px-6 py-24 transition-[flex-grow] duration-500 ease-out"
      >
        <div aria-hidden className="absolute inset-0 opacity-70"
          style={{ backgroundImage: 'radial-gradient(#e2e8f0 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
        <div aria-hidden className="absolute -left-24 -top-24 size-96 rounded-full bg-brand-200/60 blur-3xl" />

        <div className="pm-content relative z-10 w-full max-w-md text-center lg:text-left">
          <span className="mx-auto grid size-16 place-items-center rounded-2xl bg-white text-brand-600 shadow-lg ring-1 ring-slate-200 lg:mx-0">
            <BookOpen className="size-8" />
          </span>

          <div>
            <p className="mt-6 text-xs font-extrabold uppercase tracking-widest text-brand-600">Je cherche un prof</p>
            <h2 className="font-display mt-2 text-4xl font-extrabold leading-tight text-slate-900 sm:text-5xl">
              Je suis <span className="text-brand-600">étudiant</span>
              <span className="block text-2xl font-bold text-slate-500 sm:text-3xl">ou parent</span>
            </h2>
          </div>

          <ul className="mt-6 space-y-3 text-left">
            {STUDENT_POINTS.map((p) => (
              <li key={p} className="flex items-start gap-3 text-sm font-semibold text-slate-700">
                <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-emerald-500" />
                {p}
              </li>
            ))}
          </ul>

          <div>
            <Link
              href="/#professeurs"
              className="group mt-8 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-900 px-7 py-4 text-sm font-bold text-white shadow-xl transition hover:-translate-y-0.5 hover:bg-slate-800 sm:w-auto"
            >
              Trouver mon professeur
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <p className="mt-3 text-xs font-medium text-slate-500">Aucune inscription nécessaire pour les élèves.</p>
          </div>
        </div>
      </section>

      {/* ============ MOITIÉ PROFESSEUR ============ */}
      <section
        onMouseEnter={() => setHover('prof')}
        onMouseLeave={() => setHover(null)}
        onFocusCapture={() => setHover('prof')}
        onBlurCapture={() => setHover(null)}
        style={{ flexGrow: grow('prof') }}
        className="pm-right relative flex flex-1 basis-0 items-center justify-center overflow-hidden bg-slate-950 px-6 py-24 transition-[flex-grow] duration-500 ease-out"
      >
        <div aria-hidden className="absolute inset-0 opacity-20"
          style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
        <div aria-hidden className="absolute -bottom-24 -right-24 size-96 rounded-full bg-brand-600/40 blur-3xl" />

        <div className="pm-content relative z-10 w-full max-w-md text-center lg:text-left">
          <span className="mx-auto grid size-16 place-items-center rounded-2xl bg-brand-600 text-white shadow-lg shadow-brand-600/30 lg:mx-0">
            <GraduationCap className="size-8" />
          </span>

          <div>
            <p className="mt-6 text-xs font-extrabold uppercase tracking-widest text-brand-400">Je donne des cours</p>
            <h2 className="font-display mt-2 text-4xl font-extrabold leading-tight text-white sm:text-5xl">
              Je suis <span className="text-brand-400">professeur</span>
              <span className="block text-2xl font-bold text-slate-400 sm:text-3xl">ou étudiant tuteur</span>
            </h2>
          </div>

          <ul className="mt-6 space-y-3 text-left">
            {PROF_POINTS.map((p) => (
              <li key={p} className="flex items-start gap-3 text-sm font-semibold text-slate-200">
                <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-brand-400" />
                {p}
              </li>
            ))}
          </ul>

          <div>
            <Link
              href="/donner-cours"
              className="group mt-8 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-brand-600 px-7 py-4 text-sm font-bold text-white shadow-xl shadow-brand-600/30 transition hover:-translate-y-0.5 hover:bg-brand-700 sm:w-auto"
            >
              Devenir professeur
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <p className="mt-3 text-xs font-medium text-slate-400">Activation du profil : 10 DH, 1 lead offert.</p>
          </div>
        </div>
      </section>
    </div>
  );
}