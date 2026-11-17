# Project Export

## Structure

```
📁 app
  📁 about
    📄 page.tsx
  📁 admin
    📁 dashboard
      📁 requests
        📄 page.tsx
      📄 adminPanel.tsx
      📄 calendar.tsx
      📄 page.tsx
    📁 leads
      📄 page.tsx
    📄 adminNavbar.tsx
    📄 page.tsx
  📁 api
    📁 leads
      📁 create
          📄 route.ts
    📁 notify-professor
        📄 route.ts
  📁 book-prof
    📄 page.tsx
  📁 components
    📁 profdashboard
      📄 BadgesWidget.tsx
      📄 LeaderboardWidget.tsx
      📄 LeadsQualityCard.tsx
      📄 ProfileViewsCard.tsx
      📄 QuestWidget.tsx
      📄 ReferralCard.tsx
    📄 AllSubjectsModal.tsx
    📄 ContactModal.tsx
    📄 Footer.tsx
    📄 HelpModal.tsx
    📄 HeroBackground3D.tsx
    📄 HowItWorks.tsx
    📄 Logo.tsx
    📄 LottieAnimation.tsx
    📄 MoroccoMap.tsx
    📄 Navbar.tsx
    📄 ProfessorCard.tsx
    📄 SearchSection.tsx
    📄 StickyHeader.tsx
  📁 connexion
    📄 page.tsx
  📁 data
    📄 professors.ts
    📄 stepsData.ts
    📄 subjectsData.ts
  📁 donner-cours
    📁 payement
      📄 page.tsx
    📁 titre
      📄 page.tsx
    📄 page.tsx
  📁 eleves
    📄 page.tsx
  📁 prof
    📁 dashboard
      📁 gestion_demande
        📄 page.tsx
      📄 page.tsx
    📁 profile
      📄 page.tsx
    📄 page.tsx
    📄 profNavbar.tsx
  📁 professeurs
    📁 [id]
        📁 contacter
          📄 page.tsx
        📄 page.tsx
  📁 set-password
    📄 page.tsx
  📁 subjects
    📄 page.tsx
  📄 about.txt
  📄 app_stats.py
  📄 bird.json
  📄 globals.css
  📄 layout.tsx
  📄 middleware.ts
  📄 page.tsx
  📄 site.webmanifest
📁 hooks
  📄 useStudentTracker.ts
📁 lib
  📄 siteconfig.ts
  📄 supabase.ts
📁 public
  📄 file.svg
  📄 globe.svg
  📄 next.svg
  📄 vercel.svg
  📄 window.svg
📁 types
  📄 professor.ts
📄 .env.local
📄 .gitignore
📄 .npmrc
📄 AGENTS.md
📄 CLAUDE.md
📄 eslint.config.mjs
📄 next-env.d.ts
📄 next.config.ts
📄 open-next.config.ts
📄 package.json
📄 postcss.config.mjs
📄 project-export.md
📄 README.md
📄 tsconfig.json
📄 wrangler.jsonc
```

## Files

### .env.local
Last modified: 2026-11-07T13:15:31.066Z
Size: 0.14 KB

```
NEXT_PUBLIC_SUPABASE_URL=https://ydrswexzawreqrnuqwkh.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sb_publishable_tiN8U5jsxtqe-F10_98DTw_jdcEf-IX
```

### .gitignore
Last modified: 2026-11-07T12:44:21.874Z
Size: 0.51 KB

```
# See https://help.github.com/articles/ignoring-files/ for more about ignoring files.

# dependencies
/node_modules
/.pnp
.pnp.*
.yarn/*
!.yarn/patches
!.yarn/plugins
!.yarn/releases
!.yarn/versions

# testing
/coverage

# next.js
/.next/
/out/

# production
/build

# misc
.DS_Store
*.pem

# debug
npm-debug.log*
yarn-debug.log*
yarn-error.log*
.pnpm-debug.log*

# env files (can opt-in for committing if needed)
.env*

# vercel
.vercel

# typescript
*.tsbuildinfo
next-env.d.ts

```

### .npmrc
Last modified: 2026-11-14T19:00:07.220Z
Size: 0.02 KB

```
legacy-peer-deps=true
```

### AGENTS.md
Last modified: 2026-11-07T12:44:21.874Z
Size: 0.67 KB

```markdown
<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

```

### app\about\page.tsx
Last modified: 2026-11-14T18:06:15.131Z
Size: 0.28 KB

```typescript
export default function AboutPage() {
  return (
    <main className="max-w-4xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-4">À propos de Prof Maroc</h1>
      <p>Plateforme de mise en relation entre élèves et professeurs particuliers au Maroc.</p>
    </main>
  );
}
```

### app\about.txt
Last modified: 2026-11-07T12:44:21.936Z
Size: 0.22 KB

```
This favicon was generated using the following font:

- Font Title: Aclonica
- Font Author: undefined
- Font Source: https://fonts.gstatic.com/s/aclonica/v25/K2FyfZJVlfNNSEBXGb7TCI6oBjLz.ttf
- Font License: undefined)

```

### app\admin\adminNavbar.tsx
Last modified: 2026-11-12T19:38:21.445Z
Size: 10.58 KB

```typescript
'use client';

import { useState } from 'react';
import Logo from '@/app/components/Logo';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  MapPin, BookOpen, ChevronDown, 
  HelpCircle, Menu, X, Home, Info, LayoutDashboard, ArrowRight 
} from 'lucide-react';

const VILLES = [
  "Casablanca", "Rabat", "Marrakech", "Tanger", "Agadir", 
  "Fès", "Meknès", "Kénitra", "Mohammedia", "Oujda", "En ligne"
];

const MATIERES = [
  "Maths", "Physique", "Chimie", "SVT / Biologie", "Français", 
  "Anglais", "Arabe", "Économie", "Informatique", "Aide aux devoirs"
];

interface AdminNavbarProps {
  isMenuOpen: boolean;
  setIsMenuOpen: (open: boolean) => void;
  onOpenHelp: () => void;
  onSelectCity?: (city: string) => void;
  onSelectSubject?: (subject: string) => void;
  currentView?: 'home' | 'dashboard';
  setCurrentView?: (view: 'home' | 'dashboard') => void;
}

export default function AdminNavbar({
  isMenuOpen,
  setIsMenuOpen,
  onOpenHelp,
  onSelectCity,
  onSelectSubject,
  currentView,
  setCurrentView
}: AdminNavbarProps) {
  const pathname = usePathname();
  const [openDropdown, setOpenDropdown] = useState<'villes' | 'matieres' | null>(null);

  // INTERDICTION : Si on est dans le dashboard (admin/dashboard), on ne rend rien du tout
  if (pathname?.includes('/admin/dashboard')) {
    return null;
  }

  return (
    <>
      <nav className="bg-white border-b border-gray-100 sticky top-0 z-40 shadow-sm w-full">
        <div className="flex items-center justify-between h-16 px-4 sm:px-6 w-full">
          
          {/* GAUCHE : Bouton Burger + Logo Admin */}
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setIsMenuOpen(true)}
              className="p-2 text-gray-700 hover:text-brand-600 hover:bg-orange-50 rounded-xl transition cursor-pointer border border-gray-200 shadow-xs flex items-center justify-center -ml-2 sm:ml-0"
              title="Ouvrir le menu"
            >
              <Menu className="w-5 h-5" />
            </button>

            <Link href="/admin" aria-label="profmaroc Admin" className="flex items-center gap-2.5 group">
              <Logo size="md" markOnly />
              <div className="flex flex-col">
                <span className="font-display text-xl font-extrabold leading-none tracking-tight text-slate-900">prof<span className="text-brand-600">maroc</span></span>
                <span className="mt-1 text-[10px] font-bold uppercase leading-none tracking-wider text-brand-600">Admin</span>
              </div>
            </Link>
          </div>

          {/* CENTRE : Menu Horizontal (ACCUEIL, VILLES, MATIÈRES, QUI SOMMES-NOUS ?, AIDE) */}
          <div className="hidden lg:flex items-center gap-7 text-sm font-bold text-gray-700">
            <button 
              onClick={() => setCurrentView && setCurrentView('home')}
              className={`hover:text-brand-600 transition cursor-pointer ${currentView === 'home' ? 'text-brand-600' : ''}`}
            >
              ACCUEIL
            </button>

            {/* Dropdown VILLES */}
            <div 
              className="relative"
              onMouseEnter={() => setOpenDropdown('villes')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button className="flex items-center gap-1.5 hover:text-brand-600 py-2 transition cursor-pointer">
                <MapPin className="w-4 h-4 text-brand-600" />
                <span>VILLES</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${openDropdown === 'villes' ? 'rotate-180' : ''}`} />
              </button>

              {openDropdown === 'villes' && (
                <div className="absolute top-full left-0 w-64 bg-white rounded-2xl shadow-xl border border-gray-100 p-3 grid grid-cols-2 gap-1 z-50">
                  {VILLES.map((v, i) => (
                    <button
                      key={i}
                      onClick={() => {
                        if (onSelectCity) onSelectCity(v);
                        setOpenDropdown(null);
                      }}
                      className="text-left px-2.5 py-1.5 rounded-lg text-xs font-medium text-gray-600 hover:bg-orange-50 hover:text-brand-600 transition cursor-pointer"
                    >
                      {v}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Dropdown MATIÈRES */}
            <div 
              className="relative"
              onMouseEnter={() => setOpenDropdown('matieres')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button className="flex items-center gap-1.5 hover:text-brand-600 py-2 transition cursor-pointer">
                <BookOpen className="w-4 h-4 text-brand-600" />
                <span>MATIÈRES</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${openDropdown === 'matieres' ? 'rotate-180' : ''}`} />
              </button>

              {openDropdown === 'matieres' && (
                <div className="absolute top-full left-0 w-64 bg-white rounded-2xl shadow-xl border border-gray-100 p-3 grid grid-cols-2 gap-1 z-50">
                  {MATIERES.map((m, i) => (
                    <button
                      key={i}
                      onClick={() => {
                        if (onSelectSubject) onSelectSubject(m);
                        setOpenDropdown(null);
                      }}
                      className="text-left px-2.5 py-1.5 rounded-lg text-xs font-medium text-gray-600 hover:bg-orange-50 hover:text-brand-600 transition cursor-pointer"
                    >
                      {m}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <Link href="/qui-sommes-nous" className="hover:text-brand-600 transition">
              QUI SOMMES NOUS ?
            </Link>

            <button onClick={onOpenHelp} className="hover:text-brand-600 transition flex items-center gap-1.5 cursor-pointer">
              <HelpCircle className="w-4 h-4 text-brand-600" />
              <span>AIDE</span>
            </button>
          </div>

          {/* DROITE : Dashboard / Site Public */}
          <div className="flex items-center gap-3">
            <Link 
              href="/admin/dashboard"
              className="hidden sm:inline-flex items-center gap-1.5 border border-brand-600 text-brand-600 hover:bg-brand-600 hover:text-white text-xs font-bold px-4 py-2 rounded-xl transition shadow-sm cursor-pointer"
            >
              <LayoutDashboard className="w-3.5 h-3.5" />
              <span>Dashboard</span>
            </Link>

            <Link 
              href="/"
              className="bg-gray-900 hover:bg-gray-800 text-white text-xs font-bold px-4 py-2.5 rounded-xl transition shadow-sm flex items-center gap-1.5"
            >
              <span>Site Public</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

        </div>
      </nav>

      {/* --- PANNEAU LATÉRAL (DRAWER ADMIN) --- */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div 
            className="fixed inset-0 bg-black/50 backdrop-blur-xs transition-opacity" 
            onClick={() => setIsMenuOpen(false)}
          />

          <div className="relative w-80 bg-gray-900 text-gray-200 h-full shadow-2xl flex flex-col z-10 animate-in slide-in-from-left duration-200">
            
            <div className="flex items-center justify-between px-6 py-5 border-b border-gray-800">
              <Logo tone="dark" size="md" />
              <button 
                onClick={() => setIsMenuOpen(false)}
                className="p-1.5 text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-6 space-y-1">
              <div className="text-[10px] font-extrabold uppercase tracking-widest text-gray-500 px-3 mb-2">Navigation Admin</div>
              <Link 
                href="/admin"
                onClick={() => setIsMenuOpen(false)}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium hover:bg-gray-800 hover:text-white transition text-left cursor-pointer"
              >
                <Home className="w-4 h-4 text-brand-600" />
                <span>Accueil Admin</span>
              </Link>

              <Link 
                href="/admin/dashboard"
                onClick={() => setIsMenuOpen(false)}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium hover:bg-gray-800 hover:text-white transition text-left cursor-pointer"
              >
                <LayoutDashboard className="w-4 h-4 text-brand-600" />
                <span>Dashboard & Stats</span>
              </Link>

              <Link 
                href="/qui-sommes-nous" 
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium hover:bg-gray-800 hover:text-white transition"
              >
                <Info className="w-4 h-4 text-brand-600" />
                <span>Qui sommes-nous ?</span>
              </Link>

              <button 
                onClick={() => {
                  setIsMenuOpen(false);
                  onOpenHelp();
                }}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium hover:bg-gray-800 hover:text-white transition text-left cursor-pointer"
              >
                <HelpCircle className="w-4 h-4 text-brand-600" />
                <span>Aide & Support</span>
              </button>
            </div>

            <div className="p-4 border-t border-gray-800 bg-gray-950/50">
              <Link
                href="/"
                onClick={() => setIsMenuOpen(false)}
                className="w-full py-2.5 bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold rounded-xl transition flex items-center justify-center gap-2 shadow-sm"
              >
                <span>Quitter l'admin (Site Public)</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

          </div>
        </div>
      )}
    </>
  );
}

```

### app\admin\dashboard\adminPanel.tsx
Last modified: 2026-11-12T19:37:11.258Z
Size: 7.18 KB

```typescript
'use client';

import Logo from '@/app/components/Logo';
import { 
  LayoutDashboard, CheckSquare, Coins, TrendingUp, UserCheck, 
  Calendar as CalendarIcon, BarChart3, Settings, HelpCircle, LogOut 
} from 'lucide-react';
import Link from 'next/link';

interface AdminPanelProps {
  onClose?: () => void;
}

export default function AdminPanel({ onClose }: AdminPanelProps) {
  return (
    <div className="flex flex-col h-full bg-white text-gray-800 w-80">
      
      {/* En-tête du menu */}
      <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
        <div className="flex items-center gap-2.5">
          <Logo size="sm" markOnly />
          <div>
            <span className="font-display text-base font-extrabold tracking-tight text-slate-900">prof<span className="text-brand-600">maroc</span></span>
            <p className="mt-1 text-[9px] font-extrabold uppercase leading-none tracking-widest text-brand-600">Admin panel</p>
          </div>
        </div>
      </div>

      {/* Liens du menu */}
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-6">
        
        <div>
          <div className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 px-3 mb-2">PILOTAGE MARKETPLACE</div>
          <div className="space-y-1">
            
            <Link 
              href="/admin/dashboard"
              onClick={onClose}
              title="Vue d'ensemble globale des KPIs et performances de la marketplace"
              className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-semibold bg-slate-800 text-white transition shadow-xs cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <LayoutDashboard className="w-4 h-4 text-emerald-400" />
                <span>Dashboard Exécutif</span>
              </div>
            </Link>

            <Link 
              href="/admin/dashboard/requests"
              onClick={onClose}
              title="Valider, refuser ou examiner les profils des professeurs en attente d'inscription"
              className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <CheckSquare className="w-4 h-4 text-gray-400" />
                <span>Gérer les Demandes (Profs)</span>
              </div>
              <span className="text-[10px] font-bold bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full">Actif</span>
            </Link>

            <Link 
              href="/admin/leads"
              onClick={onClose}
              title="Suivi en direct des leads étudiants mis en relation et impact sur les soldes (10 MAD/lead)"
              className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <Coins className="w-4 h-4 text-amber-500" />
                <span>Suivi des Leads & Soldes</span>
              </div>
              <span className="text-[9px] font-extrabold bg-orange-100 text-brand-600 px-2 py-0.5 rounded-md">10 MAD</span>
            </Link>

            <Link 
              href="/admin/performance"
              onClick={onClose}
              title="Analyser le taux de réactivité et d'acceptation des demandes par les professeurs"
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition cursor-pointer"
            >
              <TrendingUp className="w-4 h-4 text-emerald-500" />
              <span>Taux d'Acceptation Profs</span>
            </Link>

            <Link 
              href="/admin/professors"
              onClick={onClose}
              title="Répertoire complet des professeurs inscrits et gestion de leur abonnement (100 MAD)"
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition cursor-pointer"
            >
              <UserCheck className="w-4 h-4 text-blue-500" />
              <span>Annuaire Professeurs (100 MAD)</span>
            </Link>

          </div>
        </div>

        <div>
          <div className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 px-3 mb-2">OUTILS & SUIVI</div>
          <div className="space-y-1">
            
            <Link 
              href="/admin/calendar"
              onClick={onClose}
              title="Calendrier global des cours, réservations et échéances importantes"
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition cursor-pointer"
            >
              <CalendarIcon className="w-4 h-4 text-gray-400" />
              <span>Calendrier</span>
            </Link>

            <Link 
              href="/admin/analytics"
              onClick={onClose}
              title="Rapports statistiques avancés sur le trafic et les conversions de la plateforme"
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition cursor-pointer"
            >
              <BarChart3 className="w-4 h-4 text-gray-400" />
              <span>Analytics Avancés</span>
            </Link>

            <Link 
              href="/admin/settings"
              onClick={onClose}
              title="Configuration générale du site, des commissions et des tarifs"
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition cursor-pointer"
            >
              <Settings className="w-4 h-4 text-gray-400" />
              <span>Paramètres</span>
            </Link>

            <Link 
              href="/admin/help"
              onClick={onClose}
              title="Documentation et assistance technique pour l'administration"
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition cursor-pointer"
            >
              <HelpCircle className="w-4 h-4 text-gray-400" />
              <span>Aide & Support</span>
            </Link>

          </div>
        </div>

      </div>

      {/* Pied du menu */}
      <div className="p-4 border-t border-gray-100 bg-gray-50/50">
        <Link
          href="/"
          onClick={onClose}
          title="Se déconnecter de la session administrateur"
          className="w-full py-2.5 px-3 hover:bg-red-50 text-red-600 text-sm font-semibold rounded-xl transition flex items-center gap-3 cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          <span>Logout</span>
        </Link>
      </div>

    </div>
  );
}

```

### app\admin\dashboard\calendar.tsx
Last modified: 2026-11-12T19:37:27.154Z
Size: 3.58 KB

```typescript
"use client";

import { useState } from "react";

export default function Calendar() {
  const [currentDate, setCurrentDate] = useState(new Date(2020, 9)); // October 2020 based on your image
  const [selectedDate, setSelectedDate] = useState<number>(8); // Default active date '8' from image

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  // Get month name and year string (e.g., "October 2020")
  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  // Helper to get days in month and starting day
  const getDaysInMonth = (year: number, month: number) => new Date(year, month + 1, 0).getDate();
  
  // Adjust starting day so Monday is the first column (0 = Monday, 6 = Sunday)
  const getFirstDayOfMonth = (year: number, month: number) => {
    let day = new Date(year, month, 1).getDay();
    return day === 0 ? 6 : day - 1; 
  };

  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);

  // Handlers for month navigation
  const prevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 w-80 select-none">
      {/* Header: Month Year & Navigation */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="font-semibold text-gray-800 text-lg">
          {monthNames[month]} {year}
        </h2>
        <div className="flex space-x-3 text-gray-500">
          <button 
            onClick={prevMonth} 
            className="hover:text-gray-800 transition-colors p-1"
            aria-label="Previous Month"
          >
            &lt;
          </button>
          <button 
            onClick={nextMonth} 
            className="hover:text-gray-800 transition-colors p-1"
            aria-label="Next Month"
          >
            &gt;
          </button>
        </div>
      </div>

      {/* Week Days Header (Mo to Su) */}
      <div className="grid grid-cols-7 text-center text-xs font-medium text-gray-400 mb-3">
        <span>Mo</span>
        <span>Tu</span>
        <span>We</span>
        <span>Th</span>
        <span>Fr</span>
        <span>Sa</span>
        <span>Su</span>
      </div>

      {/* Days Grid */}
      <div className="grid grid-cols-7 text-center text-sm gap-y-2">
        {/* Empty slots for previous month's trailing days */}
        {Array.from({ length: firstDay }).map((_, index) => (
          <div key={`empty-${index}`} />
        ))}

        {/* Current month's days */}
        {Array.from({ length: daysInMonth }).map((_, index) => {
          const dayNumber = index + 1;
          const isSelected = selectedDate === dayNumber && month === 9 && year === 2020; // Matches image state

          return (
            <div key={dayNumber} className="flex justify-center items-center">
              <button
                onClick={() => setSelectedDate(dayNumber)}
                className={`w-9 h-9 rounded-full flex items-center justify-center transition-all ${
                  isSelected
                    ? "bg-brand-400 text-white shadow-md shadow-brand-400/30"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
              >
                {dayNumber}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

```

### app\admin\dashboard\page.tsx
Last modified: 2026-11-12T19:37:43.808Z
Size: 23.84 KB

```typescript
'use client';

import AdminPanel from './adminPanel'; 
import Logo from '@/app/components/Logo';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Users, ChevronRight, TrendingUp, Menu, X, Plus, Bell, Download, Calendar
} from 'lucide-react';

// Utilisation du client centralisé Supabase corrigé
import { supabase } from '@/lib/supabase';

const ALL_MOROCCO_REGIONS = [
  "Casablanca-Settat",
  "Marrakech-Safi",
  "Tanger-Tétouan-Al Hoceïma",
  "l'Oriental",
  "Fès-Meknès",
  "Rabat-Salé-Kénitra",
  "Béni Mellal-Khénifra",
  "Drâa-Tafilalet",
  "Souss-Massa",
  "Guelmim-Oued Noun",
  "Laâyoune-Sakia El Hamra",
  "Dakhla-Oued Ed-Dahab"
];

export default function AdminDashboardPage() {
  const router = useRouter();
  const [authorized, setAuthorized] = useState(false);
  
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const [professeursNouveaux, setProfesseursNouveaux] = useState<any[]>([]);
  const [professeursExistants, setProfesseursExistants] = useState<any[]>([]);
  const [transactionsList, setTransactionsList] = useState<any[]>([]);
  const [allRequestsHistory, setAllRequestsHistory] = useState<any[]>([]);
  const [realCa, setRealCa] = useState<number>(0);
  const [isLoadingDb, setIsLoadingDb] = useState(true);
  const [dbError, setDbError] = useState<string | null>(null);

  const currentYearStr = new Date().getFullYear().toString();
  const [selectedYear, setSelectedYear] = useState<string>(currentYearStr);
  const [availableYears, setAvailableYears] = useState<string[]>(['2025', '2026', '2027', '2028']);

  useEffect(() => {
    localStorage.setItem('user_email', 'berrada0amal@gmail.com');
    localStorage.setItem('is_admin', 'true');
    setAuthorized(true);
    fetchDataFromSupabase();
  }, []);

  const fetchDataFromSupabase = async () => {
    setIsLoadingDb(true);
    setDbError(null);

    try {
      // 1. Récupération des professeurs
      const { data: pData, error: pError } = await supabase.from('professors').select('*');
      if (pError) console.error("Erreur chargement professeurs:", pError);
      const profsData = pData || [];
      setProfesseursExistants(profsData);

      // 2. Récupération des demandes
      const { data: rData, error: rError } = await supabase.from('requests').select('*');
      if (rError) console.error("Erreur chargement demandes:", rError);
      const reqsData = rData || [];
      setProfesseursNouveaux(reqsData);

      // 3. Récupération des transactions
      const { data: tData, error: tError } = await supabase.from('transactions').select('*');
      if (tError) console.error("Erreur chargement transactions:", tError);
      const transData = tData || [];
      setTransactionsList(transData);

      // Combiner l'historique global
      const combinedHistory = [...reqsData, ...profsData];
      setAllRequestsHistory(combinedHistory);

      // Calcul du chiffre d'affaires
      let totalCa = transData.reduce((sum, item) => {
        const val = Number(item.montant ?? item.amount ?? item.price ?? 0);
        return sum + (isNaN(val) ? 0 : val);
      }, 0);

      // Si aucune transaction dédiée, repli sur le montant présent dans les demandes/profs
      if (totalCa === 0) {
        totalCa = combinedHistory.reduce((sum, item) => {
          const val = Number(item.montant ?? item.amount ?? item.price ?? 0);
          return sum + (isNaN(val) ? 0 : val);
        }, 0);
      }

      setRealCa(totalCa);
    } catch (err: any) {
      setDbError(err?.message || "Erreur lors du chargement des données.");
    } finally {
      setIsLoadingDb(false);
    }
  };

  const getMonthlyRevenueData = () => {
    const monthsAmounts = Array(12).fill(0);
    const sourceData = transactionsList.length > 0 ? transactionsList : allRequestsHistory;

    sourceData.forEach(item => {
      const dateVal = item.created_at || item.date || item.inserted_at;
      if (dateVal) {
        const d = new Date(dateVal);
        if (!isNaN(d.getTime()) && d.getFullYear().toString() === selectedYear) {
          const amt = Number(item.montant ?? item.amount ?? item.price ?? 0);
          monthsAmounts[d.getMonth()] += isNaN(amt) ? 0 : amt;
        }
      }
    });

    const monthNames = ['Janv.', 'Fév.', 'Mars', 'Avr.', 'Mai', 'Juin', 'Juil.', 'Août', 'Sept.', 'Oct.', 'Nov.', 'Déc.'];
    return monthNames.map((name, index) => ({ month: name, amount: monthsAmounts[index] }));
  };

  const monthlyRevenueData = getMonthlyRevenueData();
  const maxRevenueVal = Math.max(...monthlyRevenueData.map(d => d.amount), 0);
  const chartRevenueMax = maxRevenueVal <= 100 ? 1000 : Math.ceil(maxRevenueVal / 500) * 500;

  const getMonthlyRequestsData = () => {
    const monthsCounts = Array(12).fill(0);
    allRequestsHistory.forEach(item => {
      const dateVal = item.created_at || item.date || item.inserted_at;
      if (dateVal) {
        const d = new Date(dateVal);
        if (!isNaN(d.getTime()) && d.getFullYear().toString() === selectedYear) {
          monthsCounts[d.getMonth()]++;
        }
      }
    });

    const monthNames = ['Janv.', 'Fév.', 'Mars', 'Avr.', 'Mai', 'Juin', 'Juil.', 'Août', 'Sept.', 'Oct.', 'Nov.', 'Déc.'];
    return monthNames.map((name, index) => ({ month: name, count: monthsCounts[index] }));
  };

  const monthlyData = getMonthlyRequestsData();
  const maxDataVal = Math.max(...monthlyData.map(d => d.count), 0);
  const chartRequestsMax = maxDataVal <= 5 ? 10 : Math.ceil(maxDataVal / 5) * 5;

  const exportToExcel = () => {
    let csvContent = "data:text/csv;charset=utf-8,Mois;Annee;Nombre de Demandes\n";
    monthlyData.forEach(item => { csvContent += `${item.month};${selectedYear};${item.count}\n`; });
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `demandes_profmaroc_${selectedYear}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const getAllMoroccoRegionsStats = () => {
    const validProfs = professeursExistants.filter(p => {
      const ville = (p.ville || p.city || '').toString().toLowerCase().trim();
      return ville && ville !== 'admin';
    });

    const countsMap: { [key: string]: number } = {};
    validProfs.forEach(p => {
      const v = (p.ville || p.city || '').toString().toLowerCase().trim();
      let matchedRegion = "Casablanca-Settat";

      if (v.includes('casa') || v.includes('casablanca') || v.includes('settat')) matchedRegion = "Casablanca-Settat";
      else if (v.includes('marakech') || v.includes('marrakech') || v.includes('safi')) matchedRegion = "Marrakech-Safi";
      else if (v.includes('rabat') || v.includes('salé') || v.includes('sale') || v.includes('kenitra') || v.includes('kénitra')) matchedRegion = "Rabat-Salé-Kénitra";
      else if (v.includes('fès') || v.includes('fes') || v.includes('meknès') || v.includes('meknes')) matchedRegion = "Fès-Meknès";
      else if (v.includes('tanger') || v.includes('tetouan') || v.includes('tétouan') || v.includes('hoceima')) matchedRegion = "Tanger-Tétouan-Al Hoceïma";
      else if (v.includes('oujda') || v.includes('oriental') || v.includes('nador')) matchedRegion = "l'Oriental";
      else if (v.includes('beni') || v.includes('khénifra') || v.includes('khouribga')) matchedRegion = "Béni Mellal-Khénifra";
      else if (v.includes('errachidia') || v.includes('drâa') || v.includes('ouarzazate')) matchedRegion = "Drâa-Tafilalet";
      else if (v.includes('agadir') || v.includes('souss') || v.includes('inzegane')) matchedRegion = "Souss-Massa";
      else if (v.includes('guelmim') || v.includes('tan-tan')) matchedRegion = "Guelmim-Oued Noun";
      else if (v.includes('laâyoune') || v.includes('layoune')) matchedRegion = "Laâyoune-Sakia El Hamra";
      else if (v.includes('dakhla')) matchedRegion = "Dakhla-Oued Ed-Dahab";

      countsMap[matchedRegion] = (countsMap[matchedRegion] || 0) + 1;
    });

    return ALL_MOROCCO_REGIONS.map(regionName => ({
      region: regionName,
      count: countsMap[regionName] || 0
    })).sort((a, b) => b.count - a.count);
  };

  if (!authorized) {
    return <div className="min-h-screen flex items-center justify-center bg-gray-50 text-gray-500 font-medium">Chargement...</div>;
  }

  return (
    <div className="min-h-screen bg-canvas text-gray-900 font-sans flex flex-col w-full">
      
      {/* EN-TÊTE ADMIN */}
      <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between sticky top-0 z-20 w-full shadow-2xs">
        <div className="flex items-center gap-4">
          <button onClick={() => setIsMobileMenuOpen(true)} className="p-2.5 bg-gray-100 hover:bg-gray-200 rounded-xl text-gray-800 transition cursor-pointer flex items-center justify-center shadow-2xs">
            <Menu className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2">
            <Logo size="sm" />
            <span className="text-[10px] font-extrabold text-red-500 uppercase tracking-widest bg-red-50 px-2 py-0.5 rounded-md">ADMIN</span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button onClick={fetchDataFromSupabase} title="Actualiser" className="p-2 text-gray-600 hover:bg-gray-100 rounded-full relative transition cursor-pointer">
            <span className={`w-4 h-4 flex items-center justify-center ${isLoadingDb ? 'animate-spin' : ''}`}>🔄</span>
          </button>
          <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-full relative transition cursor-pointer">
            <Bell className="w-4 h-4" />
          </button>
          <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
            <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-purple-600 to-indigo-600 text-white font-bold text-xs flex items-center justify-center shadow-xs">
              ÉM
            </div>
            <div>
              <p className="font-bold text-xs text-gray-900 leading-none">Émil</p>
              <p className="text-[10px] text-gray-400 mt-0.5">berrada0amal@gmail.com</p>
            </div>
          </div>
        </div>
      </header>

      {/* CONTENU PRINCIPAL */}
      <main className="flex-1 p-8 space-y-8 max-w-[95rem] w-full mx-auto overflow-y-auto">
        
        {dbError && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-2xl text-red-700 text-xs font-bold">
            Erreur Supabase : {dbError}
          </div>
        )}

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-gray-900 tracking-tight">Dashboard & Analyses</h1>
            <p className="text-xs text-gray-500 mt-0.5">Suivi financier, répartition géographique et performance des demandes au Maroc.</p>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={() => router.push('/admin/dashboard/requests')} className="px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl shadow transition flex items-center gap-2 cursor-pointer">
              <Plus className="w-4 h-4" /> <span>Gérer les Demandes ({professeursNouveaux.length})</span>
            </button>
            <button onClick={exportToExcel} className="px-4 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs rounded-xl shadow transition flex items-center gap-2 cursor-pointer">
              <Download className="w-4 h-4" /> <span>Exporter Excel (.csv)</span>
            </button>
          </div>
        </div>

        {/* STATS PRINCIPALES */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white border border-gray-200 p-6 rounded-3xl shadow-xs flex flex-col justify-between h-36">
            <div className="flex justify-between items-start">
              <div className="w-10 h-10 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-center text-gray-750">
                <Users className="w-5 h-5" />
              </div>
              <span className="px-2.5 py-1 bg-brand-600 text-white text-[11px] font-black rounded-full">-2,08%</span>
            </div>
            <div>
              <span className="text-xs font-medium text-gray-500 block mb-0.5">Visiteurs</span>
              <h3 className="text-2xl font-black text-gray-900 tracking-tight">14.987</h3>
            </div>
          </div>

          <div className="bg-slate-900 text-white p-6 rounded-3xl shadow-sm relative overflow-hidden flex flex-col justify-between h-36">
            <div className="flex justify-between items-start">
              <span className="text-xs font-medium text-emerald-100 flex items-center gap-1.5"><TrendingUp className="w-4 h-4" /> Chiffre d'affaires</span>
              <span className="p-1.5 bg-white/10 rounded-full"><ChevronRight className="w-4 h-4 text-white" /></span>
            </div>
            <div>
              <h3 className="text-2xl font-black">{realCa.toLocaleString()} MAD</h3>
              <p className="text-[10px] text-emerald-300 font-bold mt-1">Transactions Réelles Supabase</p>
            </div>
          </div>

          <div className="bg-white border border-gray-200 p-6 rounded-3xl shadow-xs flex flex-col justify-between h-36">
            <div className="flex justify-between items-start">
              <span className="text-xs font-medium text-gray-500">Professeurs Actifs</span>
              <span className="p-1.5 bg-gray-100 rounded-full"><ChevronRight className="w-4 h-4 text-gray-600" /></span>
            </div>
            <div>
              <h3 className="text-3xl font-black text-gray-900">{professeursExistants.length}</h3>
              <p className="text-[10px] text-emerald-600 font-medium mt-1">↑ En ligne sur la plateforme</p>
            </div>
          </div>

          <div onClick={() => router.push('/admin/dashboard/requests')} className="bg-white border border-gray-200 p-6 rounded-3xl shadow-xs flex flex-col justify-between h-36 cursor-pointer hover:border-gray-400 transition">
            <div className="flex justify-between items-start">
              <span className="text-xs font-medium text-gray-500">Demandes en attente</span>
              <span className="p-1.5 bg-gray-100 rounded-full"><ChevronRight className="w-4 h-4 text-gray-600" /></span>
            </div>
            <div>
              <h3 className="text-3xl font-black text-amber-600">{professeursNouveaux.length}</h3>
              <p className="text-[10px] text-gray-400 mt-1">Nécessite validation</p>
            </div>
          </div>
        </div>

        {/* SECTION PRINCIPALE : GRAPHIQUES ET REGIONS */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          
          <div className="lg:col-span-2 space-y-6">
            
            {/* Graphique CA */}
            <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-xs flex flex-col justify-between">
              <div className="flex justify-between items-center mb-4">
                <div>
                  <h2 className="text-base font-black text-gray-900">Évolution du chiffre d'affaires (MAD)</h2>
                  <p className="text-xs text-gray-400">Total calculé en temps réel depuis Supabase ({selectedYear})</p>
                </div>
                <span className="px-3 py-1 bg-amber-100 text-amber-800 font-black text-xs rounded-full">
                  {monthlyRevenueData.reduce((acc, curr) => acc + curr.amount, 0).toLocaleString()} MAD
                </span>
              </div>

              <div className="h-56 w-full flex items-end justify-between gap-2 pt-6 px-2 relative bg-gradient-to-b from-amber-50/50 to-transparent rounded-2xl border border-dashed border-gray-100">
                {monthlyRevenueData.map((item, idx) => {
                  const heightPercent = chartRevenueMax > 0 ? (item.amount / chartRevenueMax) * 100 : 0;
                  const finalHeight = item.amount > 0 ? Math.max(heightPercent, 8) : 4;

                  return (
                    <div key={idx} className="flex-1 flex flex-col items-center h-full justify-end group relative">
                      <div className="absolute -top-8 bg-gray-900 text-white text-[10px] font-bold py-1 px-2 rounded-md opacity-0 group-hover:opacity-100 transition pointer-events-none z-20 whitespace-nowrap shadow-md">
                        {item.amount.toLocaleString()} MAD
                      </div>
                      <div 
                        className="w-full bg-gradient-to-t from-amber-500 to-red-400 rounded-t-lg transition-all duration-300 opacity-85" 
                        style={{ height: `${finalHeight}%` }}
                      ></div>
                      <span className="text-[10px] font-bold text-gray-500 mt-2">{item.month}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Graphique Demandes */}
            <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-xs space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-base font-black text-gray-900">Nombre de demandes reçues par mois</h2>
                  <p className="text-xs text-gray-400">Aperçu mensuel des demandes enregistrées sur la plateforme.</p>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 px-3 py-1.5 rounded-xl">
                    <Calendar className="w-4 h-4 text-gray-500" />
                    <span className="text-xs font-bold text-gray-600">Année :</span>
                    <select 
                      value={selectedYear} 
                      onChange={(e) => setSelectedYear(e.target.value)}
                      className="bg-transparent text-xs font-black text-gray-900 outline-none cursor-pointer"
                    >
                      {availableYears.map(yr => (
                        <option key={yr} value={yr}>{yr}</option>
                      ))}
                    </select>
                  </div>

                  <span className="text-xs font-bold bg-emerald-50 text-emerald-700 px-3 py-1.5 rounded-xl border border-emerald-100">
                    Total {selectedYear} : {monthlyData.reduce((sum, item) => sum + item.count, 0)} demandes
                  </span>
                </div>
              </div>

              <div className="h-56 w-full flex items-end justify-between gap-3 pt-8 px-2 relative bg-gradient-to-b from-emerald-50/40 to-transparent rounded-2xl border border-dashed border-gray-100">
                {monthlyData.map((item, idx) => {
                  const heightPercent = chartRequestsMax > 0 ? (item.count / chartRequestsMax) * 100 : 0;
                  const finalHeight = item.count > 0 ? Math.max(heightPercent, 12) : 5;

                  return (
                    <div key={idx} className="flex-1 flex flex-col items-center h-full justify-end group relative">
                      <div className="absolute -top-10 bg-gray-900 text-white text-[10px] font-bold py-1 px-2.5 rounded-lg opacity-0 group-hover:opacity-100 transition pointer-events-none z-25 whitespace-nowrap shadow-lg flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                        {item.count} demande(s) en {item.month}
                      </div>

                      {item.count > 0 && (
                        <span className="text-[10px] font-black text-slate-900 mb-1.5 opacity-90 group-hover:scale-110 transition-transform">
                          {item.count}
                        </span>
                      )}

                      <div 
                        className={`w-full rounded-t-xl transition-all duration-300 shadow-xs ${
                          item.count > 0 
                            ? 'bg-gradient-to-t from-slate-900 to-emerald-600 opacity-90 group-hover:opacity-100 group-hover:brightness-110' 
                            : 'bg-gray-200 opacity-60'
                        }`} 
                        style={{ height: `${finalHeight}%` }}
                      ></div>

                      <span className="text-[10px] font-bold text-gray-500 mt-2.5">{item.month}</span>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Professeurs par région */}
          <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-xs space-y-4">
            <div>
              <h2 className="text-lg font-black text-gray-900">Professeurs par région</h2>
              <p className="text-xs text-gray-400">Répartition sur les 12 régions du Maroc</p>
            </div>

            <div className="border border-gray-200 rounded-2xl overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-200 text-xs font-black text-gray-700">
                    <th className="py-3 px-4">Région</th>
                    <th className="py-3 px-4 text-right">Profs</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-sm font-semibold text-gray-900">
                  {getAllMoroccoRegionsStats().map((row, index) => (
                    <tr key={index} className="hover:bg-gray-50/80 transition">
                      <td className="py-3.5 px-4 flex items-center gap-2.5">
                        <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${row.count > 0 ? 'bg-emerald-500 shadow-xs' : 'bg-gray-300'}`}></span>
                        <span className="font-bold text-gray-900">{row.region}</span>
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <span className={`px-2.5 py-1 rounded-lg font-black text-xs inline-block min-w-[28px] text-center ${
                          row.count > 0 
                            ? 'bg-purple-100 text-purple-800 border border-purple-200 shadow-2xs' 
                            : 'bg-gray-100 text-gray-400'
                        }`}>
                          {row.count}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>

      </main>

      {/* MENU LATÉRAL */}
      <div className={`fixed inset-0 z-50 flex transition-all duration-300 ${isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        <div className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity" onClick={() => setIsMobileMenuOpen(false)}></div>
        
        <div className={`relative w-80 bg-white text-gray-800 flex flex-col shadow-2xl z-10 h-full border-r border-gray-100 transform transition-transform duration-300 ease-out ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
          <div className="absolute top-4 right-4 z-20">
            <button onClick={() => setIsMobileMenuOpen(false)} className="p-1.5 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-lg cursor-pointer transition">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto">
            <AdminPanel />
          </div>
        </div>
      </div>

    </div>
  );
}

```

### app\admin\dashboard\requests\page.tsx
Last modified: 2026-11-12T19:36:38.524Z
Size: 18.12 KB

```typescript
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { 
  BookOpen, Users, CheckCircle, Trash2, Image as ImageIcon, Eye, X, Clock, 
  ArrowLeft 
} from 'lucide-react';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
const supabase = createClient(supabaseUrl, supabaseAnonKey);

export default function RequestsPage() {
  const router = useRouter();
  
  const [activeTab, setActiveTab] = useState<'nouveaux' | 'existants'>('nouveaux');
  const [professeursNouveaux, setProfesseursNouveaux] = useState<any[]>([]);
  const [professeursExistants, setProfesseursExistants] = useState<any[]>([]);
  const [isLoadingDb, setIsLoadingDb] = useState(true);

  const [selectedRequest, setSelectedRequest] = useState<any | null>(null);
  const [previewImage, setPreviewImage] = useState<string | null>(null);

  useEffect(() => {
    fetchDataFromSupabase();
  }, []);

  const fetchDataFromSupabase = async () => {
    setIsLoadingDb(true);
    try {
      // 1. Récupérer les nouvelles demandes
      const { data: reqsData } = await supabase.from('requests').select('*');
      if (reqsData) setProfesseursNouveaux(reqsData);

      // 2. Récupérer les professeurs existants
      const { data: profsData } = await supabase.from('professors').select('*');
      if (profsData) setProfesseursExistants(profsData);
    } catch (err: any) {
      console.error("Erreur de chargement:", err.message);
    } finally {
      setIsLoadingDb(false);
    }
  };

  const handleApproveRequest = async (reqItem: any) => {
    try {
      const pName = reqItem['Prénom'] || reqItem.prenom || '';
      const nName = reqItem['Nom'] || reqItem.nom || '';
      const fullName = (`${pName} ${nName}`).trim() || 'Nouveau Professeur';
      const profEmail = reqItem.email || '';

      let newProf: any = {};
      const fieldsToMap = [
        'Prénom', 'Nom', 'age', 'ville', 'profession', 'dernier diplome', 
        'tarif', 'email', 'telephone', 'numero de recu', 'photo_URL', 
        'numero de transaction', 'disponibilities', 'type_cours', 
        'distance_max', 'frais_deplacement', 'statut', 'experience', 
        'niveau', 'bio', 'matiere'
      ];

      fieldsToMap.forEach(field => {
        if (reqItem[field] !== undefined) {
          newProf[field] = reqItem[field];
        }
      });

      newProf.is_approved = true;

      const { error: insertError } = await supabase.from('professors').insert([newProf]);
      if (insertError) throw insertError;

      if (profEmail) {
        await supabase.from('leads').insert([{ email: profEmail, created_at: new Date().toISOString() }]);
      }

      if (reqItem.id) {
        await supabase.from('requests').delete().eq('id', reqItem.id);
      }

      setSelectedRequest(null);
      await fetchDataFromSupabase();
      alert(`Le profil de ${fullName} a été accepté et publié avec succès !`);
    } catch (err: any) {
      alert(`Erreur lors de la validation : ${err.message}`);
    }
  };

  const handleRejectRequest = async (id: string) => {
    if (!confirm("Voulez-vous vraiment rejeter cette demande ? Elle sera supprimée.")) return;
    try {
      const { error } = await supabase.from('requests').delete().eq('id', id);
      if (error) throw error;

      setSelectedRequest(null);
      await fetchDataFromSupabase();
      alert("La demande a été rejetée.");
    } catch (err: any) {
      alert(`Erreur : ${err.message}`);
    }
  };

  const renderAvailabilityGrid = (disponibilites: any) => {
    const days = [
      { key: 'lu', label: 'Lu' }, { key: 'ma', label: 'Ma' },
      { key: 'me', label: 'Me' }, { key: 'je', label: 'Je' },
      { key: 've', label: 'Ve' }, { key: 'sa', label: 'Sa' },
      { key: 'di', label: 'Di' },
    ];
    const slots = [
      { key: 'matin', label: 'Matin' },
      { key: 'midi', label: 'Midi' },
      { key: 'apresmidi', label: 'Après-midi' },
    ];

    let items: string[] = [];
    if (Array.isArray(disponibilites)) {
      items = disponibilites.map(item => String(item).toLowerCase().trim());
    } else if (typeof disponibilites === 'string') {
      items = disponibilites.split(',').map(item => item.toLowerCase().trim());
    }

    return (
      <div className="bg-white border border-gray-200 rounded-2xl p-4 shadow-2xs">
        <div className="flex items-center gap-2 mb-3 text-red-500 font-bold text-xs">
          <Clock className="w-4 h-4" /> <span>Disponibilité</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-center text-xs">
            <thead>
              <tr>
                <th className="p-2 text-left text-gray-400 font-medium"></th>
                {days.map(d => <th key={d.key} className="p-2 font-bold text-gray-700">{d.label}</th>)}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {slots.map(({ key: slotKey, label }) => (
                <tr key={slotKey}>
                  <td className="p-2 text-left font-medium text-gray-700">{label}</td>
                  {days.map(d => {
                    const targetCode1 = `${slotKey}-${d.key}`;
                    const targetCode2 = `${d.key}-${slotKey}`;
                    const isAvailable = items.some(item => item === targetCode1 || item === targetCode2 || item.includes(targetCode1));
                    return (
                      <td key={d.key} className="p-2">
                        <div className={`w-7 h-7 mx-auto rounded-full flex items-center justify-center transition ${isAvailable ? 'bg-sky-200/80' : 'bg-gray-100/60 opacity-40'}`}>
                          {isAvailable && <div className="w-3 h-3 rounded-full bg-sky-400"></div>}
                        </div>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-canvas text-gray-900 font-sans p-8 space-y-8">
      <div className="max-w-[95rem] mx-auto space-y-6">
        
        {/* En-tête / Bouton de retour */}
        <div className="flex items-center justify-between">
          <button 
            onClick={() => router.push('/admin/dashboard')}
            className="p-2.5 bg-white border border-gray-200 hover:bg-gray-100 rounded-xl transition cursor-pointer flex items-center gap-2 text-xs font-bold text-gray-700 shadow-2xs"
          >
            <ArrowLeft className="w-4 h-4" /> <span>Retour au Dashboard</span>
          </button>
        </div>

        {/* Section Principale avec les onglets (comme sur vos images) */}
        <div className="bg-white rounded-3xl border border-gray-200 p-6 shadow-xs space-y-6">
          <div className="flex flex-wrap gap-3 border-b border-gray-100 pb-4">
            <button 
              onClick={() => setActiveTab('nouveaux')} 
              className={`px-5 py-2.5 rounded-xl font-bold text-xs transition cursor-pointer flex items-center gap-2 ${activeTab === 'nouveaux' ? 'bg-slate-900 text-white shadow-xs' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
            >
              <BookOpen className="w-3.5 h-3.5 text-brand-600" /> <span>Demandes en attente ({professeursNouveaux.length})</span>
            </button>
            <button 
              onClick={() => setActiveTab('existants')} 
              className={`px-5 py-2.5 rounded-xl font-bold text-xs transition cursor-pointer flex items-center gap-2 ${activeTab === 'existants' ? 'bg-slate-900 text-white shadow-xs' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
            >
              <Users className="w-3.5 h-3.5 text-blue-500" /> <span>Professeurs Actifs ({professeursExistants.length})</span>
            </button>
          </div>

          {activeTab === 'nouveaux' && (
            <div className="space-y-4">
              <h2 className="text-base font-black text-gray-900">Validation des profs & Preuves de paiement</h2>

              {isLoadingDb ? (
                <p className="text-gray-400 text-sm py-12 text-center">Chargement des demandes...</p>
              ) : professeursNouveaux.length === 0 ? (
                <p className="text-gray-400 text-sm py-12 text-center">Aucune nouvelle demande en attente pour le moment !</p>
              ) : (
                <div className="overflow-x-auto border border-gray-200 rounded-2xl">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-gray-50 text-gray-700 uppercase font-bold text-[10px] tracking-wider border-b border-gray-200">
                        <th className="p-3">Photo</th>
                        <th className="p-3">Nom complet</th>
                        <th className="p-3">Profession</th>
                        <th className="p-3">Ville</th>
                        <th className="p-3">Matière</th>
                        <th className="p-3">Tarif</th>
                        <th className="p-3">Contact</th>
                        <th className="p-3">Reçu / Transaction</th>
                        <th className="p-3 text-center">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {professeursNouveaux.map((req, i) => {
                        const fullName = (`${req['Prénom'] || req.prenom || ''} ${req['Nom'] || req.nom || ''}`).trim() || 'N/A';
                        const photoUrl = req.photo_url || req.photo_URL || '';
                        const recuVal = req['numero de recu'];
                        const transVal = req['numero de transaction'];

                        return (
                          <tr key={req.id || i} className="hover:bg-gray-50 transition cursor-pointer" onClick={() => setSelectedRequest(req)}>
                            <td className="p-3 whitespace-nowrap">
                              {photoUrl ? (
                                <img src={photoUrl} alt={fullName} className="w-9 h-9 rounded-full object-cover border shadow-2xs" />
                              ) : (
                                <div className="w-9 h-9 rounded-full bg-gray-200 flex items-center justify-center text-gray-400">
                                  <ImageIcon className="w-4 h-4" />
                                </div>
                              )}
                            </td>
                            <td className="p-3 font-bold text-gray-900">{fullName}</td>
                            <td className="p-3 font-medium text-purple-700">{req.profession || 'N/A'}</td>
                            <td className="p-3 font-medium text-gray-800">{req.ville || req.city || 'N/A'}</td>
                            <td className="p-3 font-semibold text-gray-800">{req.matiere || req.subject || 'N/A'}</td>
                            <td className="p-3 font-bold text-emerald-600">{req.tarif ? `${req.tarif} MAD` : 'N/A'}</td>
                            <td className="p-3 text-gray-600">
                              <div>{req.email}</div>
                              <div className="text-[10px] text-gray-400 font-mono">{req.telephone}</div>
                            </td>
                            <td className="p-3 whitespace-nowrap">
                              {recuVal && <span className="font-bold text-gray-800 block">Reçu: #{recuVal}</span>}
                              {transVal && <span className="text-indigo-600 font-mono bg-indigo-50 px-1 py-0.5 rounded text-[10px]">Trans: {transVal}</span>}
                            </td>
                            <td className="p-3 text-center" onClick={(e) => e.stopPropagation()}>
                              <div className="flex items-center justify-center gap-1.5">
                                <button onClick={() => setSelectedRequest(req)} title="Détails" className="p-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition cursor-pointer"><Eye className="w-4 h-4" /></button>
                                <button onClick={() => handleApproveRequest(req)} title="Valider" className="p-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg transition shadow-2xs cursor-pointer"><CheckCircle className="w-4 h-4" /></button>
                                <button onClick={() => handleRejectRequest(req.id)} title="Rejeter" className="p-2 border border-red-200 text-red-600 hover:bg-red-50 rounded-lg transition cursor-pointer"><Trash2 className="w-4 h-4" /></button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {activeTab === 'existants' && (
            <div className="space-y-4">
              <h2 className="text-base font-black text-gray-900">Professeurs Actifs sur le site</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {professeursExistants.map((p, i) => (
                  <div key={p.id || i} className="p-4 bg-gray-50 rounded-2xl border border-gray-100 flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      {p.photo_url || p.photo_URL ? (
                        <img src={p.photo_url || p.photo_URL} alt="" className="w-10 h-10 rounded-full object-cover border" />
                      ) : (
                        <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center font-bold text-xs">?</div>
                      )}
                      <div>
                        <h3 className="font-bold text-gray-900 text-sm">{`${p.Prénom || ''} ${p.Nom || ''}`.trim()}</h3>
                        <p className="text-xs text-gray-500">{p.matiere || p.subject} • <strong className="text-purple-700">{p.ville || p.city}</strong></p>
                      </div>
                    </div>
                    <span className="font-bold text-sm text-emerald-600">{p.tarif || p.price} MAD/h</span>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

      </div>

      {/* MODALE DE DÉTAIL D'UNE DEMANDE */}
      {selectedRequest && (() => {
        const photoUrl = selectedRequest.photo_url || selectedRequest.photo_URL;
        const fullName = (`${selectedRequest['Prénom'] || selectedRequest.prenom || ''} ${selectedRequest['Nom'] || selectedRequest.nom || ''}`).trim() || 'Détails';

        return (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-2xs flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-gray-200 p-8 relative">
              <button onClick={() => setSelectedRequest(null)} className="absolute top-6 right-6 p-2 bg-gray-100 hover:bg-gray-200 rounded-full cursor-pointer"><X className="w-5 h-5" /></button>

              <div className="flex items-center gap-4 mb-6 pb-6 border-b border-gray-100">
                <div className="shrink-0 relative group cursor-pointer" onClick={() => photoUrl && setPreviewImage(photoUrl)}>
                  {photoUrl ? (
                    <img src={photoUrl} alt="" className="w-16 h-16 rounded-full object-cover border-2 border-purple-200 shadow-sm" />
                  ) : (
                    <div className="w-16 h-16 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 font-bold text-lg">?</div>
                  )}
                </div>
                <div>
                  <h3 className="text-2xl font-black text-gray-900">{fullName}</h3>
                  <p className="text-purple-600 font-bold text-sm">{selectedRequest.profession || 'N/A'}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs mb-6">
                <div className="bg-gray-50 p-3.5 rounded-2xl border border-gray-100">
                  <span className="text-gray-400 block font-medium mb-0.5">Ville</span>
                  <span className="font-bold text-gray-800 text-sm">{selectedRequest.ville || selectedRequest.city || 'N/A'}</span>
                </div>
                <div className="bg-gray-50 p-3.5 rounded-2xl border border-gray-100">
                  <span className="text-gray-400 block font-medium mb-0.5">Tarif horaire</span>
                  <span className="font-bold text-emerald-600 text-sm">{selectedRequest.tarif ? `${selectedRequest.tarif} MAD` : 'N/A'}</span>
                </div>
                <div className="col-span-2">
                  {renderAvailabilityGrid(selectedRequest.disponibilities || selectedRequest.disponibilites || '')}
                </div>
              </div>

              <div className="flex gap-3 justify-end pt-4 border-t border-gray-100">
                <button onClick={() => handleRejectRequest(selectedRequest.id)} className="px-5 py-3 border border-red-200 text-red-600 hover:bg-red-50 font-bold text-xs rounded-xl cursor-pointer">Rejeter</button>
                <button onClick={() => handleApproveRequest(selectedRequest)} className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow cursor-pointer flex items-center gap-2">
                  <CheckCircle className="w-4 h-4" /> <span>Accepter & Publier</span>
                </button>
              </div>
            </div>
          </div>
        );
      })()}

      {/* VISIONNEUSE PHOTO EN GRAND */}
      {previewImage && (
        <div className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4" onClick={() => setPreviewImage(null)}>
          <img src={previewImage} alt="Grand format" className="max-w-full max-h-[85vh] object-contain rounded-2xl" />
        </div>
      )}

    </div>
  );
}

```

### app\admin\leads\page.tsx
Last modified: 2026-11-12T19:38:05.880Z
Size: 9.89 KB

```typescript
'use client';

import { useState, useEffect } from 'react';
import { Coins, Search, Mail, Phone, User, MapPin, BookOpen } from 'lucide-react';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

interface LeadWithProfessor {
  id: number;
  professor_email: string;
  student_name: string | null;
  student_phone: string | null;
  student_email: string | null;
  subject: string | null;
  message: string | null;
  status: string | null;
  professor?: {
    Nom: string | null;
    Prénom: string | null;
    ville: string | null;
    leads_restants: number | null;
  };
}

export default function AdminLeadsPage() {
  const [leads, setLeads] = useState<LeadWithProfessor[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const fetchLeadsData = async () => {
    setLoading(true);
    const { data: leadsData, error: leadsError } = await supabase
      .from('leads')
      .select('*')
      .order('id', { ascending: false });

    if (leadsError) {
      console.error('Erreur leads :', leadsError.message);
      setLoading(false);
      return;
    }

    if (leadsData) {
      const enrichedLeads = await Promise.all(
        leadsData.map(async (lead) => {
          if (!lead.professor_email) return lead;

          const { data: profData } = await supabase
            .from('professors')
            .select('Nom, Prénom, ville, leads_restants')
            .eq('email', lead.professor_email.trim())
            .maybeSingle();

          return {
            ...lead,
            professor: profData || undefined,
          };
        })
      );

      setLeads(enrichedLeads);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchLeadsData();
  }, []);

  const filteredLeads = leads.filter(lead => {
    const matchesFilter = filter === 'all' || lead.status === filter;
    const profName = `${lead.professor?.Nom || ''} ${lead.professor?.Prénom || ''}`.toLowerCase();
    const studentName = (lead.student_name || '').toLowerCase();
    return matchesFilter && (profName.includes(searchTerm.toLowerCase()) || studentName.includes(searchTerm.toLowerCase()));
  });

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8 bg-gray-50/50 min-h-screen">
      
      {/* En-tête */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-gray-900 tracking-tight">Suivi des Leads & Soldes</h1>
          <p className="text-sm text-gray-500 mt-1">Vue d'ensemble automatisée des mises en relation et des soldes.</p>
        </div>
        <div className="bg-orange-50 border border-orange-100 px-4 py-2.5 rounded-2xl flex items-center gap-2.5 shadow-xs">
          <Coins className="w-5 h-5 text-brand-600" />
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-brand-600 block leading-none">Valeur Lead</span>
            <span className="text-sm font-black text-gray-900">10 MAD / Lead</span>
          </div>
        </div>
      </div>

      {/* Filtres et recherche */}
      <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-xs flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input 
            type="text"
            placeholder="Rechercher par nom de prof ou d'élève..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-600/20 focus:border-brand-600"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
          {(['all', 'accepted', 'pending', 'rejected'] as const).map((statusKey) => (
            <button
              key={statusKey}
              onClick={() => setFilter(statusKey)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer uppercase tracking-wider ${
                filter === statusKey 
                  ? 'bg-slate-800 text-white shadow-xs' 
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {statusKey === 'all' ? 'Tous' : statusKey}
            </button>
          ))}
        </div>
      </div>

      {/* Tableau */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-xs overflow-hidden">
        {loading ? (
          <div className="p-12 text-center text-gray-400 font-medium">Chargement...</div>
        ) : filteredLeads.length === 0 ? (
          <div className="p-12 text-center text-gray-400 font-medium">Aucun lead trouvé.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50/75 border-b border-gray-100 text-[11px] font-extrabold uppercase tracking-wider text-gray-400">
                  <th className="py-3.5 px-6">Professeur</th>
                  <th className="py-3.5 px-6">Élève (Contact)</th>
                  <th className="py-3.5 px-6">Matière</th>
                  <th className="py-3.5 px-6">Message</th>
                  <th className="py-3.5 px-6">Statut actuel</th>
                  <th className="py-3.5 px-6">Solde Prof</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-sm font-medium">
                {filteredLeads.map((lead) => (
                  <tr key={lead.id} className="hover:bg-gray-50/50 transition">
                    
                    {/* Professeur */}
                    <td className="py-4 px-6">
                      <div className="font-bold text-gray-900 flex items-center gap-1.5">
                        <User className="w-3.5 h-3.5 text-brand-600" />
                        {lead.professor?.Nom || 'Inconnu'} {lead.professor?.Prénom || ''}
                      </div>
                      <div className="flex items-center gap-2 text-xs text-gray-500 mt-1">
                        <span className="flex items-center gap-1"><MapPin className="w-3 h-3 text-gray-400" /> {lead.professor?.ville || 'Ville non spécifiée'}</span>
                      </div>
                      <div className="text-[11px] text-gray-400 mt-0.5">{lead.professor_email}</div>
                    </td>

                    {/* Élève */}
                    <td className="py-4 px-6">
                      <div className="font-bold text-gray-800">{lead.student_name || 'Anonyme'}</div>
                      <div className="space-y-0.5 mt-1 text-xs text-gray-500">
                        {lead.student_phone && (
                          <div className="flex items-center gap-1.5">
                            <Phone className="w-3 h-3 text-gray-400" />
                            <span>{lead.student_phone}</span>
                          </div>
                        )}
                        {lead.student_email && (
                          <div className="flex items-center gap-1.5">
                            <Mail className="w-3 h-3 text-gray-400" />
                            <span>{lead.student_email}</span>
                          </div>
                        )}
                      </div>
                    </td>

                    {/* Matière */}
                    <td className="py-4 px-6">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold bg-gray-100 text-gray-700">
                        <BookOpen className="w-3 h-3 text-gray-400" />
                        {lead.subject || 'Non spécifiée'}
                      </span>
                    </td>

                    {/* Message */}
                    <td className="py-4 px-6">
                      <div className="text-xs text-gray-600 bg-gray-50 p-2.5 rounded-xl border border-gray-100 max-w-xs whitespace-pre-wrap leading-relaxed">
                        {lead.message || <span className="italic text-gray-400">Aucun message</span>}
                      </div>
                    </td>

                    {/* Statut */}
                    <td className="py-4 px-6">
                      <span className={`inline-block px-3 py-1 rounded-xl text-xs font-bold uppercase tracking-wider ${
                        lead.status === 'accepted' 
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' 
                          : lead.status === 'rejected'
                          ? 'bg-red-50 text-red-700 border border-red-200'
                          : 'bg-amber-50 text-amber-700 border border-amber-200'
                      }`}>
                        {lead.status || 'pending'}
                      </span>
                    </td>

                    {/* Solde Prof */}
                    <td className="py-4 px-6">
                      <div className="space-y-1 text-xs">
                        <div className="font-bold text-gray-900 flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                          <span>{lead.professor?.leads_restants ?? 0} leads restants</span>
                        </div>
                      </div>
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

    </div>
  );
}

```

### app\admin\page.tsx
Last modified: 2026-11-07T12:44:22.011Z
Size: 26.80 KB

```typescript
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Footer from '../components/Footer';
import HelpModal from '../components/HelpModal';
import AdminDashboardPage from './dashboard/adminPanel';
import AdminNavbar from './adminNavbar'; // Import de la navbar centralisée
import { supabase } from '@/lib/supabase';
import { 
  Search, MapPin, BookOpen, CheckCircle2, 
  Filter, ShieldCheck, PhoneCall,
  GraduationCap, DollarSign, Laptop, Home, 
  Award, Loader2, RefreshCcw, User
} from 'lucide-react';

interface Professor {
  id: string;
  Nom?: string;
  Prénom?: string;
  nom?: string;
  prenom?: string;
  name?: string;
  email?: string;
  Email?: string;
  photo_URL?: string;
  photo_url?: string;
  avatar_url?: string;
  photo?: string;
  ville?: string;
  city?: string;
  niveau?: string;
  level?: string;
  matiere?: string;
  subject?: string;
  title?: string;
  tarif?: number | string;
  price?: number | string;
  lieu?: string;
  location?: string;
  is_admin?: boolean;
}

export default function AdminPage() {
  const [currentView, setCurrentView] = useState<'home' | 'dashboard'>('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isHelpOpen, setIsHelpOpen] = useState(false);
  const [helpSection, setHelpSection] = useState<'recherche' | 'acceptee' | 'refusee' | 'avis' | 'inscription' | 'compte'>('recherche');

  const [professors, setProfessors] = useState<Professor[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // État pour stocker le vrai Chiffre d'Affaires calculé depuis Supabase
  const [realCa, setRealCa] = useState<number>(0);

  // États des filtres
  const [selectedSubject, setSelectedSubject] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedLevel, setSelectedLevel] = useState('');
  const [priceRange, setPriceRange] = useState('');
  const [locationType, setLocationType] = useState('');

  // Machine à écrire fluide
  const words = ["en Maths", "en Français", "en Anglais", "en Physique", "en SVT", "en Arabe"];
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(120);

  useEffect(() => {
    const fullText = words[currentWordIndex];

    const handleTyping = () => {
      if (!isDeleting) {
        setCurrentText(fullText.substring(0, currentText.length + 1));
        if (currentText === fullText) {
          setTimeout(() => setIsDeleting(true), 1500);
          setTypingSpeed(70);
        }
      } else {
        setCurrentText(fullText.substring(0, currentText.length - 1));
        if (currentText === "") {
          setIsDeleting(false);
          setCurrentWordIndex((prev) => (prev + 1) % words.length);
          setTypingSpeed(120);
        }
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentWordIndex, typingSpeed, words]);

  const subjects = [
    "Maths", "Physique", "Physique et Chimie", "Arabe", "Anglais", 
    "Français", "Coach sportif", "SVT", "Étude supérieur"
  ];

  const levels = [
    "Primaire", "Collège", "Secondaire", "Niveau Supérieur"
  ];

  // Fonction pour récupérer le vrai chiffre d'affaires depuis la table transactions
  const fetchRealRevenue = async () => {
    try {
      const { data, error } = await supabase
        .from('transactions')
        .select('amount');

      if (error) throw error;

      if (data) {
        const total = data.reduce((sum, tx) => sum + (Number(tx.amount) || 0), 0);
        setRealCa(total);
      }
    } catch (err) {
      console.error("Erreur lors du calcul du CA :", err);
    }
  };

  // Chargement des professeurs avec exclusion stricte des administrateurs et appel du CA
  useEffect(() => {
    let isMounted = true;

    localStorage.setItem('user_email', 'berrada0amal@gmail.com');
    localStorage.setItem('is_admin', 'true');

    fetchRealRevenue(); // Chargement du vrai chiffre d'affaires

    const loadProfessors = async () => {
      setLoading(true);
      try {
        const { data, error } = await supabase
          .from('professors')
          .select('*')
          .or('is_admin.is.null,is_admin.eq.false')
          .not('email', 'in', '("berrada0amal@gmail.com","louizisalaheddine@gmail.com")');

        if (!isMounted) return;

        if (error) {
          console.error('Erreur Supabase:', error);
          setProfessors([]);
        } else {
          let results = data || [];

          results = results.filter(p => {
            const email = (p.email || p.Email || '').toLowerCase().trim();
            if (p.is_admin === true) return false;
            if (email === 'berrada0amal@gmail.com' || email === 'louizisalaheddine@gmail.com') return false;
            return true;
          });

          const normalize = (text: string) => {
            return text
              .toLowerCase()
              .normalize("NFD")
              .replace(/[\u0300-\u036f]/g, "")
              .replace(/[^a-z0-9]/g, "");
          };

          if (selectedSubject) {
            const cleanSub = normalize(selectedSubject);
            results = results.filter(p => {
              const mat = normalize(String(p.matiere || p.subject || ''));
              return mat.includes(cleanSub) || cleanSub.includes(mat);
            });
          }

          if (selectedCity.trim()) {
            const cleanCity = normalize(selectedCity);
            results = results.filter(p => {
              const city = normalize(String(p.ville || p.city || ''));
              if (!city) return false;
              if (city.includes(cleanCity) || cleanCity.includes(city)) return true;
              if (cleanCity.includes('casa') && city.includes('casa')) return true;
              return false;
            });
          }

          if (selectedLevel) {
            const cleanLvl = normalize(selectedLevel);
            results = results.filter(p => {
              const lvl = normalize(String(p.niveau || p.level || ''));
              if (!lvl) return true;
              return lvl.includes(cleanLvl) || cleanLvl.includes(lvl);
            });
          }

          if (priceRange) {
            results = results.filter(p => {
              const priceVal = Number(p.tarif !== undefined && p.tarif !== null ? p.tarif : p.price) || 0;
              if (priceRange === '0-100') return priceVal <= 100;
              if (priceRange === '100-150') return priceVal >= 100 && priceVal <= 150;
              if (priceRange === '150-200') return priceVal >= 150 && priceVal <= 200;
              if (priceRange === '200+') return priceVal >= 200;
              return true;
            });
          }

          if (locationType) {
            results = results.filter(p => {
              const loc = normalize(String(p.lieu || p.location || ''));
              if (!loc) return true; 
              return loc.includes(normalize(locationType));
            });
          }

          setProfessors(results);
        }
      } catch (err) {
        if (isMounted) console.error('Erreur de chargement:', err);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    loadProfessors();

    return () => {
      isMounted = false;
    };
  }, [selectedSubject, selectedCity, selectedLevel, priceRange, locationType]);

  const handleApplyFilters = (e: React.FormEvent) => {
    e.preventDefault();
  };

  const handleReset = () => {
    setSelectedSubject('');
    setSelectedCity('');
    setSelectedLevel('');
    setPriceRange('');
    setLocationType('');
  };

  return (
    <main className="min-h-screen bg-slate-50/50 text-slate-900 font-sans flex flex-col justify-between selection:bg-slate-700 selection:text-white">
      
      {/* UTILISATION DE LA NAVBAR ADMIN CENTRALISÉE */}
      <AdminNavbar 
        isMenuOpen={isMenuOpen}
        setIsMenuOpen={setIsMenuOpen}
        onOpenHelp={() => setIsHelpOpen(true)}
        onSelectCity={(city) => {
          setSelectedCity(city === "En ligne" ? "" : city);
          if(city === "En ligne") setLocationType("en_ligne");
        }}
        onSelectSubject={(subject) => setSelectedSubject(subject)}
        currentView={currentView}
        setCurrentView={setCurrentView}
      />

      {/* CONTENU CONDITIONNEL : ACCUEIL OU DASHBOARD */}
      {currentView === 'dashboard' ? (
        <AdminDashboardPage />
      ) : (
        <>
          {/* HERO SECTION */}
          <section className="bg-white border-b border-slate-200/60 py-16 lg:py-24 px-4 sm:px-8 relative overflow-hidden">
            <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[700px] h-[700px] bg-slate-100/60 rounded-full blur-[160px] pointer-events-none -z-10" />
            
            <div className="max-w-[90rem] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
              
              <div className="lg:col-span-6 space-y-6 text-center lg:text-left lg:pl-12">
                
                <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 leading-[1.2] tracking-tight">
                  Trouvez le meilleur professeur <br />
                  <span className="text-purple-600 inline-block min-w-[280px]">
                    {currentText}
                    <span className="inline-block w-1 h-8 sm:h-12 ml-1 bg-purple-500 animate-pulse align-middle"></span>
                  </span>
                </h1>

                <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl mx-auto lg:mx-0">
                  Recherchez librement parmi nos meilleurs professeurs qualifiés. <strong className="text-slate-900 font-semibold">Aucun frais d'agence, aucun paiement requis</strong> : contactez directement votre professeur en un clic.
                </p>

                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs sm:text-sm font-semibold pt-2">
                  <span className="flex items-center gap-2 text-emerald-700 bg-emerald-50 px-3.5 py-2 rounded-xl border border-emerald-200/60 shadow-2xs">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    Profils Vérifiés
                  </span>
                  <span className="flex items-center gap-2 text-slate-700 bg-slate-100 px-3.5 py-2 rounded-xl shadow-2xs">
                    <CheckCircle2 className="w-4 h-4 text-slate-700" />
                    0 DH de frais
                  </span>
                  <span className="flex items-center gap-2 text-slate-700 bg-slate-100 px-3.5 py-2 rounded-xl shadow-2xs">
                    <PhoneCall className="w-4 h-4 text-slate-700" />
                    Contact Direct
                  </span>
                </div>
              </div>

              <div className="lg:col-span-6 relative w-full flex items-center justify-center lg:justify-end">
                <div className="relative w-full max-w-4xl transform hover:scale-[1.02] transition duration-500">
                  <img 
                    src="/Design sans titre(6).png" 
                    alt="Illustration Design" 
                    className="w-full h-auto object-contain mix-blend-multiply scale-125"
                  />
                </div>
              </div>

            </div>
          </section>

          {/* SECTION FILTRES ET RESULTATS */}
          <section className="max-w-[90rem] mx-auto px-4 sm:px-8 py-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            <aside className="lg:col-span-3 space-y-6">
              <form onSubmit={handleApplyFilters} className="bg-white p-6 rounded-3xl border border-slate-200/85 shadow-sm space-y-5 sticky top-24 backdrop-blur-md">
                
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <h3 className="font-bold text-slate-900 flex items-center gap-2 text-sm">
                    <Filter className="w-4 h-4 text-slate-700" />
                    Filtrer les professeurs
                  </h3>
                  <button 
                    type="button" 
                    onClick={handleReset} 
                    className="text-xs text-slate-500 hover:text-slate-900 font-semibold cursor-pointer flex items-center gap-1 transition group"
                  >
                    <RefreshCcw className="w-3 h-3 group-hover:rotate-180 transition duration-500" />
                    Réinitialiser
                  </button>
                </div>

                {/* Matière */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5 text-slate-700" />
                    Matière
                  </label>
                  <select 
                    value={selectedSubject}
                    onChange={(e) => setSelectedSubject(e.target.value)}
                    className="w-full bg-slate-50/80 border border-slate-200 rounded-xl px-3 py-2.5 text-xs text-slate-800 font-medium focus:bg-white focus:border-slate-700 focus:ring-4 focus:ring-slate-100 focus:outline-none transition duration-200 cursor-pointer"
                  >
                    <option value="">Toutes les matières</option>
                    {subjects.map((sub, idx) => (
                      <option key={idx} value={sub}>{sub}</option>
                    ))}
                  </select>
                </div>

                {/* Ville */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-slate-700" />
                    Ville
                  </label>
                  <input 
                    type="text" 
                    placeholder="Ex: Casablanca, Rabat..." 
                    value={selectedCity}
                    onChange={(e) => setSelectedCity(e.target.value)}
                    className="w-full bg-slate-50/80 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-800 font-medium focus:bg-white focus:border-slate-700 focus:ring-4 focus:ring-slate-100 focus:outline-none transition duration-200"
                  />
                </div>

                {/* Niveau d'études */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                    <GraduationCap className="w-3.5 h-3.5 text-slate-700" />
                    Niveau d'études
                  </label>
                  <select 
                    value={selectedLevel}
                    onChange={(e) => setSelectedLevel(e.target.value)}
                    className="w-full bg-slate-50/80 border border-slate-200 rounded-xl px-3 py-2.5 text-xs text-slate-800 font-medium focus:bg-white focus:border-slate-700 focus:ring-4 focus:ring-slate-100 focus:outline-none transition duration-200 cursor-pointer"
                  >
                    <option value="">Tous les niveaux</option>
                    {levels.map((lvl, idx) => (
                      <option key={idx} value={lvl}>{lvl}</option>
                    ))}
                  </select>
                </div>

                {/* Tarif horaire */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                    <DollarSign className="w-3.5 h-3.5 text-slate-700" />
                    Tarif horaire
                  </label>
                  <select 
                    value={priceRange}
                    onChange={(e) => setPriceRange(e.target.value)}
                    className="w-full bg-slate-50/80 border border-slate-200 rounded-xl px-3 py-2.5 text-xs text-slate-800 font-medium focus:bg-white focus:border-slate-700 focus:ring-4 focus:ring-slate-100 focus:outline-none transition duration-200 cursor-pointer"
                  >
                    <option value="">Tous les tarifs</option>
                    <option value="0-100">Moins de 100 DH/h</option>
                    <option value="100-150">100 DH - 150 DH/h</option>
                    <option value="150-200">150 DH - 200 DH/h</option>
                    <option value="200+">Plus de 200 DH/h</option>
                  </select>
                </div>

                {/* Lieu du cours */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Lieu du cours</label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setLocationType(locationType === 'domicile' ? '' : 'domicile')}
                      className={`flex flex-col items-center justify-center p-3 rounded-xl border text-xs font-semibold transition-all duration-200 cursor-pointer ${
                        locationType === 'domicile' ? 'bg-slate-100 border-slate-800 text-slate-900 shadow-xs scale-[1.02]' : 'bg-slate-50/80 border-slate-200 text-slate-600 hover:bg-slate-100 hover:border-slate-300'
                      }`}
                    >
                      <Home className="w-4 h-4 mb-1" />
                      À domicile
                    </button>
                    <button
                      type="button"
                      onClick={() => setLocationType(locationType === 'en_ligne' ? '' : 'en_ligne')}
                      className={`flex flex-col items-center justify-center p-3 rounded-xl border text-xs font-semibold transition-all duration-200 cursor-pointer ${
                        locationType === 'en_ligne' ? 'bg-slate-100 border-slate-800 text-slate-900 shadow-xs scale-[1.02]' : 'bg-slate-50/80 border-slate-200 text-slate-600 hover:bg-slate-100 hover:border-slate-300'
                      }`}
                    >
                      <Laptop className="w-4 h-4 mb-1" />
                      En ligne
                    </button>
                  </div>
                </div>

                <button 
                  type="submit" 
                  className="w-full bg-slate-900 hover:bg-slate-800 text-white font-extrabold py-3.5 rounded-xl text-xs transition-all duration-300 shadow-md shadow-slate-900/10 hover:shadow-slate-900/20 flex items-center justify-center gap-2 cursor-pointer active:scale-95"
                >
                  <Search className="w-4 h-4" />
                  Appliquer les filtres
                </button>

              </form>
            </aside>

            <div className="lg:col-span-9 space-y-6">
              
              <div className="flex items-center justify-between text-xs px-1">
                <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
                  <Award className="w-5 h-5 text-slate-700" />
                  Nos Professeurs au Maroc
                </h2>
                <span className="font-bold bg-slate-200/70 text-slate-700 px-3 py-1 rounded-full">{professors.length} trouvé(s)</span>
              </div>

              {loading ? (
                <div className="bg-white rounded-3xl border border-slate-200/80 p-16 text-center flex flex-col items-center justify-center gap-3 shadow-xs">
                  <Loader2 className="w-8 h-8 text-slate-700 animate-spin" />
                  <p className="text-sm font-semibold text-slate-600">Recherche des professeurs en cours...</p>
                </div>
              ) : professors.length === 0 ? (
                <div className="bg-white rounded-3xl border border-slate-200/80 p-16 text-center space-y-4 shadow-xs">
                  <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-700 flex items-center justify-center mx-auto animate-bounce">
                    <Search className="w-6 h-6" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-base font-bold text-slate-900">Aucun professeur trouvé</p>
                    <p className="text-xs text-slate-500">Aucun profil ne correspond exactement à vos critères de recherche actuels.</p>
                  </div>
                  <button 
                    onClick={handleReset} 
                    className="bg-slate-100 text-slate-800 text-xs font-bold px-5 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-200 transition cursor-pointer shadow-xs active:scale-95"
                  >
                    Réinitialiser les filtres
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {professors.map((prof) => {
                    const nomField = prof.Nom || prof.nom || '';
                    const prenomField = prof.Prénom || prof.prenom || '';
                    
                    const fullName = (nomField || prenomField)
                      ? `${prenomField} ${nomField}`.trim()
                      : (prof.name || 'Professeur');

                    const photo = prof.photo_URL || prof.photo_url || prof.photo || prof.avatar_url;
                    const city = prof.ville || prof.city || "Maroc";
                    const subject = prof.matiere || prof.subject || "Soutien scolaire";
                    const price = Number(prof.tarif !== undefined && prof.tarif !== null ? prof.tarif : prof.price) || 0;

                    return (
                      <div key={prof.id} className="bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between group">
                        
                        <div className="relative h-72 w-full bg-slate-900 overflow-hidden">
                          {photo ? (
                            <img 
                              src={photo} 
                              alt={fullName} 
                              className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
                            />
                          ) : (
                            <div className="w-full h-full bg-gradient-to-br from-slate-700 via-slate-800 to-slate-900 flex items-center justify-center relative overflow-hidden group-hover:scale-105 transition duration-700">
                              <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
                              <div className="w-24 h-24 rounded-full bg-slate-600/60 border-2 border-slate-500/50 flex items-center justify-center text-slate-200 shadow-inner backdrop-blur-sm">
                                <User className="w-12 h-12 stroke-[1.5]" />
                              </div>
                            </div>
                          )}

                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                          <div className="absolute top-4 left-4 bg-black/40 backdrop-blur-md text-white text-[10px] font-bold px-3 py-1 rounded-full border border-white/10 flex items-center gap-1.5">
                            <ShieldCheck className="w-3 h-3 text-emerald-400" />
                            Vérifié
                          </div>

                          <div className="absolute bottom-4 left-4 right-4 text-white">
                            <h3 className="text-xl font-black tracking-tight">{fullName}</h3>
                            <p className="text-xs text-slate-200 font-medium flex items-center gap-1 mt-0.5">
                              <MapPin className="w-3.5 h-3.5 text-slate-300" />
                              {city} (face à face & webcam)
                            </p>
                          </div>
                        </div>

                        <div className="p-5 space-y-4 flex flex-col justify-between flex-grow bg-white">
                          <div className="space-y-2">
                            <div className="flex items-center justify-between text-xs font-bold text-slate-700">
                              <span className="bg-emerald-50 text-emerald-700 border border-emerald-200/60 px-2.5 py-0.5 rounded-full text-[10px]">
                                Disponible
                              </span>
                            </div>

                            <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed font-medium">
                              <strong className="text-slate-900">{subject}</strong> - {prof.niveau ? `Niveau : ${prof.niveau}. ` : ''} Professeur qualifié prêt à vous accompagner vers la réussite.
                            </p>
                          </div>

                          <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                            <div>
                              <div className="text-sm font-black text-slate-900">
                                {price} MAD<span className="text-[10px] font-normal text-slate-500">/h</span>
                              </div>
                              <div className="text-[10px] font-bold text-rose-600">
                                1er cours offert
                              </div>
                            </div>

                            <Link 
                              href={`/professeurs/${prof.id}`}
                              className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-extrabold px-5 py-2.5 rounded-xl transition duration-200 shadow-sm active:scale-95"
                            >
                              Contacter
                            </Link>
                          </div>

                        </div>

                      </div>
                    );
                  })}
                </div>
              )}

            </div>

          </section>
        </>
      )}

      {/* Note: Si tu affiches la carte du Chiffre d'Affaires dans ce fichier ou dans adminPanel, 
          utilise {realCa.toLocaleString()} MAD pour afficher dynamiquement la valeur calculée. */}

      <Footer 
        onNavigateHome={() => setCurrentView('home')} 
        onOpenHelp={() => setIsHelpOpen(true)} 
      />

      <HelpModal 
        isOpen={isHelpOpen} 
        onClose={() => setIsHelpOpen(false)} 
        helpSection={helpSection} 
        setHelpSection={setHelpSection} 
      />

    </main>
  );
}
```

### app\api\leads\create\route.ts
Last modified: 2026-11-12T19:27:51.790Z
Size: 1.15 KB

```typescript
import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { professor_id, student_name, student_phone, student_email, subject, message } = body;

    if (!professor_id) {
      return NextResponse.json({ error: 'ID du professeur manquant' }, { status: 400 });
    }

    // Appel de la fonction RPC Supabase sécurisée et atomique
    const { data, error } = await supabase.rpc('create_lead_and_debit', {
      p_professor_id: professor_id,
      p_student_name: student_name,
      p_student_phone: student_phone,
      p_student_email: student_email,
      p_subject: subject,
      p_message: message,
    });

    if (error) throw error;

    if (!data.success) {
      return NextResponse.json({ error: data.error }, { status: 400 });
    }

    return NextResponse.json({ success: true, message: data.message });
  } catch (err: any) {
    console.error('Erreur API lead create :', err.message);
    return NextResponse.json({ error: err.message || 'Erreur interne du serveur' }, { status: 500 });
  }
}
```

### app\api\notify-professor\route.ts
Last modified: 2026-11-07T12:44:22.033Z
Size: 1.35 KB

```typescript
import { NextResponse } from 'next/server';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const { email, name } = await request.json();

    if (!email) {
      return NextResponse.json({ error: 'Email manquant' }, { status: 400 });
    }

    const data = await resend.emails.send({
      from: 'Support <onboarding@resend.dev>', // Use onboarding@resend.dev for testing, or your custom verified domain later
      to: [email],
      subject: '🎉 Votre profil de professeur a été validé !',
      html: `
        <div style="font-family: sans-serif; padding: 20px; color: #333;">
          <h2 style="color: #7c3aed;">Bonjour ${name},</h2>
          <p>Excellente nouvelle ! Votre profil a été examiné et <strong>validé</strong> par l'administration.</p>
          <p>Vous êtes désormais visible sur la plateforme et les élèves peuvent vous contacter pour réserver vos cours.</p>
          <br/>
          <p>Bienvenue à bord,</p>
          <p><strong>L'équipe de la plateforme</strong></p>
        </div>
      `,
    });

    return NextResponse.json({ success: true, data });
  } catch (error: any) {
    console.error("Erreur Resend :", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
```

### app\app_stats.py
Last modified: 2026-11-07T12:44:22.035Z
Size: 2.59 KB

```python
import streamlit as st
import pandas as pd
import numpy as np
import matplotlib.pyplot as plt

# Configuration de la page Streamlit
st.set_page_config(
    page_title="ProfMaroc - Analytics & Statistiques",
    page_icon="📊",
    layout="wide"
)

# Titre principal
st.title("📊 Tableau de Bord Analytique - ProfMaroc")
st.markdown("Module de traitement de données et de statistiques propulsé par **Python, Pandas, NumPy et Matplotlib**.")
st.markdown("---")

# 1. Simulation ou chargement des données (Données typiques d'une plateforme de tutorat)
np.random.seed(42)
mois = ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin']
demandes = np.random.randint(15, 60, size=len(mois))
revenus_estimes = demandes * 150  # Exemple de calcul en Dirhams

df = pd.DataFrame({
    'Mois': mois,
    'Demandes reçues': demandes,
    'Revenus (MAD)': revenus_estimes
})

# 2. Utilisation de NumPy pour les calculs statistiques clés
total_demandes = np.sum(df['Demandes reçues'])
moyenne_mensuelle = np.mean(df['Demandes reçues'])
max_demandes = np.max(df['Demandes reçues'])

# Affichage des KPIs en haut de page
col1, col2, col3 = st.columns(3)
with col1:
    st.metric(label="📈 Total Demandes (6 mois)", value=int(total_demandes))
with col2:
    st.metric(label="📊 Moyenne Mensuelle", value=f"{moyenne_mensuelle:.1f} / mois")
with col3:
    st.metric(label="🔥 Pic de Demandes", value=int(max_demandes))

st.markdown("---")

# 3. Affichage du tableau de données (Pandas)
st.subheader("📋 Données brutes traitées par Pandas")
st.dataframe(df, use_container_width=True)

st.markdown("---")

# 4. Génération de graphiques avec Matplotlib
st.subheader("📊 Visualisation Graphique (Matplotlib)")

col_g1, col_g2 = st.columns(2)

with col_g1:
    st.markdown("#### Évolution des demandes de cours")
    fig, ax = plt.subplots(figsize=(6, 4))
    ax.plot(df['Mois'], df['Demandes reçues'], marker='o', color='#f97316', linewidth=3, markersize=8)
    ax.set_title("Tendance des demandes", fontsize=12, fontweight='bold')
    ax.set_xlabel("Mois")
    ax.set_ylabel("Nombre de requêtes")
    ax.grid(True, linestyle='--', alpha=0.5)
    st.pyplot(fig)

with col_g2:
    st.markdown("#### Répartition des revenus estimés (MAD)")
    fig2, ax2 = plt.subplots(figsize=(6, 4))
    ax2.bar(df['Mois'], df['Revenus (MAD)'], color='#3b82f6', alpha=0.85)
    ax2.set_title("Revenus par mois", fontsize=12, fontweight='bold')
    ax2.set_xlabel("Mois")
    ax2.set_ylabel("Dirhams (MAD)")
    ax2.grid(True, axis='y', linestyle='--', alpha=0.5)
    st.pyplot(fig2)
```

### app\bird.json
Last modified: 2026-11-07T12:44:22.041Z
Size: 138.50 KB

```json
{"v":"5.8.1","fr":60,"ip":0,"op":202,"w":1024,"h":1024,"nm":"emoji_bird","ddd":0,"assets":[{"id":"comp_0","nm":"BIRD","fr":60,"layers":[{"ddd":0,"ind":3,"ty":3,"nm":"Null All","sr":1,"ks":{"o":{"a":0,"k":0,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[640,640,0],"ix":2,"l":2},"a":{"a":0,"k":[0,0,0],"ix":1,"l":2},"s":{"a":0,"k":[100,100,100],"ix":6,"l":2}},"ao":0,"ip":0,"op":252,"st":0,"bm":0},{"ddd":0,"ind":4,"ty":4,"nm":"beak ","parent":13,"sr":1,"ks":{"o":{"a":1,"k":[{"t":0,"s":[100],"h":1},{"t":138,"s":[0],"h":1},{"t":152,"s":[100],"h":1}],"ix":11},"r":{"a":1,"k":[{"i":{"x":[0.667],"y":[1]},"o":{"x":[0.333],"y":[0]},"t":4,"s":[-63.705]},{"i":{"x":[0.667],"y":[1]},"o":{"x":[0.333],"y":[0]},"t":12,"s":[4.574]},{"t":18,"s":[0],"h":1},{"i":{"x":[0.667],"y":[1]},"o":{"x":[0.333],"y":[0]},"t":36,"s":[0]},{"i":{"x":[0.667],"y":[1]},"o":{"x":[0.333],"y":[0]},"t":40,"s":[-3.865]},{"i":{"x":[0.667],"y":[1]},"o":{"x":[0.333],"y":[0]},"t":48,"s":[19.981]},{"i":{"x":[0.667],"y":[1]},"o":{"x":[0.167],"y":[0]},"t":54,"s":[19.981]},{"i":{"x":[0.34],"y":[1]},"o":{"x":[0.333],"y":[0]},"t":84,"s":[19.981]},{"i":{"x":[0.667],"y":[1]},"o":{"x":[0.66],"y":[0]},"t":98,"s":[23.014]},{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.333],"y":[0]},"t":108,"s":[34.84]},{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.167],"y":[0.167]},"t":132,"s":[23.966]},{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.167],"y":[0.167]},"t":158,"s":[23.966]},{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.167],"y":[0.167]},"t":164,"s":[37.086]},{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.167],"y":[0.167]},"t":168,"s":[19.981]},{"i":{"x":[0.667],"y":[1]},"o":{"x":[0.167],"y":[0.167]},"t":180,"s":[19.981]},{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.333],"y":[0]},"t":190,"s":[27.046]},{"i":{"x":[0.667],"y":[1]},"o":{"x":[0.167],"y":[0.167]},"t":200,"s":[6.952]},{"i":{"x":[0.667],"y":[1]},"o":{"x":[0.333],"y":[0]},"t":204,"s":[-3.865]},{"i":{"x":[0.23],"y":[1]},"o":{"x":[0.333],"y":[0]},"t":220,"s":[0]},{"i":{"x":[0.23],"y":[1]},"o":{"x":[0.77],"y":[0]},"t":228,"s":[16.48]},{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.77],"y":[0]},"t":232,"s":[16.48]},{"t":240,"s":[-63.705]}],"ix":10},"p":{"a":1,"k":[{"i":{"x":0.667,"y":1},"o":{"x":0.333,"y":0},"t":4,"s":[59.23,715.73,0],"to":[-151.46,-163.16,0],"ti":[0,0,0]},{"i":{"x":0.667,"y":1},"o":{"x":0.333,"y":0},"t":12,"s":[39.23,237.73,0],"to":[0,0,0],"ti":[0,0,0]},{"t":18,"s":[34.73,260.73,0],"h":1},{"i":{"x":0.667,"y":1},"o":{"x":0.333,"y":0},"t":36,"s":[34.73,260.73,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.667,"y":1},"o":{"x":0.333,"y":0},"t":40,"s":[30.73,269.73,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.667,"y":1},"o":{"x":0.333,"y":0},"t":48,"s":[258.23,116.771,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.667,"y":0.667},"o":{"x":0.167,"y":0.167},"t":54,"s":[258.23,129.73,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.333,"y":0},"t":64,"s":[258.23,129.73,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.667,"y":1},"o":{"x":0.167,"y":0.167},"t":70,"s":[258.23,136.73,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.667,"y":0.667},"o":{"x":0.333,"y":0.333},"t":76,"s":[258.23,129.73,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.34,"y":1},"o":{"x":0.333,"y":0},"t":84,"s":[258.23,129.73,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.667,"y":1},"o":{"x":0.66,"y":0},"t":98,"s":[204.188,231.83,0],"to":[0,0,0],"ti":[51.283,-11.664,0]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.333,"y":0},"t":108,"s":[90.23,100.73,0],"to":[-51.283,11.664,0],"ti":[0,0,0]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":132,"s":[77.23,229.016,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":158,"s":[77.23,229.016,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":164,"s":[151.23,230.73,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":168,"s":[235.73,150.23,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.667,"y":1},"o":{"x":0.167,"y":0.167},"t":180,"s":[226.23,129.73,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.333,"y":0},"t":190,"s":[162.73,128.73,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.667,"y":1},"o":{"x":0.167,"y":0.167},"t":200,"s":[34.73,260.73,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.667,"y":1},"o":{"x":0.333,"y":0},"t":204,"s":[30.73,301.73,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.23,"y":1},"o":{"x":0.333,"y":0},"t":220,"s":[34.73,260.73,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.23,"y":0.23},"o":{"x":0.77,"y":0.77},"t":228,"s":[87.694,168.553,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.77,"y":0},"t":232,"s":[87.694,168.553,0],"to":[0,0,0],"ti":[112.851,121.568,0]},{"t":240,"s":[59.23,715.73,0]}],"ix":2,"l":2},"a":{"a":0,"k":[62.97,49.77,0],"ix":1,"l":2},"s":{"a":0,"k":[100,100,100],"ix":6,"l":2}},"ao":0,"shapes":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":1,"k":[{"t":18,"s":[{"i":[[14.08,2.4],[6.72,-8.96],[-3.84,-9.68],[-18,-1.44],[-6,11.2],[10.56,17.28]],"o":[[-13.52,-2.24],[-6.72,8.96],[6,15.04],[18.8,1.52],[6,-11.28],[-9.76,-16.08]],"v":[[9.44,-47.28],[-45.36,-3.76],[-58.88,27.76],[-4.08,45.04],[56.72,38.32],[39.44,-18.72]],"c":true}],"h":1},{"i":{"x":0.667,"y":1},"o":{"x":0.333,"y":0},"t":36,"s":[{"i":[[14.08,2.4],[6.72,-8.96],[-3.84,-9.68],[-18,-1.44],[-6,11.2],[10.56,17.28]],"o":[[-13.52,-2.24],[-6.72,8.96],[6,15.04],[18.8,1.52],[6,-11.28],[-9.76,-16.08]],"v":[[9.44,-47.28],[-45.36,-3.76],[-58.88,27.76],[-4.08,45.04],[56.72,38.32],[39.44,-18.72]],"c":true}]},{"i":{"x":0.667,"y":1},"o":{"x":0.333,"y":0},"t":40,"s":[{"i":[[14.08,2.4],[6.72,-8.96],[-3.84,-9.68],[-18,-1.44],[-6,11.2],[10.56,17.28]],"o":[[-13.52,-2.24],[-6.72,8.96],[6,15.04],[18.8,1.52],[6,-11.28],[-9.76,-16.08]],"v":[[9.44,-47.28],[-45.36,-3.76],[-58.88,27.76],[-4.08,45.04],[56.72,38.32],[39.44,-18.72]],"c":true}]},{"i":{"x":0.667,"y":1},"o":{"x":0.333,"y":0},"t":48,"s":[{"i":[[14.389,-5.017],[8.247,-13.505],[-4.157,-9.548],[-14.67,-0.885],[-5.883,8.465],[10.56,17.28]],"o":[[-14.389,5.017],[-8.247,13.505],[3.948,9.068],[15.738,0.949],[6,-11.28],[-9.76,-16.08]],"v":[[-5.533,-42.368],[-33.612,-16.81],[-38.76,20.178],[1.217,53.755],[49.629,36.376],[53.473,-23.29]],"c":true}]},{"i":{"x":0.667,"y":1},"o":{"x":0.167,"y":0},"t":54,"s":[{"i":[[14.389,-5.017],[8.247,-13.505],[-4.157,-9.548],[-14.67,-0.885],[-5.883,8.465],[10.56,17.28]],"o":[[-14.389,5.017],[-8.247,13.505],[3.948,9.068],[15.738,0.949],[6,-11.28],[-9.76,-16.08]],"v":[[-5.533,-42.368],[-33.612,-16.81],[-38.76,20.178],[1.217,53.755],[49.629,36.376],[53.473,-23.29]],"c":true}]},{"i":{"x":0.34,"y":1},"o":{"x":0.333,"y":0},"t":84,"s":[{"i":[[14.389,-5.017],[8.247,-13.505],[-4.157,-9.548],[-14.67,-0.885],[-5.883,8.465],[10.56,17.28]],"o":[[-14.389,5.017],[-8.247,13.505],[3.948,9.068],[15.738,0.949],[6,-11.28],[-9.76,-16.08]],"v":[[-5.533,-42.368],[-33.612,-16.81],[-38.76,20.178],[1.217,53.755],[49.629,36.376],[53.473,-23.29]],"c":true}]},{"i":{"x":0.667,"y":1},"o":{"x":0.66,"y":0},"t":98,"s":[{"i":[[14.389,-5.017],[11.754,-27.262],[-9.969,-12.789],[-14.468,2.586],[-5.883,8.465],[11.963,21.252]],"o":[[-14.389,5.017],[-6.265,14.531],[6.08,7.8],[18.874,-3.373],[6,-11.28],[-13.311,-21.996]],"v":[[-5.533,-42.368],[-38.853,-2.019],[-45.746,49.58],[8.13,51.894],[49.629,36.376],[46.638,-19.932]],"c":true}]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.333,"y":0},"t":108,"s":[{"i":[[14.08,2.4],[6.72,-8.96],[-3.84,-9.68],[-18,-1.44],[-6,11.2],[10.56,17.28]],"o":[[-13.52,-2.24],[-6.72,8.96],[6,15.04],[18.8,1.52],[6,-11.28],[-9.76,-16.08]],"v":[[9.44,-47.28],[-45.36,-3.76],[-58.88,27.76],[-4.08,45.04],[56.72,38.32],[39.44,-18.72]],"c":true}]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":132,"s":[{"i":[[0,0],[7.458,-15.133],[-4.163,-9.546],[-13.765,-5.624],[0,0],[9.047,25.893]],"o":[[0,0],[-6.116,12.41],[5.353,12.274],[9.693,3.961],[0,0],[-9.047,-25.893]],"v":[[-29.918,-37.638],[-47.391,-4.811],[-53.948,28.304],[-32.074,48.886],[-2.735,56.969],[-19.934,14.76]],"c":true}]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":138,"s":[{"i":[[0,0],[-1.499,-8.973],[-3.953,-10.983],[-2.39,-6.968],[0,0],[9.047,25.893]],"o":[[0,0],[2.279,13.647],[3.637,10.105],[1.798,5.24],[0,0],[-9.047,-25.893]],"v":[[76.194,-84.882],[79.027,-61.292],[85.982,-31.869],[95.398,-6.17],[102.44,11.405],[86.432,-32.386]],"c":true}]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":152,"s":[{"i":[[0,0],[-1.499,-8.973],[-3.953,-10.983],[-2.39,-6.968],[0,0],[9.047,25.893]],"o":[[0,0],[2.279,13.647],[3.637,10.105],[1.798,5.24],[0,0],[-9.047,-25.893]],"v":[[76.194,-84.882],[79.027,-61.292],[85.982,-31.869],[95.398,-6.17],[102.44,11.405],[86.432,-32.386]],"c":true}]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":158,"s":[{"i":[[0,0],[12.165,-16.678],[-4.163,-9.546],[-14.805,-1.383],[0,0],[9.047,25.893]],"o":[[0,0],[-8.153,11.178],[5.353,12.274],[15.079,1.409],[0,0],[-9.047,-25.893]],"v":[[-29.918,-37.638],[-62.163,5.038],[-78.57,38.154],[-46.39,53.608],[-2.735,56.969],[-19.934,14.76]],"c":true}]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":164,"s":[{"i":[[14.08,2.4],[6.72,-8.96],[-3.84,-9.68],[-18,-1.44],[-6,11.2],[10.56,17.28]],"o":[[-13.52,-2.24],[-6.72,8.96],[6,15.04],[18.8,1.52],[6,-11.28],[-9.76,-16.08]],"v":[[9.44,-47.28],[-45.36,-3.76],[-58.88,27.76],[-4.08,45.04],[56.72,38.32],[39.44,-18.72]],"c":true}]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":168,"s":[{"i":[[14.389,-5.017],[8.247,-13.505],[-4.157,-9.548],[-14.67,-0.885],[-5.883,8.465],[10.56,17.28]],"o":[[-14.389,5.017],[-8.247,13.505],[3.948,9.068],[15.738,0.949],[6,-11.28],[-9.76,-16.08]],"v":[[245.135,-26.041],[217.056,-0.482],[211.908,36.506],[251.885,70.082],[300.297,52.704],[304.141,-6.963]],"c":true}]},{"i":{"x":0.667,"y":1},"o":{"x":0.167,"y":0.167},"t":180,"s":[{"i":[[14.389,-5.017],[8.247,-13.505],[-4.157,-9.548],[-14.67,-0.885],[-5.883,8.465],[10.56,17.28]],"o":[[-14.389,5.017],[-8.247,13.505],[3.948,9.068],[15.738,0.949],[6,-11.28],[-9.76,-16.08]],"v":[[245.135,-26.041],[217.056,-0.482],[211.908,36.506],[251.885,70.082],[300.297,52.704],[304.141,-6.963]],"c":true}]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.333,"y":0},"t":190,"s":[{"i":[[14.08,2.4],[6.72,-8.96],[-3.84,-9.68],[-18,-1.44],[-6,11.2],[10.56,17.28]],"o":[[-13.52,-2.24],[-6.72,8.96],[6,15.04],[18.8,1.52],[6,-11.28],[-9.76,-16.08]],"v":[[9.44,-47.28],[-45.36,-3.76],[-58.88,27.76],[-4.08,45.04],[56.72,38.32],[39.44,-18.72]],"c":true}]},{"i":{"x":0.667,"y":1},"o":{"x":0.167,"y":0.167},"t":200,"s":[{"i":[[14.08,2.4],[6.72,-8.96],[-3.84,-9.68],[-18,-1.44],[-6,11.2],[10.56,17.28]],"o":[[-13.52,-2.24],[-6.72,8.96],[6,15.04],[18.8,1.52],[6,-11.28],[-9.76,-16.08]],"v":[[9.44,-47.28],[-45.36,-3.76],[-58.88,27.76],[-4.08,45.04],[56.72,38.32],[39.44,-18.72]],"c":true}]},{"i":{"x":0.667,"y":1},"o":{"x":0.333,"y":0},"t":204,"s":[{"i":[[14.08,2.4],[6.72,-8.96],[-3.84,-9.68],[-18,-1.44],[-6,11.2],[10.56,17.28]],"o":[[-13.52,-2.24],[-6.72,8.96],[6,15.04],[18.8,1.52],[6,-11.28],[-9.76,-16.08]],"v":[[9.44,-47.28],[-45.36,-3.76],[-58.88,27.76],[-4.08,45.04],[56.72,38.32],[39.44,-18.72]],"c":true}]},{"t":220,"s":[{"i":[[14.08,2.4],[6.72,-8.96],[-3.84,-9.68],[-18,-1.44],[-6,11.2],[10.56,17.28]],"o":[[-13.52,-2.24],[-6.72,8.96],[6,15.04],[18.8,1.52],[6,-11.28],[-9.76,-16.08]],"v":[[9.44,-47.28],[-45.36,-3.76],[-58.88,27.76],[-4.08,45.04],[56.72,38.32],[39.44,-18.72]],"c":true}]}],"ix":2},"nm":"Path 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"fl","c":{"a":0,"k":[0.976000019148,0.490000017952,0.136999990426,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fill 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[62.97,49.77],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transform"}],"nm":"Group 1","np":2,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":0,"op":252,"st":0,"bm":0},{"ddd":0,"ind":5,"ty":4,"nm":"closed eyes","parent":4,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":-19.981,"ix":10},"p":{"a":0,"k":[73.334,41.575,0],"ix":2,"l":2},"a":{"a":0,"k":[0,0,0],"ix":1,"l":2},"s":{"a":0,"k":[100,100,100],"ix":6,"l":2}},"ao":0,"shapes":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[0,0],[-12.444,27.111]],"o":[[9.774,11.203],[0,0]],"v":[[96.99,-4.493],[158.768,-13.556]],"c":false},"ix":2},"nm":"Path 1","mn":"ADBE Vector Shape - Group","hd":false},{"ind":1,"ty":"sh","ix":2,"ks":{"a":0,"k":{"i":[[0,0],[12.444,27.111]],"o":[[-9.774,11.203],[0,0]],"v":[[-96.99,-4.493],[-158.768,-13.556]],"c":false},"ix":2},"nm":"Path 2","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"st","c":{"a":0,"k":[0.164705882353,0.176470588235,0.18431372549,1],"ix":3},"o":{"a":0,"k":100,"ix":4},"w":{"a":0,"k":16,"ix":5},"lc":2,"lj":2,"bm":0,"nm":"Stroke 1","mn":"ADBE Vector Graphic - Stroke","hd":false},{"ty":"tr","p":{"a":0,"k":[0,0],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transform"}],"nm":"Shape 1","np":4,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":68,"op":74,"st":-2,"bm":0},{"ddd":0,"ind":6,"ty":4,"nm":"eye ","parent":13,"sr":1,"ks":{"o":{"a":1,"k":[{"t":0,"s":[100],"h":1},{"t":68,"s":[0],"h":1},{"t":74,"s":[100],"h":1},{"t":132,"s":[0],"h":1},{"t":158,"s":[100],"h":1}],"ix":11},"r":{"a":1,"k":[{"i":{"x":[0.667],"y":[1]},"o":{"x":[0.333],"y":[0]},"t":4,"s":[-74.397]},{"i":{"x":[0.667],"y":[1]},"o":{"x":[0.333],"y":[0]},"t":12,"s":[2.745]},{"t":18,"s":[0],"h":1},{"i":{"x":[0.667],"y":[1]},"o":{"x":[0.333],"y":[0]},"t":36,"s":[0]},{"i":{"x":[0.667],"y":[1]},"o":{"x":[0.333],"y":[0]},"t":40,"s":[0]},{"i":{"x":[0.667],"y":[1]},"o":{"x":[0.333],"y":[0]},"t":48,"s":[-10.067]},{"i":{"x":[0.667],"y":[1]},"o":{"x":[0.167],"y":[0]},"t":54,"s":[-10.067]},{"i":{"x":[0.34],"y":[1]},"o":{"x":[0.333],"y":[0]},"t":84,"s":[-10.067]},{"i":{"x":[0.667],"y":[1]},"o":{"x":[0.66],"y":[0]},"t":98,"s":[0.241]},{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.333],"y":[0]},"t":108,"s":[0]},{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.167],"y":[0.167]},"t":132,"s":[8.313]},{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.167],"y":[0.167]},"t":158,"s":[8.313]},{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.167],"y":[0.167]},"t":164,"s":[1.469]},{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.167],"y":[0.167]},"t":168,"s":[-5.341]},{"i":{"x":[0.667],"y":[1]},"o":{"x":[0.185],"y":[0.048]},"t":180,"s":[-16.168]},{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.333],"y":[0]},"t":190,"s":[15.196]},{"i":{"x":[0.667],"y":[1]},"o":{"x":[0.167],"y":[0.167]},"t":200,"s":[0]},{"i":{"x":[0.667],"y":[1]},"o":{"x":[0.333],"y":[0]},"t":204,"s":[-13.961]},{"i":{"x":[0.23],"y":[1]},"o":{"x":[0.333],"y":[0]},"t":220,"s":[0]},{"i":{"x":[0.23],"y":[1]},"o":{"x":[0.77],"y":[0]},"t":228,"s":[9.522]},{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.77],"y":[0]},"t":232,"s":[9.522]},{"t":240,"s":[-74.397]}],"ix":10},"p":{"a":1,"k":[{"i":{"x":0.667,"y":1},"o":{"x":0.333,"y":0},"t":4,"s":[86.028,557.2,0],"to":[-62.258,-190.63,0],"ti":[0,0,0]},{"i":{"x":0.667,"y":1},"o":{"x":0.333,"y":0},"t":12,"s":[196.028,202.2,0],"to":[0,0,0],"ti":[0,0,0]},{"t":18,"s":[187.278,211.45,0],"h":1},{"i":{"x":0.667,"y":1},"o":{"x":0.333,"y":0},"t":36,"s":[187.278,211.45,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.667,"y":1},"o":{"x":0.333,"y":0},"t":40,"s":[187.278,221.45,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.667,"y":1},"o":{"x":0.333,"y":0},"t":48,"s":[400.028,109.24,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.667,"y":0.667},"o":{"x":0.167,"y":0.167},"t":54,"s":[400.028,122.2,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.194,"y":0},"t":64,"s":[400.028,122.2,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.704,"y":1},"o":{"x":0.167,"y":0.167},"t":70,"s":[400.028,129.2,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.667,"y":0.667},"o":{"x":0.167,"y":0.167},"t":76,"s":[400.028,122.2,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.34,"y":1},"o":{"x":0.333,"y":0},"t":84,"s":[400.028,122.2,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.667,"y":1},"o":{"x":0.66,"y":0},"t":98,"s":[369.317,225.093,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.333,"y":0},"t":108,"s":[241.278,117.45,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":132,"s":[57.849,218.879,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":158,"s":[91.849,224.879,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":164,"s":[287.389,242.093,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":168,"s":[600.278,258.95,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.667,"y":1},"o":{"x":0.167,"y":0.167},"t":180,"s":[593.778,204.95,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.333,"y":0},"t":190,"s":[320.313,153.091,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.667,"y":1},"o":{"x":0.167,"y":0.167},"t":200,"s":[187.278,211.45,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.667,"y":1},"o":{"x":0.333,"y":0},"t":204,"s":[186.278,239.45,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.23,"y":1},"o":{"x":0.333,"y":0},"t":220,"s":[187.278,211.45,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.23,"y":0.23},"o":{"x":0.77,"y":0.77},"t":228,"s":[248.58,163.631,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.77,"y":0},"t":232,"s":[248.58,163.631,0],"to":[0,0,0],"ti":[46.546,142.52,0]},{"t":240,"s":[86.028,557.2,0]}],"ix":2,"l":2},"a":{"a":0,"k":[34.482,37.003,0],"ix":1,"l":2},"s":{"a":1,"k":[{"t":18,"s":[100,100,100],"h":1},{"i":{"x":[0.667,0.667,0.667],"y":[1,1,1]},"o":{"x":[0.333,0.333,0.333],"y":[0,0,0]},"t":36,"s":[100,100,100]},{"i":{"x":[0.667,0.667,0.667],"y":[1,1,1]},"o":{"x":[0.333,0.333,0.333],"y":[0,0,0]},"t":40,"s":[100,100,100]},{"i":{"x":[0.667,0.667,0.667],"y":[1,1,1]},"o":{"x":[0.333,0.333,0.333],"y":[0,0,0]},"t":48,"s":[76.259,100,100]},{"i":{"x":[0.667,0.667,0.667],"y":[1,1,1]},"o":{"x":[0.167,0.167,0.167],"y":[0,0,0]},"t":54,"s":[76.259,100,100]},{"i":{"x":[0.667,0.667,0.667],"y":[1,1,1]},"o":{"x":[0.333,0.333,0.333],"y":[0,0,0]},"t":84,"s":[76.259,100,100]},{"i":{"x":[0.667,0.667,0.667],"y":[1,1,1]},"o":{"x":[0.333,0.333,0.333],"y":[0,0,0]},"t":98,"s":[89.47,100,100]},{"i":{"x":[0.833,0.833,0.833],"y":[0.833,0.833,1]},"o":{"x":[0.333,0.333,0.333],"y":[0,0,0]},"t":108,"s":[100,100,100]},{"i":{"x":[0.833,0.833,0.833],"y":[0.833,0.833,0.833]},"o":{"x":[0.167,0.167,0.167],"y":[0.167,0.167,0.167]},"t":132,"s":[16.179,73.039,100]},{"i":{"x":[0.833,0.833,0.833],"y":[0.833,0.833,0.833]},"o":{"x":[0.167,0.167,0.167],"y":[0.167,0.167,0.167]},"t":158,"s":[42.746,73.039,100]},{"i":{"x":[0.833,0.833,0.833],"y":[0.833,0.833,0.833]},"o":{"x":[0.167,0.167,0.167],"y":[0.167,0.167,0.167]},"t":164,"s":[99.255,96.925,100]},{"i":{"x":[0.833,0.833,0.833],"y":[0.833,0.833,0.833]},"o":{"x":[0.167,0.167,0.167],"y":[0.167,0.167,0.167]},"t":168,"s":[78.691,100,100]},{"i":{"x":[0.667,0.667,0.667],"y":[1,1,1]},"o":{"x":[0.167,0.167,0.167],"y":[0.167,0,0]},"t":180,"s":[78.691,100,100]},{"i":{"x":[0.833,0.833,0.833],"y":[0.833,1,1]},"o":{"x":[0.333,0.333,0.333],"y":[0,0,0]},"t":190,"s":[99.438,100,100]},{"i":{"x":[0.667,0.667,0.667],"y":[1,1,1]},"o":{"x":[0.167,0.167,0.167],"y":[0,0,0]},"t":200,"s":[100,100,100]},{"i":{"x":[0.667,0.667,0.667],"y":[1,1,1]},"o":{"x":[0.333,0.333,0.333],"y":[0,0,0]},"t":204,"s":[100,100,100]},{"t":220,"s":[100,100,100]}],"ix":6,"l":2}},"ao":0,"shapes":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[-17.634,2.125],[-2.304,-19.125],[17.634,-2.125],[2.304,19.125]],"o":[[17.633,-2.124],[2.304,19.125],[-17.634,2.124],[-2.304,-19.125]],"v":[[-4.171,-34.629],[31.928,-3.846],[4.171,34.629],[-31.928,3.846]],"c":true},"ix":2},"nm":"Path 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"fl","c":{"a":0,"k":[0.165000002992,0.176000004189,0.184000007779,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fill 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[34.482,37.003],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transform"}],"nm":"Group 1","np":2,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":0,"op":252,"st":0,"bm":0},{"ddd":0,"ind":7,"ty":4,"nm":"body matte","parent":13,"td":1,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[454.81,330.41,0],"ix":2,"l":2},"a":{"a":0,"k":[454.81,330.41,0],"ix":1,"l":2},"s":{"a":0,"k":[100,100,100],"ix":6,"l":2}},"ao":0,"shapes":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[-16.69,52.729],[-20.323,16.154],[-0.542,8.473],[77.067,12.228],[9.341,-9.727],[32.498,4.783],[6.045,29.561],[141.539,-18.517],[-9.905,-115.059],[-1.343,-30.587],[-25.171,-59.353],[-132.233,15.037],[-48.297,30.736]],"o":[[0,0],[20.323,-16.154],[1.364,-21.542],[-77.078,-12.268],[-12.453,12.783],[-53.795,-9.054],[-8.213,-54.545],[-99.187,9.73],[5.86,68.256],[2.887,64.322],[26.732,63.162],[82.719,-11.189],[45.374,-28.918]],"v":[[192.108,127.768],[375.382,-44.619],[427.558,-96.626],[288.893,-169.31],[138,-169.402],[61.942,-45.592],[-21.459,-185.781],[-236.894,-343.677],[-400.222,-151.22],[-387.003,-7.78],[-359.768,173.85],[-97.744,305.22],[94.882,260.155]],"c":true},"ix":2,"x":"var $bm_rt;\n$bm_rt = thisComp.layer('body ').content('Group 1').content('Path 1').path;"},"nm":"Path 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"fl","c":{"a":0,"k":[0.211999990426,0.705999995213,0.882000014361,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fill 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[454.81,330.41],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transform"}],"nm":"Group 1","np":2,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":0,"op":252,"st":0,"bm":0},{"ddd":0,"ind":8,"ty":4,"nm":"eye 2","parent":13,"tt":1,"sr":1,"ks":{"o":{"a":1,"k":[{"t":0,"s":[0],"h":1},{"t":24,"s":[100],"h":1},{"t":68,"s":[0],"h":1},{"t":74,"s":[100],"h":1},{"t":108,"s":[0],"h":1},{"t":164,"s":[100],"h":1},{"t":188,"s":[0],"h":1}],"ix":11},"r":{"a":1,"k":[{"t":18,"s":[-0.845],"h":1},{"i":{"x":[0.667],"y":[1]},"o":{"x":[0.333],"y":[0]},"t":36,"s":[-0.845]},{"i":{"x":[0.667],"y":[1]},"o":{"x":[0.333],"y":[0]},"t":40,"s":[-0.845]},{"i":{"x":[0.667],"y":[1]},"o":{"x":[0.333],"y":[0]},"t":48,"s":[15.804]},{"i":{"x":[0.667],"y":[1]},"o":{"x":[0.167],"y":[0]},"t":54,"s":[15.804]},{"i":{"x":[0.34],"y":[1]},"o":{"x":[0.333],"y":[0]},"t":84,"s":[15.804]},{"i":{"x":[0.667],"y":[1]},"o":{"x":[0.66],"y":[0]},"t":98,"s":[13.052]},{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.333],"y":[0]},"t":108,"s":[5.343]},{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.167],"y":[0.167]},"t":164,"s":[17.499]},{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.167],"y":[0.167]},"t":168,"s":[9.111]},{"i":{"x":[0.667],"y":[1]},"o":{"x":[0.167],"y":[0.167]},"t":180,"s":[8.298]},{"t":188,"s":[-0.845]}],"ix":10},"p":{"a":1,"k":[{"t":18,"s":[15.278,217.7,0],"h":1},{"i":{"x":0.667,"y":0.667},"o":{"x":0.333,"y":0.333},"t":36,"s":[15.278,217.7,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.667,"y":1},"o":{"x":0.333,"y":0},"t":40,"s":[15.278,217.7,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.667,"y":1},"o":{"x":0.333,"y":0},"t":48,"s":[143.278,108.74,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.667,"y":0.667},"o":{"x":0.167,"y":0.167},"t":54,"s":[143.278,121.7,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.194,"y":0},"t":64,"s":[143.278,121.7,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.704,"y":1},"o":{"x":0.167,"y":0.167},"t":70,"s":[143.278,128.7,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.667,"y":0.667},"o":{"x":0.167,"y":0.167},"t":76,"s":[143.278,121.7,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.34,"y":1},"o":{"x":0.333,"y":0},"t":84,"s":[143.278,121.7,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.667,"y":1},"o":{"x":0.66,"y":0},"t":98,"s":[116.252,206.974,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.622,"y":0.454},"o":{"x":0.333,"y":0},"t":108,"s":[51.248,119.008,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.342,"y":0.056},"t":158,"s":[63.687,222.703,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":164,"s":[172.568,201.872,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":168,"s":[347.778,258.2,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.667,"y":1},"o":{"x":0.167,"y":0.167},"t":180,"s":[339.778,239.2,0],"to":[0,0,0],"ti":[0,0,0]},{"t":188,"s":[85.278,217.7,0]}],"ix":2,"l":2},"a":{"a":0,"k":[34.482,37.003,0],"ix":1,"l":2},"s":{"a":1,"k":[{"t":18,"s":[14.069,100,100],"h":1},{"i":{"x":[0.667,0.667,0.667],"y":[1,1,1]},"o":{"x":[0.333,0.333,0.333],"y":[0,0,0]},"t":36,"s":[14.069,100,100]},{"i":{"x":[0.667,0.667,0.667],"y":[1,1,1]},"o":{"x":[0.333,0.333,0.333],"y":[0,0,0]},"t":40,"s":[14.069,100,100]},{"i":{"x":[0.667,0.667,0.667],"y":[1,1,1]},"o":{"x":[0.333,0.333,0.333],"y":[0,0,0]},"t":48,"s":[76.259,100,100]},{"i":{"x":[0.667,0.667,0.667],"y":[1,1,1]},"o":{"x":[0.167,0.167,0.167],"y":[0,0,0]},"t":54,"s":[76.259,100,100]},{"i":{"x":[0.667,0.667,0.667],"y":[1,1,1]},"o":{"x":[0.333,0.333,0.333],"y":[0,0,0]},"t":84,"s":[76.259,100,100]},{"i":{"x":[0.667,0.667,0.667],"y":[1,1,1]},"o":{"x":[0.333,0.333,0.333],"y":[0,0,0]},"t":98,"s":[62.223,100,100]},{"i":{"x":[0.833,0.833,0.833],"y":[0.833,1,1]},"o":{"x":[0.333,0.333,0.333],"y":[0,0,0]},"t":108,"s":[1.913,100,100]},{"i":{"x":[0.833,0.833,0.833],"y":[0.833,0.833,0.833]},"o":{"x":[0.167,0.167,0.167],"y":[0.167,0.167,0.167]},"t":164,"s":[5.497,100,100]},{"i":{"x":[0.833,0.833,0.833],"y":[0.833,0.833,0.833]},"o":{"x":[0.167,0.167,0.167],"y":[0.167,0.167,0.167]},"t":168,"s":[76.259,100,100]},{"i":{"x":[0.667,0.667,0.667],"y":[1,1,1]},"o":{"x":[0.167,0.167,0.167],"y":[0.167,0,0]},"t":180,"s":[76.259,100,100]},{"t":188,"s":[14.069,100,100]}],"ix":6,"l":2}},"ao":0,"shapes":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[-17.634,2.125],[-2.304,-19.125],[17.634,-2.125],[2.304,19.125]],"o":[[17.633,-2.124],[2.304,19.125],[-17.634,2.124],[-2.304,-19.125]],"v":[[-4.171,-34.629],[31.928,-3.846],[4.171,34.629],[-31.928,3.846]],"c":true},"ix":2},"nm":"Path 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"fl","c":{"a":0,"k":[0.165000002992,0.176000004189,0.184000007779,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fill 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[34.482,37.003],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transform"}],"nm":"Group 1","np":2,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":24,"op":190,"st":0,"bm":0},{"ddd":0,"ind":9,"ty":4,"nm":"wing A","parent":13,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":1,"k":[{"i":{"x":[0.667],"y":[1]},"o":{"x":[0.333],"y":[0]},"t":4,"s":[-17.068]},{"i":{"x":[0.667],"y":[1]},"o":{"x":[0.333],"y":[0]},"t":12,"s":[0]},{"t":18,"s":[0],"h":1},{"i":{"x":[0.667],"y":[1]},"o":{"x":[0.333],"y":[0]},"t":36,"s":[0]},{"i":{"x":[0.667],"y":[1]},"o":{"x":[0.333],"y":[0]},"t":40,"s":[0]},{"i":{"x":[0.667],"y":[1]},"o":{"x":[0.333],"y":[0]},"t":48,"s":[-2.838]},{"i":{"x":[0.667],"y":[1]},"o":{"x":[0.167],"y":[0]},"t":54,"s":[0]},{"i":{"x":[0.34],"y":[1]},"o":{"x":[0.333],"y":[0]},"t":84,"s":[0]},{"i":{"x":[0.667],"y":[1]},"o":{"x":[0.66],"y":[0]},"t":98,"s":[-4.615]},{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.333],"y":[0]},"t":108,"s":[9.296]},{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.167],"y":[0.167]},"t":132,"s":[55.05]},{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.167],"y":[0.167]},"t":144,"s":[175.094]},{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.167],"y":[0.167]},"t":158,"s":[55.05]},{"t":180,"s":[161.483]}],"ix":10},"p":{"a":1,"k":[{"i":{"x":0.667,"y":1},"o":{"x":0.333,"y":0},"t":12,"s":[390.53,427.913,0],"to":[0,0,0],"ti":[0,0,0]},{"t":18,"s":[390.53,437.913,0],"h":1},{"i":{"x":0.667,"y":1},"o":{"x":0.333,"y":0},"t":36,"s":[390.53,437.913,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.667,"y":1},"o":{"x":0.333,"y":0},"t":40,"s":[384.53,447.913,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.667,"y":1},"o":{"x":0.333,"y":0},"t":48,"s":[390.357,434.028,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.667,"y":0.667},"o":{"x":0.167,"y":0.167},"t":54,"s":[390.53,437.913,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.34,"y":1},"o":{"x":0.333,"y":0},"t":84,"s":[390.53,437.913,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.667,"y":1},"o":{"x":0.66,"y":0},"t":98,"s":[482.985,462.354,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.333,"y":0},"t":108,"s":[478.678,425.98,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":132,"s":[168.678,450.265,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":144,"s":[340.345,363.599,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":158,"s":[408.678,410.265,0],"to":[0,0,0],"ti":[0,0,0]},{"t":180,"s":[369.678,306.265,0]}],"ix":2,"l":2},"a":{"a":0,"k":[113.33,32.677,0],"ix":1,"l":2},"s":{"a":0,"k":[100,100,100],"ix":6,"l":2}},"ao":0,"shapes":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":1,"k":[{"i":{"x":0.667,"y":1},"o":{"x":0.333,"y":0},"t":4,"s":[{"i":[[26.64,-9.76],[-31.14,-23.56],[-81.92,-7.68],[-13.121,14.32],[-7.2,5.599],[-18,13.12],[-6.801,5.679],[-5.841,5.439],[7.521,1.44],[7.52,-3.04],[14,-7.92],[8.241,-6],[20.24,-11.281],[31.601,-6.801],[55.798,29.467]],"o":[[-15.6,5.681],[27.292,20.649],[55.601,5.28],[9.759,-10.64],[10.48,-8.241],[12.96,-9.44],[6.719,-5.601],[10.479,-9.761],[-7.519,-1.439],[-7.52,3.04],[-12,6.72],[-8.24,6],[-10.96,6.08],[-39.2,8.399],[-71.373,-37.692]],"v":[[-197.243,-60.985],[-157.91,16.705],[34.427,96.651],[129.743,70.857],[157.182,42.298],[196.222,28.057],[218.783,-2.742],[242.783,-12.502],[244.302,-52.263],[228.542,-28.983],[197.022,-19.943],[180.542,6.298],[137.022,15.338],[85.182,57.418],[-84.433,11.884]],"c":true}]},{"i":{"x":0.667,"y":1},"o":{"x":0.333,"y":0},"t":12,"s":[{"i":[[26.64,-9.76],[-21.04,-24.8],[-81.92,-7.68],[-13.121,14.32],[-7.2,5.599],[-18,13.12],[-6.801,5.679],[-5.841,5.439],[7.521,1.44],[7.52,-3.04],[14,-7.92],[8.241,-6],[20.24,-11.281],[31.601,-6.801],[28.16,20.401]],"o":[[-15.6,5.681],[22.16,26.08],[55.601,5.28],[9.759,-10.64],[10.48,-8.241],[12.96,-9.44],[6.719,-5.601],[10.479,-9.761],[-7.519,-1.439],[-7.52,3.04],[-12,6.72],[-8.24,6],[-10.96,6.08],[-39.2,8.399],[-65.36,-47.359]],"v":[[-192.48,-86.72],[-166.56,-1.119],[-8.88,91.2],[84.561,66.4],[112,37.841],[151.04,23.6],[173.601,-7.199],[197.601,-16.959],[199.12,-56.72],[183.36,-33.44],[151.84,-24.4],[135.36,1.841],[91.84,10.881],[40,52.961],[-86.16,12.4]],"c":true}]},{"t":18,"s":[{"i":[[26.64,-9.76],[-21.04,-24.8],[-81.92,-7.68],[-13.121,14.32],[-7.2,5.599],[-18,13.12],[-6.801,5.679],[-5.841,5.439],[7.521,1.44],[7.52,-3.04],[14,-7.92],[8.241,-6],[20.24,-11.281],[31.601,-6.801],[28.16,20.401]],"o":[[-15.6,5.681],[22.16,26.08],[55.601,5.28],[9.759,-10.64],[10.48,-8.241],[12.96,-9.44],[6.719,-5.601],[10.479,-9.761],[-7.519,-1.439],[-7.52,3.04],[-12,6.72],[-8.24,6],[-10.96,6.08],[-39.2,8.399],[-65.36,-47.359]],"v":[[-192.48,-86.72],[-166.56,-1.119],[-8.88,91.2],[84.561,66.4],[112,37.841],[151.04,23.6],[173.601,-7.199],[197.601,-16.959],[199.12,-56.72],[183.36,-33.44],[151.84,-24.4],[135.36,1.841],[91.84,10.881],[40,52.961],[-86.16,12.4]],"c":true}],"h":1},{"i":{"x":0.667,"y":1},"o":{"x":0.333,"y":0},"t":36,"s":[{"i":[[26.64,-9.76],[-21.04,-24.8],[-81.92,-7.68],[-13.121,14.32],[-7.2,5.599],[-18,13.12],[-6.801,5.679],[-5.841,5.439],[7.521,1.44],[7.52,-3.04],[14,-7.92],[8.241,-6],[20.24,-11.281],[31.601,-6.801],[28.16,20.401]],"o":[[-15.6,5.681],[22.16,26.08],[55.601,5.28],[9.759,-10.64],[10.48,-8.241],[12.96,-9.44],[6.719,-5.601],[10.479,-9.761],[-7.519,-1.439],[-7.52,3.04],[-12,6.72],[-8.24,6],[-10.96,6.08],[-39.2,8.399],[-65.36,-47.359]],"v":[[-192.48,-86.72],[-166.56,-1.119],[-8.88,91.2],[84.561,66.4],[112,37.841],[151.04,23.6],[173.601,-7.199],[197.601,-16.959],[199.12,-56.72],[183.36,-33.44],[151.84,-24.4],[135.36,1.841],[91.84,10.881],[40,52.961],[-86.16,12.4]],"c":true}]},{"i":{"x":0.667,"y":1},"o":{"x":0.333,"y":0},"t":40,"s":[{"i":[[26.64,-9.76],[-21.04,-24.8],[-81.92,-7.68],[-13.121,14.32],[-7.2,5.599],[-18,13.12],[-6.801,5.679],[-5.841,5.439],[7.521,1.44],[7.52,-3.04],[14,-7.92],[8.241,-6],[20.24,-11.281],[31.601,-6.801],[28.16,20.401]],"o":[[-15.6,5.681],[22.16,26.08],[55.601,5.28],[9.759,-10.64],[10.48,-8.241],[12.96,-9.44],[6.719,-5.601],[10.479,-9.761],[-7.519,-1.439],[-7.52,3.04],[-12,6.72],[-8.24,6],[-10.96,6.08],[-39.2,8.399],[-65.36,-47.359]],"v":[[-192.48,-78.72],[-166.56,6.881],[-8.88,91.2],[84.561,66.4],[112,37.841],[151.04,23.6],[173.601,-7.199],[197.601,-16.959],[199.12,-56.72],[183.36,-33.44],[151.84,-24.4],[135.36,1.841],[91.84,10.881],[40,52.961],[-86.16,20.4]],"c":true}]},{"i":{"x":0.667,"y":1},"o":{"x":0.333,"y":0},"t":48,"s":[{"i":[[27.202,-8.065],[-19.438,-26.074],[-81.274,-12.818],[-13.995,13.466],[-7.538,5.136],[-18.79,11.962],[-7.144,5.241],[-6.17,5.062],[7.415,1.91],[7.696,-2.561],[14.471,-7.024],[8.601,-5.47],[20.91,-9.985],[31.965,-4.799],[26.821,22.131]],"o":[[-15.926,4.687],[20.476,27.422],[55.158,8.767],[10.41,-10.005],[10.978,-7.564],[13.528,-8.606],[7.059,-5.166],[11.073,-9.081],[-7.415,-1.91],[-7.696,2.561],[-12.399,5.952],[-8.601,5.47],[-11.321,5.378],[-39.651,5.917],[-62.251,-51.378]],"v":[[-183.293,-101.644],[-162.809,-14.583],[-11.249,87.474],[83.566,68.601],[112.749,41.824],[152.607,30.068],[177.06,0.748],[201.626,-7.483],[205.536,-45.94],[188.451,-24.826],[156.425,-17.787],[138.327,7.365],[94.324,13.649],[39.94,52.385],[-83.419,3.968]],"c":true}]},{"i":{"x":0.667,"y":1},"o":{"x":0.167,"y":0},"t":54,"s":[{"i":[[27.202,-8.065],[-19.438,-26.074],[-81.274,-12.818],[-13.995,13.466],[-7.538,5.136],[-18.79,11.962],[-7.144,5.241],[-6.17,5.062],[7.415,1.91],[7.696,-2.561],[14.471,-7.024],[8.601,-5.47],[20.91,-9.985],[31.965,-4.799],[26.821,22.131]],"o":[[-15.926,4.687],[20.476,27.422],[55.158,8.767],[10.41,-10.005],[10.978,-7.564],[13.528,-8.606],[7.059,-5.166],[11.073,-9.081],[-7.415,-1.91],[-7.696,2.561],[-12.399,5.952],[-8.601,5.47],[-11.321,5.378],[-39.651,5.917],[-62.251,-51.378]],"v":[[-183.293,-101.644],[-162.809,-14.583],[-11.249,87.474],[83.566,68.601],[112.749,41.824],[152.607,30.068],[177.06,0.748],[201.626,-7.483],[205.645,-47.068],[188.451,-24.826],[156.425,-17.787],[138.327,7.365],[94.324,13.649],[39.94,52.385],[-83.419,3.968]],"c":true}]},{"i":{"x":0.833,"y":1},"o":{"x":0.333,"y":0},"t":84,"s":[{"i":[[27.202,-8.065],[-19.438,-26.074],[-81.274,-12.818],[-13.995,13.466],[-7.538,5.136],[-18.79,11.962],[-7.144,5.241],[-6.17,5.062],[7.415,1.91],[7.696,-2.561],[14.471,-7.024],[8.601,-5.47],[20.91,-9.985],[31.965,-4.799],[26.821,22.131]],"o":[[-15.926,4.687],[20.476,27.422],[55.158,8.767],[10.41,-10.005],[10.978,-7.564],[13.528,-8.606],[7.059,-5.166],[11.073,-9.081],[-7.415,-1.91],[-7.696,2.561],[-12.399,5.952],[-8.601,5.47],[-11.321,5.378],[-39.651,5.917],[-62.251,-51.378]],"v":[[-183.293,-101.644],[-162.809,-14.583],[-11.249,87.474],[83.566,68.601],[112.749,41.824],[152.607,30.068],[177.06,0.748],[201.626,-7.483],[205.645,-47.068],[188.451,-24.826],[156.425,-17.787],[138.327,7.365],[94.324,13.649],[39.94,52.385],[-83.419,3.968]],"c":true}]},{"i":{"x":0.667,"y":1},"o":{"x":0.333,"y":0},"t":98,"s":[{"i":[[26.64,-7.724],[-31.14,-18.645],[-81.914,-6.156],[-13.127,11.326],[-7.2,4.431],[-18.003,10.378],[-6.805,4.489],[-5.84,4.305],[7.521,1.139],[7.52,-2.406],[14,-6.268],[8.241,-4.749],[20.24,-8.928],[31.605,-5.359],[55.798,23.32]],"o":[[-15.6,4.496],[27.292,16.341],[55.601,4.179],[9.759,-8.42],[10.48,-6.522],[12.96,-7.471],[6.719,-4.433],[10.479,-7.725],[-7.519,-1.139],[-7.52,2.406],[-12,5.318],[-8.24,4.748],[-10.96,4.812],[-39.2,6.647],[-71.373,-29.829]],"v":[[-197.243,-79.75],[-157.91,-18.268],[34.427,45.001],[129.743,24.588],[157.182,1.987],[196.222,-9.283],[218.783,-33.657],[242.783,-41.381],[247.129,-82.439],[231.369,-64.016],[199.849,-56.862],[183.369,-36.095],[139.849,-28.941],[88.009,4.361],[-84.433,-22.082]],"c":true}]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.333,"y":0},"t":108,"s":[{"i":[[27.202,-8.065],[-19.438,-26.074],[-81.274,-12.818],[-13.995,13.466],[-7.538,5.136],[-18.79,11.962],[-7.144,5.241],[-6.17,5.062],[7.415,1.91],[7.696,-2.561],[14.471,-7.024],[8.601,-5.47],[20.91,-9.985],[31.965,-4.799],[26.821,22.131]],"o":[[-15.926,4.687],[20.476,27.422],[55.158,8.767],[10.41,-10.005],[10.978,-7.564],[13.528,-8.606],[7.059,-5.166],[11.073,-9.081],[-7.415,-1.91],[-7.696,2.561],[-12.399,5.952],[-8.601,5.47],[-11.321,5.378],[-39.651,5.917],[-62.251,-51.378]],"v":[[-183.293,-101.644],[-162.809,-14.583],[-11.249,87.474],[83.566,68.601],[112.749,41.824],[152.607,30.068],[177.06,0.748],[201.626,-7.483],[205.645,-47.068],[188.451,-24.826],[156.425,-17.787],[138.327,7.365],[94.324,13.649],[39.94,52.385],[-83.419,3.968]],"c":true}]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":118,"s":[{"i":[[20.432,-7.089],[-14.983,-19.696],[-60.504,-9.789],[-11.691,11.238],[-7.166,5.079],[-16.452,10.989],[-7.639,6.401],[-9.446,11.228],[12.877,-5.353],[17.458,-25.587],[14.92,-9.906],[8.196,-5.967],[17.328,-8.935],[24.864,-5.406],[21.153,16.682]],"o":[[-12.317,4.865],[15.491,20.471],[42.37,7.174],[9.57,-9.185],[10.591,-7.582],[13.215,-9.037],[7.647,-6.421],[27.962,-36.933],[-9.483,2.286],[-9.391,9.427],[-11.733,7.287],[-8.196,5.967],[-11.456,6.471],[-29.845,5.44],[-46.775,-37.95]],"v":[[-146.874,-29.785],[-129.004,38.251],[-14.138,114.827],[60.406,99.807],[85.669,74.983],[122.753,63.66],[146.127,34.386],[178.803,17.302],[155.797,-67.006],[162.419,-1.467],[125.74,14.976],[108.399,41.588],[69.139,48.685],[25.273,84.15],[-68.151,49.462]],"c":true}]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":132,"s":[{"i":[[2.13,-4.451],[-2.938,-2.452],[-4.355,-1.6],[-5.463,5.215],[-6.161,4.925],[-10.133,8.359],[-8.976,9.536],[-18.299,27.895],[27.642,-24.988],[43.846,-87.832],[16.134,-17.698],[7.102,-7.312],[7.646,-6.096],[5.667,-7.046],[5.83,1.95]],"o":[[-2.559,5.346],[2.015,1.681],[7.803,2.868],[7.299,-6.967],[9.546,-7.631],[12.368,-10.203],[9.238,-9.813],[73.616,-112.222],[-15.076,13.629],[-13.971,27.987],[-9.934,10.898],[-7.102,7.312],[-11.822,9.426],[-3.339,4.151],[-4.941,-1.653]],"v":[[-48.423,164.469],[-37.621,181.073],[-21.947,188.769],[-2.202,184.166],[12.467,164.622],[42.05,154.469],[62.509,125.316],[117.107,84.302],[-19.945,-224.161],[92.048,61.678],[42.791,103.543],[27.495,134.104],[1.058,143.397],[-14.375,170.021],[-26.877,172.444]],"c":true}]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":144,"s":[{"i":[[-3.749,-18.178],[-1.572,-3.442],[-4.763,-5.373],[-6.861,3.158],[0,0],[-14.871,2.815],[0,0],[-23.013,24.153],[8.077,-16.268],[13.596,-24.373],[0,0],[9.849,-2.627],[0,0],[6.784,-5.978],[1.556,2.08]],"o":[[1.197,5.805],[1.256,2.748],[5.514,6.221],[5.982,-2.753],[0,0],[15.753,-2.982],[0,0],[31.686,-33.256],[-6.947,13.993],[-15.239,27.318],[0,0],[-7.704,2.054],[0,0],[-2.601,2.292],[-3.129,-4.183]],"v":[[-10.383,62.348],[-9.882,74.723],[0.535,94.932],[22.829,102.048],[35.202,94.643],[69.597,111.25],[87.136,101.502],[136.77,108.572],[13.356,-173.628],[110.692,78.333],[69.127,74.438],[56.407,84.729],[19.512,69.706],[11.09,80.412],[2.888,79.023]],"c":true}]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":158,"s":[{"i":[[2.13,-4.451],[-2.938,-2.452],[-4.355,-1.6],[-5.463,5.215],[-6.161,4.925],[-10.133,8.359],[-8.976,9.536],[-17.314,28.517],[18.051,-9.58],[43.846,-87.832],[16.134,-17.698],[7.102,-7.312],[7.646,-6.096],[5.667,-7.046],[5.83,1.95]],"o":[[-2.559,5.346],[2.015,1.681],[7.803,2.868],[7.299,-6.967],[9.546,-7.631],[12.368,-10.203],[9.237,-9.813],[54.352,-89.521],[-17.951,9.527],[-13.971,27.987],[-9.934,10.898],[-7.102,7.312],[-11.822,9.426],[-3.339,4.151],[-4.941,-1.653]],"v":[[-48.423,164.469],[-37.621,181.074],[-21.947,188.769],[-2.202,184.166],[12.467,164.622],[42.05,154.469],[62.509,125.316],[117.107,84.302],[72.641,-94.79],[92.048,61.678],[42.791,103.543],[27.495,134.104],[1.058,143.397],[-14.375,170.021],[-26.877,172.444]],"c":true}]},{"t":180,"s":[{"i":[[1.953,-3.611],[-3.495,-1.1],[-4.75,-0.051],[-5.463,5.215],[-5.631,8.557],[-7.769,10.764],[-8.976,9.536],[-9.206,13.048],[27.641,-24.988],[43.846,-87.832],[16.134,-17.698],[7.102,-7.312],[5.561,-8.044],[3.578,-6.845],[5.237,-1.907]],"o":[[-2.345,4.338],[2.19,0.689],[7.521,0.081],[7.299,-6.967],[6.718,-10.209],[12.83,-17.775],[9.238,-9.813],[77.374,-109.665],[-15.076,13.629],[-13.971,27.987],[-9.934,10.898],[-7.102,7.312],[-8.823,12.763],[-2.194,4.198],[-4.839,1.762]],"v":[[-16.19,172.642],[-8.413,179.864],[5.605,182.036],[23.978,175.665],[33.195,153.9],[61.846,132.361],[76.156,90.867],[109.709,60.732],[-35.786,-203.629],[84.651,38.108],[50.896,74.619],[41.12,115.466],[18.232,130.694],[9,162.774],[-1.998,168.946]],"c":true}]}],"ix":2},"nm":"Path 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"fl","c":{"a":0,"k":[0.008000000785,0.416000007181,0.658999992819,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fill 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[208.33,133.734],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transform"}],"nm":"Group 1","np":2,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false},{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":1,"k":[{"i":{"x":0.667,"y":1},"o":{"x":0.333,"y":0},"t":4,"s":[{"i":[[0,0],[-129.723,36.024],[0,0],[0,0],[0,0],[-6.88,10.88],[23.792,14.101],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0],[0,0],[10.88,-17.279],[-23.792,-14.101],[0,0]],"v":[[-188.678,-13.672],[86.638,88.701],[137.666,45.035],[182.706,33.754],[189.427,1.115],[229.986,-11.286],[215.347,-49.605],[48.709,-133.882]],"c":false}]},{"i":{"x":0.667,"y":1},"o":{"x":0.333,"y":0},"t":12,"s":[{"i":[[0,0],[-96.614,34.171],[0,0],[0,0],[0,0],[-6.88,10.88],[19.119,6.8],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0],[0,0],[10.88,-17.279],[-19.12,-6.721],[0,0]],"v":[[-195.684,-48.775],[45.205,82.257],[92.484,40.578],[137.524,29.297],[144.245,-3.342],[184.804,-15.743],[170.165,-54.063],[-0.062,-116.427]],"c":false}]},{"t":18,"s":[{"i":[[0,0],[-96.614,34.171],[0,0],[0,0],[0,0],[-6.88,10.88],[19.119,6.8],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0],[0,0],[10.88,-17.279],[-19.12,-6.721],[0,0]],"v":[[-195.684,-48.775],[45.205,82.257],[92.484,40.578],[137.524,29.297],[144.245,-3.342],[184.804,-15.743],[170.165,-54.063],[-0.062,-116.427]],"c":false}],"h":1},{"i":{"x":0.667,"y":1},"o":{"x":0.333,"y":0},"t":36,"s":[{"i":[[0,0],[-96.614,34.171],[0,0],[0,0],[0,0],[-6.88,10.88],[19.119,6.8],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0],[0,0],[10.88,-17.279],[-19.12,-6.721],[0,0]],"v":[[-195.684,-48.775],[45.205,82.257],[92.484,40.578],[137.524,29.297],[144.245,-3.342],[184.804,-15.743],[170.165,-54.063],[-0.062,-116.427]],"c":false}]},{"i":{"x":0.667,"y":1},"o":{"x":0.333,"y":0},"t":40,"s":[{"i":[[0,0],[-96.614,34.171],[0,0],[0,0],[0,0],[-6.88,10.88],[19.119,6.8],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0],[0,0],[10.88,-17.279],[-19.12,-6.721],[0,0]],"v":[[-195.684,-40.774],[45.205,82.257],[92.484,40.578],[137.524,29.297],[144.245,-3.342],[184.804,-15.743],[170.165,-54.063],[-0.062,-108.427]],"c":false}]},{"i":{"x":0.667,"y":1},"o":{"x":0.333,"y":0},"t":48,"s":[{"i":[[0,0],[-150.861,39.401],[0,0],[0,0],[0,0],[-6.88,10.88],[16.712,7.302],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0],[0,0],[10.88,-17.279],[-16.712,-7.275],[0,0]],"v":[[-178.184,-43.275],[40.205,85.257],[91.984,45.578],[135.024,35.297],[154.745,8.158],[189.804,-8.743],[175.214,-42.501],[19.612,-116.479]],"c":false}]},{"i":{"x":0.667,"y":1},"o":{"x":0.167,"y":0},"t":54,"s":[{"i":[[0,0],[-150.861,39.401],[0,0],[0,0],[0,0],[-6.88,10.88],[19.119,6.8],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0],[0,0],[10.88,-17.279],[-19.12,-6.721],[0,0]],"v":[[-178.184,-43.275],[40.205,85.257],[91.984,45.578],[135.024,35.297],[154.745,8.158],[189.804,-8.743],[175.165,-47.062],[4.938,-109.427]],"c":false}]},{"i":{"x":0.833,"y":1},"o":{"x":0.333,"y":0},"t":84,"s":[{"i":[[0,0],[-150.861,39.401],[0,0],[0,0],[0,0],[-6.88,10.88],[19.119,6.8],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0],[0,0],[10.88,-17.279],[-19.12,-6.721],[0,0]],"v":[[-178.184,-43.275],[40.205,85.257],[91.984,45.578],[135.024,35.297],[154.745,8.158],[189.804,-8.743],[175.165,-47.062],[4.938,-109.427]],"c":false}]},{"i":{"x":0.667,"y":1},"o":{"x":0.333,"y":0},"t":98,"s":[{"i":[[0,0],[-129.723,28.509],[0,0],[0,0],[0,0],[-6.862,8.625],[23.792,11.159],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0],[0,0],[10.88,-13.674],[-23.792,-11.159],[0,0]],"v":[[-188.678,-38.749],[86.638,42.268],[137.666,7.711],[182.706,-1.217],[189.427,-27.047],[229.986,-36.861],[218.174,-76.778],[48.709,-133.882]],"c":false}]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.333,"y":0},"t":108,"s":[{"i":[[0,0],[-150.861,39.401],[0,0],[0,0],[0,0],[-6.88,10.88],[19.119,6.8],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0],[0,0],[10.88,-17.279],[-177.803,6.967],[0,0]],"v":[[-178.184,-43.275],[40.205,85.256],[91.984,45.578],[135.024,35.297],[154.745,8.157],[189.804,-8.743],[175.165,-47.062],[-113.154,-150.602]],"c":false}]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":118,"s":[{"i":[[0,0],[-139.76,26.73],[0,0],[0,0],[0,0],[-6.143,11.232],[22.258,21.635],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0],[0,0],[9.72,-17.832],[-67.419,-136.339],[0,0]],"v":[[-180.321,-48.298],[23.281,115.323],[65.94,78.795],[104.721,69.359],[123.155,40.984],[164.467,18.598],[150.445,-44.734],[-85.377,-158.763]],"c":false}]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":132,"s":[{"i":[[0,0],[-109.75,-7.521],[0,0],[0,0],[0,0],[-4.152,12.185],[30.745,61.738],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0],[0,0],[6.586,-19.328],[-23.18,-46.547],[0,0]],"v":[[-186.097,-61.877],[-22.47,196.601],[-4.465,168.591],[22.806,161.438],[37.759,129.724],[95.975,92.509],[83.62,-38.44],[-10.289,-180.822]],"c":false}]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":144,"s":[{"i":[[0,0],[-30.454,1.62],[0,0],[0,0],[0,0],[-4.152,12.185],[29.033,62.561],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0],[0,0],[6.586,-19.328],[-27.503,-59.264],[0,0]],"v":[[-97.557,-128.716],[1.239,110.396],[13.988,94.899],[53.746,117.674],[65.434,104.498],[115.638,116.779],[85.63,16.098],[-10.289,-180.822]],"c":false}]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":158,"s":[{"i":[[0,0],[-109.75,-7.521],[0,0],[0,0],[0,0],[-4.152,12.185],[30.745,61.738],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0],[0,0],[6.586,-19.328],[-23.18,-46.547],[0,0]],"v":[[-186.097,-61.877],[-22.47,196.601],[-4.465,168.591],[22.806,161.438],[37.759,129.724],[95.975,92.509],[83.62,-38.44],[-10.289,-180.822]],"c":false}]},{"t":180,"s":[{"i":[[-84.283,-73.213],[-43.113,6.75],[0,0],[0,0],[0,0],[-4.152,12.184],[30.745,61.738],[0,0]],"o":[[92.32,80.195],[25.707,-4.025],[0,0],[0,0],[0,0],[6.586,-19.328],[-23.18,-46.547],[0,0]],"v":[[-167.144,-47.62],[-13.299,195.982],[12.63,155.334],[38.173,140.747],[45.864,100.801],[88.577,68.939],[83.62,-38.44],[-20.749,-163.761]],"c":false}]}],"ix":2},"nm":"Path 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"fl","c":{"a":0,"k":[0.211999990426,0.705999995213,0.882000014361,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fill 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[220.726,116.677],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transform"}],"nm":"Group 2","np":2,"cix":2,"bm":0,"ix":2,"mn":"ADBE Vector Group","hd":false}],"ip":0,"op":144,"st":0,"bm":0},{"ddd":0,"ind":10,"ty":4,"nm":"wing A 3","parent":13,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":1,"k":[{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.167],"y":[0.167]},"t":168,"s":[-38.829]},{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.167],"y":[0.167]},"t":180,"s":[-63.223]},{"i":{"x":[0.667],"y":[1]},"o":{"x":[0.167],"y":[0.167]},"t":192,"s":[11.566]},{"i":{"x":[0.667],"y":[1]},"o":{"x":[0.333],"y":[0]},"t":200,"s":[9.674]},{"i":{"x":[0.23],"y":[1]},"o":{"x":[0.333],"y":[0]},"t":220,"s":[0]},{"i":{"x":[0.23],"y":[1]},"o":{"x":[0.77],"y":[0]},"t":228,"s":[4.688]},{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.77],"y":[0]},"t":232,"s":[4.688]},{"t":240,"s":[-17.068]}],"ix":10},"p":{"a":1,"k":[{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":168,"s":[659.678,343.265,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":180,"s":[671.775,311.622,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.667,"y":1},"o":{"x":0.167,"y":0.167},"t":192,"s":[417.53,418.913,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.667,"y":1},"o":{"x":0.333,"y":0},"t":200,"s":[352.53,453.913,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.23,"y":1},"o":{"x":0.333,"y":0},"t":220,"s":[390.53,437.913,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.23,"y":0.23},"o":{"x":0.77,"y":0.77},"t":228,"s":[396.53,425.752,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.77,"y":0},"t":232,"s":[396.53,425.752,0],"to":[0,0,0],"ti":[0,0,0]},{"t":240,"s":[390.53,427.913,0]}],"ix":2,"l":2},"a":{"a":0,"k":[113.33,32.677,0],"ix":1,"l":2},"s":{"a":0,"k":[100,100,100],"ix":6,"l":2}},"ao":0,"shapes":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":1,"k":[{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":168,"s":[{"i":[[0,0],[0,0],[-75.152,-20.44],[-13.995,13.466],[-7.538,5.136],[-18.79,11.962],[-7.144,5.241],[-6.17,5.062],[7.415,1.91],[7.696,-2.561],[14.471,-7.024],[8.601,-5.47],[20.91,-9.985],[31.965,-4.799],[29.179,18.914]],"o":[[0,0],[0,0],[53.892,14.657],[10.41,-10.005],[10.978,-7.564],[13.528,-8.606],[7.059,-5.166],[11.073,-9.081],[-7.415,-1.91],[-7.696,2.561],[-12.399,5.952],[-8.601,5.47],[-11.321,5.378],[-39.651,5.917],[-49.164,-31.869]],"v":[[-121.617,-31.144],[-143.932,-7.733],[-3.335,78.439],[93.536,63.789],[118.263,38.561],[154.882,26.444],[180.489,-3.712],[202.581,-13.453],[201.096,-53.778],[189.418,-28.22],[156.042,-20.501],[138.327,7.365],[99.241,14.718],[45.498,47.872],[-64.471,13.122]],"c":true}]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":180,"s":[{"i":[[0,0],[0,0],[-75.152,-20.44],[-24.935,13.297],[-7.538,5.136],[-18.79,11.962],[-7.144,5.241],[-6.17,5.062],[7.415,1.91],[7.696,-2.561],[14.471,-7.024],[8.601,-5.47],[20.91,-9.985],[31.965,-4.799],[36.417,18.37]],"o":[[0,0],[0,0],[53.892,14.657],[14.628,-7.8],[10.978,-7.564],[13.528,-8.606],[7.059,-5.166],[11.073,-9.081],[-7.415,-1.91],[-7.696,2.561],[-12.399,5.952],[-8.601,5.47],[-11.321,5.378],[-39.651,5.917],[-52.31,-26.387]],"v":[[-141.349,-45.829],[-175.319,-29.978],[-27.99,62.878],[88.712,59.223],[122.143,29.602],[158.985,17.372],[179.58,-7.734],[202.013,-15.687],[200.881,-51.429],[188.851,-30.454],[158.491,-23.417],[142.43,-1.707],[103.121,5.759],[49.605,39.919],[-72.785,2.195]],"c":true}]},{"i":{"x":0.667,"y":1},"o":{"x":0.167,"y":0.167},"t":192,"s":[{"i":[[27.202,-8.065],[-19.438,-26.074],[-81.274,-12.818],[-13.995,13.466],[-7.538,5.136],[-18.79,11.962],[-7.144,5.241],[-6.17,5.062],[7.415,1.91],[7.696,-2.561],[14.471,-7.024],[8.601,-5.47],[20.91,-9.985],[31.965,-4.799],[26.821,22.131]],"o":[[-15.926,4.687],[20.476,27.422],[55.158,8.767],[10.41,-10.005],[10.978,-7.564],[13.528,-8.606],[7.059,-5.166],[11.073,-9.081],[-7.415,-1.91],[-7.696,2.561],[-12.399,5.952],[-8.601,5.47],[-11.321,5.378],[-39.651,5.917],[-62.251,-51.378]],"v":[[-183.293,-101.644],[-162.809,-14.583],[-11.249,87.474],[83.566,68.601],[112.749,41.824],[152.607,30.068],[177.06,0.748],[201.626,-7.483],[205.645,-47.068],[188.451,-24.826],[156.425,-17.787],[138.327,7.365],[94.324,13.649],[39.94,52.385],[-83.419,3.968]],"c":true}]},{"i":{"x":0.667,"y":1},"o":{"x":0.333,"y":0},"t":200,"s":[{"i":[[27.447,-8.983],[-18.727,-29.915],[-81.908,-8.887],[-13.129,16.355],[-7.2,6.397],[-18.005,14.984],[-6.807,6.483],[-5.84,6.215],[7.521,1.645],[7.52,-3.473],[14,-9.049],[8.241,-6.856],[20.24,-12.889],[31.609,-7.738],[26.202,25.49]],"o":[[-16.069,5.222],[19.704,31.476],[55.601,6.033],[9.759,-12.157],[10.48,-9.416],[12.96,-10.786],[6.719,-6.399],[10.479,-11.152],[-7.519,-1.644],[-7.52,3.473],[-12,7.678],[-8.24,6.855],[-10.96,6.947],[-39.2,9.596],[-60.82,-59.168]],"v":[[-164.956,-88.529],[-146.307,3.062],[-8.88,114.089],[84.561,93.754],[112,61.124],[151.04,44.853],[173.601,9.663],[197.601,-1.488],[199.12,-46.917],[183.36,-20.319],[151.84,-9.99],[135.36,19.992],[91.84,30.32],[40,78.399],[-68.041,32.867]],"c":true}]},{"i":{"x":0.23,"y":1},"o":{"x":0.333,"y":0},"t":220,"s":[{"i":[[26.64,-9.76],[-21.04,-24.8],[-81.92,-7.68],[-13.121,14.32],[-7.2,5.599],[-18,13.12],[-6.801,5.679],[-5.841,5.439],[7.521,1.44],[7.52,-3.04],[14,-7.92],[8.241,-6],[20.24,-11.281],[31.601,-6.801],[28.16,20.401]],"o":[[-15.6,5.681],[22.16,26.08],[55.601,5.28],[9.759,-10.64],[10.48,-8.241],[12.96,-9.44],[6.719,-5.601],[10.479,-9.761],[-7.519,-1.439],[-7.52,3.04],[-12,6.72],[-8.24,6],[-10.96,6.08],[-39.2,8.399],[-65.36,-47.359]],"v":[[-192.48,-86.72],[-166.56,-1.119],[-8.88,91.2],[84.561,66.4],[112,37.841],[151.04,23.6],[173.601,-7.199],[197.601,-16.959],[199.12,-56.72],[183.36,-33.44],[151.84,-24.4],[135.36,1.841],[91.84,10.881],[40,52.961],[-86.16,12.4]],"c":true}]},{"i":{"x":0.23,"y":1},"o":{"x":0.77,"y":0},"t":228,"s":[{"i":[[26.64,-9.76],[-22.886,-24.573],[-81.92,-7.68],[-13.121,14.32],[-7.2,5.599],[-18,13.12],[-6.801,5.679],[-5.841,5.439],[7.521,1.44],[7.52,-3.04],[14,-7.92],[8.241,-6],[20.24,-11.281],[31.601,-6.801],[33.212,22.058]],"o":[[-15.6,5.681],[23.098,25.087],[55.601,5.28],[9.759,-10.64],[10.48,-8.241],[12.96,-9.44],[6.719,-5.601],[10.479,-9.761],[-7.519,-1.439],[-7.52,3.04],[-12,6.72],[-8.24,6],[-10.96,6.08],[-39.2,8.399],[-66.459,-45.592]],"v":[[-183.057,-78.846],[-158.835,3.642],[-0.963,92.196],[92.82,67.215],[120.259,38.656],[159.299,24.415],[181.86,-6.384],[205.86,-16.144],[207.379,-55.905],[191.619,-32.625],[160.099,-23.585],[143.619,2.656],[100.099,11.696],[48.259,53.776],[-82.691,14.054]],"c":true}]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.77,"y":0},"t":232,"s":[{"i":[[26.64,-9.76],[-22.886,-24.573],[-81.92,-7.68],[-13.121,14.32],[-7.2,5.599],[-18,13.12],[-6.801,5.679],[-5.841,5.439],[7.521,1.44],[7.52,-3.04],[14,-7.92],[8.241,-6],[20.24,-11.281],[31.601,-6.801],[33.212,22.058]],"o":[[-15.6,5.681],[23.098,25.087],[55.601,5.28],[9.759,-10.64],[10.48,-8.241],[12.96,-9.44],[6.719,-5.601],[10.479,-9.761],[-7.519,-1.439],[-7.52,3.04],[-12,6.72],[-8.24,6],[-10.96,6.08],[-39.2,8.399],[-66.459,-45.592]],"v":[[-183.057,-78.846],[-158.835,3.642],[-0.963,92.196],[92.82,67.215],[120.259,38.656],[159.299,24.415],[181.86,-6.384],[205.86,-16.144],[207.379,-55.905],[191.619,-32.625],[160.099,-23.585],[143.619,2.656],[100.099,11.696],[48.259,53.776],[-82.691,14.054]],"c":true}]},{"t":240,"s":[{"i":[[26.64,-9.76],[-31.14,-23.56],[-81.92,-7.68],[-13.121,14.32],[-7.2,5.599],[-18,13.12],[-6.801,5.679],[-5.841,5.439],[7.521,1.44],[7.52,-3.04],[14,-7.92],[8.241,-6],[20.24,-11.281],[31.601,-6.801],[55.798,29.467]],"o":[[-15.6,5.681],[27.292,20.649],[55.601,5.28],[9.759,-10.64],[10.48,-8.241],[12.96,-9.44],[6.719,-5.601],[10.479,-9.761],[-7.519,-1.439],[-7.52,3.04],[-12,6.72],[-8.24,6],[-10.96,6.08],[-39.2,8.399],[-71.373,-37.692]],"v":[[-197.243,-60.985],[-157.91,16.705],[34.427,96.651],[129.743,70.857],[157.182,42.298],[196.222,28.057],[218.783,-2.742],[242.783,-12.502],[244.302,-52.263],[228.542,-28.983],[197.022,-19.943],[180.542,6.298],[137.022,15.338],[85.182,57.418],[-84.433,11.884]],"c":true}]}],"ix":2},"nm":"Path 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"fl","c":{"a":0,"k":[0.008000000785,0.416000007181,0.658999992819,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fill 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[208.33,133.734],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transform"}],"nm":"Group 1","np":2,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false},{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":1,"k":[{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":168,"s":[{"i":[[0,0],[-67.1,17.554],[0,0],[0,0],[0,0],[-6.88,10.88],[27.046,15.741],[72.895,62.581]],"o":[[0,0],[0,0],[0,0],[0,0],[0,0],[10.88,-17.279],[-27.046,-15.741],[-73.351,-62.973]],"v":[[-173.952,-35.375],[40.205,85.257],[91.984,45.578],[135.024,35.297],[154.745,8.158],[189.804,-8.744],[167.247,-49.585],[-57.004,-156.072]],"c":false}]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":180,"s":[{"i":[[0,0],[-67.1,17.554],[0,0],[0,0],[0,0],[-6.88,10.88],[16.252,8.645],[92.637,99.02]],"o":[[0,0],[0,0],[0,0],[0,0],[0,0],[10.88,-17.279],[-27.627,-14.695],[-66.046,-70.597]],"v":[[-173.952,-35.375],[31.891,74.33],[95.864,36.619],[139.127,26.225],[157.194,5.242],[189.804,-8.743],[174.305,-45.586],[-44.05,-160.369]],"c":false}]},{"i":{"x":0.667,"y":1},"o":{"x":0.167,"y":0.167},"t":192,"s":[{"i":[[0,0],[-150.861,39.401],[0,0],[0,0],[0,0],[-6.88,10.88],[19.119,6.8],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0],[0,0],[10.88,-17.279],[-19.12,-6.721],[0,0]],"v":[[-178.184,-43.275],[40.205,85.257],[91.984,45.578],[135.024,35.297],[154.745,8.157],[189.804,-8.743],[175.165,-47.062],[14.607,-116.878]],"c":false}]},{"i":{"x":0.667,"y":1},"o":{"x":0.333,"y":0},"t":200,"s":[{"i":[[0,0],[-96.614,39.042],[0,0],[0,0],[0,0],[-6.858,12.443],[19.119,7.769],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0],[0,0],[10.88,-19.742],[-19.12,-7.679],[0,0]],"v":[[-170.1,-46.946],[45.205,109.439],[92.484,61.819],[137.524,48.93],[144.245,11.638],[184.804,-2.531],[170.165,-46.313],[-0.062,-108.427]],"c":false}]},{"i":{"x":0.23,"y":1},"o":{"x":0.333,"y":0},"t":220,"s":[{"i":[[0,0],[-96.614,34.171],[0,0],[0,0],[0,0],[-6.88,10.88],[19.119,6.8],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0],[0,0],[10.88,-17.279],[-19.12,-6.721],[0,0]],"v":[[-195.684,-48.775],[45.205,82.257],[92.484,40.578],[137.524,29.297],[144.245,-3.342],[184.804,-15.743],[170.165,-54.063],[-0.062,-116.427]],"c":false}]},{"i":{"x":0.23,"y":1},"o":{"x":0.77,"y":0},"t":228,"s":[{"i":[[0,0],[-102.666,34.51],[0,0],[0,0],[0,0],[-6.88,10.88],[19.973,8.135],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0],[0,0],[10.88,-17.279],[-19.974,-8.07],[0,0]],"v":[[-194.403,-42.358],[52.779,83.435],[100.743,41.392],[145.783,30.111],[152.504,-2.528],[193.063,-14.929],[178.424,-53.248],[9.768,-120.697]],"c":false}]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.77,"y":0},"t":232,"s":[{"i":[[0,0],[-102.666,34.51],[0,0],[0,0],[0,0],[-6.88,10.88],[19.973,8.135],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0],[0,0],[10.88,-17.279],[-19.974,-8.07],[0,0]],"v":[[-194.403,-42.358],[52.779,83.435],[100.743,41.392],[145.783,30.111],[152.504,-2.528],[193.063,-14.929],[178.424,-53.248],[9.768,-120.697]],"c":false}]},{"t":240,"s":[{"i":[[0,0],[-129.723,36.024],[0,0],[0,0],[0,0],[-6.88,10.88],[23.792,14.101],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0],[0,0],[10.88,-17.279],[-23.792,-14.101],[0,0]],"v":[[-188.678,-13.672],[86.638,88.701],[137.666,45.035],[182.706,33.754],[189.427,1.115],[229.986,-11.286],[215.347,-49.605],[48.709,-133.882]],"c":false}]}],"ix":2},"nm":"Path 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"fl","c":{"a":0,"k":[0.211999990426,0.705999995213,0.882000014361,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fill 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[220.726,116.677],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transform"}],"nm":"Group 2","np":2,"cix":2,"bm":0,"ix":2,"mn":"ADBE Vector Group","hd":false}],"ip":168,"op":252,"st":0,"bm":0},{"ddd":0,"ind":11,"ty":4,"nm":"wing B 2","parent":13,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":1,"k":[{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.167],"y":[0.167]},"t":144,"s":[182.785]},{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.167],"y":[0.167]},"t":158,"s":[293.311]},{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.167],"y":[0.167]},"t":168,"s":[227.869]},{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.167],"y":[0.167]},"t":180,"s":[204.58]},{"i":{"x":[0.667],"y":[1]},"o":{"x":[0.167],"y":[0]},"t":200,"s":[360]},{"t":220,"s":[360]}],"ix":10},"p":{"a":1,"k":[{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":144,"s":[659.345,373.265,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":158,"s":[317.25,421.694,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":168,"s":[655.25,322.694,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":180,"s":[653.25,286.694,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.667,"y":0.667},"o":{"x":0.167,"y":0.167},"t":200,"s":[390.53,437.913,0],"to":[0,0,0],"ti":[0,0,0]},{"t":220,"s":[390.53,437.913,0]}],"ix":2,"l":2},"a":{"a":0,"k":[113.33,32.677,0],"ix":1,"l":2},"s":{"a":0,"k":[-100,100,100],"ix":6,"l":2}},"ao":0,"shapes":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":1,"k":[{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":144,"s":[{"i":[[-3.749,-18.178],[-1.572,-3.442],[-4.763,-5.373],[-6.861,3.158],[0,0],[-14.871,2.815],[0,0],[-23.013,24.153],[8.077,-16.268],[13.596,-24.373],[0,0],[9.849,-2.627],[0,0],[6.784,-5.978],[1.556,2.08]],"o":[[1.197,5.805],[1.256,2.748],[5.514,6.221],[5.982,-2.753],[0,0],[15.753,-2.982],[0,0],[31.686,-33.256],[-6.947,13.993],[-15.239,27.318],[0,0],[-7.704,2.054],[0,0],[-2.601,2.292],[-3.129,-4.183]],"v":[[-10.383,62.348],[-9.882,74.723],[0.535,94.932],[22.829,102.048],[35.202,94.643],[69.597,111.25],[87.136,101.502],[136.77,108.572],[7.571,-167.902],[110.692,78.333],[69.127,74.438],[56.407,84.729],[19.512,69.706],[11.09,80.412],[2.888,79.023]],"c":true}]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":158,"s":[{"i":[[2.13,-4.451],[-2.938,-2.452],[-4.355,-1.6],[-5.463,5.215],[-6.161,4.925],[-10.133,8.359],[-8.976,9.536],[-18.299,27.895],[27.641,-24.988],[43.846,-87.832],[16.134,-17.698],[7.102,-7.312],[7.646,-6.096],[5.667,-7.046],[5.83,1.95]],"o":[[-2.559,5.346],[2.015,1.681],[7.803,2.868],[7.299,-6.967],[9.546,-7.631],[12.368,-10.203],[9.238,-9.813],[73.616,-112.222],[-15.076,13.629],[-13.971,27.987],[-9.934,10.898],[-7.102,7.312],[-11.822,9.426],[-3.339,4.151],[-4.941,-1.653]],"v":[[-48.423,164.469],[-37.621,181.073],[-21.947,188.769],[-2.202,184.166],[12.467,164.622],[42.05,154.469],[62.509,125.316],[117.107,84.302],[-19.945,-224.161],[92.048,61.678],[42.791,103.543],[27.495,134.104],[1.058,143.397],[-14.375,170.021],[-26.877,172.444]],"c":true}]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":168,"s":[{"i":[[1.953,-3.611],[-3.495,-1.1],[-4.75,-0.051],[-5.463,5.215],[-5.631,8.557],[-7.769,10.764],[-8.976,9.536],[-7.77,11.484],[27.641,-24.988],[43.846,-69.795],[16.134,-17.698],[7.102,-7.312],[5.561,-8.044],[3.578,-6.845],[5.237,-1.907]],"o":[[-2.345,4.338],[2.19,0.689],[7.521,0.081],[7.299,-6.967],[6.718,-10.209],[12.83,-17.775],[9.238,-9.813],[67.558,-99.852],[-15.076,13.629],[-13.972,22.24],[-9.935,10.898],[-7.102,7.312],[-8.823,12.763],[-2.194,4.198],[-4.839,1.762]],"v":[[-13.105,178.62],[-5.329,185.842],[8.689,188.014],[27.063,181.643],[36.28,159.878],[63.072,133.36],[76.156,90.867],[100.812,64.323],[-43.367,-192.063],[74.362,41.542],[50.896,74.619],[42.346,116.464],[19.458,131.692],[12.085,168.752],[1.087,174.923]],"c":true}]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":180,"s":[{"i":[[1.953,-3.611],[-3.495,-1.1],[-4.75,-0.051],[-5.463,5.215],[-5.631,8.557],[-7.769,10.764],[-8.976,9.536],[-9.206,11.578],[27.641,-24.988],[43.846,-77.936],[16.134,-17.698],[7.102,-7.312],[5.561,-8.044],[3.578,-6.845],[5.237,-1.907]],"o":[[-2.345,4.338],[2.19,0.689],[7.521,0.081],[7.299,-6.967],[6.718,-10.209],[12.83,-17.775],[9.237,-9.813],[77.374,-97.31],[-15.076,13.629],[-13.971,24.834],[-9.935,10.898],[-7.102,7.312],[-8.823,12.763],[-2.194,4.198],[-4.839,1.762]],"v":[[-10.971,174.45],[-3.195,181.672],[10.823,183.844],[29.196,177.473],[38.414,155.708],[61.846,132.361],[76.156,90.867],[99.787,65.951],[-35.786,-203.629],[74.729,45.876],[50.896,74.619],[41.12,115.466],[23.45,132.502],[14.219,164.582],[3.22,170.753]],"c":true}]},{"i":{"x":0.667,"y":1},"o":{"x":0.167,"y":0.167},"t":200,"s":[{"i":[[26.64,-9.76],[-21.04,-24.8],[-81.92,-7.68],[-13.121,14.32],[-7.2,5.599],[-18,13.12],[-6.801,5.679],[-5.841,5.439],[7.521,1.44],[7.52,-3.04],[14,-7.92],[8.241,-6],[20.24,-11.281],[31.601,-6.801],[28.16,20.401]],"o":[[-15.6,5.681],[22.16,26.08],[55.601,5.28],[9.759,-10.64],[10.48,-8.241],[12.96,-9.44],[6.719,-5.601],[10.479,-9.761],[-7.519,-1.439],[-7.52,3.04],[-12,6.72],[-8.24,6],[-10.96,6.08],[-39.2,8.399],[-65.36,-47.359]],"v":[[-192.48,-86.72],[-166.56,-1.119],[-8.88,91.2],[84.561,66.4],[112,37.841],[151.04,23.6],[173.601,-7.199],[197.601,-16.959],[199.12,-56.72],[183.36,-33.44],[151.84,-24.4],[135.36,1.841],[91.84,10.881],[40,52.961],[-86.16,12.4]],"c":true}]},{"t":220,"s":[{"i":[[26.64,-9.76],[-21.04,-24.8],[-81.92,-7.68],[-13.121,14.32],[-7.2,5.599],[-18,13.12],[-6.801,5.679],[-5.841,5.439],[7.521,1.44],[7.52,-3.04],[14,-7.92],[8.241,-6],[20.24,-11.281],[31.601,-6.801],[28.16,20.401]],"o":[[-15.6,5.681],[22.16,26.08],[55.601,5.28],[9.759,-10.64],[10.48,-8.241],[12.96,-9.44],[6.719,-5.601],[10.479,-9.761],[-7.519,-1.439],[-7.52,3.04],[-12,6.72],[-8.24,6],[-10.96,6.08],[-39.2,8.399],[-65.36,-47.359]],"v":[[-192.48,-86.72],[-166.56,-1.119],[-8.88,91.2],[84.561,66.4],[112,37.841],[151.04,23.6],[173.601,-7.199],[197.601,-16.959],[199.12,-56.72],[183.36,-33.44],[151.84,-24.4],[135.36,1.841],[91.84,10.881],[40,52.961],[-86.16,12.4]],"c":true}]}],"ix":2},"nm":"Path 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"fl","c":{"a":0,"k":[0.008000000785,0.416000007181,0.658999992819,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fill 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[208.33,133.734],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transform"}],"nm":"Group 1","np":2,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false},{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":1,"k":[{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":144,"s":[{"i":[[0,0],[-30.454,1.62],[0,0],[0,0],[0,0],[-4.152,12.185],[29.033,62.561],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0],[0,0],[6.586,-19.328],[-27.503,-59.264],[0,0]],"v":[[-97.557,-128.716],[1.239,110.396],[13.988,94.899],[53.746,117.674],[65.434,104.498],[115.638,116.779],[85.63,16.098],[-13.917,-167.983]],"c":false}]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":158,"s":[{"i":[[0,0],[-109.75,-7.521],[0,0],[0,0],[0,0],[-4.152,12.185],[30.745,61.738],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0],[0,0],[6.586,-19.328],[-23.18,-46.547],[0,0]],"v":[[-186.097,-61.877],[-22.47,196.601],[-4.465,168.591],[22.806,161.438],[37.759,129.724],[95.975,92.509],[83.62,-38.44],[-10.289,-180.822]],"c":false}]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":168,"s":[{"i":[[-84.283,-73.213],[-43.113,6.75],[0,0],[0,0],[0,0],[-4.152,9.682],[30.745,61.738],[0,0]],"o":[[92.32,80.195],[25.707,-4.025],[0,0],[0,0],[0,0],[6.586,-15.359],[-23.18,-46.547],[0,0]],"v":[[-167.144,-47.62],[-10.214,201.96],[15.715,161.312],[39.399,141.745],[45.864,100.801],[78.289,69.545],[76.038,-26.874],[-28.33,-152.195]],"c":false}]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":180,"s":[{"i":[[-87.191,-69.725],[-43.113,6.75],[0,0],[0,0],[0,0],[-4.152,10.812],[30.745,54.783],[0,0]],"o":[[139.866,111.849],[25.707,-4.025],[0,0],[0,0],[0,0],[6.586,-17.15],[-23.18,-41.303],[0,0]],"v":[[-167.144,-47.62],[-8.08,197.79],[17.848,157.142],[38.173,140.747],[45.864,100.801],[78.656,75.155],[73.521,-24.595],[-20.749,-163.761]],"c":false}]},{"i":{"x":0.667,"y":1},"o":{"x":0.167,"y":0.167},"t":200,"s":[{"i":[[0,0],[-96.614,34.171],[0,0],[0,0],[0,0],[-6.88,10.88],[19.119,6.8],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0],[0,0],[10.88,-17.279],[-19.12,-6.721],[0,0]],"v":[[-195.684,-48.775],[45.205,82.257],[92.484,40.578],[137.524,29.297],[144.245,-3.342],[184.804,-15.743],[170.165,-54.063],[-0.062,-116.427]],"c":false}]},{"t":220,"s":[{"i":[[0,0],[-96.614,34.171],[0,0],[0,0],[0,0],[-6.88,10.88],[19.119,6.8],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0],[0,0],[10.88,-17.279],[-19.12,-6.721],[0,0]],"v":[[-195.684,-48.775],[45.205,82.257],[92.484,40.578],[137.524,29.297],[144.245,-3.342],[184.804,-15.743],[170.165,-54.063],[-0.062,-116.427]],"c":false}]}],"ix":2},"nm":"Path 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"fl","c":{"a":0,"k":[0.211999990426,0.705999995213,0.882000014361,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fill 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[220.726,116.677],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transform"}],"nm":"Group 2","np":2,"cix":2,"bm":0,"ix":2,"mn":"ADBE Vector Group","hd":false}],"ip":144,"op":168,"st":0,"bm":0},{"ddd":0,"ind":12,"ty":4,"nm":"feet front 2","parent":3,"sr":1,"ks":{"o":{"a":1,"k":[{"t":158,"s":[100],"h":1},{"t":186,"s":[0],"h":1}],"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[0.35,210.547,0],"ix":2,"l":2},"a":{"a":0,"k":[235,-21.123,0],"ix":1,"l":2},"s":{"a":0,"k":[100,100,100],"ix":6,"l":2}},"ao":0,"shapes":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":1,"k":[{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":158,"s":[{"i":[[0,0],[-24.039,9.787],[33.806,8.299],[-26.782,-10.929],[1.046,44.638],[0.137,11.318]],"o":[[0,0],[30.587,-12.452],[-33.806,-8.299],[48.264,19.695],[-0.518,-22.098],[-16.863,-1.182]],"v":[[-134.492,-91.841],[-103.922,-7.219],[-150.835,-65.682],[-160.464,-27.675],[-92.493,-33.715],[-95.337,-86.298]],"c":true}]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":164,"s":[{"i":[[-2.476,-38.818],[-25.527,4.694],[7.96,33.888],[-1.659,-28.879],[-1.125,54.057],[0.274,14.074]],"o":[[4.139,64.887],[28.697,-5.277],[-7.96,-33.888],[4.357,75.827],[0.46,-22.099],[-0.274,-14.073]],"v":[[-46.029,-108.457],[-8.985,-0.656],[-7.035,-95.403],[-45.27,-86.718],[4.767,-24.85],[-12.027,-124.082]],"c":true}]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":168,"s":[{"i":[[-3.145,-38.769],[-16.917,-19.684],[-26.366,22.729],[25.95,-12.78],[5.05,2.459],[-2.134,13.913]],"o":[[3.764,46.394],[16.917,19.684],[26.366,-22.729],[-25.95,12.78],[-7.426,-3.616],[2.134,-13.913]],"v":[[127.365,-136.653],[159.608,-22.734],[245.849,-49.227],[220.533,-81.463],[183.388,-62.853],[163.536,-146.239]],"c":true}]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":180,"s":[{"i":[[-10.336,-31.662],[-23.457,-11.111],[-14.854,31.481],[18.519,-22.222],[5.613,0.195],[14.137,29.068]],"o":[[15.542,47.611],[23.457,11.111],[14.854,-31.482],[-18.518,22.222],[-8.254,-0.286],[-6.156,-12.658]],"v":[[172.008,-176.591],[234.011,-54.103],[308.546,-122.606],[272.314,-141.773],[246.437,-106.424],[201.663,-198.298]],"c":true}]},{"t":186,"s":[{"i":[[0,0],[-25.527,4.694],[7.96,33.888],[-1.659,-28.879],[-1.125,54.057],[0,0]],"o":[[0,0],[28.697,-5.277],[-7.96,-33.888],[4.357,75.827],[0.46,-22.099],[0,0]],"v":[[68.471,-79.457],[98.515,-11.656],[100.465,-106.403],[62.23,-97.718],[112.267,-35.85],[102.473,-95.082]],"c":true}]}],"ix":2},"nm":"Path 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"fl","c":{"a":0,"k":[0.976000019148,0.490000017952,0.136999990426,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fill 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[185.85,107.81],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transform"}],"nm":"Group 1","np":2,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false},{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":1,"k":[{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":158,"s":[{"i":[[0,0],[25.94,-0.892],[10.614,9.288],[-16.398,-0.947],[0,0],[0,0]],"o":[[0,0],[-17.536,0.603],[-14.498,-12.687],[10.591,0.611],[0,0],[0,0]],"v":[[139.983,-52.883],[90.396,23.438],[41.746,-5.747],[48.769,-35.571],[84.674,-22.242],[97.166,-51.339]],"c":true}]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":164,"s":[{"i":[[4.351,-13.225],[22.34,-10.326],[12.769,22.294],[-20.933,-10.106],[-3.995,6.55],[0.126,8.445]],"o":[[-13.117,39.876],[-23.405,13.899],[-14.508,-24.059],[18.61,9.972],[3.995,-6.551],[-0.126,-8.445]],"v":[[-14.991,-80.734],[-64.835,9.941],[-127.809,-38.454],[-108.135,-66.954],[-75.625,-35.51],[-48.345,-101.925]],"c":true}]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":168,"s":[{"i":[[-1.864,-38.852],[14.633,-20.654],[24.251,19.264],[-15.86,-3.283],[-12.38,3.204],[1.921,13.945]],"o":[[2.719,56.673],[-20.557,29.016],[-20.041,-15.919],[28.326,5.864],[6.331,-1.638],[-3.008,-21.831]],"v":[[84.129,-108.256],[61.4,10.12],[-26.773,-9.033],[-19.777,-44.75],[35.15,-26.623],[49.792,-103.014]],"c":true}]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":180,"s":[{"i":[[17.771,-34.599],[19.94,-16.615],[15.427,30.375],[-20.652,-10.916],[-7.399,1.312],[-6.068,12.701]],"o":[[-20.25,39.426],[-27.319,22.764],[-9.795,-19.285],[21.863,11.556],[5.693,-1.01],[7.712,-16.144]],"v":[[84.61,-139.635],[19.179,-52.473],[-58.345,-106.924],[-34.988,-135.543],[2.759,-92.522],[53.398,-158.816]],"c":true}]},{"t":186,"s":[{"i":[[0,0],[22.34,-10.326],[12.769,22.294],[-20.933,-10.106],[-3.995,6.551],[0,0]],"o":[[0,0],[-23.405,13.899],[-14.508,-24.059],[18.61,9.972],[3.995,-6.551],[0,0]],"v":[[30.509,-47.734],[-9.335,2.941],[-92.309,-45.454],[-72.635,-73.954],[-20.125,-42.51],[-2.845,-68.925]],"c":true}]}],"ix":2},"nm":"Path 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"fl","c":{"a":0,"k":[0.976000019148,0.490000017952,0.136999990426,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fill 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[75.29,76.29],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transform"}],"nm":"Group 2","np":2,"cix":2,"bm":0,"ix":2,"mn":"ADBE Vector Group","hd":false}],"ip":158,"op":252,"st":0,"bm":0},{"ddd":0,"ind":13,"ty":4,"nm":"body ","parent":3,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":1,"k":[{"t":18,"s":[0],"h":1},{"i":{"x":[0.34],"y":[1]},"o":{"x":[0.333],"y":[0]},"t":84,"s":[0]},{"i":{"x":[0.667],"y":[1]},"o":{"x":[0.66],"y":[0]},"t":98,"s":[-11.811]},{"i":{"x":[0.833],"y":[1]},"o":{"x":[0.333],"y":[0]},"t":108,"s":[0]},{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.167],"y":[0.167]},"t":132,"s":[0]},{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.167],"y":[0.167]},"t":144,"s":[0]},{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.167],"y":[0.167]},"t":158,"s":[0]},{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.167],"y":[0.167]},"t":168,"s":[0]},{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.167],"y":[0.167]},"t":180,"s":[0]},{"i":{"x":[0.667],"y":[1]},"o":{"x":[0.167],"y":[0]},"t":200,"s":[0]},{"t":220,"s":[0]}],"ix":10},"p":{"a":1,"k":[{"t":18,"s":[13.04,-44.16,0],"h":1},{"i":{"x":0.34,"y":1},"o":{"x":0.333,"y":0},"t":84,"s":[13.04,-44.16,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.667,"y":1},"o":{"x":0.66,"y":0},"t":98,"s":[-16.96,41.84,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.333,"y":0.333},"t":108,"s":[-62.96,-44.16,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":132,"s":[-62.96,-44.16,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":144,"s":[-62.96,-44.16,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":158,"s":[-62.96,-44.16,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":168,"s":[-18.96,-44.16,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":180,"s":[-12.96,-44.16,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.667,"y":1},"o":{"x":0.167,"y":0.167},"t":200,"s":[13.04,-44.16,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.667,"y":1},"o":{"x":0.333,"y":0},"t":204,"s":[13.04,5.84,0],"to":[0,0,0],"ti":[0,0,0]},{"t":220,"s":[13.04,-44.16,0]}],"ix":2,"l":2},"a":{"a":0,"k":[454.81,330.41,0],"ix":1,"l":2},"s":{"a":0,"k":[100,100,100],"ix":6,"l":2}},"ao":0,"shapes":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":1,"k":[{"i":{"x":0.833,"y":0.833},"o":{"x":0.333,"y":0},"t":4,"s":[{"i":[[-11.529,72.912],[-17.533,19.457],[0.865,8.523],[78.715,-0.702],[7.675,-11.234],[41.483,-6.906],[58.486,-10.457],[118.041,-59.984],[-55.567,-161.933],[-110.162,38.2],[-131.76,19.2],[-32.208,16.459],[-38.904,53.488]],"o":[[0,0],[17.533,-19.457],[-2.229,-21.662],[-78.739,0.625],[-10.263,14.793],[-27.217,4.483],[-57.236,10.233],[-31.104,15.012],[29.497,85.929],[65.355,-22.645],[74.295,-10.826],[24.913,-12.73],[36.346,-49.971]],"v":[[235.97,27.8],[312.566,-131.813],[355.825,-192.248],[205.746,-241.487],[55.586,-216.457],[-4.074,-96.131],[-124.487,-85.339],[-379.771,9.098],[-512.743,272.987],[-291.26,381.168],[-96.076,310.793],[63.554,262.278],[182.864,181.672]],"c":true}]},{"i":{"x":0.667,"y":1},"o":{"x":0.167,"y":0.167},"t":8,"s":[{"i":[[-17.649,54.61],[-16.433,20.02],[1.255,8.378],[83.712,7.729],[7.07,-11.447],[41.582,-0.653],[33.109,9.505],[143.814,-41.726],[-35.961,-138.689],[-37.782,-17.549],[-50.418,-21.964],[-81.984,17.829],[-40.869,46.508]],"o":[[0,0],[16.433,-20.02],[-3.19,-21.297],[-77.536,-7.158],[-9.464,15.081],[-40.649,-1.438],[-33.001,-11.587],[-60.548,13.738],[19.591,77.207],[37.782,17.549],[50.418,21.964],[60.575,-12.155],[35.027,-40.539]],"v":[[209.284,71.299],[321.768,-104.099],[361.746,-165.771],[215.248,-223.569],[68.057,-203.998],[23.943,-75.626],[-82.445,-104.24],[-370.826,-147.587],[-511.643,82.665],[-408.822,200.611],[-251.458,280.196],[-8.564,297.499],[142.272,208.13]],"c":true}]},{"i":{"x":0.667,"y":1},"o":{"x":0.333,"y":0},"t":12,"s":[{"i":[[-23.77,36.309],[-23.252,12.055],[-2.173,8.286],[73.916,27.075],[11.134,-7.821],[41.68,5.6],[7.731,29.467],[169.586,-23.468],[-16.355,-115.445],[-3.047,-30.761],[-27.04,-58.56],[-131.76,19.2],[-42.834,39.528]],"o":[[0,0],[23.252,-12.055],[5.524,-21.064],[-73.937,-27.082],[-14.807,10.243],[-54.08,-7.36],[-8.766,-33.407],[-89.992,12.463],[9.686,68.486],[6.471,64.684],[28.72,62.32],[96.238,-11.579],[33.709,-31.107]],"v":[[182.599,114.799],[386.179,-4.392],[447.915,-45.773],[324.708,-140.608],[179.329,-165.938],[51.959,-55.121],[-40.404,-123.142],[-273.88,-304.271],[-422.544,-107.657],[-402.384,16.054],[-362.841,177.599],[-96.681,300.719],[101.68,234.588]],"c":true}]},{"t":18,"s":[{"i":[[-24.316,44.404],[-22.48,13.44],[-1.68,8.4],[75.44,22.48],[10.64,-8.48],[41.68,5.6],[10.16,28.72],[167.04,-37.52],[-25.92,-113.68],[-5.6,-30.4],[-27.04,-58.56],[-131.76,19.2],[-45.564,33.257]],"o":[[0,0],[22.48,-13.44],[4.24,-21.36],[-75.44,-22.56],[-14.16,11.12],[-54.08,-7.36],[-11.52,-32.56],[-88.64,19.92],[15.36,67.44],[11.84,63.92],[28.72,62.32],[76.026,-12.67],[43.278,-31.589]],"v":[[182.88,125.04],[391.2,-11.2],[450.32,-56.24],[321.36,-147.44],[170.48,-167.68],[52.24,-44.88],[-49.12,-131.6],[-296.88,-292.64],[-428.64,-84.32],[-398.24,37.28],[-362.56,187.84],[-96.4,310.96],[86.064,260.432]],"c":true}],"h":1},{"i":{"x":0.667,"y":1},"o":{"x":0.333,"y":0},"t":36,"s":[{"i":[[-24.316,44.404],[-22.48,13.44],[-1.68,8.4],[75.44,22.48],[10.64,-8.48],[41.68,5.6],[10.16,28.72],[167.04,-37.52],[-25.92,-113.68],[-5.6,-30.4],[-27.04,-58.56],[-131.76,19.2],[-45.564,33.257]],"o":[[0,0],[22.48,-13.44],[4.24,-21.36],[-75.44,-22.56],[-14.16,11.12],[-54.08,-7.36],[-11.52,-32.56],[-88.64,19.92],[15.36,67.44],[11.84,63.92],[28.72,62.32],[76.026,-12.67],[43.278,-31.589]],"v":[[182.88,125.04],[391.2,-11.2],[450.32,-56.24],[321.36,-147.44],[170.48,-167.68],[52.24,-44.88],[-49.12,-131.6],[-296.88,-292.64],[-428.64,-84.32],[-398.24,37.28],[-362.56,187.84],[-96.4,310.96],[86.064,260.432]],"c":true}]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.333,"y":0},"t":40,"s":[{"i":[[-24.316,44.404],[-22.48,13.44],[-1.68,8.4],[75.44,22.48],[10.64,-8.48],[41.68,5.6],[10.16,28.72],[167.04,-37.52],[-25.92,-113.68],[-5.6,-30.4],[-27.04,-58.56],[-131.76,19.2],[-45.564,33.257]],"o":[[0,0],[22.48,-13.44],[4.24,-21.36],[-75.44,-22.56],[-14.16,11.12],[-54.08,-7.36],[-11.52,-32.56],[-88.64,19.92],[15.36,67.44],[11.84,63.92],[28.72,62.32],[76.026,-12.67],[43.278,-31.589]],"v":[[190.88,133.04],[399.2,-3.2],[458.32,-48.24],[329.36,-139.44],[178.48,-159.68],[52.24,-40.88],[-49.12,-119.6],[-296.88,-280.64],[-428.64,-72.32],[-410.24,45.28],[-374.56,195.84],[-96.4,310.96],[86.064,260.432]],"c":true}]},{"i":{"x":0.667,"y":1},"o":{"x":0.167,"y":0.167},"t":44,"s":[{"i":[[-16.69,52.729],[-18.672,18.104],[0.299,8.5],[78.031,4.646],[8.356,-10.617],[35.654,5.53],[6.045,29.561],[141.539,-18.517],[-9.905,-115.059],[-1.343,-30.587],[-25.171,-59.352],[-132.233,15.037],[-48.297,30.736]],"o":[[0,0],[18.672,-18.104],[-0.76,-21.61],[-78.05,-4.647],[-11.157,13.969],[-53.795,-9.054],[-8.213,-54.545],[-99.187,9.73],[5.86,68.256],[2.887,64.322],[26.732,63.162],[82.719,-11.189],[45.374,-28.918]],"v":[[194.348,131.944],[374.156,-62.877],[421.056,-119.859],[275.662,-178.678],[125.222,-163.923],[61.942,-43.592],[-21.459,-176.261],[-236.894,-334.157],[-400.222,-141.7],[-393.003,-3.78],[-365.767,177.85],[-97.744,305.22],[94.882,260.155]],"c":true}]},{"i":{"x":0.667,"y":1},"o":{"x":0.333,"y":0},"t":48,"s":[{"i":[[-9.064,61.054],[-17.802,19.05],[0.719,8.496],[81.123,3.655],[7.842,-11.043],[29.627,5.46],[1.931,30.403],[116.039,0.486],[6.11,-116.437],[2.915,-30.774],[-23.302,-60.145],[-132.707,10.873],[-51.029,28.215]],"o":[[0,0],[17.802,-19.05],[-1.829,-21.601],[-78.304,-3.528],[-10.482,14.538],[-53.51,-10.748],[-4.906,-76.53],[-109.733,-0.46],[-3.641,69.071],[-6.066,64.724],[24.743,64.003],[89.412,-9.707],[47.47,-26.247]],"v":[[197.815,130.849],[376.846,-66.691],[425.909,-126.965],[282.341,-179.581],[131.173,-164.261],[71.644,-46.305],[6.202,-232.921],[-176.908,-387.673],[-371.804,-211.08],[-375.767,-52.841],[-356.975,159.86],[-99.087,299.479],[103.7,259.879]],"c":true}]},{"i":{"x":0.667,"y":1},"o":{"x":0.167,"y":0},"t":54,"s":[{"i":[[-9.064,61.054],[-21.546,14.891],[-1.124,8.492],[76.757,17.463],[10.059,-9.162],[41.245,8.211],[1.931,30.403],[116.039,0.486],[6.11,-116.437],[2.915,-30.774],[-23.302,-60.145],[-132.707,10.873],[-51.029,28.215]],"o":[[0,0],[21.546,-14.891],[2.824,-21.593],[-76.762,-17.543],[-13.397,12.028],[-53.51,-10.748],[-4.906,-76.53],[-109.733,-0.46],[-3.641,69.071],[-6.066,64.724],[24.743,64.003],[89.412,-9.707],[47.47,-26.247]],"v":[[191.336,131.497],[403.362,-18.269],[459.388,-67.105],[324.702,-149.615],[172.816,-159.875],[71.644,-46.305],[6.202,-219.961],[-176.908,-374.713],[-371.804,-198.12],[-375.767,-52.841],[-356.975,159.86],[-99.087,299.479],[103.7,259.879]],"c":true}]},{"i":{"x":0.667,"y":1},"o":{"x":0.167,"y":0},"t":60,"s":[{"i":[[-9.064,61.054],[-21.546,14.891],[-1.124,8.492],[76.757,17.463],[10.059,-9.162],[41.245,8.211],[1.931,30.403],[116.039,0.486],[6.11,-116.437],[2.915,-30.774],[-23.302,-60.145],[-132.707,10.873],[-51.029,28.215]],"o":[[0,0],[21.546,-14.891],[2.824,-21.593],[-76.762,-17.543],[-13.397,12.028],[-53.51,-10.748],[-4.906,-76.53],[-109.733,-0.46],[-3.641,69.071],[-6.066,64.724],[24.743,64.003],[89.412,-9.707],[47.47,-26.247]],"v":[[191.336,131.497],[399.362,-26.269],[455.388,-75.105],[320.702,-157.615],[168.816,-167.875],[71.644,-46.305],[6.202,-219.961],[-176.908,-374.713],[-371.804,-198.12],[-375.767,-52.841],[-356.975,159.86],[-99.087,299.479],[103.7,259.879]],"c":true}]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0},"t":64,"s":[{"i":[[-9.064,61.054],[-21.546,14.891],[-1.124,8.492],[76.757,17.463],[10.059,-9.162],[41.245,8.211],[1.931,30.403],[116.039,0.486],[6.11,-116.437],[2.915,-30.774],[-23.302,-60.145],[-132.707,10.873],[-51.029,28.215]],"o":[[0,0],[21.546,-14.891],[2.824,-21.593],[-76.762,-17.543],[-13.397,12.028],[-53.51,-10.748],[-4.906,-76.53],[-109.733,-0.46],[-3.641,69.071],[-6.066,64.724],[24.743,64.003],[89.412,-9.707],[47.47,-26.247]],"v":[[191.336,131.497],[399.362,-26.269],[455.388,-75.105],[320.702,-157.615],[168.816,-167.875],[71.644,-46.305],[6.202,-219.961],[-176.908,-374.713],[-371.804,-198.12],[-375.767,-52.841],[-356.975,159.86],[-99.087,299.479],[103.7,259.879]],"c":true}]},{"i":{"x":0.667,"y":1},"o":{"x":0.167,"y":0.167},"t":70,"s":[{"i":[[-9.064,61.054],[-21.546,14.891],[-1.124,8.492],[76.757,17.463],[10.059,-9.162],[41.245,8.211],[1.931,30.403],[116.039,0.486],[6.11,-116.437],[2.915,-30.774],[-23.302,-60.145],[-132.707,10.873],[-51.029,28.215]],"o":[[0,0],[21.546,-14.891],[2.824,-21.593],[-76.762,-17.543],[-13.397,12.028],[-53.51,-10.748],[-4.906,-76.53],[-109.733,-0.46],[-3.641,69.071],[-6.066,64.724],[24.743,64.003],[89.412,-9.707],[47.47,-26.247]],"v":[[191.336,131.497],[399.362,-26.269],[455.388,-75.105],[320.702,-157.615],[168.816,-167.875],[71.644,-46.305],[6.202,-211.961],[-176.908,-366.713],[-371.804,-190.12],[-375.767,-52.841],[-356.975,159.86],[-99.087,299.479],[103.7,259.879]],"c":true}]},{"i":{"x":0.667,"y":1},"o":{"x":0.167,"y":0},"t":76,"s":[{"i":[[-9.064,61.054],[-21.546,14.891],[-1.124,8.492],[76.757,17.463],[10.059,-9.162],[41.245,8.211],[1.931,30.403],[116.039,0.486],[6.11,-116.437],[2.915,-30.774],[-23.302,-60.145],[-132.707,10.873],[-51.029,28.215]],"o":[[0,0],[21.546,-14.891],[2.824,-21.593],[-76.762,-17.543],[-13.397,12.028],[-53.51,-10.748],[-4.906,-76.53],[-109.733,-0.46],[-3.641,69.071],[-6.066,64.724],[24.743,64.003],[89.412,-9.707],[47.47,-26.247]],"v":[[191.336,131.497],[399.362,-26.269],[455.388,-75.105],[320.702,-157.615],[168.816,-167.875],[71.644,-46.305],[6.202,-219.961],[-176.908,-374.713],[-371.804,-198.12],[-375.767,-52.841],[-356.975,159.86],[-99.087,299.479],[103.7,259.879]],"c":true}]},{"i":{"x":0.34,"y":1},"o":{"x":0.333,"y":0},"t":84,"s":[{"i":[[-9.064,61.054],[-21.546,14.891],[-1.124,8.492],[76.757,17.463],[10.059,-9.162],[41.245,8.211],[1.931,30.403],[116.039,0.486],[6.11,-116.437],[2.915,-30.774],[-23.302,-60.145],[-132.707,10.873],[-51.029,28.215]],"o":[[0,0],[21.546,-14.891],[2.824,-21.593],[-76.762,-17.543],[-13.397,12.028],[-53.51,-10.748],[-4.906,-76.53],[-109.733,-0.46],[-3.641,69.071],[-6.066,64.724],[24.743,64.003],[89.412,-9.707],[47.47,-26.247]],"v":[[191.336,131.497],[399.362,-26.269],[455.388,-75.105],[320.702,-157.615],[168.816,-167.875],[71.644,-46.305],[6.202,-219.961],[-176.908,-374.713],[-371.804,-198.12],[-375.767,-52.841],[-356.975,159.86],[-99.087,299.479],[103.7,259.879]],"c":true}]},{"i":{"x":0.667,"y":1},"o":{"x":0.66,"y":0},"t":98,"s":[{"i":[[-9.064,61.054],[-21.546,14.891],[-1.124,8.492],[76.757,17.463],[10.059,-9.162],[41.245,8.211],[9.165,45.542],[128.185,1.742],[-2.416,-116.573],[6.445,-42.614],[-46.84,-56.159],[-110.109,-16.422],[-51.03,28.215]],"o":[[0,0],[21.546,-14.891],[2.824,-21.593],[-76.762,-17.543],[-13.397,12.028],[-30.07,-6.136],[-16.604,-82.506],[-125.379,-1.704],[1.057,50.975],[-4.735,31.305],[40.889,49.024],[106.653,15.906],[47.47,-26.247]],"v":[[195.367,141.534],[359.301,-20.344],[415.327,-69.179],[280.641,-151.689],[128.871,-152.73],[56.374,-27.022],[23.798,-142.628],[-186.934,-288.199],[-368.021,-79.531],[-382.033,35.752],[-350.186,190.907],[-103.777,297.477],[93.324,280.185]],"c":true}]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.333,"y":0},"t":108,"s":[{"i":[[0,0],[-23.955,-10.591],[-6.092,6.023],[50.943,53.499],[45.24,1.06],[65.316,62.465],[8.876,29.142],[116.039,0.486],[6.11,-116.437],[-8.183,-29.809],[-41.404,-49.458],[-98.167,13.338],[-27.74,27.281]],"o":[[0,0],[47.809,21.138],[29.944,-29.604],[-54.3,-57.023],[-50.931,-1.194],[-46.193,-44.176],[-25.242,-82.879],[-109.733,-0.46],[-3.641,69.071],[22.154,80.705],[46.254,55.252],[76.183,-10.351],[30.744,-30.235]],"v":[[195.336,191.497],[305.151,231.022],[397.016,237.764],[336.017,134.661],[207.72,33.1],[69.644,-26.305],[-13.798,-206.961],[-200.908,-377.713],[-371.803,-193.12],[-336.194,29.455],[-246.654,212.915],[-30.873,280.822],[118.7,214.879]],"c":true}]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":118,"s":[{"i":[[-27.019,2.648],[-24.522,-8.453],[-6.165,5.945],[52.446,82.043],[42.228,-11.078],[68.614,44.273],[12.118,27.262],[115.144,0.475],[6.11,-116.437],[-11.757,-33.219],[-44.173,-46.532],[-98.408,10.08],[-27.186,23.966]],"o":[[27.019,-2.648],[41.935,16.152],[26.226,-25.548],[-52.446,-82.043],[-42.228,11.078],[-51.706,-31.109],[-35.503,-78.636],[-109.733,-0.452],[-3.641,69.071],[26.401,79.181],[54.337,55.713],[75.548,-7.812],[29.379,-26.122]],"v":[[205.941,194.808],[337.448,221.384],[429.975,222.248],[397.406,36.203],[279.188,-68.918],[100.911,-27.941],[-7.24,-194.308],[-198.671,-348.395],[-380.676,-164.806],[-342.983,43.729],[-242.642,219.473],[-22,286.223],[124.486,228.766]],"c":true}]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":132,"s":[{"i":[[-46.548,40.535],[-26.055,-2.673],[-6.362,5.737],[20.049,76.123],[25.806,-5.185],[77.527,-4.905],[20.884,22.179],[112.725,0.445],[6.11,-116.437],[-21.417,-42.438],[-51.66,-38.623],[-99.061,1.271],[-25.688,15.004]],"o":[[0,0],[26.055,2.673],[16.172,-14.583],[-30.157,-114.498],[-59.908,7.672],[-66.611,4.214],[-63.242,-67.165],[-109.733,-0.433],[-3.641,69.071],[37.882,75.062],[76.186,56.959],[73.833,-0.948],[25.688,-15.004]],"v":[[234.611,203.76],[424.755,195.331],[519.074,180.304],[490.26,20.087],[415.725,-144.94],[185.433,-32.364],[10.488,-160.104],[-192.622,-269.142],[-404.661,-88.263],[-361.337,82.313],[-231.797,237.201],[1.984,300.822],[140.129,266.307]],"c":true}]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":138,"s":[{"i":[[-22.434,45.786],[-23.652,43.328],[-4.344,36.468],[55.835,6.283],[14.526,-15.653],[0,0],[6.426,26.791],[112.725,0.445],[6.11,-116.437],[-8.66,-44.899],[-42.954,-39.538],[-99.017,-1.539],[-33.408,24.198]],"o":[[28.669,-58.511],[33.81,-61.936],[4.344,-36.468],[-77.491,-8.72],[-35.792,33.465],[0,0],[-21.823,-90.986],[-109.734,-0.433],[-3.641,69.071],[15.256,80.121],[57.971,51.959],[74.904,1.195],[33.408,-24.198]],"v":[[260.445,179.594],[323.535,63.909],[400.154,-59.372],[303.528,-111.735],[180.811,-128.078],[146.074,-106.279],[126.321,-144.854],[-74.289,-268.892],[-286.327,-88.013],[-288.837,80.646],[-202.63,239.701],[16.984,308.322],[172.629,272.974]],"c":true}]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":144,"s":[{"i":[[-9.984,62.066],[19.747,66.288],[3.429,7.85],[98.599,3.87],[3.245,-26.121],[0,0],[-2.528,37.097],[112.725,0.445],[16.954,-113.077],[4.098,-47.36],[-34.249,-40.453],[-98.973,-4.349],[-39.723,21.1]],"o":[[10.382,-64.542],[-7.478,-25.102],[-8.718,-19.955],[-133.261,-5.231],[-11.676,59.258],[0,0],[5.627,-82.578],[-109.734,-0.433],[-10.256,68.402],[-7.37,85.181],[39.757,46.959],[75.976,3.338],[44.831,-23.813]],"v":[[299.611,157.094],[271.546,-12.128],[237.465,-141.023],[69.361,-153.044],[-112.436,-122.882],[240.433,7.369],[239.155,-122.604],[44.044,-268.642],[-162.994,-112.763],[-216.337,78.98],[-173.464,242.201],[31.984,315.822],[216.129,277.973]],"c":true}]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":152,"s":[{"i":[[-22.434,45.786],[-23.652,43.328],[-4.344,36.468],[55.835,6.283],[14.526,-15.653],[0,0],[6.426,26.791],[112.725,0.445],[6.11,-116.437],[-8.66,-44.899],[-42.954,-39.538],[-99.017,-1.539],[-33.408,24.198]],"o":[[28.669,-58.511],[33.81,-61.936],[4.344,-36.468],[-77.491,-8.72],[-35.792,33.465],[0,0],[-21.823,-90.986],[-109.734,-0.433],[-3.641,69.071],[15.256,80.121],[57.971,51.959],[74.904,1.195],[33.408,-24.198]],"v":[[260.445,179.594],[323.535,63.909],[400.154,-59.372],[303.528,-111.735],[180.811,-128.078],[146.074,-106.279],[126.321,-144.854],[-74.289,-268.892],[-286.327,-88.013],[-288.837,80.646],[-202.63,239.701],[16.984,308.322],[172.629,272.974]],"c":true}]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":158,"s":[{"i":[[-46.548,40.535],[-26.055,-2.673],[-6.362,5.737],[20.049,76.123],[25.806,-5.185],[77.527,-4.905],[20.884,22.179],[112.725,0.445],[6.11,-116.437],[-21.417,-42.438],[-51.66,-38.623],[-99.061,1.271],[-25.688,15.004]],"o":[[0,0],[26.055,2.673],[16.172,-14.583],[-30.157,-114.498],[-59.908,7.672],[-66.611,4.214],[-63.242,-67.165],[-109.733,-0.433],[-3.641,69.071],[37.882,75.062],[76.186,56.959],[73.833,-0.948],[25.688,-15.004]],"v":[[234.611,203.76],[424.755,195.331],[519.074,180.304],[490.26,20.087],[415.725,-144.94],[185.433,-32.364],[10.488,-160.104],[-192.622,-269.142],[-404.661,-88.263],[-361.337,82.313],[-231.797,237.201],[1.984,300.822],[140.129,266.307]],"c":true}]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":164,"s":[{"i":[[-22.434,45.786],[-23.652,43.328],[-4.344,36.468],[55.835,6.283],[14.526,-15.653],[0,0],[6.426,26.791],[112.725,0.445],[6.11,-116.437],[-8.66,-44.899],[-42.954,-39.538],[-99.017,-1.539],[-33.408,24.198]],"o":[[28.669,-58.511],[33.81,-61.936],[4.344,-36.468],[-77.491,-8.72],[-35.792,33.465],[0,0],[-21.823,-90.986],[-109.734,-0.433],[-3.641,69.071],[15.256,80.121],[57.971,51.959],[74.904,1.195],[33.408,-24.198]],"v":[[260.445,179.594],[323.535,63.909],[400.154,-59.372],[303.528,-111.735],[180.811,-128.078],[146.074,-106.279],[126.321,-144.854],[-74.289,-268.892],[-286.327,-88.013],[-288.837,80.646],[-202.63,239.701],[16.984,308.322],[172.629,272.974]],"c":true}]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":168,"s":[{"i":[[-11.627,44.564],[2.341,66.76],[5.651,6.289],[90.279,3.87],[2.972,-26.121],[0,0],[10.599,35.626],[115.508,-6.198],[30.077,-95.077],[-1.356,-47.489],[-29.788,-41.623],[-90.674,-3.091],[-31.538,27.81]],"o":[[12.506,-47.934],[-1.797,-51.236],[-14.365,-15.987],[-122.016,-5.231],[-10.691,59.258],[0,0],[-23.593,-79.304],[-100.331,5.384],[-20.824,65.829],[1.919,67.181],[34.663,48.436],[82.551,2.814],[34.944,-30.813]],"v":[[220.454,139.617],[222.757,-0.604],[192,-136.984],[43.633,-152.52],[-122.825,-122.358],[200.269,7.893],[199.794,-120.224],[8.452,-269.118],[-163.117,-110.24],[-190.959,65.503],[-149.703,213.724],[15.409,291.346],[158.016,247.497]],"c":true}]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":180,"s":[{"i":[[-11.627,44.564],[2.341,66.76],[5.651,6.289],[90.279,3.87],[2.972,-26.121],[0,0],[10.599,35.626],[115.508,-6.198],[30.077,-95.077],[-1.356,-47.489],[-29.788,-41.623],[-90.674,-3.091],[-31.538,27.81]],"o":[[12.506,-47.934],[-1.797,-51.236],[-14.365,-15.987],[-122.016,-5.231],[-10.691,59.258],[0,0],[-23.593,-79.304],[-100.331,5.384],[-20.824,65.829],[1.919,67.181],[34.663,48.436],[82.551,2.814],[34.944,-30.813]],"v":[[236.454,139.617],[245.757,-0.604],[198,-136.984],[49.633,-152.52],[-116.825,-122.358],[223.269,7.893],[205.794,-120.224],[22.452,-269.118],[-157.117,-110.24],[-173.959,65.503],[-132.703,213.724],[29.409,291.346],[171.016,247.497]],"c":true}]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":186,"s":[{"i":[[-19.711,44.462],[-10.255,31.895],[0.981,7.634],[80.826,15.726],[18.223,-6.218],[0,0],[11.586,21.458],[140.781,-18.91],[-5.597,-106.928],[-4.06,-36.602],[-26.228,-53.556],[-116.83,10.653],[-40.473,31.28]],"o":[[4.539,-17.397],[12.7,-17.865],[-2.512,-19.41],[-92.344,-16.271],[-18.223,6.218],[0,0],[-15.474,-28.66],[-102.884,13.819],[2.227,66.855],[8.239,65.103],[30.151,61.1],[73.681,-6.86],[40.254,-31.307]],"v":[[213.938,129.052],[346.398,-11.174],[370.721,-85.372],[234.717,-149.111],[91.183,-162.058],[56.12,-146.554],[33.374,-179.298],[-170.821,-283.93],[-318.117,-93.554],[-305.226,47.696],[-268.248,197.77],[-37.673,304.014],[128.51,255.184]],"c":true}]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":190,"s":[{"i":[[-13.906,41.331],[-15.786,20.9],[1.599,8.416],[78.36,-7.504],[6.676,-11.856],[31.624,2.537],[2.94,30.322],[171.159,3.838],[2.237,-116.576],[1.891,-30.854],[-27.04,-58.56],[-131.583,20.374],[-29.354,24.568]],"o":[[62.21,-68.926],[15.785,-20.9],[-4.094,-21.389],[-78.39,7.43],[-8.946,15.625],[-19.478,-1.563],[-3.334,-34.376],[-90.828,-2.027],[-1.344,69.154],[-3.912,64.89],[28.72,62.32],[86.721,-13.428],[29.494,-24.685]],"v":[[212.372,106.33],[388.93,-140.666],[426.802,-204.615],[273.029,-240.696],[125.595,-202.779],[72.772,-89.377],[33.536,-136.633],[-166.117,-316.631],[-344.193,-146.2],[-350.109,-24.325],[-324.028,150.343],[-57.868,273.463],[147.299,205.383]],"c":true}]},{"i":{"x":0.667,"y":1},"o":{"x":0.167,"y":0.167},"t":200,"s":[{"i":[[-24.316,44.404],[-22.48,13.44],[-1.68,8.4],[75.44,22.48],[10.64,-8.48],[41.68,5.6],[10.16,28.72],[167.04,-37.52],[-25.92,-113.68],[-5.6,-30.4],[-27.04,-58.56],[-131.76,19.2],[-45.564,33.257]],"o":[[0,0],[22.48,-13.44],[4.24,-21.36],[-75.44,-22.56],[-14.16,11.12],[-54.08,-7.36],[-11.52,-32.56],[-88.64,19.92],[15.36,67.44],[11.84,63.92],[28.72,62.32],[76.026,-12.67],[43.278,-31.589]],"v":[[182.88,125.04],[391.2,-11.2],[450.32,-56.24],[321.36,-147.44],[170.48,-167.68],[52.24,-44.88],[-49.12,-131.6],[-296.88,-292.64],[-428.64,-84.32],[-398.24,37.28],[-362.56,187.84],[-96.4,310.96],[86.064,260.432]],"c":true}]},{"i":{"x":0.667,"y":1},"o":{"x":0.333,"y":0},"t":204,"s":[{"i":[[-24.316,44.404],[-22.48,13.44],[-1.68,8.4],[75.44,22.48],[10.64,-8.48],[41.68,5.6],[10.16,28.72],[167.04,-37.52],[-25.92,-113.68],[2.2,-34.12],[-29.48,-54.68],[-131.76,19.2],[-45.564,33.257]],"o":[[0,0],[22.48,-13.44],[4.24,-21.36],[-75.44,-22.56],[-14.16,11.12],[-54.08,-7.36],[-11.52,-32.56],[-88.64,19.92],[15.36,67.44],[-4.239,65.748],[39.995,74.182],[76.026,-12.67],[43.278,-31.589]],"v":[[190.88,133.04],[403.2,8.8],[462.32,-36.24],[333.36,-127.44],[182.48,-147.68],[52.24,-40.88],[-49.12,-119.6],[-296.88,-280.64],[-428.64,-72.32],[-406.24,57.28],[-373.56,218.84],[-96.4,310.96],[86.064,260.432]],"c":true}]},{"i":{"x":0.23,"y":1},"o":{"x":0.333,"y":0},"t":220,"s":[{"i":[[-24.316,44.404],[-22.48,13.44],[-1.68,8.4],[75.44,22.48],[10.64,-8.48],[41.68,5.6],[10.16,28.72],[167.04,-37.52],[-25.92,-113.68],[-5.6,-30.4],[-27.04,-58.56],[-131.76,19.2],[-45.564,33.257]],"o":[[0,0],[22.48,-13.44],[4.24,-21.36],[-75.44,-22.56],[-14.16,11.12],[-54.08,-7.36],[-11.52,-32.56],[-88.64,19.92],[15.36,67.44],[11.84,63.92],[28.72,62.32],[76.026,-12.67],[43.278,-31.589]],"v":[[182.88,125.04],[383.2,-19.2],[442.32,-64.24],[313.36,-155.44],[162.48,-175.68],[52.24,-44.88],[-49.12,-131.6],[-296.88,-292.64],[-428.64,-84.32],[-398.24,37.28],[-362.56,187.84],[-96.4,310.96],[86.064,260.432]],"c":true}]},{"i":{"x":0.23,"y":1},"o":{"x":0.77,"y":0},"t":228,"s":[{"i":[[-10.558,61.079],[-21.546,14.891],[-1.124,8.492],[76.757,17.463],[10.059,-9.162],[41.245,8.211],[1.931,30.403],[170.937,9.523],[6.11,-116.437],[2.915,-30.774],[-23.302,-60.145],[-132.707,10.873],[0,0]],"o":[[0,0],[21.546,-14.891],[2.824,-21.593],[-76.762,-17.543],[-13.397,12.028],[-53.51,-10.747],[-2.19,-34.468],[-90.711,-5.044],[-3.641,69.071],[-6.066,64.724],[24.743,64.003],[132.707,-10.873],[56.668,-34.995]],"v":[[191.336,132.702],[399.362,-25.064],[455.388,-73.899],[320.702,-156.409],[168.816,-166.669],[71.644,-45.1],[6.202,-118.756],[-188.162,-341.335],[-371.804,-176.915],[-375.767,-51.635],[-356.975,161.065],[-99.087,300.685],[87.607,275.179]],"c":true}]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.77,"y":0},"t":232,"s":[{"i":[[-10.558,61.079],[-21.546,14.891],[-1.124,8.492],[76.757,17.463],[10.059,-9.162],[41.245,8.211],[1.931,30.403],[170.937,9.523],[6.11,-116.437],[2.915,-30.774],[-23.302,-60.145],[-132.707,10.873],[0,0]],"o":[[0,0],[21.546,-14.891],[2.824,-21.593],[-76.762,-17.543],[-13.397,12.028],[-53.51,-10.747],[-2.19,-34.468],[-90.711,-5.044],[-3.641,69.071],[-6.066,64.724],[24.743,64.003],[132.707,-10.873],[56.668,-34.995]],"v":[[191.336,132.702],[399.362,-25.064],[455.388,-73.899],[320.702,-156.409],[168.816,-166.669],[71.644,-45.1],[6.202,-118.756],[-188.162,-341.335],[-371.804,-176.915],[-375.767,-51.635],[-356.975,161.065],[-99.087,300.685],[87.607,275.179]],"c":true}]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":238,"s":[{"i":[[-11.024,66.76],[-19.62,17.083],[-0.169,8.507],[77.697,8.743],[8.914,-10.157],[41.36,0.954],[29.082,10.787],[145.542,-23.846],[-23.5,-138.279],[-43.844,-27.987],[-67.681,-39.213],[-84.459,13.555],[-18.677,25.679]],"o":[[0,0],[19.62,-17.083],[0.398,-21.626],[-77.711,-8.821],[-11.892,13.355],[-40.887,-3.435],[-28.617,-13.008],[-62.095,4.585],[12.268,77.164],[28.222,22.779],[67.681,39.213],[80.957,-11.765],[46.912,-42.185]],"v":[[212.764,82.34],[357.693,-76.312],[407.59,-130.717],[265.514,-197.253],[114.457,-190.572],[35.293,-69.599],[-56.539,-102.713],[-280.151,-173.098],[-431.466,31.076],[-347.196,167.147],[-234.721,258.947],[-21.006,282.247],[133.339,230.288]],"c":true}]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":239,"s":[{"i":[[-11.276,69.836],[-18.576,18.27],[0.348,8.515],[78.206,4.021],[8.295,-10.696],[41.422,-2.976],[43.784,0.165],[131.792,-41.915],[-39.534,-150.106],[-77.003,5.107],[-99.721,-10.007],[-58.334,15.007],[-28.791,39.584]],"o":[[0,0],[18.576,-18.27],[-0.916,-21.644],[-78.225,-4.098],[-11.078,14.074],[-34.052,0.524],[-42.927,-1.387],[-46.6,9.799],[20.882,81.547],[46.789,0.067],[70.988,14.193],[52.935,-12.248],[41.629,-46.078]],"v":[[224.367,55.07],[335.13,-104.062],[381.707,-161.482],[235.63,-219.37],[85.022,-203.514],[15.61,-82.865],[-90.513,-94.026],[-329.961,-82],[-472.104,152.031],[-317.228,290.158],[-165.398,284.87],[21.274,272.262],[158.102,205.98]],"c":true}]},{"t":240,"s":[{"i":[[-11.529,72.912],[-17.533,19.457],[0.865,8.523],[78.715,-0.702],[7.675,-11.234],[41.483,-6.906],[58.486,-10.457],[118.041,-59.984],[-55.567,-161.933],[-110.162,38.2],[-131.76,19.2],[-32.208,16.459],[-38.904,53.488]],"o":[[0,0],[17.533,-19.457],[-2.229,-21.662],[-78.739,0.625],[-10.263,14.793],[-27.217,4.483],[-57.236,10.233],[-31.104,15.012],[29.497,85.929],[65.355,-22.645],[74.295,-10.826],[24.913,-12.73],[36.346,-49.971]],"v":[[235.97,27.8],[312.566,-131.813],[355.825,-192.248],[205.746,-241.487],[55.586,-216.457],[-4.074,-96.131],[-124.487,-85.339],[-379.771,9.098],[-512.743,272.987],[-291.26,381.168],[-96.076,310.793],[63.554,262.278],[182.864,181.672]],"c":true}]}],"ix":2},"nm":"Path 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"fl","c":{"a":0,"k":[0.211999990426,0.705999995213,0.882000014361,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fill 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[454.81,330.41],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transform"}],"nm":"Group 1","np":2,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":0,"op":252,"st":0,"bm":0},{"ddd":0,"ind":14,"ty":4,"nm":"wing B 3","parent":13,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":1,"k":[{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.167],"y":[0.167]},"t":168,"s":[137.319]},{"i":{"x":[0.667],"y":[1]},"o":{"x":[0.167],"y":[0.167]},"t":180,"s":[162.891]},{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.333],"y":[0]},"t":190,"s":[35.907]},{"i":{"x":[0.667],"y":[1]},"o":{"x":[0.167],"y":[0]},"t":200,"s":[15.777]},{"t":220,"s":[15.777]}],"ix":10},"p":{"a":1,"k":[{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":168,"s":[269.25,326.694,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.667,"y":1},"o":{"x":0.167,"y":0.167},"t":180,"s":[338.678,310.265,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.333,"y":0},"t":190,"s":[199.25,356.694,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.667,"y":0.667},"o":{"x":0.167,"y":0.167},"t":200,"s":[219.25,458.694,0],"to":[0,0,0],"ti":[0,0,0]},{"t":220,"s":[219.25,458.694,0]}],"ix":2,"l":2},"a":{"a":0,"k":[113.33,32.677,0],"ix":1,"l":2},"s":{"a":0,"k":[100,100,100],"ix":6,"l":2}},"ao":0,"shapes":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":1,"k":[{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":168,"s":[{"i":[[1.953,-3.611],[-3.495,-1.1],[-4.75,-0.051],[-5.463,5.215],[-5.631,8.557],[-7.769,10.764],[-8.976,9.536],[-8.221,11.165],[27.641,-24.988],[43.846,-69.796],[16.134,-17.698],[7.102,-7.312],[5.561,-8.044],[3.578,-6.845],[5.237,-1.907]],"o":[[-2.345,4.338],[2.19,0.689],[7.521,0.081],[7.299,-6.967],[6.718,-10.209],[12.83,-17.775],[9.238,-9.813],[71.86,-97.592],[-15.076,13.629],[-13.972,22.24],[-9.935,10.898],[-7.102,7.312],[-8.823,12.763],[-2.194,4.198],[-4.839,1.762]],"v":[[-10.379,176.033],[-2.603,183.255],[11.415,185.427],[30.947,177.063],[39.384,149.137],[63.69,126.789],[73.414,88.678],[96.654,57.768],[-45.938,-190.013],[71.746,38.109],[48.154,72.43],[42.965,109.893],[21.322,129.671],[14.811,166.165],[3.813,172.336]],"c":true}]},{"i":{"x":0.667,"y":1},"o":{"x":0.167,"y":0.167},"t":180,"s":[{"i":[[1.953,-3.611],[-3.495,-1.1],[-4.75,-0.051],[-5.463,5.215],[-5.631,8.557],[-7.769,10.764],[-8.976,9.536],[-9.206,13.048],[27.641,-24.988],[43.847,-87.832],[16.134,-17.698],[7.102,-7.312],[5.561,-8.044],[3.578,-6.845],[5.237,-1.907]],"o":[[-2.345,4.338],[2.19,0.689],[7.521,0.081],[7.299,-6.967],[6.718,-10.209],[12.83,-17.775],[9.238,-9.813],[77.374,-109.665],[-15.076,13.629],[-13.971,27.987],[-9.935,10.898],[-7.102,7.312],[-8.823,12.763],[-2.194,4.198],[-4.839,1.762]],"v":[[-16.19,172.642],[-8.413,179.864],[5.605,182.036],[23.978,175.665],[33.195,153.9],[61.846,132.361],[76.156,90.867],[109.709,60.732],[-35.786,-203.629],[84.651,38.108],[50.896,74.619],[41.12,115.466],[18.232,130.694],[9,162.774],[-1.998,168.946]],"c":true}]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.333,"y":0},"t":190,"s":[{"i":[[11.195,-0.128],[-2.605,-11.752],[-17.757,-3.3],[-7.165,4.423],[-6.615,5.882],[-13.458,9.262],[-8.032,6.388],[-5.74,9.696],[15.963,-13.552],[23.4,-45.935],[15.275,-10.946],[7.876,-5.393],[13.482,-7.278],[12.728,-4.386],[5.319,5.076]],"o":[[-7.263,0.823],[2.605,11.752],[17.757,3.3],[7.165,-4.423],[8.916,-7.505],[13.19,-11.519],[8.113,-6.5],[45.353,-73.892],[-14.033,10.398],[-9.433,17.746],[-11.206,7.292],[-7.876,5.392],[-10.112,8],[-15.029,3.592],[-5.319,-5.076]],"v":[[-110.719,93.039],[-118.225,126.852],[-88.859,157.208],[-60.587,148.427],[-41.197,126.308],[-6.762,111.9],[12.782,81.88],[50.911,61.986],[44.074,-153.195],[27.899,47.058],[-10.091,67.734],[-24.162,96.027],[-57.946,105.527],[-69.553,131.283],[-92.355,128.033]],"c":true}]},{"i":{"x":0.667,"y":1},"o":{"x":0.167,"y":0.167},"t":200,"s":[{"i":[[27.202,-5.298],[-19.452,-17.113],[-81.268,-8.485],[-13.999,8.838],[-7.538,3.374],[-18.792,7.853],[-7.147,3.436],[-2.489,6.553],[5.011,-2.828],[4.227,-6.648],[14.471,-4.614],[8.601,-3.593],[20.91,-6.559],[31.967,-3.134],[26.819,14.54]],"o":[[-15.926,3.079],[20.476,18.014],[55.158,5.759],[10.41,-6.572],[10.978,-4.969],[13.528,-5.653],[7.059,-3.394],[15.326,-40.347],[-13.056,7.368],[-5.178,8.143],[-12.399,3.91],[-8.601,3.593],[-11.321,3.533],[-39.651,3.887],[-62.251,-33.75]],"v":[[-183.293,-112.723],[-162.809,-55.533],[-11.249,11.508],[83.566,-0.889],[112.749,-18.479],[152.607,-26.202],[177.06,-45.462],[213.798,-63.601],[118.96,-105.902],[192.705,-71.312],[156.425,-57.637],[138.327,-41.115],[94.324,-36.987],[39.94,-11.542],[-83.419,-43.347]],"c":true}]},{"t":220,"s":[{"i":[[27.202,-5.298],[-19.452,-17.113],[-81.268,-8.485],[-13.999,8.838],[-7.538,3.374],[-18.792,7.853],[-7.147,3.436],[-2.489,6.553],[5.011,-2.828],[4.227,-6.648],[14.471,-4.614],[8.601,-3.593],[20.91,-6.559],[31.967,-3.134],[26.819,14.54]],"o":[[-15.926,3.079],[20.476,18.014],[55.158,5.759],[10.41,-6.572],[10.978,-4.969],[13.528,-5.653],[7.059,-3.394],[15.326,-40.347],[-13.056,7.368],[-5.178,8.143],[-12.399,3.91],[-8.601,3.593],[-11.321,3.533],[-39.651,3.887],[-62.251,-33.75]],"v":[[-183.293,-112.723],[-162.809,-55.533],[-11.249,11.508],[83.566,-0.889],[112.749,-18.479],[152.607,-26.202],[177.06,-45.462],[213.798,-63.601],[118.96,-105.902],[192.705,-71.312],[156.425,-57.637],[138.327,-41.115],[94.324,-36.987],[39.94,-11.542],[-83.419,-43.347]],"c":true}]}],"ix":2},"nm":"Path 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"fl","c":{"a":0,"k":[0.008000000785,0.416000007181,0.658999992819,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fill 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[208.33,133.734],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transform"}],"nm":"Group 1","np":2,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false},{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":1,"k":[{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":168,"s":[{"i":[[-86.654,-70.391],[-43.113,6.75],[0,0],[0,0],[0,0],[-8.472,13.444],[30.602,61.809],[0,0]],"o":[[125.398,101.864],[25.707,-4.025],[0,0],[0,0],[0,0],[8.91,-14.138],[-30.696,-61.999],[0,0]],"v":[[-174.219,-38.841],[-7.488,199.372],[15.715,161.312],[40.018,135.174],[43.122,98.612],[75.673,66.112],[67.019,-35.532],[-50.442,-173.945]],"c":false}]},{"i":{"x":0.667,"y":1},"o":{"x":0.167,"y":0.167},"t":180,"s":[{"i":[[-84.283,-73.213],[-43.113,6.75],[0,0],[0,0],[0,0],[-4.152,12.184],[30.745,61.738],[0,0]],"o":[[92.32,80.195],[25.707,-4.025],[0,0],[0,0],[0,0],[6.586,-19.328],[-23.18,-46.547],[0,0]],"v":[[-167.144,-47.62],[-13.299,195.982],[12.63,155.334],[38.173,140.747],[45.864,100.801],[88.577,68.939],[83.62,-38.44],[-20.749,-163.761]],"c":false}]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.333,"y":0},"t":190,"s":[{"i":[[-40.787,-35.43],[-68.928,14.79],[0,0],[0,0],[0,0],[-5.552,9.592],[-5.164,44.306],[0,0]],"o":[[44.676,38.808],[8.686,-1.733],[0,0],[0,0],[0,0],[8.802,-15.211],[4.645,-75.146],[0,0]],"v":[[-140.041,-10.552],[-80.733,160.063],[-61.865,131.295],[-27.292,120.75],[-13.393,92.219],[28.303,75.12],[42.969,-2.722],[34.238,-147.65]],"c":false}]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":194,"s":[{"i":[[4.02,-40.185],[-89.614,17.59],[0,0],[0,0],[0,0],[-5.884,8.979],[0.967,34.248],[0,0]],"o":[[-5.733,57.31],[6.493,-1.295],[0,0],[0,0],[0,0],[9.327,-14.236],[-1.355,-57.288],[0,0]],"v":[[-149.672,-25.19],[-50.199,123.666],[-23.021,95.58],[13.689,85.993],[29.059,60.163],[69.079,44.579],[76.346,-19.965],[29.282,-139.88]],"c":false}]},{"i":{"x":0.667,"y":1},"o":{"x":0.167,"y":0.167},"t":200,"s":[{"i":[[0,0],[-150.861,25.882],[0,0],[0,0],[0,0],[-6.865,7.162],[19.119,4.467],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0],[0,0],[10.88,-11.351],[-19.12,-4.415],[0,0]],"v":[[-178.184,-68.528],[40.205,15.904],[91.984,-10.161],[135.024,-16.915],[154.745,-34.743],[189.804,-45.845],[175.165,-71.016],[14.607,-116.878]],"c":false}]},{"t":220,"s":[{"i":[[0,0],[-150.861,25.882],[0,0],[0,0],[0,0],[-6.865,7.162],[19.119,4.467],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0],[0,0],[10.88,-11.351],[-19.12,-4.415],[0,0]],"v":[[-178.184,-68.528],[40.205,15.904],[91.984,-10.161],[135.024,-16.915],[154.745,-34.743],[189.804,-45.845],[175.165,-71.016],[14.607,-116.878]],"c":false}]}],"ix":2},"nm":"Path 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"fl","c":{"a":0,"k":[0.211999990426,0.705999995213,0.882000014361,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fill 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[220.726,116.677],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transform"}],"nm":"Group 2","np":2,"cix":2,"bm":0,"ix":2,"mn":"ADBE Vector Group","hd":false}],"ip":168,"op":252,"st":0,"bm":0},{"ddd":0,"ind":15,"ty":4,"nm":"wing A 2","parent":13,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":1,"k":[{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.167],"y":[0.167]},"t":144,"s":[175.094]},{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.167],"y":[0.167]},"t":158,"s":[55.05]},{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.167],"y":[0.167]},"t":168,"s":[134.792]},{"t":180,"s":[162.891]}],"ix":10},"p":{"a":1,"k":[{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":144,"s":[340.345,363.599,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":158,"s":[408.678,410.265,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":168,"s":[273.678,315.265,0],"to":[0,0,0],"ti":[0,0,0]},{"t":180,"s":[338.678,310.265,0]}],"ix":2,"l":2},"a":{"a":0,"k":[113.33,32.677,0],"ix":1,"l":2},"s":{"a":0,"k":[100,100,100],"ix":6,"l":2}},"ao":0,"shapes":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":1,"k":[{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":144,"s":[{"i":[[-3.749,-18.178],[-1.572,-3.442],[-4.763,-5.373],[-6.861,3.158],[0,0],[-14.871,2.815],[0,0],[-23.013,24.153],[8.077,-16.268],[13.596,-24.373],[0,0],[9.849,-2.627],[0,0],[6.784,-5.978],[1.556,2.08]],"o":[[1.197,5.805],[1.256,2.748],[5.514,6.221],[5.982,-2.753],[0,0],[15.753,-2.982],[0,0],[31.686,-33.256],[-6.947,13.993],[-15.239,27.318],[0,0],[-7.704,2.054],[0,0],[-2.601,2.292],[-3.129,-4.183]],"v":[[-10.383,62.348],[-9.882,74.723],[0.535,94.932],[22.829,102.048],[35.202,94.643],[69.597,111.25],[87.136,101.502],[136.77,108.572],[13.356,-173.628],[110.692,78.333],[69.127,74.438],[56.407,84.729],[19.512,69.706],[11.09,80.412],[2.888,79.023]],"c":true}]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":158,"s":[{"i":[[2.13,-4.451],[-2.938,-2.452],[-4.355,-1.6],[-5.463,5.215],[-6.161,4.925],[-10.133,8.359],[-8.976,9.536],[-17.314,28.517],[18.051,-9.58],[43.846,-87.832],[16.134,-17.698],[7.102,-7.312],[7.646,-6.096],[5.667,-7.046],[5.83,1.95]],"o":[[-2.559,5.346],[2.015,1.681],[7.803,2.868],[7.299,-6.967],[9.546,-7.631],[12.368,-10.203],[9.237,-9.813],[54.352,-89.521],[-17.951,9.527],[-13.971,27.987],[-9.934,10.898],[-7.102,7.312],[-11.822,9.426],[-3.339,4.151],[-4.941,-1.653]],"v":[[-48.423,164.469],[-37.621,181.074],[-21.947,188.769],[-2.202,184.166],[12.467,164.622],[42.05,154.469],[62.509,125.316],[117.107,84.302],[72.641,-94.79],[92.048,61.678],[42.791,103.543],[27.495,134.104],[1.058,143.397],[-14.375,170.021],[-26.877,172.444]],"c":true}]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":168,"s":[{"i":[[1.953,-3.611],[-3.495,-1.1],[-4.75,-0.051],[-5.463,5.215],[-5.631,8.557],[-7.769,10.764],[-8.976,9.536],[-9.206,11.578],[27.641,-24.988],[43.846,-77.936],[16.134,-17.698],[7.102,-7.312],[5.561,-8.044],[3.578,-6.845],[5.237,-1.907]],"o":[[-2.345,4.338],[2.19,0.689],[7.521,0.081],[7.299,-6.967],[6.718,-10.209],[12.83,-17.775],[9.237,-9.813],[77.374,-97.31],[-15.076,13.629],[-13.971,24.834],[-9.935,10.898],[-7.102,7.312],[-8.823,12.763],[-2.194,4.198],[-4.839,1.762]],"v":[[-10.971,174.45],[-3.195,181.672],[10.823,183.844],[29.196,177.473],[38.614,150.968],[65.383,127.288],[77.514,88.709],[102.101,59.877],[-38.856,-198.378],[77.042,39.801],[52.254,72.461],[44.658,110.393],[23.651,127.762],[14.219,164.582],[3.22,170.753]],"c":true}]},{"t":180,"s":[{"i":[[1.953,-3.611],[-3.495,-1.1],[-4.75,-0.051],[-5.463,5.215],[-5.631,8.557],[-7.769,10.764],[-8.976,9.536],[-9.206,13.048],[27.641,-24.988],[43.847,-87.832],[16.134,-17.698],[7.102,-7.312],[5.561,-8.044],[3.578,-6.845],[5.237,-1.907]],"o":[[-2.345,4.338],[2.19,0.689],[7.521,0.081],[7.299,-6.967],[6.718,-10.209],[12.83,-17.775],[9.238,-9.813],[77.374,-109.665],[-15.076,13.629],[-13.971,27.987],[-9.935,10.898],[-7.102,7.312],[-8.823,12.763],[-2.194,4.198],[-4.839,1.762]],"v":[[-16.19,172.642],[-8.413,179.864],[5.605,182.036],[23.978,175.665],[33.195,153.9],[61.846,132.361],[76.156,90.867],[109.709,60.732],[-35.786,-203.629],[84.651,38.108],[50.896,74.619],[41.12,115.466],[18.232,130.694],[9,162.774],[-1.998,168.946]],"c":true}]}],"ix":2},"nm":"Path 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"fl","c":{"a":0,"k":[0.008000000785,0.416000007181,0.658999992819,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fill 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[208.33,133.734],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transform"}],"nm":"Group 1","np":2,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false},{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":1,"k":[{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":144,"s":[{"i":[[0,0],[-30.454,1.62],[0,0],[0,0],[0,0],[-4.152,12.185],[29.033,62.561],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0],[0,0],[6.586,-19.328],[-27.503,-59.264],[0,0]],"v":[[-97.557,-128.716],[1.239,110.396],[13.988,94.899],[53.746,117.674],[65.434,104.498],[115.638,116.779],[85.63,16.098],[-10.289,-180.822]],"c":false}]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":158,"s":[{"i":[[0,0],[-109.75,-7.521],[0,0],[0,0],[0,0],[-4.152,12.185],[30.745,61.738],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0],[0,0],[6.586,-19.328],[-23.18,-46.547],[0,0]],"v":[[-186.097,-61.877],[-22.47,196.601],[-4.465,168.591],[22.806,161.438],[37.759,129.724],[95.975,92.509],[83.62,-38.44],[-10.289,-180.822]],"c":false}]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":168,"s":[{"i":[[-87.004,-69.957],[-43.113,6.75],[0,0],[0,0],[0,0],[-4.152,10.812],[30.745,54.783],[0,0]],"o":[[116.154,93.395],[25.707,-4.025],[0,0],[0,0],[0,0],[6.586,-17.15],[-23.18,-41.303],[0,0]],"v":[[-167.144,-47.62],[-8.08,197.79],[18.049,152.403],[41.711,135.674],[47.221,98.642],[80.97,69.081],[74.856,-33.717],[-20.749,-163.761]],"c":false}]},{"t":180,"s":[{"i":[[-84.283,-73.213],[-43.113,6.75],[0,0],[0,0],[0,0],[-4.152,12.184],[30.745,61.738],[0,0]],"o":[[92.32,80.195],[25.707,-4.025],[0,0],[0,0],[0,0],[6.586,-19.328],[-23.18,-46.547],[0,0]],"v":[[-167.144,-47.62],[-13.299,195.982],[12.63,155.334],[38.173,140.747],[45.864,100.801],[88.577,68.939],[83.62,-38.44],[-20.749,-163.761]],"c":false}]}],"ix":2},"nm":"Path 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"fl","c":{"a":0,"k":[0.211999990426,0.705999995213,0.882000014361,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fill 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[220.726,116.677],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transform"}],"nm":"Group 2","np":2,"cix":2,"bm":0,"ix":2,"mn":"ADBE Vector Group","hd":false}],"ip":144,"op":168,"st":0,"bm":0},{"ddd":0,"ind":16,"ty":4,"nm":"wing B","parent":13,"sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":1,"k":[{"i":{"x":[0.667],"y":[1]},"o":{"x":[0.66],"y":[0]},"t":98,"s":[330.172]},{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.333],"y":[0]},"t":108,"s":[319.165]},{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.167],"y":[0.167]},"t":132,"s":[293.311]},{"t":144,"s":[182.785]}],"ix":10},"p":{"a":1,"k":[{"i":{"x":0.667,"y":1},"o":{"x":0.66,"y":0},"t":98,"s":[263.98,301.288,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.333,"y":0},"t":108,"s":[325.25,391.694,0],"to":[0,0,0],"ti":[0,0,0]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":132,"s":[517.25,421.694,0],"to":[0,0,0],"ti":[0,0,0]},{"t":144,"s":[659.345,373.265,0]}],"ix":2,"l":2},"a":{"a":0,"k":[113.33,32.677,0],"ix":1,"l":2},"s":{"a":0,"k":[-100,100,100],"ix":6,"l":2}},"ao":0,"shapes":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":1,"k":[{"i":{"x":0.667,"y":1},"o":{"x":0.66,"y":0},"t":98,"s":[{"i":[[2.13,-4.451],[-2.938,-2.452],[-4.355,-1.6],[-5.463,5.215],[-6.161,4.925],[-10.133,8.359],[-8.976,9.536],[-18.299,27.895],[27.641,-24.988],[43.846,-87.832],[16.134,-17.698],[7.102,-7.312],[7.646,-6.096],[5.667,-7.046],[5.83,1.95]],"o":[[-2.559,5.346],[2.015,1.681],[7.803,2.868],[7.299,-6.967],[9.546,-7.631],[12.368,-10.203],[9.238,-9.813],[73.616,-112.222],[-15.076,13.629],[-13.971,27.987],[-9.934,10.898],[-7.102,7.312],[-11.822,9.426],[-3.339,4.151],[-4.941,-1.653]],"v":[[-62.214,97.784],[-51.413,114.389],[-35.739,122.085],[-15.994,117.482],[-1.325,97.938],[28.258,87.785],[48.717,58.632],[103.315,17.617],[-19.945,-224.161],[78.256,-5.007],[28.999,36.858],[13.704,67.42],[-12.733,76.713],[-28.167,103.336],[-40.669,105.76]],"c":true}]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.333,"y":0},"t":108,"s":[{"i":[[27.202,-5.298],[-19.452,-17.113],[-81.268,-8.485],[-13.999,8.838],[-7.538,3.374],[-18.792,7.853],[-7.147,3.436],[-2.489,6.553],[5.011,-2.828],[4.227,-6.648],[14.471,-4.614],[8.601,-3.593],[20.91,-6.559],[31.967,-3.134],[26.819,14.54]],"o":[[-15.926,3.079],[20.476,18.014],[55.158,5.759],[10.41,-6.572],[10.978,-4.969],[13.528,-5.653],[7.059,-3.394],[15.326,-40.347],[-13.056,7.368],[-5.178,8.143],[-12.399,3.91],[-8.601,3.593],[-11.321,3.533],[-39.651,3.887],[-62.251,-33.75]],"v":[[-183.293,-112.723],[-162.809,-55.533],[-11.249,11.508],[83.566,-0.889],[112.749,-18.479],[152.607,-26.202],[177.06,-45.462],[213.798,-63.601],[118.96,-105.902],[192.705,-71.312],[156.425,-57.637],[138.327,-41.115],[94.324,-36.987],[39.94,-11.542],[-83.419,-43.347]],"c":true}]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":132,"s":[{"i":[[2.13,-4.451],[-2.938,-2.452],[-4.355,-1.6],[-5.463,5.215],[-6.161,4.925],[-10.133,8.359],[-8.976,9.536],[-18.299,27.895],[27.642,-24.988],[43.846,-87.832],[16.134,-17.698],[7.102,-7.312],[7.646,-6.096],[5.667,-7.046],[5.83,1.95]],"o":[[-2.559,5.346],[2.015,1.681],[7.803,2.868],[7.299,-6.967],[9.546,-7.631],[12.368,-10.203],[9.238,-9.813],[73.616,-112.222],[-15.076,13.629],[-13.971,27.987],[-9.934,10.898],[-7.102,7.312],[-11.822,9.426],[-3.339,4.151],[-4.941,-1.653]],"v":[[-48.423,164.469],[-37.621,181.073],[-21.947,188.769],[-2.202,184.166],[12.467,164.622],[42.05,154.469],[62.509,125.316],[117.107,84.302],[-19.945,-224.161],[92.048,61.678],[42.791,103.543],[27.495,134.104],[1.058,143.397],[-14.375,170.021],[-26.877,172.444]],"c":true}]},{"t":144,"s":[{"i":[[-3.749,-18.178],[-1.572,-3.442],[-4.763,-5.373],[-6.861,3.158],[0,0],[-14.871,2.815],[0,0],[-23.013,24.153],[8.077,-16.268],[13.596,-24.373],[0,0],[9.849,-2.627],[0,0],[6.784,-5.978],[1.556,2.08]],"o":[[1.197,5.805],[1.256,2.748],[5.514,6.221],[5.982,-2.753],[0,0],[15.753,-2.982],[0,0],[31.686,-33.256],[-6.947,13.993],[-15.239,27.318],[0,0],[-7.704,2.054],[0,0],[-2.601,2.292],[-3.129,-4.183]],"v":[[-10.383,62.348],[-9.882,74.723],[0.535,94.932],[22.829,102.048],[35.202,94.643],[69.597,111.25],[87.136,101.502],[136.77,108.572],[7.571,-167.902],[110.692,78.333],[69.127,74.438],[56.407,84.729],[19.512,69.706],[11.09,80.412],[2.888,79.023]],"c":true}]}],"ix":2},"nm":"Path 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"fl","c":{"a":0,"k":[0.008000000785,0.416000007181,0.658999992819,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fill 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[208.33,133.734],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transform"}],"nm":"Group 1","np":2,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false},{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":1,"k":[{"i":{"x":0.667,"y":1},"o":{"x":0.66,"y":0},"t":98,"s":[{"i":[[0,0],[-109.75,-7.521],[0,0],[0,0],[0,0],[-4.152,12.185],[30.745,61.738],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0],[0,0],[6.586,-19.328],[-23.18,-46.547],[0,0]],"v":[[-186.097,-61.877],[-36.262,129.917],[-18.257,101.907],[9.015,94.754],[23.967,63.04],[82.183,25.824],[69.828,-105.124],[-10.289,-180.822]],"c":false}]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.333,"y":0},"t":108,"s":[{"i":[[0,0],[-150.861,25.882],[0,0],[0,0],[0,0],[-6.865,7.162],[19.119,4.467],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0],[0,0],[10.88,-11.351],[-19.12,-4.415],[0,0]],"v":[[-178.184,-68.528],[40.205,15.904],[91.984,-10.161],[135.024,-16.915],[154.745,-34.743],[189.804,-45.845],[175.165,-71.016],[14.607,-116.878]],"c":false}]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":132,"s":[{"i":[[0,0],[-109.75,-7.521],[0,0],[0,0],[0,0],[-4.152,12.185],[30.745,61.738],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0],[0,0],[6.586,-19.328],[-23.18,-46.547],[0,0]],"v":[[-186.097,-61.877],[-22.47,196.601],[-4.465,168.591],[22.806,161.438],[37.759,129.724],[95.975,92.509],[83.62,-38.44],[-10.289,-180.822]],"c":false}]},{"t":144,"s":[{"i":[[0,0],[-30.454,1.62],[0,0],[0,0],[0,0],[-4.152,12.185],[29.033,62.561],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0],[0,0],[6.586,-19.328],[-27.503,-59.264],[0,0]],"v":[[-97.557,-128.716],[1.239,110.396],[13.988,94.899],[53.746,117.674],[65.434,104.498],[115.638,116.779],[85.63,16.098],[-13.917,-167.983]],"c":false}]}],"ix":2},"nm":"Path 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"fl","c":{"a":0,"k":[0.211999990426,0.705999995213,0.882000014361,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fill 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[220.726,116.677],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transform"}],"nm":"Group 2","np":2,"cix":2,"bm":0,"ix":2,"mn":"ADBE Vector Group","hd":false}],"ip":98,"op":144,"st":0,"bm":0},{"ddd":0,"ind":17,"ty":4,"nm":"feet ","parent":3,"sr":1,"ks":{"o":{"a":1,"k":[{"t":0,"s":[100],"h":1},{"t":132,"s":[0],"h":1},{"t":144,"s":[100],"h":1},{"t":158,"s":[0],"h":1},{"t":186,"s":[100],"h":1}],"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[-104.84,339.48,0],"ix":2,"l":2},"a":{"a":0,"k":[129.81,107.81,0],"ix":1,"l":2},"s":{"a":0,"k":[100,100,100],"ix":6,"l":2}},"ao":0,"shapes":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":1,"k":[{"i":{"x":0.34,"y":1},"o":{"x":0.333,"y":0},"t":84,"s":[{"i":[[0,0],[0,0],[14.64,-24.8],[9.44,-20.799],[-32.64,20.24],[-6.96,14.879]],"o":[[0,0],[0,0],[-14.64,24.8],[-8.48,18.56],[32.64,-20.24],[16.96,-36]],"v":[[49.84,-107.56],[8.16,-98.52],[11.52,1.72],[-65.04,73.8],[-20,87.32],[56.56,21.961]],"c":true}]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.66,"y":0},"t":98,"s":[{"i":[[0,0],[0,0],[14.64,-24.8],[11.84,-27.28],[-32.64,20.24],[-6.96,14.879]],"o":[[0,0],[0,0],[-14.64,24.8],[-8.48,18.56],[32.64,-20.24],[16.96,-36]],"v":[[28.34,-54.06],[-13.34,-45.02],[10.02,15.22],[-67.04,72.8],[-20,87.32],[63.56,38.461]],"c":true}]},{"i":{"x":0.667,"y":1},"o":{"x":0.167,"y":0.167},"t":104,"s":[{"i":[[0,0],[0,0],[0.053,-48.47],[5.805,-22.609],[-18.989,22.119],[1.847,27.064]],"o":[[0,0],[0,0],[-0.053,48.47],[-5.31,21.453],[20.067,-27.988],[5.279,-30.96]],"v":[[-14.246,-133.197],[-60.281,-123.189],[-35.647,-60.949],[-59.652,69.109],[-20.238,75.017],[14.683,-54.71]],"c":true}]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.333,"y":0},"t":108,"s":[{"i":[[0,0],[0,0],[-8.597,-28.069],[1.929,-24.539],[-4.43,24.122],[11.24,40.059]],"o":[[0,0],[0,0],[9.28,30.3],[-1.929,24.539],[6.658,-36.251],[-7.179,-25.585]],"v":[[-59.66,-209.06],[-110.34,-198.02],[-86.48,-135.78],[-65.271,-2.019],[-31.858,-4.229],[-37.44,-145.539]],"c":true}]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":132,"s":[{"i":[[0,0],[0,0],[-20.926,-5.886],[-10.035,-7.465],[7.649,7.96],[28.965,8.653]],"o":[[0,0],[0,0],[22.589,6.354],[10.035,7.465],[-11.495,-11.963],[-18.499,-5.526]],"v":[[-136.126,-170.066],[-175.168,-154.474],[-124.572,-142.602],[-42.128,-109.702],[-13.967,-118.537],[-86.353,-157.426]],"c":true}]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":144,"s":[{"i":[[0,0],[0,0],[-2.595,-21.708],[7.265,-20.945],[-9.841,27.842],[2.961,30.31]],"o":[[0,0],[0,0],[2.802,23.433],[-7.265,20.945],[6.327,-17.901],[-1.891,-19.358]],"v":[[-4.684,-233.075],[-40.724,-243.801],[-28.502,-183.537],[-35.409,-117.977],[-3.983,-108.45],[3.188,-182.146]],"c":true}]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":158,"s":[{"i":[[0,0],[0,0],[0,0],[17.16,0.78],[-8.2,-9.8],[-20.74,2.441]],"o":[[0,0],[0,0],[0,0],[-17.16,-0.78],[9.395,11.228],[20.74,-2.441]],"v":[[38.34,-103.56],[1.16,-101.52],[-24.98,-52.78],[-61.54,-66.7],[-73,-42.68],[-15.44,-9.039]],"c":true}]},{"i":{"x":0.667,"y":1},"o":{"x":0.167,"y":0.167},"t":186,"s":[{"i":[[0,0],[0,0],[-24.351,13.526],[20.334,9.601],[-29.559,-22.913],[-18.038,10.234]],"o":[[0,0],[0,0],[13.118,-7.287],[-18.166,-8.679],[25.641,19.875],[18.038,-10.234]],"v":[[103.192,-103.134],[60.832,-106.078],[83.682,-52.193],[50.821,-80.513],[38.159,-49.855],[106.762,-14.246]],"c":true}]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0},"t":190,"s":[{"i":[[0,0],[0,0],[19.795,-20.917],[16.595,-15.694],[-38.349,2.09],[-10.883,12.304]],"o":[[0,0],[0,0],[-13.977,14.769],[-14.861,13.984],[39.145,-2.134],[26.446,-29.736]],"v":[[121.93,-167.737],[79.395,-170.849],[84.777,-69.749],[-21.945,-43.873],[15.156,-9.846],[121.757,-35.1]],"c":true}]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":200,"s":[{"i":[[0,0],[0,0],[14.64,-24.8],[9.44,-20.799],[-32.64,20.24],[-6.96,14.879]],"o":[[0,0],[0,0],[-14.64,24.8],[-8.48,18.56],[32.64,-20.24],[16.96,-36]],"v":[[49.84,-107.56],[8.16,-98.52],[11.52,1.72],[-65.04,73.8],[-20,87.32],[56.56,21.961]],"c":true}]},{"i":{"x":0.667,"y":1},"o":{"x":0.167,"y":0.167},"t":204,"s":[{"i":[[0,0],[0,0],[14.64,-24.8],[9.44,-20.799],[-32.64,20.24],[-6.96,14.879]],"o":[[0,0],[0,0],[-14.64,24.8],[-8.48,18.56],[32.64,-20.24],[16.96,-36]],"v":[[33.84,-95.06],[-7.84,-86.02],[11.52,5.22],[-65.04,73.8],[-20,87.32],[56.56,25.461]],"c":true}]},{"t":220,"s":[{"i":[[0,0],[0,0],[14.64,-24.8],[9.44,-20.799],[-32.64,20.24],[-6.96,14.879]],"o":[[0,0],[0,0],[-14.64,24.8],[-8.48,18.56],[32.64,-20.24],[16.96,-36]],"v":[[49.84,-107.56],[8.16,-98.52],[11.52,1.72],[-65.04,73.8],[-20,87.32],[56.56,21.961]],"c":true}]}],"ix":2},"nm":"Path 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"fl","c":{"a":0,"k":[0.976000019148,0.490000017952,0.136999990426,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fill 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[185.85,107.81],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transform"}],"nm":"Group 1","np":2,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false},{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":1,"k":[{"i":{"x":0.34,"y":1},"o":{"x":0.333,"y":0},"t":84,"s":[{"i":[[0,0],[12.32,-20.241],[15.2,-9.601],[-6.8,-7.839],[-19.2,37.12],[0,0]],"o":[[0,0],[-12.4,20.239],[-10.88,6.879],[6.72,7.92],[19.2,-37.12],[0,0]],"v":[[3.92,-69.24],[12.96,8.441],[-64.16,34.361],[-68.08,68.12],[55.84,32.12],[48.96,-76.04]],"c":true}]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.66,"y":0},"t":98,"s":[{"i":[[0,0],[12.32,-20.241],[15.2,-9.601],[-6.8,-7.839],[-19.2,37.12],[0,0]],"o":[[0,0],[-10.1,13.599],[-10.88,6.879],[6.72,7.92],[19.2,-37.12],[0,0]],"v":[[-17.08,-23.24],[8.46,24.441],[-67.16,34.361],[-68.08,68.12],[58.84,46.62],[27.96,-30.04]],"c":true}]},{"i":{"x":0.667,"y":1},"o":{"x":0.167,"y":0.167},"t":104,"s":[{"i":[[0,0],[0.708,-31.688],[7.022,-16.911],[-19.464,25.745],[-5.902,35.052],[0,0]],"o":[[0,0],[-1.366,29.366],[-7.022,16.911],[18.471,-24.432],[4.837,-39.278],[0,0]],"v":[[-43.212,-105.765],[-4.364,-36.549],[-26.341,72.938],[8.324,90.795],[49.161,-27.678],[7.151,-113.533]],"c":true}]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.333,"y":0},"t":108,"s":[{"i":[[0,0],[-11.676,-43.895],[1.527,-17.913],[-6.155,21.136],[8.279,32.846],[0,0]],"o":[[0,0],[10.4,39.099],[-2.519,29.547],[4.323,-14.845],[-10.48,-41.58],[0,0]],"v":[[-71.08,-185.24],[-18.04,-93.059],[-6.121,24.493],[29.515,27.905],[38.84,-98.38],[-15.04,-194.04]],"c":true}]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":132,"s":[{"i":[[0,0],[-31.178,-9.638],[-7.222,-5.479],[4.714,7.533],[22.93,7.325],[0,0]],"o":[[0,0],[27.772,8.585],[11.912,9.037],[-3.311,-5.291],[-29.027,-9.272],[0,0]],"v":[[43.296,-154.211],[133.71,-140.974],[200.287,-110.411],[233.078,-118.19],[180.905,-156.459],[88.094,-170.48]],"c":true}]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":144,"s":[{"i":[[0,0],[-2.781,-32.794],[3.129,-9.378],[-9.407,15.935],[1.75,24.24],[0,0]],"o":[[0,0],[2.477,29.211],[-8.728,26.157],[3.865,-6.547],[-2.216,-30.686],[0,0]],"v":[[126.297,-209.036],[145.745,-153.563],[139.213,-78.361],[169.522,-62.159],[184.528,-135.512],[160.921,-209.528]],"c":true}]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":158,"s":[{"i":[[0,0],[0,0],[17.884,-1.837],[-13.06,-12.08],[-8.552,12.478],[0,0]],"o":[[0,0],[0,0],[-11.48,1.179],[6.72,7.92],[11.02,-16.08],[0,0]],"v":[[-23.08,-69.24],[-20.04,-25.559],[-53.16,-34.139],[-61.08,-4.88],[14.34,21.62],[12.46,-68.04]],"c":true}]},{"i":{"x":0.667,"y":1},"o":{"x":0.167,"y":0.167},"t":186,"s":[{"i":[[0,0],[7.724,-4.923],[17.892,1.67],[-9.087,-13.929],[-39.576,10.368],[0,0]],"o":[[0,0],[-7.724,4.923],[-16.599,-1.55],[12.628,19.358],[29.842,-7.818],[0,0]],"v":[[15.225,-107.405],[-22.416,-41.882],[-82.041,-76.41],[-93.768,-48.817],[-8.982,4.358],[36.536,-64.858]],"c":true}]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0},"t":190,"s":[{"i":[[0,0],[17.54,-15.932],[17.292,-4.919],[-12.786,-10.576],[-28.911,30.177],[0,0]],"o":[[0,0],[-17.616,15.907],[-12.381,3.522],[12.786,10.576],[28.911,-30.177],[0,0]],"v":[[14.972,-115.935],[-1.819,-40.367],[-86.121,-46.309],[-96.426,-11.535],[32.617,-5.531],[60.097,-109.724]],"c":true}]},{"i":{"x":0.833,"y":0.833},"o":{"x":0.167,"y":0.167},"t":200,"s":[{"i":[[0,0],[12.32,-20.241],[15.2,-9.601],[-6.8,-7.839],[-19.2,37.12],[0,0]],"o":[[0,0],[-12.4,20.239],[-10.88,6.879],[6.72,7.92],[19.2,-37.12],[0,0]],"v":[[3.92,-69.24],[12.96,8.441],[-64.16,34.361],[-68.08,68.12],[55.84,32.12],[48.96,-76.04]],"c":true}]},{"i":{"x":0.667,"y":1},"o":{"x":0.167,"y":0.167},"t":204,"s":[{"i":[[0,0],[12.32,-20.241],[15.2,-9.601],[-6.8,-7.839],[-19.2,37.12],[0,0]],"o":[[0,0],[-12.4,20.239],[-10.88,6.879],[6.72,7.92],[19.2,-37.12],[0,0]],"v":[[-12.08,-56.74],[12.96,11.941],[-64.16,34.361],[-68.08,68.12],[55.84,35.62],[32.96,-63.54]],"c":true}]},{"t":220,"s":[{"i":[[0,0],[12.32,-20.241],[15.2,-9.601],[-6.8,-7.839],[-19.2,37.12],[0,0]],"o":[[0,0],[-12.4,20.239],[-10.88,6.879],[6.72,7.92],[19.2,-37.12],[0,0]],"v":[[3.92,-69.24],[12.96,8.441],[-64.16,34.361],[-68.08,68.12],[55.84,32.12],[48.96,-76.04]],"c":true}]}],"ix":2},"nm":"Path 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"fl","c":{"a":0,"k":[0.976000019148,0.490000017952,0.136999990426,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fill 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[75.29,76.29],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transform"}],"nm":"Group 2","np":2,"cix":2,"bm":0,"ix":2,"mn":"ADBE Vector Group","hd":false}],"ip":0,"op":252,"st":0,"bm":0}]}],"layers":[{"ddd":0,"ind":1,"ty":3,"nm":"Null Pos","sr":1,"ks":{"o":{"a":0,"k":0,"ix":11},"r":{"a":1,"k":[{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.333],"y":[0]},"t":130,"s":[0]},{"i":{"x":[0.667],"y":[1]},"o":{"x":[0.167],"y":[0.167]},"t":144,"s":[8.959]},{"t":160,"s":[0]}],"ix":10},"p":{"s":true,"x":{"a":1,"k":[{"i":{"x":[0.667],"y":[1]},"o":{"x":[0.167],"y":[0.167]},"t":108,"s":[512]},{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.333],"y":[0]},"t":124,"s":[332]},{"i":{"x":[0.667],"y":[1]},"o":{"x":[0.167],"y":[0.167]},"t":138,"s":[392]},{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.333],"y":[0]},"t":150,"s":[577.455]},{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.167],"y":[0.167]},"t":162,"s":[482.677]},{"t":172,"s":[512]}],"ix":3},"y":{"a":1,"k":[{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.571],"y":[0]},"t":102,"s":[512]},{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.167],"y":[0.167]},"t":108,"s":[536.176]},{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.167],"y":[0.167]},"t":110,"s":[466.204]},{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.167],"y":[0.167]},"t":112,"s":[376.206]},{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.167],"y":[0.167]},"t":114,"s":[297.503]},{"i":{"x":[0.667],"y":[1]},"o":{"x":[0.167],"y":[0.167]},"t":116,"s":[252.148]},{"i":{"x":[0.667],"y":[1]},"o":{"x":[0.333],"y":[0]},"t":118,"s":[235.864]},{"i":{"x":[0.667],"y":[1]},"o":{"x":[0.415],"y":[0]},"t":140,"s":[512]},{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[1],"y":[0]},"t":160,"s":[368.647]},{"t":172,"s":[512]}],"ix":4}},"a":{"a":0,"k":[0,0,0],"ix":1,"l":2},"s":{"a":0,"k":[100,100,100],"ix":6,"l":2}},"ao":0,"ip":16,"op":202,"st":12,"bm":0},{"ddd":0,"ind":2,"ty":3,"nm":"Null Mirror","parent":1,"sr":1,"ks":{"o":{"a":0,"k":0,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[0,0,0],"ix":2,"l":2},"a":{"a":0,"k":[0,0,0],"ix":1,"l":2},"s":{"a":1,"k":[{"t":12,"s":[100,100,100],"h":1},{"t":130,"s":[-100,100,100],"h":1},{"t":150,"s":[100,100,100],"h":1}],"ix":6,"l":2}},"ao":0,"ip":16,"op":202,"st":12,"bm":0},{"ddd":0,"ind":3,"ty":3,"nm":"Null Scale","parent":2,"sr":1,"ks":{"o":{"a":0,"k":0,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[0,0,0],"ix":2,"l":2},"a":{"a":0,"k":[0,0,0],"ix":1,"l":2},"s":{"a":1,"k":[{"i":{"x":[0.515,0.515,0.833],"y":[0.669,0.669,1.926]},"o":{"x":[0.387,0.387,0.333],"y":[0.197,0.197,0]},"t":108,"s":[100,100,100]},{"i":{"x":[0.394,0.394,0.667],"y":[1,1,1]},"o":{"x":[0.128,0.128,0.167],"y":[0.38,0.38,-1.852]},"t":118,"s":[65.756,65.756,100]},{"i":{"x":[0.649,0.649,0.667],"y":[0.774,0.774,-3.028]},"o":{"x":[0.551,0.551,0.333],"y":[0,0,0]},"t":138,"s":[50,50,100]},{"i":{"x":[0.569,0.569,0.667],"y":[1,1,1]},"o":{"x":[0.206,0.206,0.333],"y":[0.619,0.619,2.238]},"t":156,"s":[94.688,94.688,100]},{"t":166,"s":[100,100,100]}],"ix":6,"l":2}},"ao":0,"ip":16,"op":202,"st":12,"bm":0},{"ddd":0,"ind":4,"ty":0,"nm":"BIRD","parent":3,"refId":"comp_0","sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[0,0,0],"ix":2,"l":2},"a":{"a":0,"k":[640,640,0],"ix":1,"l":2},"s":{"a":0,"k":[100,100,100],"ix":6,"l":2}},"ao":0,"tm":{"a":1,"k":[{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.167],"y":[0.167]},"t":12,"s":[0]},{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.167],"y":[0.167]},"t":96,"s":[1.4]},{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.167],"y":[0.167]},"t":102,"s":[1.633]},{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.167],"y":[0.167]},"t":108,"s":[1.8]},{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.167],"y":[0.167]},"t":118,"s":[2.2]},{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.167],"y":[0.167]},"t":130,"s":[2.4]},{"i":{"x":[0.665],"y":[0.964]},"o":{"x":[0.167],"y":[0.167]},"t":150,"s":[2.8]},{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.476],"y":[0.074]},"t":160,"s":[3]},{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.167],"y":[0.167]},"t":172,"s":[3.167]},{"i":{"x":[0.704],"y":[1]},"o":{"x":[0.167],"y":[0.167]},"t":176,"s":[3.452]},{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.305],"y":[0]},"t":190,"s":[3.667]},{"t":202,"s":[4]}],"ix":2},"w":1280,"h":1280,"ip":30,"op":202,"st":12,"bm":0},{"ddd":0,"ind":5,"ty":0,"nm":"BIRD","parent":3,"refId":"comp_0","sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[0,0,0],"ix":2,"l":2},"a":{"a":0,"k":[640,640,0],"ix":1,"l":2},"s":{"a":0,"k":[100,100,100],"ix":6,"l":2}},"ao":0,"tm":{"a":1,"k":[{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.167],"y":[0.167]},"t":12,"s":[0]},{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.167],"y":[0.167]},"t":96,"s":[1.4]},{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.167],"y":[0.167]},"t":102,"s":[1.633]},{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.167],"y":[0.167]},"t":108,"s":[1.8]},{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.167],"y":[0.167]},"t":118,"s":[2.2]},{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.167],"y":[0.167]},"t":138,"s":[2.633]},{"i":{"x":[0.665],"y":[0.964]},"o":{"x":[0.167],"y":[0.167]},"t":150,"s":[2.8]},{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.476],"y":[0.074]},"t":160,"s":[3]},{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.167],"y":[0.167]},"t":172,"s":[3.167]},{"i":{"x":[0.704],"y":[1]},"o":{"x":[0.167],"y":[0.167]},"t":176,"s":[3.452]},{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.305],"y":[0]},"t":190,"s":[3.667]},{"t":202,"s":[4]}],"ix":2},"w":1280,"h":1280,"ip":16,"op":30,"st":12,"bm":0},{"ddd":0,"ind":6,"ty":0,"nm":"BIRD","parent":3,"refId":"comp_0","sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[0,0,0],"ix":2,"l":2},"a":{"a":0,"k":[640,640,0],"ix":1,"l":2},"s":{"a":0,"k":[100,100,100],"ix":6,"l":2}},"ao":0,"tm":{"a":1,"k":[{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.167],"y":[0.167]},"t":-4,"s":[0]},{"i":{"x":[0.667],"y":[1]},"o":{"x":[0.167],"y":[0.167]},"t":0,"s":[0.067]},{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.333],"y":[0]},"t":8,"s":[0.2]},{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.167],"y":[0.167]},"t":16,"s":[0.067]},{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.167],"y":[0.167]},"t":80,"s":[1.4]},{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.167],"y":[0.167]},"t":86,"s":[1.633]},{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.167],"y":[0.167]},"t":92,"s":[1.8]},{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.167],"y":[0.167]},"t":102,"s":[2.2]},{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.167],"y":[0.167]},"t":122,"s":[2.633]},{"i":{"x":[0.665],"y":[0.964]},"o":{"x":[0.167],"y":[0.167]},"t":134,"s":[2.8]},{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.476],"y":[0.074]},"t":144,"s":[3]},{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.167],"y":[0.167]},"t":156,"s":[3.167]},{"i":{"x":[0.704],"y":[1]},"o":{"x":[0.167],"y":[0.167]},"t":160,"s":[3.452]},{"i":{"x":[0.833],"y":[0.833]},"o":{"x":[0.305],"y":[0]},"t":174,"s":[3.667]},{"t":186,"s":[4]}],"ix":2},"w":1280,"h":1280,"ip":0,"op":16,"st":-4,"bm":0}],"markers":[{"tm":36,"cm":"rest","dr":0}]}
```

### app\book-prof\page.tsx
Last modified: 2026-11-07T12:44:22.043Z
Size: 4.87 KB

```typescript
'use client';

import { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default function StudentRequestPage() {
  const searchParams = useSearchParams();
  const professorEmail = searchParams.get('prof') || '';

  const [studentName, setStudentName] = useState('');
  const [studentPhone, setStudentPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (!professorEmail) {
      setError("Erreur : Aucun professeur spécifié pour cette demande.");
      setLoading(false);
      return;
    }

    try {
      // On insère directement dans la table "leads"
      const { error: dbError } = await supabase
        .from('leads')
        .insert([
          {
            professor_email: professorEmail,
            student_name: studentName,
            student_phone: studentPhone,
            subject: subject,
            status: 'pending' // En attente de validation par le prof
          }
        ]);

      if (dbError) throw dbError;

      setSuccess(true);
    } catch (err: any) {
      setError(err.message || "Une erreur est survenue.");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
        <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-lg text-center">
          <h2 className="text-2xl font-bold text-green-600 mb-2">Demande envoyée !</h2>
          <p className="text-gray-600">
            Votre demande a bien été transmise au professeur. Il va l'étudier et vous contactera très rapidement.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-lg">
        <h2 className="text-2xl font-bold text-center text-gray-900 mb-2">
          Contacter ce professeur
        </h2>
        <p className="text-sm text-gray-600 text-center mb-6">
          Remplissez ce formulaire pour demander un cours. Le professeur vous appellera directement.
        </p>

        {error && (
          <div className="mb-4 p-3 bg-red-100 text-red-700 text-sm rounded-lg">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Votre Nom</label>
            <input
              type="text"
              required
              placeholder="Ex: Mohamed Alami"
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-orange-500 focus:border-orange-500 text-gray-900"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Votre Numéro de Téléphone</label>
            <input
              type="tel"
              required
              placeholder="Ex: 0612345678"
              value={studentPhone}
              onChange={(e) => setStudentPhone(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-orange-500 focus:border-orange-500 text-gray-900"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Matière / Message</label>
            <textarea
              required
              placeholder="Ex: Cours de Maths pour niveau Terminale..."
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              rows={3}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-orange-500 focus:border-orange-500 text-gray-900"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 px-4 border border-transparent rounded-lg shadow-sm text-white bg-orange-600 hover:bg-orange-700 font-medium focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 disabled:opacity-50 transition-colors"
          >
            {loading ? 'Envoi en cours...' : 'Envoyer la demande au professeur'}
          </button>
        </form>
      </div>
    </div>
  );
}
```

### app\components\AllSubjectsModal.tsx
Last modified: 2026-11-12T19:38:57.574Z
Size: 4.24 KB

```typescript
'use client';

import React from 'react';
import { X, BookOpen, MapPin, Users } from 'lucide-react';
import { Professor } from '@/types/professor';

interface AllSubjectsModalProps {
  isOpen: boolean;
  onClose: () => void;
  professors: Professor[];
  onSelectSubject: (subjectName: string) => void;
}

export default function AllSubjectsModal({
  isOpen,
  onClose,
  professors,
  onSelectSubject,
}: AllSubjectsModalProps) {
  if (!isOpen) return null;

  // 1. Calculer dynamiquement le nombre de profs et les villes pour chaque matière
  const subjectsStats = professors.reduce((acc, prof) => {
    // Adapte 'subject' et 'city' selon les noms de colonnes réels dans ta base Supabase
    const subject = prof.subject || 'Autre';
    const city = prof.city || 'Maroc';

    if (!acc[subject]) {
      acc[subject] = { count: 0, cities: new Set<string>() };
    }
    acc[subject].count += 1;
    acc[subject].cities.add(city);
    return acc;
  }, {} as Record<string, { count: number; cities: Set<string> }>);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[85vh] flex flex-col shadow-2xl overflow-hidden">
        
        {/* Header de la modale */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-red-50 text-brand-600 flex items-center justify-center">
              <BookOpen className="w-5 h-5" />
            </div>
            <h3 className="text-xl font-extrabold text-gray-900">
              Toutes les matières disponibles
            </h3>
          </div>
          <button 
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-500 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Liste des matières */}
        <div className="p-6 overflow-y-auto space-y-4 flex-1">
          {Object.keys(subjectsStats).length === 0 ? (
            <p className="text-center text-gray-500 py-8 font-medium">Chargement des matières...</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {Object.entries(subjectsStats).map(([subjectName, data]) => (
                <div 
                  key={subjectName}
                  onClick={() => {
                    onSelectSubject(subjectName);
                    onClose();
                  }}
                  className="bg-gray-50 hover:bg-red-50/50 border border-gray-200/60 hover:border-brand-600/40 p-5 rounded-2xl transition cursor-pointer flex flex-col justify-between gap-3 group"
                >
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-gray-900 text-base group-hover:text-brand-600 transition">
                      {subjectName}
                    </h4>
                    <span className="inline-flex items-center gap-1 px-3 py-1 bg-white rounded-full text-xs font-bold text-gray-700 shadow-sm border border-gray-100">
                      <Users className="w-3.5 h-3.5 text-brand-600" />
                      {data.count} {data.count > 1 ? 'professeurs' : 'professeur'}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 text-xs text-gray-500 font-medium">
                    <MapPin className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                    <span className="truncate">
                      Villes : {Array.from(data.cities).join(', ')}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer de la modale */}
        <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 text-center text-xs text-gray-500 font-medium">
          Cliquez sur une matière pour filtrer instantanément les professeurs correspondants.
        </div>
      </div>
    </div>
  );
}

```

### app\components\ContactModal.tsx
Last modified: 2026-11-12T19:28:20.164Z
Size: 0.77 KB

```typescript
// Extrait de l'appel dans ContactModal.tsx
const handleSubmitLead = async (formData: any) => {
  try {
    const res = await fetch('/api/leads/create', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        professor_id: professor.id,
        student_name: formData.name,
        student_phone: formData.phone,
        student_email: formData.email,
        subject: formData.subject,
        message: formData.message,
      }),
    });

    const result = await res.json();
    if (!res.ok) throw new Error(result.error || 'Erreur lors de l\'envoi');

    alert('Votre demande a bien été envoyée au professeur !');
    onClose();
  } catch (err: any) {
    alert(`Erreur : ${err.message}`);
  }
};
```

### app\components\Footer.tsx
Last modified: 2026-11-14T19:31:33.813Z
Size: 4.25 KB

```typescript
'use client';

import Link from 'next/link';
import Logo from '@/app/components/Logo';
import { ROUTES } from '@/lib/siteconfig';

export interface SiteFooterProps {
  /** Sur l'accueil : filtre la liste. Ailleurs : renvoie vers l'accueil avec le filtre. */
  onSelectSubject?: (subject: string) => void;
  onNavigateHome?: () => void;
  onOpenHelp?: () => void;
}

const FOOTER_SUBJECTS = [
  { label: 'Mathématiques', value: 'Maths' },
  { label: 'Physique & Chimie', value: 'Physique et Chimie' },
  { label: 'Langue Française', value: 'Français' },
  { label: 'Anglais & Communication', value: 'Anglais' },
  { label: 'SVT & Biologie', value: 'SVT' },
];

export default function SiteFooter({ onSelectSubject, onNavigateHome, onOpenHelp }: SiteFooterProps) {
  const linkClass = 'hover:text-orange-400 transition';

  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-800">
      <div className="max-w-[90rem] mx-auto px-6 lg:px-12 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">

        <div className="lg:col-span-2 space-y-5">
          <Link
            href={ROUTES.home}
            aria-label="profmaroc, accueil"
            onClick={() => {
              if (onNavigateHome) onNavigateHome();
            }}
          >
            <Logo tone="dark" size="lg" />
          </Link>
          <p className="text-xs sm:text-sm leading-relaxed max-w-sm">
            La plateforme marocaine de référence pour trouver des professeurs particuliers qualifiés en ligne et à domicile, sans aucun frais d&apos;intermédiaire.
          </p>
        </div>

        <div className="space-y-4">
          <h4 className="text-xs font-bold text-white uppercase tracking-wider">Matières</h4>
          <ul className="space-y-2.5 text-xs">
            {FOOTER_SUBJECTS.map((s) => (
              <li key={s.value}>
                {onSelectSubject ? (
                  <button onClick={() => onSelectSubject(s.value)} className={`${linkClass} cursor-pointer`}>
                    {s.label}
                  </button>
                ) : (
                  <Link href={`/?matiere=${encodeURIComponent(s.value)}#professeurs`} className={linkClass}>
                    {s.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-4">
          <h4 className="text-xs font-bold text-white uppercase tracking-wider">Liens utiles</h4>
          <ul className="space-y-2.5 text-xs">
            <li><Link href={ROUTES.becomeTeacher} className={linkClass}>Devenir professeur</Link></li>
            <li><Link href={ROUTES.login} className={linkClass}>Se connecter</Link></li>
            <li><Link href="/#comment-ca-marche" className={linkClass}>Comment ça marche</Link></li>
            <li><Link href="/#faq" className={linkClass}>Questions fréquentes</Link></li>
          </ul>
        </div>

        <div className="space-y-4">
          <h4 className="text-xs font-bold text-white uppercase tracking-wider">ProfMaroc</h4>
          <ul className="space-y-2.5 text-xs">
            <li><Link href={ROUTES.about} className={linkClass}>Qui sommes-nous</Link></li>
            <li><Link href={ROUTES.contact} className={linkClass}>Nous contacter</Link></li>
            <li>
              {onOpenHelp ? (
                <button onClick={onOpenHelp} className={`${linkClass} cursor-pointer`}>Centre d&apos;aide</button>
              ) : (
                <Link href={ROUTES.contact} className={linkClass}>Centre d&apos;aide</Link>
              )}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-900 py-6 px-6 lg:px-12 text-center sm:flex sm:items-center sm:justify-between text-xs text-slate-500 max-w-[90rem] mx-auto">
        <p>© {new Date().getFullYear()} ProfMaroc. Tous droits réservés.</p>
        <div className="flex justify-center gap-6 mt-4 sm:mt-0">
          <Link href={ROUTES.terms} className="hover:text-slate-300 transition">Conditions d&apos;utilisation</Link>
          <Link href={ROUTES.privacy} className="hover:text-slate-300 transition">Politique de confidentialité</Link>
        </div>
      </div>
    </footer>
  );
}
```

### app\components\HelpModal.tsx
Last modified: 2026-11-12T19:39:33.471Z
Size: 10.74 KB

```typescript
'use client';

import React from 'react';
import { X, ChevronLeft, Info, XCircle, UserPlus } from 'lucide-react';

interface HelpModalProps {
  isOpen: boolean;
  onClose: () => void;
  helpSection: string;
  setHelpSection: (section: string) => void;
}

export default function HelpModal({
  isOpen,
  onClose,
  helpSection,
  setHelpSection,
}: HelpModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex justify-center items-center p-4 sm:p-6 overflow-y-auto">
      <div className="bg-white rounded-3xl w-full max-w-5xl max-h-[90vh] shadow-2xl flex flex-col md:flex-row overflow-hidden relative animate-in fade-in zoom-in duration-200">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-full transition z-10"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Sidebar Nav */}
        <div className="w-full md:w-72 bg-gray-50 border-r border-gray-200 p-6 flex flex-col gap-6 shrink-0">
          <div 
            className="flex items-center gap-2 text-brand-600 font-bold text-sm cursor-pointer hover:underline"
            onClick={onClose}
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Retour au site</span>
          </div>

          <div>
            <h3 className="text-xs font-extrabold text-gray-400 uppercase tracking-wider mb-3">
              Articles Élève
            </h3>
            <nav className="space-y-1">
              <button
                onClick={() => setHelpSection('recherche')}
                className={`w-full text-left px-3 py-2 rounded-xl text-sm font-semibold transition ${
                  helpSection === 'recherche' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-600 hover:text-black hover:bg-gray-100'
                }`}
              >
                Trouver un professeur
              </button>
            </nav>
          </div>

          <div>
            <h3 className="text-xs font-extrabold text-gray-400 uppercase tracking-wider mb-3">
              Gérer mes demandes
            </h3>
            <nav className="space-y-1">
              <button
                onClick={() => setHelpSection('acceptee')}
                className={`w-full text-left px-3 py-2 rounded-xl text-sm font-semibold transition relative pl-5 ${
                  helpSection === 'acceptee' ? 'bg-white shadow-sm text-gray-900 border-l-4 border-brand-600' : 'text-gray-600 hover:text-black hover:bg-gray-100'
                }`}
              >
                Demande acceptée
              </button>

              <button
                onClick={() => setHelpSection('refusee')}
                className={`w-full text-left px-3 py-2 rounded-xl text-sm font-semibold transition ${
                  helpSection === 'refusee' ? 'bg-white shadow-sm text-gray-900 border-l-4 border-brand-600' : 'text-gray-600 hover:text-black hover:bg-gray-100'
                }`}
              >
                Demande refusée
              </button>

              <button
                onClick={() => setHelpSection('avis')}
                className={`w-full text-left px-3 py-2 rounded-xl text-sm font-semibold transition ${
                  helpSection === 'avis' ? 'bg-white shadow-sm text-gray-900 border-l-4 border-brand-600' : 'text-gray-600 hover:text-black hover:bg-gray-100'
                }`}
              >
                Laisser un avis
              </button>
            </nav>
          </div>

          <div>
            <h3 className="text-xs font-extrabold text-gray-400 uppercase tracking-wider mb-3">
              Espace Enseignant
            </h3>
            <nav className="space-y-1">
              <button
                onClick={() => setHelpSection('inscription')}
                className={`w-full text-left px-3 py-2 rounded-xl text-sm font-semibold transition ${
                  helpSection === 'inscription' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-600 hover:text-black hover:bg-gray-100'
                }`}
              >
                S'inscrire comme professeur
              </button>
              <button
                onClick={() => setHelpSection('compte')}
                className={`w-full text-left px-3 py-2 rounded-xl text-sm font-semibold transition ${
                  helpSection === 'compte' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-600 hover:text-black hover:bg-gray-100'
                }`}
              >
                Mon compte
              </button>
            </nav>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 p-6 sm:p-10 overflow-y-auto">
          {helpSection === 'acceptee' && (
            <div className="space-y-6">
              <span className="text-xs font-bold text-brand-600 tracking-wide uppercase">ARTICLE ÉLÈVE</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900">Demande acceptée</h2>
              <p className="text-base text-gray-700 leading-relaxed">Vous avez <strong className="text-brand-600">sélectionné</strong> votre professeur, votre demande de cours a été <strong className="text-brand-600">envoyée</strong> et le professeur l'a acceptée ; vous pouvez désormais échanger directement avec lui.</p>
              <p className="text-base text-gray-700 leading-relaxed">Connectez-vous sur votre espace ProfMaroc pour lui répondre. Plusieurs canaux sont disponibles pour discuter de votre premier cours (messagerie interne, téléphone ou e-mail).</p>
              <p className="text-base text-gray-700 leading-relaxed">Pour consulter les détails et coordonnées du professeur, rendez-vous sur son profil depuis votre messagerie instantanée.</p>
              <div className="bg-red-50/80 border border-red-100 rounded-2xl p-5 flex items-start gap-3 mt-6">
                <Info className="w-5 h-5 text-brand-600 shrink-0 mt-0.5" />
                <p className="text-sm text-gray-800 leading-relaxed">Une fois votre demande validée, nous vous suggérons de lui <strong className="text-brand-600">proposer un premier créneau</strong> en mentionnant directement vos disponibilités horaires.</p>
              </div>
            </div>
          )}

          {helpSection === 'refusee' && (
            <div className="space-y-6">
              <span className="text-xs font-bold text-brand-600 tracking-wide uppercase">ARTICLE ÉLÈVE</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900">Demande refusée</h2>
              <p className="text-base text-gray-700 leading-relaxed">Si votre demande n'a pas été acceptée, ne vous inquiétez pas ! Cela survient généralement en raison d'un emploi du temps complet chez l'enseignant.</p>
              <p className="text-base text-gray-700 leading-relaxed">Notre équipe vous permet d'envoyer immédiatement une nouvelle demande à un autre professeur qualifié dans la même matière sans aucun frais supplémentaire.</p>
              <div className="bg-gray-100 rounded-2xl p-5 flex items-start gap-3 mt-6">
                <XCircle className="w-5 h-5 text-gray-600 shrink-0 mt-0.5" />
                <p className="text-sm text-gray-700 leading-relaxed">Conseil : N'hésitez pas à contacter 2 ou 3 professeurs en parallèle pour maximiser vos chances de trouver un créneau rapidement.</p>
              </div>
            </div>
          )}

          {helpSection === 'inscription' && (
            <div className="space-y-6">
              <span className="text-xs font-bold text-brand-600 tracking-wide uppercase">ARTICLE PROFESSEUR</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900">Comment puis-je m'inscrire en tant que professeur ?</h2>
              <p className="text-base text-gray-700 leading-relaxed">Rejoindre la communauté ProfMaroc est simple et rapide :</p>
              <ol className="list-decimal pl-5 space-y-3 text-sm sm:text-base text-gray-700">
                <li>Cliquez sur le bouton <strong>"Donner des cours"</strong> situé dans le menu supérieur.</li>
                <li>Remplissez votre profil en précisant vos diplômes, votre niveau et les matières enseignées.</li>
                <li>Fixez vos tarifs horaires et vos disponibilités.</li>
                <li>Notre équipe valide votre dossier sous 24h à 48h.</li>
              </ol>
              <div className="bg-blue-50 border border-blue-100 rounded-2xl p-5 flex items-start gap-3 mt-6">
                <UserPlus className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                <p className="text-sm text-gray-800 leading-relaxed">Un profil complet avec une jolie photo et une description détaillée reçoit jusqu'à 3 fois plus de demandes d'élèves !</p>
              </div>
            </div>
          )}

          {helpSection === 'recherche' && (
            <div className="space-y-6">
              <span className="text-xs font-bold text-brand-600 tracking-wide uppercase">ARTICLE ÉLÈVE</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900">Comment trouver un professeur ?</h2>
              <p className="text-base text-gray-700 leading-relaxed">Utilisez simplement la barre de recherche sur la page d'accueil en saisissant la matière souhaitée (Maths, Anglais, SVT...) et votre ville. Vous pourrez ensuite filtrer les profils selon les tarifs, les avis et les niveaux proposées.</p>
            </div>
          )}

          {helpSection === 'avis' && (
            <div className="space-y-6">
              <span className="text-xs font-bold text-brand-600 tracking-wide uppercase">ARTICLE ÉLÈVE</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900">Comment laisser un avis ?</h2>
              <p className="text-base text-gray-700 leading-relaxed">Après votre premier cours, une invitation vous sera envoyée directement dans votre messagerie pour évaluer le cours et laisser un commentaire sur le profil de votre enseignant.</p>
            </div>
          )}

          {helpSection === 'compte' && (
            <div className="space-y-6">
              <span className="text-xs font-bold text-brand-600 tracking-wide uppercase">MON COMPTE</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900">Gérer mes informations personnelles</h2>
              <p className="text-base text-gray-700 leading-relaxed">Depuis votre tableau de bord, vous pouvez à tout moment modifier vos informations personnelles, changer votre mot de passe ou mettre à jour votre numéro de téléphone.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

```

### app\components\HeroBackground3D.tsx
Last modified: 2026-11-07T12:44:22.051Z
Size: 2.42 KB

```typescript
'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function HeroBackground3D() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const currentMount = mountRef.current;
    if (!currentMount) return;

    // Scène, Caméra, Rendu
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, currentMount.clientWidth / currentMount.clientHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    
    renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    currentMount.appendChild(renderer.domElement);

    // Création de particules ou formes géométriques flottantes
    const geometry = new THREE.BufferGeometry();
    const count = 700;
    const positions = new Float32Array(count * 3);

    for (let i = 0; i < count * 3; i++) {
      positions[i] = (Math.random() - 0.5) * 15;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const material = new THREE.PointsMaterial({
      size: 0.03,
      color: 0x9333ea, // Violet élégant
      transparent: true,
      opacity: 0.8,
    });

    const particles = new THREE.Points(geometry, material);
    scene.add(particles);

    camera.position.z = 5;

    // Animation de rotation fluide
    let animationFrameId: number;
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      particles.rotation.x += 0.0005;
      particles.rotation.y += 0.001;
      renderer.render(scene, camera);
    };

    animate();

    // Gestion du redimensionnement de la fenêtre
    const handleResize = () => {
      if (!currentMount) return;
      camera.aspect = currentMount.clientWidth / currentMount.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      if (currentMount) {
        currentMount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className="absolute inset-0 pointer-events-none z-0 overflow-hidden opacity-60" />;
}
```

### app\components\HowItWorks.tsx
Last modified: 2026-11-07T12:44:22.053Z
Size: 2.84 KB

```typescript
'use client';

import { stepsData, studentFeatures, teacherFeatures } from '../data/stepsData';
import { CheckCircle2 } from 'lucide-react';

export default function HowItWorks() {
  return (
    <div className="w-1/2 flex flex-col items-center justify-center px-4 sm:px-8 py-6 text-center max-w-6xl mx-auto overflow-y-auto">
      <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 text-center mb-8 tracking-tight">
        Comment ça marche ?
      </h2>

      {/* Cartes des étapes */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full mb-8">
        {stepsData.map((step) => (
          <div 
            key={step.number}
            className={`bg-white rounded-3xl p-6 pt-8 shadow-sm border-t-4 ${step.borderColor} border-x border-b border-gray-100 flex flex-col items-center text-center relative`}
          >
            <div className={`w-12 h-12 ${step.numberBg} text-white font-bold text-lg rounded-full flex items-center justify-center shadow-md mb-4`}>
              {step.number}
            </div>

            <h3 className="text-lg font-extrabold text-gray-900 mb-3">
              {step.title}
            </h3>

            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
              {step.description}
            </p>
          </div>
        ))}
      </div>

      {/* Sections Étudiants & Professeurs */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full text-left">
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 flex flex-col justify-between">
          <h3 className={`text-2xl font-extrabold ${studentFeatures.titleColorClass} mb-6`}>
            {studentFeatures.title}
          </h3>

          <ul className="space-y-4 text-sm text-gray-800 font-medium">
            {studentFeatures.features.map((feat, index) => (
              <li key={index} className="flex items-start gap-3">
                <CheckCircle2 className={`w-5 h-5 ${studentFeatures.iconColorClass} shrink-0 mt-0.5`} />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 flex flex-col justify-between">
          <h3 className={`text-2xl font-extrabold ${teacherFeatures.titleColorClass} mb-6`}>
            {teacherFeatures.title}
          </h3>

          <ul className="space-y-4 text-sm text-gray-800 font-medium">
            {teacherFeatures.features.map((feat, index) => (
              <li key={index} className="flex items-start gap-3">
                <CheckCircle2 className={`w-5 h-5 ${teacherFeatures.iconColorClass} shrink-0 mt-0.5`} />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
```

### app\components\Logo.tsx
Last modified: 2026-11-12T19:40:18.373Z
Size: 1.97 KB

```typescript
import Link from 'next/link';
import { GraduationCap } from 'lucide-react';

type LogoProps = {
  /** "light" = sur fond clair, "dark" = sur fond sombre */
  tone?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  /** Cache le pictogramme et garde seulement le mot-symbole */
  wordmarkOnly?: boolean;
  /** Cache le texte (ex. barre latérale repliée) */
  markOnly?: boolean;
  /** Si fourni, le logo devient un lien */
  href?: string;
  className?: string;
};

const SIZES = {
  sm: { box: 'size-8 rounded-lg', icon: 'size-4', text: 'text-lg' },
  md: { box: 'size-9 rounded-xl', icon: 'size-5', text: 'text-xl' },
  lg: { box: 'size-11 rounded-xl', icon: 'size-6', text: 'text-2xl' },
} as const;

/** Logo unique de profmaroc : à utiliser partout à la place des variantes copiées. */
export default function Logo({
  tone = 'light',
  size = 'md',
  wordmarkOnly = false,
  markOnly = false,
  href,
  className = '',
}: LogoProps) {
  const s = SIZES[size];
  const inner = (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      {!wordmarkOnly && (
        <span
          aria-hidden
          className={`${s.box} grid shrink-0 place-items-center bg-brand-600 text-white shadow-[0_8px_18px_-10px_var(--color-brand-500)]`}
        >
          <GraduationCap className={s.icon} strokeWidth={2.25} />
        </span>
      )}
      {!markOnly && (
        <span
          className={`font-display ${s.text} font-extrabold leading-none tracking-tight ${
            tone === 'dark' ? 'text-white' : 'text-slate-900'
          }`}
        >
          prof<span className={tone === 'dark' ? 'text-brand-400' : 'text-brand-600'}>maroc</span>
        </span>
      )}
      <span className="sr-only">{markOnly ? 'profmaroc' : ''}</span>
    </span>
  );

  return href ? (
    <Link href={href} aria-label="profmaroc, retour à l'accueil" className="inline-flex rounded-xl">
      {inner}
    </Link>
  ) : (
    inner
  );
}

```

### app\components\LottieAnimation.tsx
Last modified: 2026-11-07T12:44:22.055Z
Size: 0.86 KB

```typescript
'use client';

import React, { useEffect, useRef } from 'react';
import lottie from 'lottie-web';

interface LottieAnimationProps {
  animationData: any;
  loop?: boolean;
  autoplay?: boolean;
  style?: React.CSSProperties;
}

export default function LottieAnimation({ 
  animationData, 
  loop = true, 
  autoplay = true, 
  style 
}: LottieAnimationProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const anim = lottie.loadAnimation({
      container: containerRef.current,
      renderer: 'svg',
      loop: loop,
      autoplay: autoplay,
      animationData: animationData,
    });

    return () => {
      anim.destroy();
    };
  }, [animationData, loop, autoplay]);

  return <div ref={containerRef} style={{ width: '100%', height: '100%', ...style }} />;
}
```

### app\components\MoroccoMap.tsx
Last modified: 2026-11-07T12:44:22.055Z
Size: 4.61 KB

```typescript
'use client';

import { useState, useEffect } from 'react';
import { MapPin, Sparkles, ArrowRight } from 'lucide-react';

interface CityPromo {
  name: string;
  count: string;
  tagline: string;
}

const CITIES_PROMO: CityPromo[] = [
  { name: 'Casablanca', count: '150+ profs', tagline: 'Le plus grand réseau de la métropole' },
  { name: 'Rabat', count: '90+ profs', tagline: 'Excellence académique et universitaire' },
  { name: 'Marrakech', count: '70+ profs', tagline: 'Soutien scolaire de qualité dans la ville ocre' },
  { name: 'Tanger', count: '60+ profs', tagline: 'Professeurs qualifiés du nord du royaume' },
  { name: 'Fès', count: '50+ profs', tagline: 'Tradition d’excellence et de réussite' },
  { name: 'Agadir', count: '40+ profs', tagline: 'Cours particuliers et coaching sur mesure' },
];

interface MoroccoMapProps {
  onSelectCity: (cityName: string) => void;
  selectedCity: string;
}

export default function MoroccoMap({ onSelectCity, selectedCity }: MoroccoMapProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Animation publicitaire fluide entre les villes (toutes les 3 secondes)
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % CITIES_PROMO.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const currentCity = CITIES_PROMO[currentIndex];

  return (
    <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-3xl p-6 border border-slate-700/80 shadow-xl relative overflow-hidden flex flex-col justify-between h-full min-h-[380px]">
      
      {/* Effet lumineux dynamique */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-purple-600/15 rounded-full blur-3xl pointer-events-none transition-all duration-700" />

      {/* EN-TÊTE DU CARD */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-3 relative z-10">
        <div className="inline-flex items-center gap-1.5 bg-purple-500/10 text-purple-300 border border-purple-500/20 px-3 py-1 rounded-full text-xs font-bold">
          <Sparkles className="w-3.5 h-3.5 text-purple-400" />
          <span>En Direct du Maroc</span>
        </div>
        <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Spotlight Villes</span>
      </div>

      {/* ZONE CENTRALE : CARTE BLANCHE ANIMÉE */}
      <div className="py-4 relative z-10 flex-grow flex items-center justify-center">
        <div 
          onClick={() => onSelectCity(currentCity.name)}
          className="w-full p-6 rounded-2xl bg-white text-slate-900 shadow-2xl cursor-pointer transform transition-all duration-700 hover:scale-[1.02] group relative overflow-hidden"
        >
          {/* Badge Nombre de Profs */}
          <div className="flex items-center justify-between mb-3">
            <span className="bg-purple-600 text-white text-[10px] font-black px-2.5 py-1 rounded-full shadow-md uppercase tracking-wider">
              {currentCity.count}
            </span>
            <div className="w-8 h-8 rounded-full bg-purple-50 border border-purple-200 flex items-center justify-center text-purple-600 group-hover:scale-110 transition duration-300">
              <MapPin className="w-4 h-4" />
            </div>
          </div>

          {/* Nom de la ville */}
          <div className="space-y-1">
            <h4 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
              {currentCity.name}
              <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-purple-600" />
            </h4>
            <p className="text-xs text-slate-600 font-medium leading-relaxed">
              {currentCity.tagline}
            </p>
          </div>

          {/* Indicateurs de défilement */}
          <div className="flex items-center gap-1.5 mt-4">
            {CITIES_PROMO.map((_, idx) => (
              <span 
                key={idx} 
                className={`h-1 rounded-full transition-all duration-500 ${
                  idx === currentIndex ? 'w-6 bg-purple-600' : 'w-1.5 bg-slate-200'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* FOOTER DU CARD */}
      <div className="pt-2 border-t border-slate-800/80 text-center relative z-10">
        <p className="text-[11px] text-slate-400">
          Cliquez sur la carte pour filtrer instantanément les professeurs de <strong className="text-white">{currentCity.name}</strong>.
        </p>
      </div>

    </div>
  );
}
```

### app\components\Navbar.tsx
Last modified: 2026-11-14T19:30:17.420Z
Size: 10.08 KB

```typescript
'use client';

import { useState } from 'react';
import Logo from '@/app/components/Logo';
import Link from 'next/link';
import { 
  MapPin, BookOpen, ChevronDown, 
  HelpCircle, Menu, X, Home, Info, ArrowRight, LogOut
} from 'lucide-react';

const VILLES = [
  "Casablanca", "Rabat", "Marrakech", "Tanger", "Agadir", 
  "Fès", "Meknès", "Kénitra", "Mohammedia", "Oujda", "En ligne"
];

const MATIERES = [
  "Maths", "Physique", "Chimie", "SVT / Biologie", "Français", 
  "Anglais", "Arabe", "Économie", "Informatique", "Aide aux devoirs"
];

export interface PublicNavbarProps {
  isLoggedIn?: boolean;
  currentPage?: string;
  isMenuOpen: boolean;
  setIsMenuOpen: (open: boolean) => void;
  onLogoutClick?: () => void;
  onOpenHelp: () => void;
  onSelectCity?: (city: string) => void;
  onSelectSubject?: (subject: string) => void;
}

export default function PublicNavbar({
  isLoggedIn,
  isMenuOpen,
  setIsMenuOpen,
  onLogoutClick,
  onOpenHelp,
  onSelectCity,
  onSelectSubject
}: PublicNavbarProps) {
  const [openDropdown, setOpenDropdown] = useState<'villes' | 'matieres' | null>(null);

  return (
    <>
      <nav className="bg-white border-b border-gray-100 sticky top-0 z-40 shadow-sm w-full">
        <div className="flex items-center justify-between h-16 px-4 sm:px-6 w-full">
          
          {/* GAUCHE : Bouton Burger + Logo */}
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setIsMenuOpen(true)}
              className="p-2 text-gray-700 hover:text-brand-600 hover:bg-orange-50 rounded-xl transition cursor-pointer border border-gray-200 shadow-xs flex items-center justify-center -ml-2 sm:ml-0"
              title="Ouvrir le menu"
            >
              <Menu className="w-5 h-5" />
            </button>

            <Logo href="/" size="md" />
          </div>

          {/* CENTRE : Menu Horizontal Classique */}
          <div className="hidden lg:flex items-center gap-7 text-sm font-bold text-gray-700">
            <Link href="/" className="hover:text-brand-600 transition">
              ACCUEIL
            </Link>

            {/* Dropdown VILLES */}
            <div 
              className="relative"
              onMouseEnter={() => setOpenDropdown('villes')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button className="flex items-center gap-1.5 hover:text-brand-600 py-2 transition cursor-pointer">
                <MapPin className="w-4 h-4 text-brand-600" />
                <span>VILLES</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${openDropdown === 'villes' ? 'rotate-180' : ''}`} />
              </button>

              {openDropdown === 'villes' && (
                <div className="absolute top-full left-0 w-64 bg-white rounded-2xl shadow-xl border border-gray-100 p-3 grid grid-cols-2 gap-1 z-50">
                  {VILLES.map((v, i) => (
                    <button
                      key={i}
                      onClick={() => {
                        if (onSelectCity) onSelectCity(v);
                        setOpenDropdown(null);
                      }}
                      className="text-left px-2.5 py-1.5 rounded-lg text-xs font-medium text-gray-600 hover:bg-orange-50 hover:text-brand-600 transition cursor-pointer"
                    >
                      {v}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Dropdown MATIÈRES */}
            <div 
              className="relative"
              onMouseEnter={() => setOpenDropdown('matieres')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button className="flex items-center gap-1.5 hover:text-brand-600 py-2 transition cursor-pointer">
                <BookOpen className="w-4 h-4 text-brand-600" />
                <span>MATIÈRES</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${openDropdown === 'matieres' ? 'rotate-180' : ''}`} />
              </button>

              {openDropdown === 'matieres' && (
                <div className="absolute top-full left-0 w-64 bg-white rounded-2xl shadow-xl border border-gray-100 p-3 grid grid-cols-2 gap-1 z-50">
                  {MATIERES.map((m, i) => (
                    <button
                      key={i}
                      onClick={() => {
                        if (onSelectSubject) onSelectSubject(m);
                        setOpenDropdown(null);
                      }}
                      className="text-left px-2.5 py-1.5 rounded-lg text-xs font-medium text-gray-600 hover:bg-orange-50 hover:text-brand-600 transition cursor-pointer"
                    >
                      {m}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <Link href="/qui-sommes-nous" className="hover:text-brand-600 transition">
              QUI SOMMES NOUS ?
            </Link>

            <button onClick={onOpenHelp} className="hover:text-brand-600 transition flex items-center gap-1.5 cursor-pointer">
              <HelpCircle className="w-4 h-4 text-brand-600" />
              <span>AIDE</span>
            </button>
          </div>

          {/* DROITE : Actions publiques */}
          <div className="flex items-center gap-3">
            <Link 
              href="/donner-cours"
              className="hidden sm:inline-flex border border-brand-600 text-brand-600 hover:bg-brand-600 hover:text-white text-xs font-bold px-4 py-2 rounded-xl transition shadow-sm"
            >
              Donner des cours
            </Link>

            {isLoggedIn && onLogoutClick ? (
              <button
                onClick={onLogoutClick}
                className="bg-gray-900 hover:bg-gray-800 text-white text-xs font-bold px-4 py-2.5 rounded-xl transition shadow-sm flex items-center gap-1.5 cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Déconnexion</span>
              </button>
            ) : (
              <Link
                href="/connexion"
                className="bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold px-4 py-2.5 rounded-xl transition shadow-sm flex items-center gap-1.5"
              >
                <span>Se connecter</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            )}
          </div>

        </div>
      </nav>

      {/* --- PANNEAU LATÉRAL (DRAWER PUBLIC) --- */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div 
            className="fixed inset-0 bg-black/50 backdrop-blur-xs transition-opacity" 
            onClick={() => setIsMenuOpen(false)}
          />

          <div className="relative w-80 bg-gray-900 text-gray-200 h-full shadow-2xl flex flex-col z-10 animate-in slide-in-from-left duration-200">
            
            <div className="flex items-center justify-between px-6 py-5 border-b border-gray-800">
              <Logo tone="dark" size="md" />
              <button 
                onClick={() => setIsMenuOpen(false)}
                className="p-1.5 text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-6 space-y-1">
              <div className="text-[10px] font-extrabold uppercase tracking-widest text-gray-500 px-3 mb-2">Navigation</div>
              <Link 
                href="/" 
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium hover:bg-gray-800 hover:text-white transition"
              >
                <Home className="w-4 h-4 text-brand-600" />
                <span>Accueil</span>
              </Link>
              <Link 
                href="/qui-sommes-nous" 
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium hover:bg-gray-800 hover:text-white transition"
              >
                <Info className="w-4 h-4 text-brand-600" />
                <span>Qui sommes-nous ?</span>
              </Link>
              <button 
                onClick={() => {
                  setIsMenuOpen(false);
                  onOpenHelp();
                }}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium hover:bg-gray-800 hover:text-white transition text-left cursor-pointer"
              >
                <HelpCircle className="w-4 h-4 text-brand-600" />
                <span>Aide & Support</span>
              </button>
            </div>

            <div className="p-4 border-t border-gray-800 bg-gray-950/50">
              {isLoggedIn && onLogoutClick ? (
                <button
                  onClick={() => {
                    setIsMenuOpen(false);
                    onLogoutClick();
                  }}
                  className="w-full py-2.5 bg-gray-800 hover:bg-gray-700 text-white text-xs font-bold rounded-xl transition flex items-center justify-center gap-2 shadow-sm cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Se déconnecter</span>
                </button>
              ) : (
                <Link
                  href="/connexion"
                  onClick={() => setIsMenuOpen(false)}
                  className="w-full py-2.5 bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold rounded-xl transition flex items-center justify-center gap-2 shadow-sm"
                >
                  <span>Se connecter / Espace Prof</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              )}
            </div>

          </div>
        </div>
      )}
    </>
  );
}
```

### app\components\profdashboard\BadgesWidget.tsx
Last modified: 2026-11-07T12:44:22.064Z
Size: 4.32 KB

```typescript
'use client';

import { Card, Text, Metric } from '@tremor/react';
import { Trophy, Award, Star, Zap, ShieldCheck, Flame, Target, CheckCircle2 } from 'lucide-react';

interface BadgesWidgetProps {
  isDarkMode?: boolean;
}

const badgesList = [
  {
    id: 1,
    title: 'Profil Vérifié',
    description: 'Documents et diplômes validés par l’équipe.',
    icon: ShieldCheck,
    color: 'text-purple-500 bg-purple-500/10 border-purple-500/20',
    unlocked: true,
  },
  {
    id: 2,
    title: 'Super Prof 🔥',
    description: 'Plus de 10 demandes acceptées ce mois-ci.',
    icon: Flame,
    color: 'text-orange-500 bg-orange-500/10 border-orange-500/20',
    unlocked: true,
  },
  {
    id: 3,
    title: 'Réactivité Éclair ⚡',
    description: 'Temps de réponse moyen inférieur à 1 heure.',
    icon: Zap,
    color: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    unlocked: true,
  },
  {
    id: 4,
    title: 'Pédagogue Or 🥇',
    description: 'Obtenir une note moyenne supérieure à 4.8/5.',
    icon: Star,
    color: 'text-yellow-500 bg-yellow-500/10 border-yellow-500/20',
    unlocked: false,
    progress: '80%',
  },
  {
    id: 5,
    title: 'Mentor Populaire 🎯',
    description: 'Parrainer 3 professeurs sur la plateforme.',
    icon: Target,
    color: 'text-blue-500 bg-blue-500/10 border-blue-500/20',
    unlocked: false,
    progress: '1/3',
  },
];

export default function BadgesWidget({ isDarkMode = false }: BadgesWidgetProps) {
  const unlockedCount = badgesList.filter((b) => b.unlocked).length;

  return (
    <Card className={`p-6 rounded-3xl border transition-all duration-300 ${
      isDarkMode 
        ? 'bg-slate-900/60 border-slate-800 text-white' 
        : 'bg-white border-slate-200/80 shadow-xs text-slate-900'
    }`}>
      {/* En-tête */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="inline-flex items-center gap-1.5 bg-orange-500/10 text-orange-500 border border-orange-500/20 px-3 py-1 rounded-full text-xs font-bold mb-1">
            <Trophy className="w-3.5 h-3.5" />
            <span>Récompenses & Badges</span>
          </div>
          <h3 className="text-lg font-black tracking-tight">Vos Trophées</h3>
        </div>
        <span className="text-xs font-black bg-orange-500/10 text-orange-500 px-3 py-1.5 rounded-xl">
          {unlockedCount} / {badgesList.length} Débloqués
        </span>
      </div>

      <p className="text-xs text-slate-400 font-medium mb-6">
        Débloquez des badges exclusifs pour rassurer les parents et booster votre visibilité dans les recherches.
      </p>

      {/* Liste des badges */}
      <div className="space-y-3">
        {badgesList.map((badge) => {
          const Icon = badge.icon;
          return (
            <div 
              key={badge.id}
              className={`p-3.5 rounded-2xl border transition-all flex items-center justify-between ${
                badge.unlocked 
                  ? (isDarkMode ? 'bg-slate-800/40 border-slate-700/60' : 'bg-slate-50 border-slate-200/60') 
                  : (isDarkMode ? 'bg-slate-950/40 border-slate-900 opacity-60' : 'bg-slate-100/50 border-slate-200/40 opacity-60')
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${badge.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="text-xs font-black tracking-wide">{badge.title}</h4>
                    {badge.unlocked && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />}
                  </div>
                  <p className="text-[11px] text-slate-400 font-medium mt-0.5">{badge.description}</p>
                </div>
              </div>

              {!badge.unlocked && badge.progress && (
                <span className="text-[10px] font-black bg-slate-200 dark:bg-slate-800 text-slate-500 dark:text-slate-400 px-2.5 py-1 rounded-lg">
                  {badge.progress}
                </span>
              )}
            </div>
          );
        })}
      </div>
    </Card>
  );
}
```

### app\components\profdashboard\LeaderboardWidget.tsx
Last modified: 2026-11-07T12:44:22.066Z
Size: 4.97 KB

```typescript
'use client';

import { Zap, Trophy, Flame } from 'lucide-react';

interface LeaderboardWidgetProps {
  isDarkMode?: boolean;
  profRank?: number;
  profScore?: number;
  profLeague?: string;
  topProfessors?: any[];
}

export default function LeaderboardWidget({
  isDarkMode = false,
  profRank = 1,
  profScore = 140,
  profLeague = 'Ligue Or 🥇',
  topProfessors = []
}: LeaderboardWidgetProps) {
  // Liste de secours si la base de données met du temps à répondre
  const defaultProfessors = [
    { id: '1', name: 'Sami El Idrissi (Vous)', score: profScore || 140, rank: profRank || 1, league: profLeague, isCurrentProf: true },
    { id: '2', name: 'Amal Berrada', score: 100, rank: 2, league: 'Ligue Or 🥇', isCurrentProf: false },
    { id: '3', name: 'Testr Test', score: 100, rank: 3, league: 'Ligue Or 🥇', isCurrentProf: false },
    { id: '4', name: 'Sofia Sofiet', score: 100, rank: 4, league: 'Ligue Or 🥇', isCurrentProf: false },
    { id: '5', name: 'Salah Louizi', score: 100, rank: 5, league: 'Ligue Or 🥇', isCurrentProf: false }
  ];

  const listToDisplay = topProfessors && topProfessors.length > 0 ? topProfessors : defaultProfessors;

  return (
    <div className={`p-6 rounded-3xl border transition-all duration-300 relative overflow-hidden ${
      isDarkMode 
        ? 'bg-gradient-to-b from-slate-900 via-slate-900 to-purple-950/30 border-slate-800 text-white' 
        : 'bg-gradient-to-b from-white via-purple-50/20 to-purple-100/40 border-slate-200 shadow-xs text-slate-900'
    }`}>
      
      {/* En-tête Ligue et Score */}
      <div className="border-b border-slate-700/30 pb-5 space-y-4">
        <div className="flex items-center justify-between">
          <div className="inline-flex items-center gap-1.5 bg-amber-500/10 text-amber-500 border border-amber-500/20 px-3 py-1 rounded-full text-xs font-black">
            <Zap className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
            <span>{profLeague}</span>
          </div>
          <Trophy className="w-5 h-5 text-amber-400" />
        </div>

        <div>
          <h3 className="text-lg font-black tracking-tight">Classement Ligue</h3>
          <p className="text-[11px] text-slate-400 font-medium mt-0.5">Gagnez des XP en répondant aux élèves pour grimper !</p>
        </div>

        {/* Rang et Points */}
        <div className="grid grid-cols-2 gap-3 bg-slate-950/40 border border-purple-500/20 p-3.5 rounded-2xl text-center backdrop-blur-md">
          <div>
            <p className="text-[9px] text-slate-400 font-black uppercase tracking-wider">Rang</p>
            <p className="text-xl font-black text-purple-400 mt-0.5">#{profRank || 1}</p>
          </div>
          <div className="border-l border-slate-800">
            <p className="text-[9px] text-slate-400 font-black uppercase tracking-wider">Points</p>
            <p className="text-xl font-black text-amber-400 mt-0.5">{profScore} <span className="text-[10px]">XP</span></p>
          </div>
        </div>
      </div>

      {/* Top Enseignants */}
      <div className="pt-5 space-y-3">
        <p className="text-[11px] font-black text-slate-400 uppercase tracking-wider">Top Enseignants</p>

        <div className="space-y-2">
          {listToDisplay.map((prof) => (
            <div
              key={prof.id}
              className={`p-3 rounded-2xl border flex items-center justify-between transition-all duration-300 ${
                prof.isCurrentProf
                  ? 'bg-purple-600/20 border-purple-500 text-white shadow-md ring-2 ring-purple-500/30'
                  : isDarkMode ? 'bg-slate-950/50 border-slate-800/80' : 'bg-white/80 border-slate-200/80'
              }`}
            >
              <div className="flex items-center gap-3 overflow-hidden">
                <span className={`w-7 h-7 rounded-xl text-[11px] font-black flex items-center justify-center shrink-0 ${
                  prof.rank === 1 ? 'bg-amber-400 text-slate-950 shadow-md shadow-amber-400/30' :
                  prof.rank === 2 ? 'bg-slate-300 text-slate-950' :
                  prof.rank === 3 ? 'bg-amber-700 text-white' : 'bg-slate-800 text-slate-400'
                }`}>
                  #{prof.rank}
                </span>

                <div className="overflow-hidden">
                  <p className="text-xs font-bold truncate flex items-center gap-1.5">
                    <span className="truncate">{prof.isCurrentProf ? `${prof.name} (Vous)` : prof.name}</span>
                    {prof.rank === 1 && <Flame className="w-3 h-3 text-orange-500 fill-orange-500 shrink-0" />}
                  </p>
                  <p className="text-[9px] text-slate-400 font-medium truncate">{prof.league}</p>
                </div>
              </div>

              <span className="text-xs font-black text-amber-500 shrink-0 pl-2">
                {prof.score} XP
              </span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
```

### app\components\profdashboard\LeadsQualityCard.tsx
Last modified: 2026-11-07T12:44:22.068Z
Size: 4.28 KB

```typescript
'use client';

import { ShieldCheck, User, ArrowRight } from 'lucide-react';
import Link from 'next/link';

interface LeadsQualityCardProps {
  isDarkMode?: boolean;
  leads?: any[];
}

export default function LeadsQualityCard({ isDarkMode = false, leads = [] }: LeadsQualityCardProps) {
  // Données de secours par défaut si aucun lead n'est encore enregistré
  const defaultLeads = [
    { id: 1, student_name: 'Youssef Alami', subject: 'Mathématiques', seriousness_score: 88, created_at: 'Il y a 10 min' },
    { id: 2, student_name: 'Fatima Zahra', subject: 'Physique-Chimie', seriousness_score: 65, created_at: 'Il y a 2h' },
    { id: 3, student_name: 'Mehdi Bennani', subject: 'Mathématiques', seriousness_score: 92, created_at: 'Il y a 1 jour' },
  ];

  const displayLeads = leads && leads.length > 0 ? leads : defaultLeads;

  return (
    <div className={`p-7 rounded-3xl border transition-all duration-300 relative overflow-hidden ${
      isDarkMode 
        ? 'bg-slate-900/60 border-slate-800 text-white' 
        : 'bg-white border-slate-200/80 shadow-xs text-slate-900'
    }`}>
      {/* En-tête */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <div className="inline-flex items-center gap-1.5 bg-orange-500/10 text-orange-500 border border-orange-500/20 px-3 py-1 rounded-full text-xs font-bold mb-1">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Qualité des Leads</span>
          </div>
          <h3 className="text-lg font-black tracking-tight">Indice de Sérieux des Élèves</h3>
          <p className="text-xs text-slate-400 font-medium">Analysez l&apos;engagement des étudiants avant d&apos;utiliser vos crédits.</p>
        </div>
      </div>

      {/* Liste des demandes avec leur score de sérieux */}
      <div className="space-y-3">
        {displayLeads.map((lead) => {
          const score = lead.seriousness_score || 70;
          
          // Détermination dynamique de la couleur du badge selon le score
          let badgeColor = 'emerald';
          let label = 'Élève Très Motivé 🔥';
          if (score < 80 && score >= 50) {
            badgeColor = 'amber';
            label = 'Intérêt Confirmé 👍';
          } else if (score < 50) {
            badgeColor = 'rose';
            label = 'Visite Rapide ⚡';
          }

          return (
            <div 
              key={lead.id}
              className={`p-4 rounded-2xl border flex items-center justify-between transition-all ${
                isDarkMode ? 'bg-slate-950/40 border-slate-800' : 'bg-slate-50/80 border-slate-200/60'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-orange-500/10 text-orange-500 flex items-center justify-center font-bold shrink-0">
                  <User className="w-5 h-5" />
                </div>
                <div className="overflow-hidden">
                  <p className="text-xs font-black truncate">{lead.student_name || 'Élève Anonyme'}</p>
                  <p className="text-[10px] text-slate-400 truncate">{lead.subject || 'Cours'} • {lead.created_at || 'Récemment'}</p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <span className={`px-3 py-1 rounded-full text-[11px] font-black bg-${badgeColor}-500/10 text-${badgeColor}-500 border border-${badgeColor}-500/20 flex items-center gap-1`}>
                  <span>{score}%</span>
                  <span className="hidden sm:inline">• {label}</span>
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Pied de carte */}
      <div className="mt-5 pt-4 border-t border-slate-700/20 flex items-center justify-between">
        <span className="text-[11px] text-slate-400 font-medium">Calculé via le comportement de navigation.</span>
        <Link href="/prof/dashboard/gestion_demande" className="text-xs font-extrabold text-orange-500 flex items-center gap-1 hover:translate-x-1 transition-transform">
          <span>Voir toutes les demandes</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
```

### app\components\profdashboard\ProfileViewsCard.tsx
Last modified: 2026-11-07T12:44:22.070Z
Size: 4.25 KB

```typescript
'use client';

import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { Eye, CheckCircle } from 'lucide-react';

interface ProfileViewsCardProps {
  isDarkMode?: boolean;
}

const viewsData = [
  { jour: 'Lun', vues: 14, clics: 3 },
  { jour: 'Mar', vues: 28, clics: 7 },
  { jour: 'Mer', vues: 22, clics: 5 },
  { jour: 'Jeu', vues: 35, clics: 10 },
  { jour: 'Ven', vues: 42, clics: 14 },
  { jour: 'Sam', vues: 55, clics: 18 },
  { jour: 'Dim', vues: 48, clics: 15 },
];

export default function ProfileViewsCard({ isDarkMode = false }: ProfileViewsCardProps) {
  return (
    <div className={`p-7 rounded-3xl border transition-all duration-300 relative overflow-hidden ${
      isDarkMode 
        ? 'bg-slate-900/60 border-slate-800 text-white' 
        : 'bg-white border-slate-200/80 shadow-xs text-slate-900'
    }`}>
      
      {/* En-tête */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <div className="inline-flex items-center gap-1.5 bg-blue-500/10 text-blue-500 border border-blue-500/20 px-3 py-1 rounded-full text-xs font-bold mb-1">
            <Eye className="w-3.5 h-3.5" />
            <span>Visibilité & Audience</span>
          </div>
          <h3 className="text-lg font-black tracking-tight">Vues de Profil vs Clics</h3>
          <p className="text-xs text-slate-400 font-medium">Nombre de fois où votre fiche apparaît dans les recherches.</p>
        </div>

        {/* Indicateurs Synthèse */}
        <div className="flex items-center gap-3">
          <div className="bg-slate-100 dark:bg-slate-800/80 px-4 py-2.5 rounded-2xl text-center">
            <p className="text-[10px] text-slate-400 font-extrabold uppercase">Total Vues</p>
            <p className="text-lg font-black text-blue-500">244</p>
          </div>
          <div className="bg-slate-100 dark:bg-slate-800/80 px-4 py-2.5 rounded-2xl text-center">
            <p className="text-[10px] text-slate-400 font-extrabold uppercase">Total Clics</p>
            <p className="text-lg font-black text-purple-500">72</p>
          </div>
        </div>
      </div>

      {/* Graphique d'Évolution (Recharts) */}
      <div className="h-52 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={viewsData}>
            <defs>
              <linearGradient id="colorVues" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.4}/>
                <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorClics" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#A855F7" stopOpacity={0.4}/>
                <stop offset="95%" stopColor="#A855F7" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
            <XAxis dataKey="jour" stroke="#94A3B8" fontSize={11} tickLine={false} />
            <YAxis stroke="#94A3B8" fontSize={11} tickLine={false} />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: isDarkMode ? '#0F172A' : '#FFFFFF',
                borderRadius: '16px',
                borderColor: '#334155',
                fontSize: '12px',
                fontWeight: 'bold'
              }} 
            />
            <Area type="monotone" dataKey="vues" name="Vues du profil" stroke="#3B82F6" strokeWidth={3} fillOpacity={1} fill="url(#colorVues)" />
            <Area type="monotone" dataKey="clics" name="Clics / Intérêts" stroke="#A855F7" strokeWidth={3} fillOpacity={1} fill="url(#colorClics)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Note d'information */}
      <div className="mt-4 pt-4 border-t border-slate-700/20 flex items-center justify-between text-xs text-slate-400">
        <span className="flex items-center gap-1.5">
          <CheckCircle className="w-4 h-4 text-emerald-500" />
          Taux d&apos;intérêt moyen de <strong className={isDarkMode ? "text-slate-200" : "text-slate-700"}>29.5%</strong> cette semaine.
        </span>
      </div>

    </div>
  );
}
```

### app\components\profdashboard\QuestWidget.tsx
Last modified: 2026-11-07T12:44:22.076Z
Size: 2.90 KB

```typescript
'use client';

import { Target, CheckCircle2, Circle } from 'lucide-react';

interface QuestWidgetProps {
  isDarkMode?: boolean;
}

export default function QuestWidget({ isDarkMode = false }: QuestWidgetProps) {
  // Exemples de quêtes mensuelles
  const quests = [
    { id: 1, title: 'Répondre à 3 demandes d\'élèves', xp: '+30 XP', completed: true },
    { id: 2, title: 'Mettre à jour vos disponibilités', xp: '+15 XP', completed: true },
    { id: 3, title: 'Obtenir 50 vues sur votre profil', xp: '+50 XP', completed: false },
  ];

  const completedCount = quests.filter((q) => q.completed).length;
  const progressPercent = Math.round((completedCount / quests.length) * 100);

  return (
    <div className={`p-6 rounded-3xl border transition-all duration-300 ${
      isDarkMode 
        ? 'bg-slate-900/60 border-slate-800 text-white' 
        : 'bg-white border-slate-200/80 shadow-xs text-slate-900'
    }`}>
      {/* En-tête */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Target className="w-4 h-4 text-orange-500" />
          <h4 className="text-xs font-black uppercase tracking-wider">Objectifs du Mois</h4>
        </div>
        <span className="text-[11px] font-black text-orange-500 bg-orange-500/10 px-2.5 py-0.5 rounded-full">
          {progressPercent}%
        </span>
      </div>

      {/* Barre de progression globale */}
      <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden mb-4">
        <div 
          className="h-full bg-gradient-to-r from-orange-500 to-amber-400 rounded-full transition-all duration-500" 
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Liste des quêtes */}
      <div className="space-y-2.5">
        {quests.map((quest) => (
          <div 
            key={quest.id}
            className={`p-3 rounded-2xl border flex items-center justify-between transition ${
              quest.completed
                ? isDarkMode ? 'bg-slate-950/40 border-slate-800/60' : 'bg-slate-50/80 border-slate-100'
                : isDarkMode ? 'bg-slate-900 border-slate-700/80' : 'bg-white border-slate-200'
            }`}
          >
            <div className="flex items-center gap-2.5">
              {quest.completed ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              ) : (
                <Circle className="w-4 h-4 text-slate-400 shrink-0" />
              )}
              <span className={`text-xs font-bold ${quest.completed ? 'line-through text-slate-400' : ''}`}>
                {quest.title}
              </span>
            </div>
            <span className="text-[10px] font-black text-amber-500 shrink-0 ml-2">
              {quest.xp}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
```

### app\components\profdashboard\ReferralCard.tsx
Last modified: 2026-11-07T12:44:22.078Z
Size: 1.60 KB

```typescript
'use client';

import { Gift, Share2, ArrowRight } from 'lucide-react';

interface ReferralCardProps {
  isDarkMode?: boolean;
}

export default function ReferralCard({ isDarkMode = false }: ReferralCardProps) {
  return (
    <div className={`p-7 rounded-3xl border transition-all duration-300 flex flex-col justify-between group block ${
      isDarkMode 
        ? 'bg-slate-900/60 border-slate-800 hover:border-slate-700 text-white' 
        : 'bg-white border-slate-200/80 shadow-xs hover:shadow-md text-slate-900'
    }`}>
      <div className="space-y-4">
        <div className="w-12 h-12 bg-orange-50 dark:bg-orange-950/40 text-orange-600 rounded-2xl flex items-center justify-center font-bold group-hover:scale-110 transition-transform">
          <Gift className="w-6 h-6" />
        </div>
        <div>
          <h3 className="text-base font-bold">Parrainez un collègue professeur</h3>
          <p className="text-xs text-slate-400 font-medium leading-relaxed mt-1">
            Invitez d&apos;autres enseignants sur ProfMaroc et gagnez chacun <strong>5 leads gratuits</strong> dès leur première inscription.
          </p>
        </div>
      </div>

      <button 
        onClick={() => alert("Lien de parrainage copié dans le presse-papier !")}
        className="mt-6 flex items-center text-xs font-extrabold text-orange-600 gap-1.5 group-hover:translate-x-1 transition-transform cursor-pointer"
      >
        <Share2 className="w-4 h-4" />
        <span>Partager mon lien de parrainage</span>
        <ArrowRight className="w-4 h-4 ml-auto" />
      </button>
    </div>
  );
}
```

### app\components\ProfessorCard.tsx
Last modified: 2026-11-07T12:44:22.059Z
Size: 5.08 KB

```typescript
'use client';

import Link from 'next/link';
import { Star, Heart, User, MapPin, CheckCircle } from 'lucide-react';

interface ProfessorProps {
  id: string;
  name: string;
  location: string;
  rating: number;
  reviewsCount: number;
  subject: string;
  description: string;
  price: number;
  isConfirmed?: boolean;
  firstLessonFree?: boolean;
  avatarUrl?: string;
}

export default function ProfessorCard({ prof }: { prof: ProfessorProps }) {
  return (
    <Link 
      href={`/professeurs/${prof.id}`}
      className="block group cursor-pointer transition-all duration-300"
    >
      {/* Container horizontal sur desktop, vertical sur mobile avec design épuré */}
      <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs hover:shadow-xl hover:border-slate-300 transition-all duration-300 flex flex-col sm:flex-row gap-5 items-start relative">
        
        {/* 1. PHOTO & STATUT EN LIGNE (Ronde à gauche) */}
        <div className="relative shrink-0 mx-auto sm:mx-0">
          <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden border-2 border-slate-100 bg-slate-100 flex items-center justify-center shadow-inner">
            {prof.avatarUrl ? (
              <img 
                src={prof.avatarUrl} 
                alt={prof.name} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            ) : (
              <User className="w-12 h-12 text-slate-400 stroke-[1.5]" />
            )}
          </div>

          {/* Pastille En ligne / Badge */}
          <span className="absolute bottom-1 right-1 bg-emerald-500 text-white text-[10px] font-extrabold px-2 py-0.5 rounded-full border-2 border-white shadow-xs">
            Disponible
          </span>
        </div>

        {/* 2. DÉTAILS DU PROFESSEUR (Milieu) */}
        <div className="flex-1 space-y-2 text-center sm:text-left w-full">
          
          {/* Nom & Badges */}
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
            <h3 className="text-base sm:text-lg font-black text-slate-900 group-hover:text-purple-600 transition-colors">
              {prof.name}
            </h3>
            
            {prof.isConfirmed && (
              <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-700 text-[11px] font-bold px-2.5 py-0.5 rounded-md border border-emerald-200">
                <CheckCircle className="w-3 h-3 text-emerald-600" />
                Vérifié
              </span>
            )}
          </div>

          {/* Localisation & Matière */}
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 text-xs text-slate-500">
            <span className="flex items-center gap-1 font-medium">
              <MapPin className="w-3.5 h-3.5 text-slate-400" />
              {prof.location}
            </span>
            <span>•</span>
            <span className="font-bold text-slate-700 bg-slate-100 px-2 py-0.5 rounded-md">
              {prof.subject}
            </span>
          </div>

          {/* Note & Avis */}
          <div className="flex items-center justify-center sm:justify-start gap-1 text-xs">
            <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
            <span className="font-extrabold text-slate-900">{prof.rating}</span>
            <span className="text-slate-400">({prof.reviewsCount} avis)</span>
          </div>

          {/* Description / Accroche */}
          <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed pt-1">
            {prof.description}
          </p>
        </div>

        {/* 3. PRIX ET BOUTON ACTION (Droite) */}
        <div className="w-full sm:w-auto flex sm:flex-col justify-between sm:justify-between items-center sm:items-end border-t sm:border-t-0 pt-3 sm:pt-0 border-slate-100 shrink-0 self-stretch">
          
          {/* Bouton Favoris sur Desktop */}
          <button 
            onClick={(e) => {
              e.preventDefault();
            }}
            className="hidden sm:flex w-8 h-8 rounded-full bg-slate-50 hover:bg-rose-50 hover:text-rose-500 text-slate-400 items-center justify-center transition-colors"
          >
            <Heart className="w-4 h-4" />
          </button>

          {/* Tarif */}
          <div className="text-left sm:text-right">
            <div className="text-lg sm:text-xl font-black text-slate-900">
              {prof.price} DH<span className="text-xs text-slate-400 font-normal">/h</span>
            </div>
            {prof.firstLessonFree && (
              <span className="text-[11px] font-bold text-emerald-600 block">
                1er cours offert
              </span>
            )}
          </div>

          {/* Bouton Contacter */}
          <span className="bg-slate-900 group-hover:bg-slate-800 text-white text-xs font-bold px-5 py-2.5 rounded-xl transition shadow-xs">
            Contacter
          </span>

        </div>

      </div>
    </Link>
  );
}
```

### app\components\SearchSection.tsx
Last modified: 2026-11-12T19:40:58.442Z
Size: 4.40 KB

```typescript
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, MapPin, BookOpen } from 'lucide-react';

interface SearchSectionProps {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  onSearch: (e: React.FormEvent) => void;
  onViewAllSubjects: () => void;
}

export default function SearchSection({ searchTerm, setSearchTerm, onSearch, onViewAllSubjects }: SearchSectionProps) {
  const router = useRouter();
  const [searchType, setSearchType] = useState<'professeur' | 'eleve'>('professeur');
  const [locationTerm, setLocationTerm] = useState('');

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchType === 'professeur') {
      router.push(`/professeurs?matiere=${encodeURIComponent(searchTerm)}&ville=${encodeURIComponent(locationTerm)}`);
    } else {
      router.push(`/eleves?matiere=${encodeURIComponent(searchTerm)}&ville=${encodeURIComponent(locationTerm)}`);
    }
  };

  return (
    <div className="flex flex-col items-center text-center w-full max-w-4xl mx-auto py-6">
      
      {/* Titre avec grammaire correcte : "Trouvez l'élève parfait" ou "Trouvez le professeur parfait" */}
      <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 tracking-tight mb-8">
        Trouvez {searchType === 'professeur' ? 'le professeur' : "l'élève"} parfait
      </h1>

      {/* --- SÉLECTEUR PROPRE ET AGRANDI --- */}
      <div className="w-full max-w-md mb-6 flex items-center justify-center gap-4 bg-gray-100/80 p-2 rounded-3xl border border-gray-200/60 shadow-inner">
        <span className="text-sm font-bold text-gray-600 pl-2">Je cherche un :</span>
        <div className="flex gap-2 flex-1">
          <button
            type="button"
            onClick={() => setSearchType('professeur')}
            className={`flex-1 py-3 px-4 rounded-2xl text-sm font-extrabold transition-all duration-200 cursor-pointer ${
              searchType === 'professeur'
                ? 'bg-white text-gray-900 shadow-md shadow-gray-200 scale-105'
                : 'text-gray-500 hover:text-gray-900'
            }`}
          >
            Professeur
          </button>
          <button
            type="button"
            onClick={() => setSearchType('eleve')}
            className={`flex-1 py-3 px-4 rounded-2xl text-sm font-extrabold transition-all duration-200 cursor-pointer ${
              searchType === 'eleve'
                ? 'bg-white text-gray-900 shadow-md shadow-gray-200 scale-105'
                : 'text-gray-500 hover:text-gray-900'
            }`}
          >
            Élève
          </button>
        </div>
      </div>

      {/* Barre de recherche unique et épurée */}
      <form 
        onSubmit={handleFormSubmit}
        className="w-full bg-white border border-gray-200/80 p-2.5 rounded-[2.5rem] shadow-xl shadow-gray-200/50 flex flex-col md:flex-row items-center gap-2"
      >
        <div className="flex-1 flex items-center gap-3 px-4 py-3 w-full md:border-r border-gray-100">
          <BookOpen className="w-5 h-5 text-gray-400 shrink-0" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder={searchType === 'professeur' ? "Ex: Maths, Anglais, Physique..." : "Ex: Soutien scolaire demandé..."}
            className="w-full bg-transparent text-sm text-gray-800 placeholder-gray-400 focus:outline-none"
          />
        </div>

        <div className="flex-1 flex items-center gap-3 px-4 py-3 w-full">
          <MapPin className="w-5 h-5 text-gray-400 shrink-0" />
          <input
            type="text"
            value={locationTerm}
            onChange={(e) => setLocationTerm(e.target.value)}
            placeholder="Casablanca, Rabat, En ligne..."
            className="w-full bg-transparent text-sm text-gray-800 placeholder-gray-400 focus:outline-none"
          />
        </div>

        <button
          type="submit"
          className="w-full md:w-auto px-8 py-4 bg-brand-600 hover:bg-brand-700 text-white font-bold text-sm rounded-[2rem] transition shadow-lg shadow-brand-500/25 flex items-center justify-center gap-2 cursor-pointer shrink-0"
        >
          <Search className="w-4 h-4" />
          <span>Rechercher</span>
        </button>
      </form>

    </div>
  );
}

```

### app\components\StickyHeader.tsx
Last modified: 2026-11-12T19:41:20.801Z
Size: 4.93 KB

```typescript
'use client';

import { useRef, useState, useEffect } from 'react';
import Logo from '@/app/components/Logo';
import { Search, BookOpen, MapPin, HelpCircle } from 'lucide-react';
import { subjectsData } from '../data/subjectsData';

interface StickyHeaderProps {
  isScrolled: boolean;
  searchTerm: string;
  setSearchTerm: (value: string) => void;
  locationTerm: string;
  setLocationTerm: (value: string) => void;
  onSearch: (e: React.FormEvent) => void;
  onLogoutClick: () => void;
  onOpenHelp: () => void;
}

export default function StickyHeader({
  isScrolled,
  searchTerm,
  setSearchTerm,
  locationTerm,
  setLocationTerm,
  onSearch,
  onLogoutClick,
  onOpenHelp
}: StickyHeaderProps) {
  const [activeDropdown, setActiveDropdown] = useState<'header' | null>(null);
  const headerDropdownRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (
        headerDropdownRef.current && !headerDropdownRef.current.contains(target)
      ) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleFormSubmit = (e: React.FormEvent) => {
    onSearch(e);
    setActiveDropdown(null);
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm transition-all duration-300 transform ${
      isScrolled ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0 pointer-events-none'
    }`}>
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between gap-4">
        <button type="button" onClick={onLogoutClick} aria-label="profmaroc" className="shrink-0 cursor-pointer">
          <Logo size="sm" />
        </button>

        <form onSubmit={handleFormSubmit} className="flex-1 max-w-xl relative" ref={headerDropdownRef}>
          <div className="flex items-center bg-gray-100 rounded-full px-4 py-2 border border-gray-200">
            <div className="flex items-center gap-2 flex-1 border-r border-gray-300 pr-3">
              <BookOpen className="w-4 h-4 text-brand-600" />
              <input
                type="text"
                placeholder="Matière"
                value={searchTerm}
                onFocus={() => setActiveDropdown('header')}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-transparent text-sm focus:outline-none text-gray-800 placeholder-gray-400 font-medium"
              />
            </div>
            
            <div className="flex items-center gap-2 flex-1 pl-3">
              <MapPin className="w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Lieu du cours"
                value={locationTerm}
                onChange={(e) => setLocationTerm(e.target.value)}
                className="w-full bg-transparent text-sm focus:outline-none text-gray-800 placeholder-gray-400 font-medium"
              />
            </div>

            <button 
              type="submit" 
              className="bg-brand-600 hover:bg-brand-700 text-white p-2 rounded-full transition ml-1 shrink-0"
            >
              <Search className="w-4 h-4" />
            </button>
          </div>

          {activeDropdown === 'header' && (
            <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-gray-100 py-2 z-50">
              {subjectsData
                .filter(item => item.name.toLowerCase().includes(searchTerm.toLowerCase()))
                .map((subject) => (
                  <button
                    key={subject.name}
                    type="button"
                    onClick={() => {
                      setSearchTerm(subject.name);
                      setActiveDropdown(null);
                    }}
                    className="w-full px-4 py-2.5 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-3 transition font-medium"
                  >
                    <Search className="w-4 h-4 text-gray-400" />
                    <span>{subject.name}</span>
                  </button>
              ))}
            </div>
          )}
        </form>

        <div className="hidden md:flex items-center gap-4">
          <button 
            onClick={onOpenHelp} 
            className="text-gray-600 hover:text-black p-1 transition"
            title="Centre d'aide"
          >
            <HelpCircle className="w-5 h-5" />
          </button>
          <span className="bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-bold px-4 py-2 rounded-full transition cursor-pointer">
            Donner des cours
          </span>
        </div>
      </div>
    </header>
  );
}

```

### app\connexion\page.tsx
Last modified: 2026-11-12T19:41:40.558Z
Size: 9.15 KB

```typescript
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase'; // Import direct de l'instance centralisée
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { ChevronLeft, ArrowRight, ShieldCheck, GraduationCap, Users, KeyRound } from 'lucide-react';

export default function ConnexionPage() {
  const router = useRouter();
  const [currentPage, setCurrentPage] = useState<'landing' | 'about'>('landing');
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  const [isProfessor, setIsProfessor] = useState(false);
  const [professorData, setProfessorData] = useState<any>(null);
  const [errorMessage, setErrorMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Étape 1 : Vérifier l'e-mail dans la base de données (Lecture seule)
  const handleCheckEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail) return;
    
    setIsLoading(true);
    setErrorMessage('');

    try {
      const { data, error } = await supabase
        .from('professors')
        .select('*')
        .ilike('email', cleanEmail)
        .maybeSingle();

      if (error) throw error;

      if (data) {
        const isPasswordEmpty = !data.password || String(data.password).trim() === '';

        if (isPasswordEmpty) {
          router.push(`/set-password?email=${encodeURIComponent(cleanEmail)}`);
        } else {
          setProfessorData(data);
          setIsProfessor(true);
          setIsLoading(false);
        }
      } else {
        setErrorMessage("Vous n'avez pas le droit de vous connecter. Cet e-mail n'est pas reconnu.");
        setIsLoading(false);
      }
    } catch (err) {
      console.error("Erreur lors de la vérification :", err);
      setErrorMessage("Une erreur est survenue. Veuillez réessayer.");
      setIsLoading(false);
    }
  };

  // Étape 2 : Vérifier le mot de passe et stocker l'ID dans le navigateur (LocalStorage)
  const handleProfessorLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMessage('');

    if (professorData && professorData.password === password) {
      const cleanEmail = email.trim().toLowerCase();
      
      // Stockage local uniquement (aucun impact sur la base de données)
      localStorage.setItem('professor_email', cleanEmail);
      localStorage.setItem('professor_id', professorData.id);
      localStorage.setItem('professor_data', JSON.stringify(professorData));
      
      const isAdmin = professorData.is_admin === true || 
                      String(professorData.is_admin).toLowerCase() === 'true';

      if (isAdmin) {
        localStorage.setItem('is_admin', 'true');
        router.replace('/admin');
      } else {
        localStorage.removeItem('is_admin');
        router.replace('/prof');
      }
    } else {
      setErrorMessage("Mot de passe incorrect. Veuillez réessayer.");
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-canvas text-gray-900 font-sans flex flex-col justify-between selection:bg-brand-600 selection:text-white">
      <Navbar 
        isMenuOpen={isMenuOpen}
        setIsMenuOpen={setIsMenuOpen}
        onOpenHelp={() => {}}
      />

      {currentPage === 'about' && (
        <section className="flex-1 flex flex-col items-center justify-center px-6 py-12 md:py-16 text-center max-w-5xl mx-auto my-auto">
          <h1 className="text-3xl sm:text-5xl font-extrabold text-gray-900 mb-6">
            La 1ère plateforme de soutien scolaire sur-mesure au Maroc
          </h1>
          <button 
            onClick={() => setCurrentPage('landing')}
            className="px-6 py-3 bg-gray-900 text-white font-bold rounded-xl text-sm flex items-center gap-2"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Retour à l'accueil</span>
          </button>
        </section>
      )}

      {currentPage === 'landing' && (
        <section className="flex-1 flex flex-col items-center justify-center px-6 py-16 md:py-24 text-center max-w-5xl mx-auto my-auto">
          <div className="inline-flex items-center gap-2 bg-brand-50 border border-brand-100 px-4 py-1.5 rounded-full mb-8 text-xs font-bold text-brand-600">
            <span className="w-2 h-2 rounded-full bg-brand-600 animate-pulse" />
            <span>La 1ère communauté de soutien scolaire au Maroc</span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold text-gray-900 tracking-tight mb-6 max-w-4xl">
            L’excellence scolaire se construit ensemble
          </h1>

          <p className="text-base sm:text-lg text-gray-600 font-medium max-w-2xl mb-10">
            Les professeurs qualifiés et les meilleurs cours de soutien réunis sur une seule et même plateforme.
          </p>

          {!isProfessor ? (
            <form onSubmit={handleCheckEmail} className="w-full max-w-xl flex flex-col sm:flex-row items-center gap-3 bg-white p-2 rounded-2xl shadow-xl border border-gray-200/80 mb-4">
              <input 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Entrez votre adresse e-mail" 
                className="w-full px-4 py-3.5 text-gray-800 placeholder-gray-400 bg-transparent text-sm sm:text-base focus:outline-none"
              />
              <button 
                type="submit"
                disabled={isLoading}
                className="w-full sm:w-auto px-6 py-3.5 bg-brand-600 hover:bg-brand-700 text-white font-bold rounded-xl text-sm shrink-0 shadow-md flex items-center justify-center gap-2"
              >
                <span>{isLoading ? 'Vérification...' : "Se connecter"}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          ) : (
            <form onSubmit={handleProfessorLogin} className="w-full max-w-xl flex flex-col gap-3 bg-white p-5 rounded-2xl shadow-xl border border-orange-200 mb-4 text-left">
              <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                <div className="flex items-center gap-2 text-xs font-bold text-orange-600 bg-orange-50 px-3 py-1 rounded-full">
                  <KeyRound className="w-3.5 h-3.5" />
                  <span>Mot de passe requis</span>
                </div>
                <button 
                  type="button" 
                  onClick={() => { setIsProfessor(false); setPassword(''); }}
                  className="text-xs text-gray-400 hover:text-gray-600 underline"
                >
                  Changer d'e-mail
                </button>
              </div>

              <p className="text-xs text-gray-600">
                Un compte protégé est associé à <b>{email}</b>. Veuillez entrer votre mot de passe :
              </p>

              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <input 
                  type="password" 
                  required
                  autoFocus
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Votre mot de passe" 
                  className="w-full px-4 py-3.5 text-gray-800 placeholder-gray-400 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-brand-600"
                />
                <button 
                  type="submit"
                  disabled={isLoading}
                  className="px-6 py-3.5 bg-brand-600 hover:bg-brand-700 text-white font-bold rounded-xl text-sm shrink-0 shadow-md flex items-center justify-center gap-2"
                >
                  <span>{isLoading ? 'Connexion...' : 'Valider'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          )}

          {errorMessage && (
            <p className="text-xs font-bold text-rose-500 mb-6 bg-rose-50 px-4 py-2 rounded-xl border border-rose-200">
              {errorMessage}
            </p>
          )}

          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs sm:text-sm text-gray-500 font-semibold mt-4">
            <div className="flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-brand-600" /><span>Profs vérifiés & certifiés</span></div>
            <div className="flex items-center gap-2"><GraduationCap className="w-4 h-4 text-brand-600" /><span>Tous niveaux scolaires</span></div>
            <div className="flex items-center gap-2"><Users className="w-4 h-4 text-brand-600" /><span>Groupes & Cours particuliers</span></div>
          </div>
        </section>
      )}

      <Footer 
        onNavigateHome={() => setCurrentPage('landing')} 
        onOpenHelp={() => {}} 
      />
    </main>
  );
}

```

### app\data\professors.ts
Last modified: 2026-11-07T12:44:22.082Z
Size: 4.11 KB

```typescript


export interface Review {
  id: string;
  name: string;
  date: string;
  rating: number;
  comment: string;
  avatarUrl?: string;
  avatarInitial?: string;
}

export interface ProfessorDetail {
  id: string;
  full_name: string;
  avatar_url?: string;
  title: string;
  rating: number;
  reviewsCount: number;
  hourlyRate: number;
  responseTime: string;
  studentsCount: string;
  badge?: string;
  badgeDescription?: string;
  subjects: string[];
  locations: string[];
  bio: string;
  reviews: Review[];
}

export const fontDataProfessors: Record<string, ProfessorDetail> = {
  '1': {
    id: '1',
    full_name: 'Fatima El Idrissi',
    avatar_url: '', // Laisse vide si pas encore d'image
    title: 'Doctorante en physique à l\'Université Mohammed V. Cours de soutien universitaire et préparation aux examens !',
    rating: 4.9,
    reviewsCount: 18,
    hourlyRate: 250,
    responseTime: '1h',
    studentsCount: '25+',
    badge: 'Professeure Certifiée',
    badgeDescription: 'Doctorante avec une solide expérience académique. Accompagnement rigoureux et suivi personnalisé en Physique-Chimie.',
    subjects: ['Physique', 'Chimie', 'Thermodynamique', 'Mécanique', 'Soutien Universitaire'],
    locations: ['Rabat (Face à face)', 'Webcam / En ligne'],
    bio: `Doctorante en Physique à l'Université Mohammed V de Rabat, j'accompagne les étudiants du secondaire et du supérieur pour surmonter leurs difficultés en sciences physiques.

Mes engagements :
- Explication claire des concepts théoriques fondamentaux.
- Résolution méthodique des exercices typiques d'examens et concours.
- Conseils méthodologiques pour structurer le travail personnel.`,
    reviews: [
      {
        id: 'r1',
        name: 'Karim',
        date: '12/08/2026',
        rating: 5,
        comment: 'Excellente pédagogue, grâce à Fatima j\'ai pu valider mon semestre de physique avec mention !',
        avatarInitial: 'K'
      }
    ]
  },
  '2': {
    id: '2',
    full_name: 'Youssef Tazi',
    avatar_url: '',
    title: 'Professeur d\'anglais certifié. Préparation aux examens IELTS, TOEFL et communication professionnelle.',
    rating: 4.7,
    reviewsCount: 31,
    hourlyRate: 180,
    responseTime: '2h',
    studentsCount: '40+',
    badge: 'Superprof Certifié',
    badgeDescription: 'Professeur natif ou certifié avec une approche immersive axée sur la pratique orale et écrite.',
    subjects: ['Anglais', 'IELTS', 'TOEFL', 'Business English', 'Expression orale'],
    locations: ['En ligne uniquement (Webcam)'],
    bio: `Professeur d'anglais expérimenté, spécialisé dans la préparation intensive aux certifications internationales (IELTS/TOEFL) et le perfectionnement oral pour étudiants et professionnels.`,
    reviews: [
      {
        id: 'r2',
        name: 'Sara',
        date: '02/08/2026',
        rating: 5,
        comment: 'J\'ai obtenu 7.5 au TOEFL grâce au programme intensif de Youssef. Très pro !',
        avatarInitial: 'S'
      }
    ]
  },
  '3': {
    id: '3',
    full_name: 'Ahmed Benjelloun',
    avatar_url: '',
    title: 'Professeur de mathématiques avec 10 ans d\'expérience. Spécialiste du baccalauréat et des classes prépas.',
    rating: 4.8,
    reviewsCount: 24,
    hourlyRate: 200,
    responseTime: '4h',
    studentsCount: '60+',
    badge: 'Ambassadeur',
    badgeDescription: 'Enseignant expérimenté ayant préparé plus de 10 promotions au Baccalauréat et concours d\'ingénieurs.',
    subjects: ['Mathématiques', 'Analyse', 'Algèbre', 'Prépa Concours', 'Baccalauréat'],
    locations: ['Casablanca (Face à face)', 'Webcam'],
    bio: `Professeur passionné par l'enseignement des mathématiques avec plus de 10 ans d'expérience. Ma méthode est basée sur la rigueur, l'entraînement intensif sur des sujets d'examens et la gestion du stress.`,
    reviews: [
      {
        id: 'r3',
        name: 'Omar',
        date: '28/07/2026',
        rating: 5,
        comment: 'Très bon professeur, très patient avec des explications lumineuses.',
        avatarInitial: 'O'
      }
    ]
  }
};
```

### app\data\stepsData.ts
Last modified: 2026-11-07T12:44:22.084Z
Size: 2.18 KB

```typescript
export interface Step {
  number: number;
  title: string;
  description: string;
  borderColor: string;
  numberBg: string;
}

export interface AdvantageItem {
  text: string;
  highlightedText?: string;
  postText?: string;
}

export interface TargetGroupInfo {
  title: string;
  titleColorClass: string;
  iconColorClass: string;
  features: string[];
}

export const stepsData: Step[] = [
  {
    number: 1,
    title: 'Trouvez un Prof',
    description: 'Explorez notre annuaire de professeurs qualifiés et choisissez celui qui correspond à vos besoins académiques.',
    borderColor: 'border-t-[#4338CA]',
    numberBg: 'bg-[#4338CA]'
  },
  {
    number: 2,
    title: 'Rejoignez un Groupe',
    description: "Intégrez un groupe d'étude collaboratif avec d'autres élèves partageant les mêmes objectifs académiques.",
    borderColor: 'border-t-[#EC4899]',
    numberBg: 'bg-[#F59E0B]'
  },
  {
    number: 3,
    title: 'Collaborez et Progressez',
    description: "Participez aux discussions, partagez des ressources et bénéficiez d'un accompagnement personnalisé pour réussir.",
    borderColor: 'border-t-[#4338CA]',
    numberBg: 'bg-[#4338CA]'
  }
];

export const studentFeatures: TargetGroupInfo = {
  title: 'Pour les Étudiants',
  titleColorClass: 'text-[#4338CA]',
  iconColorClass: 'text-[#4338CA]',
  features: [
    "Accédez à des groupes d'étude pour tous les niveaux scolaires",
    'Parcourez les profils détaillés des professeurs pour faire le meilleur choix',
    'Participez aux discussions et partagez des ressources avec d\'autres élèves',
    'Consultez les annonces importantes et les sessions à venir'
  ]
};

export const teacherFeatures: TargetGroupInfo = {
  title: 'Pour les Professeurs',
  titleColorClass: 'text-gray-900',
  iconColorClass: 'text-gray-900',
  features: [
    'Créez votre profil détaillé avec votre biographie, spécialités et expérience',
    "Formez des groupes d'étude adaptés aux besoins de vos élèves",
    'Partagez du contenu pédagogique et communiquez facilement avec vos élèves',
    "Suivez l'engagement et les progrès de vos groupes via un tableau de bord"
  ]
};
```

### app\data\subjectsData.ts
Last modified: 2026-11-07T12:44:22.092Z
Size: 3.34 KB

```typescript
import { 
  Calculator, Atom, Dna, BookOpen, Languages, Globe, GraduationCap, Zap 
} from 'lucide-react';

export const detailedSubjects = [
  {
    id: 'maths',
    name: 'Mathématiques',
    category: 'Sciences Exactes',
    icon: Calculator,
    description: 'Algèbre, géométrie, analyse, probabilités et préparation intensive aux examens du Régional et du National.',
    levels: ['Collège', 'Lycée', 'Bac Biof', 'Classes Prépa', 'Universitaire'],
    badgeColor: 'bg-indigo-50 text-indigo-600 border-indigo-100',
    iconBg: 'bg-indigo-500'
  },
  {
    id: 'physique-chimie',
    name: 'Physique - Chimie',
    category: 'Sciences Physiques',
    icon: Atom,
    description: 'Mécanique, électricité, chimie organique et solutions aqueuses avec résolutions d’exercices types BAC.',
    levels: ['Collège', 'Lycée (SM / PC / SVT)', 'Supérieur'],
    badgeColor: 'bg-amber-50 text-amber-600 border-amber-100',
    iconBg: 'bg-amber-500'
  },
  {
    id: 'svt',
    name: 'SVT (Sciences de la Vie et de la Terre)',
    category: 'Sciences Naturelles',
    icon: Dna,
    description: 'Génétique, immunologie, géologie et écologie expliquées de façon schématique et pédagogique.',
    levels: ['Collège', 'Lycée (SVT / PC)', 'Faculté'],
    badgeColor: 'bg-emerald-50 text-emerald-600 border-emerald-100',
    iconBg: 'bg-emerald-500'
  },
  {
    id: 'francais',
    name: 'Français & Langue',
    category: 'Langues & Littérature',
    icon: BookOpen,
    description: 'Étude d’œuvres littéraires, production écrite, méthodologie de la synthèse et préparation au Régional 1ère Année Bac.',
    levels: ['Primaire', 'Collège', '1ère BAC (Régional)', 'Communication'],
    badgeColor: 'bg-[#FF5A5F]/10 text-[#FF5A5F] border-[#FF5A5F]/20',
    iconBg: 'bg-[#FF5A5F]'
  },
  {
    id: 'anglais',
    name: 'Anglais',
    category: 'Langues Vivantes',
    icon: Languages,
    description: 'Grammaire, vocabulaire, expression orale, préparation au TOEFL/IELTS et soutien du programme national.',
    levels: ['Tous niveaux', 'Business English', 'Soutien Scolaire'],
    badgeColor: 'bg-sky-50 text-sky-600 border-sky-100',
    iconBg: 'bg-sky-500'
  },
  {
    id: 'arabe',
    name: 'Arabe & Éducation Islamique',
    category: 'Langues & Humaines',
    icon: Globe,
    description: 'Grammaire (Nahw/Sarf), analyse de textes littéraires et consolidation des bases pour le brevet et le bac.',
    levels: ['Primaire', 'Collège', 'Lycée'],
    badgeColor: 'bg-teal-50 text-teal-600 border-teal-100',
    iconBg: 'bg-teal-500'
  },
  {
    id: 'soutien-general',
    name: 'Soutien Scolaire Global',
    category: 'Accompagnement',
    icon: GraduationCap,
    description: 'Aide aux devoirs, méthodologie de travail, organisation et suivi hebdomadaire multidisciplinaire pour les plus jeunes.',
    levels: ['Primaire', 'Collège'],
    badgeColor: 'bg-purple-50 text-purple-600 border-purple-100',
    iconBg: 'bg-purple-500'
  }
];

export const subjectsData = [
  { name: 'Maths', icon: Calculator },
  { name: 'Anglais', icon: Languages },
  { name: 'Français', icon: BookOpen },
  { name: 'Arabe', icon: Globe },
  { name: 'Soutien scolaire', icon: GraduationCap },
  { name: 'SVT', icon: Dna },
  { name: 'Physique', icon: Zap },
  { name: 'Physique - Chimie', icon: Atom },
];
```

### app\donner-cours\page.tsx
Last modified: 2026-11-12T19:42:45.310Z
Size: 11.84 KB

```typescript
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import HelpModal from '../components/HelpModal';
import { 
  UserPlus, CheckCircle2, 
  ArrowRight, HelpCircle, Infinity,
  Wallet, Sparkles, PhoneCall, Clock, GraduationCap
} from 'lucide-react';

export default function TeachPage() {
  const router = useRouter(); // Initialisation du routeur pour la navigation
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isHelpOpen, setIsHelpOpen] = useState(false);
  const [helpSection, setHelpSection] = useState<'recherche' | 'acceptee' | 'refusee' | 'avis' | 'inscription' | 'compte'>('inscription');

  // MODIFIÉ : Redirige vers le formulaire de profil au lieu du paiement direct
  const handleGoToPayment = () => {
    router.push('/donner-cours/titre');
  };

  return (
    <main className="min-h-screen bg-white text-gray-900 font-sans flex flex-col justify-between">
      
      {/* NAVBAR */}
      <Navbar 
        isLoggedIn={false}
        isMenuOpen={isMenuOpen}
        setIsMenuOpen={setIsMenuOpen}
        onLogoutClick={() => {}}
        onOpenHelp={() => setIsHelpOpen(true)}
      />

      {/* BANNIÈRE TOP : BOUTON ACCÈS RAPIDE "DEVENIR PROF" */}
      <div className="bg-gray-900 text-white py-2.5 px-4 text-center text-xs sm:text-sm font-medium flex items-center justify-center gap-3">
        <span className="flex items-center gap-1.5">
          <GraduationCap className="w-4 h-4 text-brand-600" />
          Vous êtes enseignant ou étudiant tutorat ?
        </span>
        <button 
          onClick={handleGoToPayment}
          className="bg-brand-600 hover:bg-brand-700 text-white px-3 py-1 rounded-lg font-bold text-xs transition shadow-sm inline-flex items-center gap-1 cursor-pointer"
        >
          Devenir prof <ArrowRight className="w-3 h-3" />
        </button>
      </div>

      {/* --- HERO SECTION --- */}
      <section className="bg-gradient-to-b from-orange-50/70 via-white to-white py-16 lg:py-20 px-4 sm:px-8 relative overflow-hidden border-b border-gray-100">
        <div className="max-w-5xl mx-auto text-center space-y-6">
          
          {/* BADGE AVEC IMAGE LOCAL MAROC.PNG */}
          <div className="inline-flex items-center gap-2 bg-orange-100 text-brand-600 border border-orange-200 px-4 py-1.5 rounded-full text-xs font-extrabold shadow-sm">
            <img 
              src="/maroc.png" 
              alt="Drapeau du Maroc" 
              className="w-5 h-3.5 object-cover rounded-xs border border-orange-300" 
            />
            <span>Site 100 % Marocain</span>
          </div>

          {/* TITRE AXÉ SUR LA VRAIE VALEUR DU SITE */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-gray-900 leading-tight tracking-tight max-w-4xl mx-auto">
            Ne perdez plus votre temps à chercher des élèves. <br />
            <span className="text-brand-600">Les demandes sont déjà là.</span>
          </h1>

          {/* PARAGRAPHE D'IMPACT */}
          <p className="text-base sm:text-lg text-gray-700 leading-relaxed max-w-3xl mx-auto font-medium">
            Fini le casse-tête pour trouver des cours. Accédez directement à un <strong className="text-gray-900 font-bold">flux continu d'élèves (en ligne ou à domicile)</strong>. 
            Consultez leurs matières, leurs villes et leurs horaires, puis débloquez leurs numéros en un clic.
          </p>

          {/* DOUBLE BOUTON D'ACTION */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <button
              onClick={handleGoToPayment} 
              className="w-full sm:w-auto bg-brand-600 hover:bg-brand-700 text-white font-extrabold px-8 py-4 rounded-2xl text-base transition shadow-lg hover:shadow-orange-200 flex items-center justify-center gap-2 cursor-pointer"
            >
              <GraduationCap className="w-5 h-5" />
              Devenir prof maintenant
            </button>
          </div>

          {/* BÉNÉFICES CLÉS */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-6 text-left max-w-4xl mx-auto">
            
            <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <div className="w-9 h-9 rounded-xl bg-orange-50 text-brand-600 flex items-center justify-center font-bold">
                <PhoneCall className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-gray-900 text-sm">Numéros & contacts prêts</h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                Plus besoin de chercher des prospects. Les familles déposent leurs besoins précis avec leurs coordonnées réelles.
              </p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
                <Clock className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-gray-900 text-sm">Selon vos horaires & votre zone</h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                En ligne ou près de chez vous : vous choisissez uniquement les élèves qui correspondent parfaitement à votre planning.
              </p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
                <Infinity className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-gray-900 text-sm">0% de commission</h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                Fixez vos tarifs en toute liberté. La famille vous paye directement et vous gardez 100% de ce que vous gagnez.
              </p>
            </div>

          </div>

          {/* CARTE D'INSCRIPTION TEST (10 DH) */}
          <div className="pt-8 max-w-md mx-auto">
            <div className="bg-white p-6 rounded-3xl border-2 border-brand-600 shadow-xl relative overflow-hidden space-y-4">
              
              <div className="absolute top-0 right-0 bg-brand-600 text-white text-[10px] font-black px-3 py-1 rounded-bl-xl uppercase tracking-wider flex items-center gap-1">
                <Sparkles className="w-3 h-3" />
                Offre d'essai Inscription
              </div>

              <div className="text-left space-y-1 pt-1">
                <p className="text-xs font-extrabold text-brand-600 uppercase tracking-wider">Accès d'essai au flux d'élèves</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-black text-gray-900">10 DH</span>
                  <span className="text-xs text-gray-500 font-semibold">activation unique de votre profil</span>
                </div>
              </div>

              <ul className="text-left text-xs text-gray-600 space-y-2.5 border-t border-gray-100 pt-3 font-medium">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span><strong>1er Lead offert (10 DH)</strong> pour contacter directement votre premier élève</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span><strong>Visibilité permanente</strong> sur la plateforme pour recevoir des propositions</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>Recharge par pack (5 à 10 leads) uniquement quand vous voulez plus d'élèves</span>
                </li>
              </ul>

              <button
                onClick={handleGoToPayment} 
                className="w-full bg-brand-600 hover:bg-brand-700 text-white font-extrabold py-3.5 rounded-2xl text-sm transition shadow-lg hover:shadow-orange-200 flex items-center justify-center gap-2 cursor-pointer"
              >
                <UserPlus className="w-4 h-4" />
                Devenir Prof (Essai 10 DH)
              </button>
            </div>
          </div>

          {/* MOYENS DE PAIEMENT */}
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-gray-600 font-semibold pt-2">
            <span className="flex items-center gap-1.5 bg-gray-50 px-3 py-1.5 rounded-xl border border-gray-200">
              <Wallet className="w-4 h-4 text-emerald-600" />
              Paiement simple par Cash Plus, Wafacash ou Virement
            </span>
          </div>

        </div>
      </section>

      {/* --- COMMENT ÇA MARCHE EN 3 ÉTAPES --- */}
      <section className="py-16 px-4 sm:px-8 max-w-6xl mx-auto w-full space-y-12">
        <div className="text-center space-y-3">
          <h2 className="text-2xl sm:text-4xl font-black text-gray-900">
            Comment ça marche pour <span className="text-brand-600">les professeurs ?</span>
          </h2>
          <p className="text-sm text-gray-500 max-w-xl mx-auto">
            Débloquez des contacts qualifiés en quelques clics sans perte de temps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-4">
            <div className="w-10 h-10 rounded-xl bg-orange-100 text-brand-600 font-black flex items-center justify-center text-lg">
              1
            </div>
            <h3 className="text-lg font-bold text-gray-900">Activez votre compte (10 DH)</h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              Inscrivez-vous pour rendre votre profil visible et obtenez <strong>1 lead de test inclus</strong> pour essayer la prise de contact.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-4">
            <div className="w-10 h-10 rounded-xl bg-orange-100 text-brand-600 font-black flex items-center justify-center text-lg">
              2
            </div>
            <h3 className="text-lg font-bold text-gray-900">Consultez les demandes</h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              Consultez les offres disponibles (niveau, matière, ville/ligne, horaire). Vous gardez le contrôle d'accepter ou de refuser.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-4">
            <div className="w-10 h-10 rounded-xl bg-orange-100 text-brand-600 font-black flex items-center justify-center text-lg">
              3
            </div>
            <h3 className="text-lg font-bold text-gray-900">Contactez & Enseignez</h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              Débloquez le numéro de l'élève intéressé, appelez-le directement et commencez vos séances de cours.
            </p>
          </div>

        </div>
      </section>

      {/* FOOTER */}
      <Footer 
        onNavigateHome={() => {}} 
        onOpenHelp={() => setIsHelpOpen(false)} 
      />

      {/* MODAL AIDE */}
      <HelpModal 
        isOpen={isHelpOpen} 
        onClose={() => setIsHelpOpen(false)} 
        helpSection={helpSection} 
        setHelpSection={setHelpSection} 
      />

    </main>
  );
}

```

### app\donner-cours\payement\page.tsx
Last modified: 2026-11-12T19:42:06.596Z
Size: 17.86 KB

```typescript
'use client';

import { useState, useEffect } from 'react';
import Logo from '@/app/components/Logo';
import { useRouter } from 'next/navigation';
import { Wallet, CheckCircle2, ArrowRight, Building2, User, Hash, CreditCard, Copy, Check } from 'lucide-react';
import Link from 'next/link';
import { createClient } from '@supabase/supabase-js';

// Initialisation de Supabase
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
const supabase = createClient(supabaseUrl, supabaseAnonKey);

export default function PagePaiementProf() {
  const router = useRouter();
  const [methode, setMethode] = useState<'cash' | 'carte'>('cash');
  const [modeEspeces, setModeEspeces] = useState<'cashplus' | 'wafacash'>('cashplus');
  const [modeCarte, setModeCarte] = useState<'rib' | 'telephone'>('rib');

  const [codeTransfert, setCodeTransfert] = useState('');
  const [nomExpediteur, setNomExpediteur] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState<any>({});

  // Chargement anti-cache sécurisé du localStorage
  useEffect(() => {
    // Empêcher l'utilisation de données périmées en forçant la lecture fraîche
    const savedData = localStorage.getItem('pending_prof_data');
    if (savedData) {
      try {
        const parsed = JSON.parse(savedData);
        setFormData(parsed);
        const fullName = `${parsed.Prénom || parsed.prenom || ''} ${parsed.Nom || parsed.nom || ''}`.trim();
        if (fullName) {
          setNomExpediteur(fullName);
        }
      } catch (err) {
        console.error("Erreur lors du parsing du localStorage :", err);
        localStorage.removeItem('pending_prof_data'); // Nettoyage si corrompu
      }
    }
  }, []);

  const mesCoordonnees = {
    nomComplet: "Amal Berrada", 
    telephone: "0600000000",        
    rib: "0123 4567 8901 2345 6789 0123", 
    ville: "Casablanca"
  };

  const handleCopy = (text: string, fieldKey: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldKey);
    setTimeout(() => {
      setCopiedField(null);
    }, 2000);
  };

  const isValid = codeTransfert.trim().length >= 4 && nomExpediteur.trim().length > 2;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid || loading) return;

    setLoading(true);

    try {
      // 1. Récupération fraîche directe sans passer par l'état potentiellement en cache
      const rawStorageData = localStorage.getItem('pending_prof_data');
      const dataFromStorage = rawStorageData ? JSON.parse(rawStorageData) : {};

      const payload = {
        Nom: dataFromStorage.Nom || dataFromStorage.nom || nomExpediteur,
        Prénom: dataFromStorage.Prénom || dataFromStorage.prenom || '',
        age: dataFromStorage.age !== undefined && dataFromStorage.age !== '' ? Number(dataFromStorage.age) : null,
        ville: dataFromStorage.ville || dataFromStorage.Ville || '',
        profession: dataFromStorage.profession || '',
        matiere: dataFromStorage.matiere || dataFromStorage.Matiere || '',
        niveau: dataFromStorage.niveau || dataFromStorage.Niveau || [],
        'dernier diplome': dataFromStorage['dernier diplome'] || dataFromStorage.dernierDiplome || dataFromStorage.diplome || '',
        experience: dataFromStorage.experience || '',
        statut: dataFromStorage.statut || '',
        type_cours: dataFromStorage.type_cours || [],
        tarif: dataFromStorage.tarif !== undefined ? Number(dataFromStorage.tarif) : 10,
        distance_max: dataFromStorage.distance_max || '0',
        frais_deplacement: dataFromStorage.frais_deplacement || '0',
        disponibilites: dataFromStorage.disponibilites || [],
        email: dataFromStorage.email || dataFromStorage.Email || '',
        telephone: dataFromStorage.telephone ? String(dataFromStorage.telephone) : null,
        'numero de transaction': methode === 'carte' ? codeTransfert.trim() : null,
        'numero de recu': methode === 'cash' ? codeTransfert.trim() : null,
        'date de demande': new Date().toISOString(),
        photo_URL: dataFromStorage.photo_URL || dataFromStorage.photoUrl || dataFromStorage.photo || ''
      };

      const { error } = await supabase.from('requests').insert([payload]);

      if (error) {
        console.error("Erreur Supabase détaillée :", error);
        alert("Erreur lors de l'enregistrement : " + error.message);
        setLoading(false);
        return;
      }

      // 2. Nettoyage radical du cache local pour éviter les doublons ou données résiduelles
      localStorage.removeItem('pending_prof_data');
      
      // 3. Forcer le rafraîchissement du routeur Next.js pour vider le cache de navigation
      router.refresh();

      setIsSubmitted(true);
    } catch (err) {
      console.error("Erreur inattendue :", err);
      alert("Une erreur est survenue. Veuillez réessayer.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-canvas text-gray-900 font-sans flex flex-col justify-between selection:bg-brand-600 selection:text-white relative overflow-hidden">

      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[350px] bg-gradient-to-b from-red-50/60 to-transparent rounded-full blur-3xl pointer-events-none -z-10" />

      <header className="w-full max-w-4xl mx-auto px-6 py-6 flex items-center justify-between">
        <Logo href="/" size="lg" />
      </header>

      <div className="flex-1 max-w-lg mx-auto px-6 py-8 w-full my-auto space-y-6">

        {!isSubmitted ? (
          <>
            <div className="text-center space-y-2">
              <div className="w-12 h-12 bg-red-50 text-brand-600 rounded-2xl flex items-center justify-center mx-auto shadow-sm">
                <Wallet className="w-6 h-6" />
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
                Activation de votre profil
              </h1>
              <p className="text-sm text-gray-500">
                Frais d'activation uniques pour publier votre profil : <span className="font-bold text-gray-900">10 DH</span>
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setMethode('cash')}
                className={`p-3.5 rounded-2xl border text-center transition cursor-pointer font-bold text-xs sm:text-sm flex items-center justify-center gap-2 ${
                  methode === 'cash'
                    ? 'bg-white border-brand-600 text-brand-600 shadow-sm ring-2 ring-red-500/10'
                    : 'bg-white/60 border-gray-200 text-gray-600 hover:bg-white'
                }`}
              >
                <Building2 className="w-4 h-4" />
                CashPlus / WafaCash
              </button>
              <button
                type="button"
                onClick={() => setMethode('carte')}
                className={`p-3.5 rounded-2xl border text-center transition cursor-pointer font-bold text-xs sm:text-sm flex items-center justify-center gap-2 ${
                  methode === 'carte'
                    ? 'bg-white border-brand-600 text-brand-600 shadow-sm ring-2 ring-red-500/10'
                    : 'bg-white/60 border-gray-200 text-gray-600 hover:bg-white'
                }`}
              >
                <CreditCard className="w-4 h-4" />
                Virement / App Mobile
              </button>
            </div>

            {methode === 'cash' && (
              <div className="space-y-4 animate-in fade-in">
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setModeEspeces('cashplus')}
                    className={`py-2 px-3 rounded-xl border text-xs font-bold transition cursor-pointer ${
                      modeEspeces === 'cashplus' ? 'bg-red-50 border-brand-600 text-brand-600' : 'bg-white border-gray-200 text-gray-500'
                    }`}
                  >
                    CashPlus
                  </button>
                  <button
                    type="button"
                    onClick={() => setModeEspeces('wafacash')}
                    className={`py-2 px-3 rounded-xl border text-xs font-bold transition cursor-pointer ${
                      modeEspeces === 'wafacash' ? 'bg-red-50 border-brand-600 text-brand-600' : 'bg-white border-gray-200 text-gray-500'
                    }`}
                  >
                    WafaCash
                  </button>
                </div>

                <div className="bg-gray-50 border border-gray-200/80 rounded-2xl p-4 space-y-3">
                  <h2 className="text-xs font-black uppercase tracking-wider text-gray-500">
                    1. Envoyez 10 DH en agence {modeEspeces} à :
                  </h2>
                  <div className="bg-white p-3.5 rounded-xl border border-gray-200/60 space-y-2 text-xs">
                    <div className="flex justify-between items-center"><span className="text-gray-500">Nom :</span><span className="font-bold">{mesCoordonnees.nomComplet}</span></div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-500">Téléphone :</span>
                      <button 
                        type="button"
                        onClick={() => handleCopy(`+212 ${mesCoordonnees.telephone}`, 'tel-cash')}
                        className="flex items-center gap-1.5 font-bold text-gray-900 hover:text-brand-600 transition cursor-pointer"
                      >
                        <span>+212 {mesCoordonnees.telephone}</span>
                        {copiedField === 'tel-cash' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-gray-400" />}
                      </button>
                    </div>
                    <div className="flex justify-between items-center"><span className="text-gray-500">Ville :</span><span className="font-bold">{mesCoordonnees.ville}</span></div>
                  </div>
                </div>
              </div>
            )}

            {methode === 'carte' && (
              <div className="space-y-4 animate-in fade-in">
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setModeCarte('rib')}
                    className={`py-2 px-3 rounded-xl border text-xs font-bold transition cursor-pointer ${
                      modeCarte === 'rib' ? 'bg-red-50 border-brand-600 text-brand-600' : 'bg-white border-gray-200 text-gray-500'
                    }`}
                  >
                    Par RIB Bancaire
                  </button>
                  <button
                    type="button"
                    onClick={() => setModeCarte('telephone')}
                    className={`py-2 px-3 rounded-xl border text-xs font-bold transition cursor-pointer ${
                      modeCarte === 'telephone' ? 'bg-red-50 border-brand-600 text-brand-600' : 'bg-white border-gray-200 text-gray-500'
                    }`}
                  >
                    Par App Mobile (Téléphone)
                  </button>
                </div>

                <div className="bg-gray-50 border border-gray-200/80 rounded-2xl p-4 space-y-3">
                  <h2 className="text-xs font-black uppercase tracking-wider text-gray-500">
                    1. Effectuez un virement de 10 DH :
                  </h2>
                  <div className="bg-white p-3.5 rounded-xl border border-gray-200/60 space-y-1.5 text-xs">
                    {modeCarte === 'rib' ? (
                      <div className="space-y-1.5">
                        <div className="flex justify-between items-center">
                          <span className="text-gray-500">Notre RIB :</span>
                          {copiedField === 'rib' && <span className="text-emerald-600 font-bold text-[10px]">Copié !</span>}
                        </div>
                        <div 
                          onClick={() => handleCopy(mesCoordonnees.rib, 'rib')}
                          className="font-mono font-bold text-gray-900 bg-gray-50 p-2.5 rounded border flex items-center justify-between cursor-pointer hover:bg-gray-100 transition group"
                        >
                          <span>{mesCoordonnees.rib}</span>
                          <Copy className="w-4 h-4 text-gray-400 group-hover:text-gray-700" />
                        </div>
                      </div>
                    ) : (
                      <div className="flex justify-between items-center">
                        <span className="text-gray-500">Numéro de compte (App Mobile) :</span>
                        <button 
                          type="button"
                          onClick={() => handleCopy(`+212 ${mesCoordonnees.telephone}`, 'tel-mobile')}
                          className="flex items-center gap-1.5 font-bold text-gray-900 hover:text-brand-600 transition cursor-pointer"
                        >
                          <span>+212 {mesCoordonnees.telephone}</span>
                          {copiedField === 'tel-mobile' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-gray-400" />}
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4 pt-2 border-t border-gray-100">
              <h2 className="text-xs font-black uppercase tracking-wider text-gray-500 flex items-center gap-2">
                <Hash className="w-4 h-4 text-brand-600" />
                2. Confirmez votre paiement
              </h2>

              <div className="space-y-3">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-700">Votre Nom et Prénom</label>
                  <div className="flex items-center rounded-xl bg-white border border-gray-200 focus-within:border-brand-600 overflow-hidden shadow-sm">
                    <span className="px-3.5 text-gray-400"><User className="w-4 h-4" /></span>
                    <input 
                      type="text"
                      placeholder="Ex : Youssef El Amrani"
                      value={nomExpediteur}
                      onChange={(e) => setNomExpediteur(e.target.value)}
                      className="w-full p-3.5 text-sm font-medium focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-700">
                    {methode === 'cash' ? "Code de transfert / Numéro de reçu" : "Référence du virement / Numéro de transaction"}
                  </label>
                  <div className="flex items-center rounded-xl bg-white border border-gray-200 focus-within:border-brand-600 overflow-hidden shadow-sm">
                    <span className="px-3.5 text-gray-400"><Hash className="w-4 h-4" /></span>
                    <input 
                      type="text"
                      placeholder={methode === 'cash' ? "Ex : 123456789" : "Ex : 98765432"}
                      value={codeTransfert}
                      onChange={(e) => setCodeTransfert(e.target.value)}
                      className="w-full p-3.5 text-sm font-medium focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={!isValid || loading}
                className={`w-full py-4 font-bold text-sm rounded-xl transition shadow-lg flex items-center justify-center gap-2 cursor-pointer ${
                  isValid && !loading
                    ? 'bg-brand-600 hover:bg-brand-700 text-white shadow-brand-500/25' 
                    : 'bg-gray-100 text-gray-400 cursor-not-allowed shadow-none'
                }`}
              >
                <span>{loading ? "Enregistrement en cours..." : "Soumettre ma preuve de paiement"}</span>
                {!loading && <ArrowRight className="w-4 h-4" />}
              </button>
            </form>
          </>
        ) : (
          <div className="bg-white border border-gray-200 rounded-3xl p-8 text-center space-y-4 shadow-sm animate-in fade-in zoom-in-95">
            <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h2 className="text-2xl font-extrabold text-gray-900">Demande enregistrée !</h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              Nous allons vérifier votre paiement de 10 DH. Votre profil sera validé et publié très rapidement sur ProfMaroc.
            </p>
            <div className="pt-4">
              <Link 
                href="/"
                className="inline-block w-full py-3.5 bg-gray-900 hover:bg-gray-800 text-white font-bold text-sm rounded-xl transition shadow-md"
              >
                Retour à l'accueil
              </Link>
            </div>
          </div>
        )}

      </div>

      <footer className="w-full py-5 text-center text-xs text-gray-400 font-medium border-t border-gray-100">
        © 2026 ProfMaroc — Tous droits réservés.
      </footer>
    </main>
  );
}

```

### app\donner-cours\titre\page.tsx
Last modified: 2026-11-12T19:42:30.372Z
Size: 33.50 KB

```typescript
'use client';

import { useRouter } from 'next/navigation';
import Logo from '@/app/components/Logo';
import { useState } from 'react';
import { 
  BookOpen, Award, Briefcase, 
  User, Calendar, UserCheck, ChevronRight, Camera, X, Upload, Mail, Phone, AlertCircle,
  Crown, Star, Award as AwardIcon, Sparkles, MapPin, Navigation, Coins, Clock, Info, Laptop, Home as HomeIcon, GraduationCap
} from 'lucide-react';
import Link from 'next/link';

// Configuration des badges selon l'expérience
const EXPERIENCE_BADGES: Record<string, { label: string; icon: any; color: string; bg: string; border: string; desc: string }> = {
  debutant: {
    label: 'Professeur Passionné',
    icon: Sparkles,
    color: 'text-emerald-700',
    bg: 'bg-emerald-50',
    border: 'border-emerald-200',
    desc: 'Bienvenue ! Votre enthousiasme est votre plus grand atout pour faire progresser vos élèves.'
  },
  '1-3ans': {
    label: 'Professeur Confirmé',
    icon: AwardIcon,
    color: 'text-blue-700',
    bg: 'bg-blue-50',
    border: 'border-blue-200',
    desc: 'Vous possédez une solide expérience pédagogique et une méthodologie éprouvée.'
  },
  '3-5ans': {
    label: 'Professeur Expert',
    icon: Star,
    color: 'text-amber-700',
    bg: 'bg-amber-50',
    border: 'border-amber-200',
    desc: 'Excellente maîtrise du programme et accompagnement sur-mesure reconnu.'
  },
  '5plus': {
    label: 'Professeur Ambassadeur',
    icon: Crown,
    color: 'text-purple-700',
    bg: 'bg-purple-50',
    border: 'border-purple-200',
    desc: 'Statut Prestige ! Votre grande expertise fait de vous un pilier de notre communauté.'
  }
};

const NIVEAUX = [
  { id: 'primaire', label: 'Primaire' },
  { id: 'college', label: 'Collège' },
  { id: 'lycee', label: 'Lycée' },
  { id: 'superieure', label: 'Études supérieures' }
];

const DAYS = [
  { id: 'lu', label: 'Lu' },
  { id: 'ma', label: 'Ma' },
  { id: 'me', label: 'Me' },
  { id: 'je', label: 'Je' },
  { id: 've', label: 'Ve' },
  { id: 'sa', label: 'Sa' },
  { id: 'di', label: 'Di' }
];

const PERIODS = [
  { id: 'matin', label: 'Matin' },
  { id: 'midi', label: 'Midi' },
  { id: 'apresmidi', label: 'Après-midi' }
];

export default function ProfilProfesseurPage() {
  const router = useRouter();

  // États du formulaire
  const [nom, setNom] = useState('');
  const [prenom, setPrenom] = useState('');
  const [age, setAge] = useState('');
  const [ville, setVille] = useState('');
  const [profession, setProfession] = useState('');
  const [matiere, setMatiere] = useState('');
  const [niveau, setNiveau] = useState<string[]>([]);
  const [diplome, setDiplome] = useState('');
  const [experience, setExperience] = useState('');
  
  // Type de cours & Tarif
  const [typeCours, setTypeCours] = useState<string[]>(['domicile', 'enligne']);
  const [tarifHoraire, setTarifHoraire] = useState('');

  // Déplacement & distance
  const [distanceMax, setDistanceMax] = useState<string>('0');
  const [fraisDeplacement, setFraisDeplacement] = useState<string>('0');

  // Planning / Disponibilité
  const [disponibilites, setDisponibilites] = useState<string[]>([
    'matin-sa', 'matin-di',
    'midi-sa', 'midi-di',
    'apresmidi-lu', 'apresmidi-ma', 'apresmidi-me', 'apresmidi-je', 'apresmidi-ve', 'apresmidi-sa', 'apresmidi-di'
  ]);

  // Coordonnées & Photo
  const [email, setEmail] = useState('');
  const [telephone, setTelephone] = useState(''); 
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageError, setImageError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Gestion multi-sélection Niveau (Maximum 2 choix)
  const toggleNiveau = (id: string) => {
    if (niveau.includes(id)) {
      setNiveau(niveau.filter(item => item !== id));
    } else {
      if (niveau.length >= 2) {
        alert("Vous pouvez sélectionner 2 niveaux maximum.");
        return;
      }
      setNiveau([...niveau, id]);
    }
  };

  // Gestion multi-sélection Type de cours
  const toggleTypeCours = (id: string) => {
    if (typeCours.includes(id)) {
      if (typeCours.length === 1) return;
      setTypeCours(typeCours.filter(item => item !== id));
    } else {
      setTypeCours([...typeCours, id]);
    }
  };

  // Toggle de la sélection des créneaux
  const toggleDisponibilite = (periodId: string, dayId: string) => {
    const key = `${periodId}-${dayId}`;
    if (disponibilites.includes(key)) {
      setDisponibilites(disponibilites.filter((item) => item !== key));
    } else {
      setDisponibilites([...disponibilites, key]);
    }
  };

  // Formatting & restriction du téléphone marocain
  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let raw = e.target.value.replace(/\D/g, ''); 
    if (raw.startsWith('0')) {
      raw = raw.substring(1);
    }
    if (raw.length <= 9) {
      setTelephone(raw);
    }
  };

  // Traitement d'image & compression
  const processImageFile = (file: File) => {
    setImageError(null);
    const MAX_SIZE_MB = 5;
    const MAX_BYTES = MAX_SIZE_MB * 1024 * 1024;

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;

        const maxDimension = 1200;
        if (width > maxDimension || height > maxDimension) {
          if (width > height) {
            height = Math.round((height * maxDimension) / width);
            width = maxDimension;
          } else {
            width = Math.round((width * maxDimension) / height);
            height = maxDimension;
          }
        }

        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext('2d');
        ctx?.drawImage(img, 0, 0, width, height);

        const compressedBase64 = canvas.toDataURL('image/jpeg', 0.8);
        const head = 'data:image/jpeg;base64,';
        const sizeInBytes = Math.round((compressedBase64.length - head.length) * 3 / 4);

        if (sizeInBytes > MAX_BYTES) {
          setImageError("La photo dépasse 5 Mo. Veuillez choisir un fichier plus léger.");
        } else {
          setImagePreview(compressedBase64);
        }
      };
      img.src = event.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processImageFile(file);
  };

  const handleRemoveImage = () => {
    setImagePreview(null);
    setImageError(null);
  };

  const isPhoneValid = telephone.length === 9;

  const isValid = 
    nom.trim() !== '' && 
    prenom.trim() !== '' && 
    age.trim() !== '' && 
    ville.trim() !== '' &&
    profession.trim() !== '' && 
    matiere.trim() !== '' && 
    niveau.length > 0 &&
    diplome.trim() !== '' && 
    experience.trim() !== '' &&
    tarifHoraire.trim() !== '' &&
    typeCours.length > 0 &&
    email.trim() !== '' && 
    isPhoneValid &&
    imagePreview !== null;

  const currentBadge = experience ? EXPERIENCE_BADGES[experience] : null;

  // Sauvegarde sécurisée dans le localStorage (incluant le tableau niveau)
  const handleNext = async () => {
    if (!isValid) return;
    setIsLoading(true);

    try {
      const fullPhone = `+212${telephone}`;
      
      const existingData = JSON.parse(localStorage.getItem('pending_prof_data') || '{}');

      const currentFormData = {
        Nom: nom.trim(),
        Prénom: prenom.trim(),
        age: parseInt(age, 10) || 0,
        ville: ville.trim(),
        profession: profession.trim(),
        matiere: matiere.trim(),
        niveau: niveau, // Stocke les 1 ou 2 niveaux sélectionnés (ex: ['college', 'lycee'])[cite: 1]
        'dernier diplome': diplome.trim(),
        experience,
        statut: currentBadge?.label || '',
        type_cours: typeCours,
        tarif: parseFloat(tarifHoraire) || 0,
        distance_max: distanceMax,
        frais_deplacement: fraisDeplacement,
        disponibilites,
        email: email.trim(),
        telephone: fullPhone,
        photo_URL: imagePreview
      };

      const mergedData = {
        ...existingData,
        ...currentFormData
      };

      localStorage.setItem('pending_prof_data', JSON.stringify(mergedData));

      router.push('/donner-cours/payement');
    } catch (err) {
      console.error("Erreur lors de la sauvegarde temporaire :", err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-canvas text-gray-900 font-sans flex flex-col justify-between selection:bg-brand-600 selection:text-white relative overflow-hidden">
      
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[350px] bg-gradient-to-b from-red-50/60 to-transparent rounded-full blur-3xl pointer-events-none -z-10" />

      {/* Header */}
      <header className="w-full max-w-4xl mx-auto px-6 py-6 flex items-center justify-between">
        <Logo href="/" size="lg" />
      </header>

      {/* Contenu principal : Formulaire Centré */}
      <div className="flex-1 max-w-2xl mx-auto px-6 py-8 w-full my-auto space-y-8">
        
        <div className="text-center space-y-2">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
            Présentez-vous aux <span className="text-brand-600">élèves</span>
          </h1>
          <p className="text-sm text-gray-500 max-w-md mx-auto">
            Un profil clair et bien renseigné rassure les parents et vous permet de trouver rapidement des élèves.
          </p>
        </div>

        <div className="space-y-6">
          
          {/* 1. INFORMATIONS PERSONNELLES */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-700 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-brand-600" />
                Prénom
              </label>
              <input 
                type="text"
                placeholder="Ex : Youssef"
                value={prenom}
                onChange={(e) => setPrenom(e.target.value)}
                className="w-full p-3.5 bg-white border border-gray-200 rounded-xl text-sm font-medium focus:outline-none focus:border-brand-600 focus:ring-4 focus:ring-brand-500/15 shadow-sm transition"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-700 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-brand-600" />
                Nom
              </label>
              <input 
                type="text"
                placeholder="Ex : El Amrani"
                value={nom}
                onChange={(e) => setNom(e.target.value)}
                className="w-full p-3.5 bg-white border border-gray-200 rounded-xl text-sm font-medium focus:outline-none focus:border-brand-600 focus:ring-4 focus:ring-brand-500/15 shadow-sm transition"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-700 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-brand-600" />
                Âge
              </label>
              <input 
                type="number"
                placeholder="Ex : 24"
                min="18"
                max="99"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                className="w-full p-3.5 bg-white border border-gray-200 rounded-xl text-sm font-medium focus:outline-none focus:border-brand-600 focus:ring-4 focus:ring-brand-500/15 shadow-sm transition"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-700 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-brand-600" />
                Ville
              </label>
              <input 
                type="text"
                placeholder="Ex : Casablanca, Rabat, Marrakech..."
                value={ville}
                onChange={(e) => setVille(e.target.value)}
                className="w-full p-3.5 bg-white border border-gray-200 rounded-xl text-sm font-medium focus:outline-none focus:border-brand-600 focus:ring-4 focus:ring-brand-500/15 shadow-sm transition"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-gray-700 flex items-center gap-1.5">
              <UserCheck className="w-3.5 h-3.5 text-brand-600" />
              Profession actuelle
            </label>
            <input 
              type="text"
              placeholder="Ex : Étudiant en Médecine, Ingénieur, Prof..."
              value={profession}
              onChange={(e) => setProfession(e.target.value)}
              className="w-full p-3.5 bg-white border border-gray-200 rounded-xl text-sm font-medium focus:outline-none focus:border-brand-600 focus:ring-4 focus:ring-brand-500/15 shadow-sm transition"
            />
          </div>

          {/* 2. PARCOURS ACADÉMIQUE & NIVEAU */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-gray-700 flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-brand-600" />
              Matière(s) enseignée(s)
            </label>
            <input 
              type="text"
              placeholder="Ex : Mathématiques, Physique-Chimie, Français..."
              value={matiere}
              onChange={(e) => setMatiere(e.target.value)}
              className="w-full p-3.5 bg-white border border-gray-200 rounded-xl text-sm font-medium focus:outline-none focus:border-brand-600 focus:ring-4 focus:ring-brand-500/15 shadow-sm transition"
            />
          </div>

          {/* SÉLECTION NIVEAU (Maximum 2 choix) */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-gray-700 flex items-center gap-1.5">
                <GraduationCap className="w-3.5 h-3.5 text-brand-600" />
                Niveau(x) enseigné(s) (Maximum 2 choix)
              </label>
              <span className="text-[11px] text-gray-400 font-medium">{niveau.length}/2 sélectionnés</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {NIVEAUX.map((item) => {
                const isSelected = niveau.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleNiveau(item.id)}
                    className={`p-3 rounded-xl border text-xs font-bold transition flex items-center justify-center cursor-pointer ${
                      isSelected 
                        ? 'bg-white border-brand-600 text-brand-600 shadow-sm ring-2 ring-red-500/10' 
                        : 'bg-white/80 border-gray-200 text-gray-600 hover:bg-white'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-gray-700 flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5 text-brand-600" />
              Dernier diplôme ou Niveau d'études
            </label>
            <input 
              type="text"
              placeholder="Ex : Licence en Mathématiques / Élève-Ingénieur à l'EHTP"
              value={diplome}
              onChange={(e) => setDiplome(e.target.value)}
              className="w-full p-3.5 bg-white border border-gray-200 rounded-xl text-sm font-medium focus:outline-none focus:border-brand-600 focus:ring-4 focus:ring-brand-500/15 shadow-sm transition"
            />
          </div>

          {/* SÉLECTION EXPÉRIENCE & BADGE */}
          <div className="space-y-3">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-700 flex items-center gap-1.5">
                <Briefcase className="w-3.5 h-3.5 text-brand-600" />
                Expérience dans le soutien scolaire
              </label>
              <select
                value={experience}
                onChange={(e) => setExperience(e.target.value)}
                className="w-full p-3.5 bg-white border border-gray-200 rounded-xl text-sm font-medium text-gray-700 focus:outline-none focus:border-brand-600 focus:ring-4 focus:ring-brand-500/15 shadow-sm transition"
              >
                <option value="">Sélectionnez votre expérience...</option>
                <option value="debutant">Débutant (Moins d'1 an)</option>
                <option value="1-3ans">1 à 3 ans d'expérience</option>
                <option value="3-5ans">3 à 5 ans d'expérience</option>
                <option value="5plus">Plus de 5 ans d'expérience</option>
              </select>
            </div>

            {currentBadge && (
              <div className={`p-4 rounded-2xl border ${currentBadge.bg} ${currentBadge.border} transition-all duration-300 animate-in fade-in slide-in-from-top-2`}>
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-sm shrink-0 ${currentBadge.color}`}>
                    <currentBadge.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className={`text-xs font-black uppercase tracking-wider ${currentBadge.color}`}>
                        Statut attribué :
                      </span>
                      <span className={`text-xs font-black px-2.5 py-0.5 rounded-full bg-white border ${currentBadge.border} ${currentBadge.color}`}>
                        {currentBadge.label}
                      </span>
                    </div>
                    <p className="text-xs text-gray-600 font-medium mt-1">
                      {currentBadge.desc}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* 3. TYPE DE COURS ET TARIF */}
          <div className="space-y-4 bg-gray-50/80 p-5 rounded-2xl border border-gray-200/60">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-800 flex items-center gap-1.5">
                <HomeIcon className="w-4 h-4 text-brand-600" />
                Où proposez-vous vos cours ? (Vous pouvez choisir les deux)
              </label>
              <div className="grid grid-cols-2 gap-3 pt-1">
                {[
                  { id: 'domicile', label: 'À domicile', icon: HomeIcon, desc: 'Chez l\'élève' },
                  { id: 'enligne', label: 'En ligne', icon: Laptop, desc: 'Visio-conférence' }
                ].map((item) => {
                  const isSelected = typeCours.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => toggleTypeCours(item.id)}
                      className={`p-3.5 rounded-xl border text-left transition flex items-center gap-3 cursor-pointer ${
                        isSelected 
                          ? 'bg-white border-brand-600 text-gray-900 shadow-sm ring-2 ring-red-500/10' 
                          : 'bg-white/60 border-gray-200 text-gray-500 hover:bg-white'
                      }`}
                    >
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${isSelected ? 'bg-red-50 text-brand-600' : 'bg-gray-100 text-gray-400'}`}>
                        <item.icon className="w-4 h-4" />
                      </div>
                      <div>
                        <p className={`text-xs font-bold ${isSelected ? 'text-gray-900' : 'text-gray-600'}`}>{item.label}</p>
                        <p className="text-[10px] text-gray-400">{item.desc}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-1.5 pt-2 border-t border-gray-200/60">
              <label className="text-xs font-bold text-gray-800 flex items-center gap-1.5">
                <Coins className="w-4 h-4 text-brand-600" />
                Tarif horaire souhaité
              </label>
              <div className="flex items-center rounded-xl bg-white border border-gray-200 focus-within:border-brand-600 transition overflow-hidden shadow-sm">
                <input 
                  type="number"
                  placeholder="Ex : 100 ou 120"
                  value={tarifHoraire}
                  onChange={(e) => setTarifHoraire(e.target.value)}
                  className="w-full p-3 text-xs font-medium focus:outline-none"
                />
                <span className="px-4 py-3 bg-gray-100 text-gray-700 font-bold text-xs border-l border-gray-200 shrink-0">
                  DH / heure
                </span>
              </div>
              <p className="text-[10px] text-gray-400">
                Indiquez le montant net que vous souhaitez gagner par heure de cours.
              </p>
            </div>
          </div>

          {/* 4. MOBILITÉ ET FRAIS DE DÉPLACEMENT */}
          <div className="space-y-4 bg-gray-50/80 p-5 rounded-2xl border border-gray-200/60">
            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-800 flex items-center gap-1.5">
                <Navigation className="w-4 h-4 text-brand-600" />
                Jusqu'à quelle distance pouvez-vous vous déplacer chez l'élève ?
              </label>
              <p className="text-[11px] text-gray-500">
                Sélectionnez 0 km si vous donnez vos cours uniquement en ligne.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {[
                { value: '0', label: '0 km (Non)' },
                { value: '5', label: 'Jusqu\'à 5 km' },
                { value: '10', label: 'Jusqu\'à 10 km' },
                { value: '20', label: 'Plus de 15 km' }
              ].map((item) => (
                <button
                  key={item.value}
                  type="button"
                  onClick={() => {
                    setDistanceMax(item.value);
                    if (item.value === '0') setFraisDeplacement('0');
                  }}
                  className={`p-3 rounded-xl border text-xs font-bold transition flex items-center justify-center cursor-pointer ${
                    distanceMax === item.value
                      ? 'bg-white border-brand-600 text-brand-600 shadow-sm ring-2 ring-red-500/10'
                      : 'bg-white/80 border-gray-200 text-gray-600 hover:bg-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {distanceMax !== '0' && (
              <div className="space-y-2 pt-2 border-t border-gray-200/60 animate-in fade-in slide-in-from-top-1">
                <label className="text-xs font-bold text-gray-700 flex items-center gap-1.5">
                  <Coins className="w-3.5 h-3.5 text-brand-600" />
                  Frais de déplacement supplémentaires (optionnel)
                </label>
                
                <div className="flex items-center rounded-xl bg-white border border-gray-200 focus-within:border-brand-600 transition overflow-hidden shadow-sm">
                  <input 
                    type="number"
                    placeholder="Ex : 20 ou 30 (Laissez 0 si inclus)"
                    value={fraisDeplacement}
                    onChange={(e) => setFraisDeplacement(e.target.value)}
                    className="w-full p-3 text-xs font-medium focus:outline-none"
                  />
                  <span className="px-3.5 py-3 bg-gray-100 text-gray-600 font-bold text-xs border-l border-gray-200 shrink-0">
                    DH / séance
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* 5. PLANNING / DISPONIBILITÉ */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center justify-between">
              <label className="text-sm font-extrabold text-gray-900 flex items-center gap-2">
                <Clock className="w-4 h-4 text-brand-600" />
                Disponibilité
              </label>
            </div>

            <div className="p-4 sm:p-6 bg-white border border-gray-200/80 rounded-2xl shadow-sm overflow-x-auto">
              <table className="w-full text-center border-collapse min-w-[320px]">
                <thead>
                  <tr className="border-b border-gray-100">
                    <th className="py-2 text-left w-1/4"></th>
                    {DAYS.map((day) => (
                      <th key={day.id} className="py-2 text-sm font-bold text-gray-900">
                        {day.label}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {PERIODS.map((period) => (
                    <tr key={period.id} className="border-b border-gray-50/80 last:border-none">
                      <td className="py-3 text-left text-xs font-semibold text-gray-700">
                        {period.label}
                      </td>
                      {DAYS.map((day) => {
                        const isSelected = disponibilites.includes(`${period.id}-${day.id}`);
                        return (
                          <td key={day.id} className="py-3 align-middle">
                            <button
                              type="button"
                              onClick={() => toggleDisponibilite(period.id, day.id)}
                              className="inline-flex items-center justify-center p-1 cursor-pointer focus:outline-none group"
                            >
                              <span 
                                className={`w-6 h-6 sm:w-7 sm:h-7 rounded-full transition-all duration-200 flex items-center justify-center ${
                                  isSelected 
                                    ? 'bg-[#BCE3FF] ring-2 ring-blue-300/40 scale-100' 
                                    : 'bg-gray-100 hover:bg-gray-200/80 scale-90 opacity-60'
                                }`}
                              />
                            </button>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex items-start gap-2 text-xs text-blue-700 bg-blue-50/70 border border-blue-100 p-3.5 rounded-xl font-medium">
              <Info className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
              <span>
                Ne vous inquiétez pas ! Vous pourrez modifier votre planning à tout moment depuis votre tableau de bord.
              </span>
            </div>
          </div>

          {/* 6. COORDONNÉES */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-700 flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-brand-600" />
                Adresse e-mail
              </label>
              <input 
                type="email"
                placeholder="Ex : youssef@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full p-3.5 bg-white border border-gray-200 rounded-xl text-sm font-medium focus:outline-none focus:border-brand-600 focus:ring-4 focus:ring-brand-500/15 shadow-sm transition"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-700 flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-brand-600" />
                Numéro de téléphone
              </label>
              <div className="flex items-center rounded-xl bg-white border border-gray-200 focus-within:border-brand-600 focus-within:ring-4 focus-within:ring-red-500/10 shadow-sm transition overflow-hidden">
                <span className="px-3.5 py-3.5 bg-gray-100/80 text-gray-700 font-bold text-xs sm:text-sm border-r border-gray-200 shrink-0">
                  🇲🇦 +212
                </span>
                <input 
                  type="tel"
                  placeholder="6 61 23 45 67"
                  value={telephone}
                  onChange={handlePhoneChange}
                  className="w-full p-3.5 bg-transparent text-sm font-medium focus:outline-none"
                />
              </div>
              {telephone.length > 0 && !isPhoneValid && (
                <p className="text-[10px] text-amber-600 font-medium">
                  Saisissez exactement 9 chiffres après +212 (ex: 661234567)
                </p>
              )}
            </div>
          </div>

          {/* 7. PHOTO DE PROFIL */}
          <div className="space-y-2 pt-1">
            <label className="text-xs font-bold text-gray-700 flex items-center gap-1.5">
              <Camera className="w-4 h-4 text-brand-600" />
              Photo de profil
            </label>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              {imagePreview ? (
                <div className="relative w-24 h-24 rounded-2xl overflow-hidden border-2 border-brand-600 shadow-md group shrink-0">
                  <img 
                    src={imagePreview} 
                    alt="Aperçu photo" 
                    className="w-full h-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={handleRemoveImage}
                    className="absolute top-1.5 right-1.5 bg-black/70 hover:bg-red-600 text-white p-1 rounded-full transition cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <label className="flex-1 border-2 border-dashed border-gray-200 hover:border-brand-600 bg-white hover:bg-red-50/10 p-4 rounded-2xl flex items-center justify-center gap-3 cursor-pointer transition text-gray-500 hover:text-brand-600">
                  <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center text-brand-600 shrink-0">
                    <Upload className="w-5 h-5" />
                  </div>
                  <div className="text-left">
                    <p className="text-xs font-bold text-gray-800">Prendre ou importer une photo</p>
                    <p className="text-[11px] text-gray-400">JPG, PNG (Max 5Mo)</p>
                  </div>
                  <input 
                    type="file" 
                    accept="image/*"
                    onChange={handleImageChange}
                    className="hidden" 
                  />
                </label>
              )}
            </div>

            {imageError && (
              <div className="flex items-center gap-1.5 text-xs text-red-600 font-medium pt-1">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{imageError}</span>
              </div>
            )}
          </div>

        </div>

        {/* Boutons de navigation */}
        <div className="pt-6 flex items-center gap-4 border-t border-gray-100">
          <button
            onClick={() => router.push('/donner-cours')}
            className="px-6 py-3.5 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-sm rounded-xl transition cursor-pointer"
          >
            Retour
          </button>
          <button
            disabled={!isValid || isLoading}
            onClick={handleNext}
            className={`flex-1 py-3.5 font-bold text-sm rounded-xl transition shadow-lg flex items-center justify-center gap-2 cursor-pointer ${
              isValid 
                ? 'bg-brand-600 hover:bg-brand-700 text-white shadow-brand-500/25' 
                : 'bg-gray-100 text-gray-400 cursor-not-allowed shadow-none'
            }`}
          >
            <span>{isLoading ? 'Enregistrement...' : 'Suivant'}</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

      </div>

      {/* Footer */}
      <footer className="w-full py-5 text-center text-xs text-gray-400 font-medium border-t border-gray-100">
        © 2026 ProfMaroc — Tous droits réservés.
      </footer>
    </main>
  );
}

```

### app\eleves\page.tsx
Last modified: 2026-11-07T12:44:22.102Z
Size: 12.12 KB

```typescript
'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Search, MapPin, BookOpen, Filter, User, Calendar, CheckCircle2, DollarSign, Loader2 } from 'lucide-react';
import { supabase } from '@/lib/supabase';

interface StudentRequest {
  id: string;
  title?: string;
  titre?: string;
  student_name?: string;
  nom_eleve?: string;
  subject?: string;
  matiere?: string;
  city?: string;
  ville?: string;
  budget?: string | number;
  description?: string;
  created_at?: string;
}

export default function ElevesPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialMatiere = searchParams.get('matiere') || '';
  const initialVille = searchParams.get('ville') || '';

  const [searchTerm, setSearchTerm] = useState(initialMatiere);
  const [locationTerm, setLocationTerm] = useState(initialVille);
  const [selectedSubject, setSelectedSubject] = useState('Tous');

  const [students, setStudents] = useState<StudentRequest[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const subjects = ['Tous', 'Maths', 'Anglais', 'Physique', 'Français', 'Soutien scolaire', 'Arabe'];

  // Chargement des demandes (depuis Supabase avec fallback sur les données simulées)
  const fetchStudentRequests = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase.from('students').select('*');

      if (error || !data || data.length === 0) {
        // Données simulées par défaut si la table Supabase est vide ou absente
        setStudents([
          {
            id: '1',
            title: 'Recherche professeur de Mathématiques (Terminale)',
            student_name: 'Yassine M.',
            subject: 'Maths',
            city: 'Casablanca',
            budget: '150 MAD / h',
            description: 'Je cherche un professeur expérimenté pour préparer le concours et renforcer mes acquis en mathématiques pour le baccalauréat.',
            created_at: 'Il y a 2 jours'
          },
          {
            id: '2',
            title: 'Cours d\'anglais conversationnel niveau intermédiaire',
            student_name: 'Rim B.',
            subject: 'Anglais',
            city: 'Rabat',
            budget: '200 MAD / h',
            description: 'Professionnelle cherchant à améliorer son anglais à l’oral pour des réunions professionnelles. Disponible en soirée.',
            created_at: 'Il y a 3 jours'
          },
          {
            id: '3',
            title: 'Soutien scolaire Physique-Chimie 1ère BAC',
            student_name: 'Mehdi K.',
            subject: 'Physique',
            city: 'Marrakech',
            budget: '120 MAD / h',
            description: 'Mon fils a besoin d’un accompagnement régulier pour combler ses lacunes en physique-chimie.',
            created_at: 'Il y a 5 jours'
          }
        ]);
      } else {
        setStudents(data);
      }
    } catch (err) {
      console.error('Erreur chargement élèves:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudentRequests();
  }, []);

  const filteredStudents = students.filter(student => {
    const titleVal = student.title || student.titre || '';
    const subjectVal = student.subject || student.matiere || '';
    const cityVal = student.city || student.ville || '';

    const matchSearch = titleVal.toLowerCase().includes(searchTerm.toLowerCase()) || 
                        subjectVal.toLowerCase().includes(searchTerm.toLowerCase());
    const matchLocation = cityVal.toLowerCase().includes(locationTerm.toLowerCase());
    const matchSubject = selectedSubject === 'Tous' || subjectVal.toLowerCase() === selectedSubject.toLowerCase();
    
    return matchSearch && matchLocation && matchSubject;
  });

  return (
    <main className="min-h-screen bg-slate-50/50 text-slate-900 font-sans flex flex-col justify-between selection:bg-slate-700 selection:text-white">
      
      <Navbar 
        isLoggedIn={true}
        isMenuOpen={false}
        setIsMenuOpen={() => {}}
        onLogoutClick={() => router.replace('/connexion')}
        onOpenHelp={() => {}}
      />

      <div className="max-w-[90rem] mx-auto px-4 sm:px-8 py-10 w-full space-y-8">
        
        {/* En-tête et barre de recherche rapide */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl shadow-sm border border-slate-200/80 flex flex-col md:flex-row gap-4 items-center justify-between">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">Demandes des élèves</h1>
            <p className="text-xs sm:text-sm text-slate-500 font-medium mt-1">Trouvez des missions de cours particuliers près de chez vous en toute simplicité</p>
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="relative flex-1 md:w-64">
              <BookOpen className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input 
                type="text"
                placeholder="Filtrer par matière..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-10 pr-4 py-3 text-xs text-slate-800 font-medium focus:bg-white focus:border-slate-800 focus:outline-none transition"
              />
            </div>
            <div className="relative flex-1 md:w-48">
              <MapPin className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input 
                type="text"
                placeholder="Ville..."
                value={locationTerm}
                onChange={(e) => setLocationTerm(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-10 pr-4 py-3 text-xs text-slate-800 font-medium focus:bg-white focus:border-slate-800 focus:outline-none transition"
              />
            </div>
          </div>
        </div>

        {/* Corps principal : Filtres à gauche / Liste des annonces à droite */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Colonne des filtres */}
          <div className="lg:col-span-3 space-y-6">
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200/80 space-y-5 sticky top-24">
              <div className="flex items-center gap-2 font-bold text-sm text-slate-900 border-b border-slate-100 pb-4">
                <Filter className="w-4 h-4 text-slate-700" />
                <span>Filtrer les annonces</span>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Matières</label>
                <div className="flex flex-col gap-1">
                  {subjects.map((sub) => (
                    <button
                      key={sub}
                      onClick={() => setSelectedSubject(sub)}
                      className={`text-left px-3.5 py-2.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
                        selectedSubject === sub 
                          ? 'bg-slate-900 text-white shadow-xs' 
                          : 'text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      {sub}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Liste des annonces élèves */}
          <div className="lg:col-span-9 space-y-4">
            <div className="flex items-center justify-between text-xs font-bold px-1 text-slate-500">
              <span>{filteredStudents.length} demande(s) trouvée(s)</span>
            </div>

            {loading ? (
              <div className="bg-white rounded-3xl border border-slate-200/80 p-16 text-center flex flex-col items-center justify-center gap-3">
                <Loader2 className="w-8 h-8 text-slate-700 animate-spin" />
                <p className="text-sm font-semibold text-slate-600">Chargement des demandes...</p>
              </div>
            ) : filteredStudents.length === 0 ? (
              <div className="bg-white p-12 rounded-3xl text-center space-y-3 border border-slate-200/80 shadow-xs">
                <p className="text-sm font-bold text-slate-900">Aucune annonce ne correspond à votre recherche.</p>
                <p className="text-xs text-slate-500">Essayez de modifier vos filtres ou vos mots-clés.</p>
              </div>
            ) : (
              filteredStudents.map((student) => {
                const title = student.title || student.titre || 'Demande de cours';
                const subject = student.subject || student.matiere || 'Soutien';
                const studentName = student.student_name || student.nom_eleve || 'Élève';
                const city = student.city || student.ville || 'Maroc';
                const budget = student.budget || 'À discuter';

                return (
                  <div key={student.id} className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200/80 hover:shadow-md transition duration-300 flex flex-col md:flex-row justify-between gap-6">
                    
                    <div className="space-y-3 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="px-3 py-1 bg-slate-100 text-slate-900 text-[10px] font-extrabold rounded-full border border-slate-200">
                          {subject}
                        </span>
                        <span className="text-xs text-slate-400 flex items-center gap-1">
                          <Calendar className="w-3 h-3" /> {student.created_at || 'Récemment'}
                        </span>
                      </div>

                      <h2 className="text-base font-bold text-slate-900 hover:text-purple-600 transition cursor-pointer">
                        {title}
                      </h2>

                      <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed font-medium">
                        {student.description}
                      </p>

                      <div className="flex items-center gap-4 text-xs font-semibold text-slate-500 pt-3 border-t border-slate-100">
                        <span className="flex items-center gap-1.5 text-slate-700">
                          <User className="w-3.5 h-3.5 text-slate-400" /> {studentName}
                        </span>
                        <span className="flex items-center gap-1.5 text-slate-700">
                          <MapPin className="w-3.5 h-3.5 text-slate-400" /> {city}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-col justify-between items-end border-t md:border-t-0 md:border-l border-slate-100 pt-4 md:pt-0 md:pl-6 shrink-0">
                      <div className="text-right">
                        <span className="text-[10px] text-slate-400 font-semibold block">Budget estimé</span>
                        <span className="text-sm sm:text-base font-black text-slate-900">{budget}</span>
                      </div>

                      <button 
                        onClick={() => alert(`Mise en relation avec l'élève ${studentName}`)}
                        className="mt-4 px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-xs rounded-xl transition duration-200 shadow-sm active:scale-95 cursor-pointer"
                      >
                        Répondre à l'annonce
                      </button>
                    </div>

                  </div>
                );
              })
            )}

          </div>

        </div>

      </div>

      <Footer onNavigateHome={() => {}} onOpenHelp={() => {}} />
    </main>
  );
}
```

### app\globals.css
Last modified: 2026-11-12T19:45:17.916Z
Size: 5.81 KB

```css
@import "tailwindcss";
@source "../node_modules/@tremor";

/* ==================================================================
   DESIGN SYSTEM — profmaroc
   Une seule source de vérité pour les couleurs, polices et formes.
   Les classes Tailwind existantes (orange-*, gray-*) pointent
   automatiquement vers ces valeurs : tout le site reste cohérent.
   ================================================================== */

@theme static {
  /* --- Marque (orange profmaroc) ----------------------------------- */
  --color-brand-50:  #FFF4EF;
  --color-brand-100: #FFE6DC;
  --color-brand-200: #FFCDB9;
  --color-brand-300: #FFA98A;
  --color-brand-400: #FF8059;
  --color-brand-500: #FF5733;  /* couleur du logo */
  --color-brand-600: #DC3B18;  /* boutons / texte (contraste AA sur blanc) */
  --color-brand-700: #B52E12;
  --color-brand-800: #8F2711;
  --color-brand-900: #75230F;
  --color-brand-950: #3F0F06;

  /* L'ancienne palette "orange" de Tailwind = la marque */
  --color-orange-50:  var(--color-brand-50);
  --color-orange-100: var(--color-brand-100);
  --color-orange-200: var(--color-brand-200);
  --color-orange-300: var(--color-brand-300);
  --color-orange-400: var(--color-brand-400);
  --color-orange-500: var(--color-brand-500);
  --color-orange-600: var(--color-brand-600);
  --color-orange-700: var(--color-brand-700);
  --color-orange-800: var(--color-brand-800);
  --color-orange-900: var(--color-brand-900);

  /* --- Neutres : un seul gris (slate) ------------------------------ */
  --color-gray-50:  #F8FAFC;
  --color-gray-100: #F1F5F9;
  --color-gray-200: #E2E8F0;
  --color-gray-300: #CBD5E1;
  --color-gray-400: #94A3B8;
  --color-gray-500: #64748B;
  --color-gray-600: #475569;
  --color-gray-700: #334155;
  --color-gray-800: #1E293B;
  --color-gray-900: #0F172A;
  --color-gray-950: #0B1220;

  --color-ink: #0B1220;
  --color-canvas: #F7F8FA;

  /* --- Typographie -------------------------------------------------- */
  --font-sans: var(--nf-body), ui-sans-serif, system-ui, sans-serif;
  --font-display: var(--nf-display), var(--nf-body), ui-sans-serif, system-ui, sans-serif;
  --font-mono: ui-monospace, SFMono-Regular, Menlo, monospace;

  /* --- Ombres douces ------------------------------------------------ */
  --shadow-card: 0 1px 2px rgb(16 24 40 / 0.04), 0 10px 26px -18px rgb(16 24 40 / 0.22);
  --shadow-pop:  0 2px 4px rgb(16 24 40 / 0.05), 0 22px 44px -22px rgb(16 24 40 / 0.35);
  --shadow-brand: 0 10px 24px -12px rgb(255 87 51 / 0.55);
}

:root {
  color-scheme: light;
}

html {
  scroll-behavior: smooth;
  -webkit-text-size-adjust: 100%;
}

body {
  background: var(--color-canvas);
  color: var(--color-ink);
  font-family: var(--font-sans);
  font-feature-settings: "cv11", "ss01";
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-rendering: optimizeLegibility;
}

/* Titres : police d'affichage, interlettrage resserré */
h1, h2, h3, h4,
.font-display {
  font-family: var(--font-display);
  letter-spacing: -0.022em;
  font-variation-settings: "opsz" 60;
  text-wrap: balance;
}

p { text-wrap: pretty; }

::selection {
  background: var(--color-brand-500);
  color: #fff;
}

/* Boutons et liens cliquables : curseur cohérent */
button:not(:disabled),
[role="button"]:not([aria-disabled="true"]),
summary,
select {
  cursor: pointer;
}

button:disabled { cursor: not-allowed; }

/* Focus clavier visible et uniforme (accessibilité) */
:focus-visible {
  outline: 2px solid var(--color-brand-500);
  outline-offset: 2px;
  border-radius: 8px;
}

/* Champs de formulaire : même rendu partout */
input:not([type="checkbox"]):not([type="radio"]):not([type="range"]),
textarea,
select {
  font-family: inherit;
}

input::placeholder,
textarea::placeholder {
  color: var(--color-gray-400);
}

/* Barres de défilement discrètes */
* {
  scrollbar-width: thin;
  scrollbar-color: var(--color-gray-300) transparent;
}

/* ------------------------------------------------------------------
   Composants réutilisables (optionnels, utilisables dans toutes les pages)
   ------------------------------------------------------------------ */
@layer components {
  .pm-container { @apply mx-auto w-full max-w-7xl px-4 sm:px-8; }

  .pm-card {
    @apply rounded-3xl border border-slate-200/80 bg-white;
    box-shadow: var(--shadow-card);
  }

  .pm-card-hover {
    @apply transition-all duration-300 hover:-translate-y-1;
  }
  .pm-card-hover:hover { box-shadow: var(--shadow-pop); }

  .pm-badge {
    @apply inline-flex items-center gap-1.5 rounded-full border border-brand-200/80 bg-brand-50 px-3.5 py-1 text-xs font-bold text-brand-700;
  }

  .pm-btn-primary {
    @apply inline-flex items-center justify-center gap-2 rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-brand-700 active:scale-[0.98];
    box-shadow: var(--shadow-brand);
  }
  .pm-btn-outline {
    @apply inline-flex items-center justify-center gap-2 rounded-xl border border-brand-600 px-5 py-2.5 text-sm font-bold text-brand-600 transition hover:bg-brand-600 hover:text-white active:scale-[0.98];
  }
  .pm-btn-dark {
    @apply inline-flex items-center justify-center gap-2 rounded-xl bg-ink px-5 py-2.5 text-sm font-bold text-white transition hover:bg-slate-800 active:scale-[0.98];
  }

  .pm-field {
    @apply w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-900 shadow-xs transition focus:border-brand-500 focus:outline-none focus:ring-4 focus:ring-brand-500/15;
  }
}

@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}

```

### app\layout.tsx
Last modified: 2026-11-12T19:45:30.875Z
Size: 1.35 KB

```typescript
import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Hanken_Grotesk } from "next/font/google";
import "./globals.css";

// Police d'affichage (titres) et police de lecture (texte) : les mêmes sur tout le site.
const display = Bricolage_Grotesque({
  variable: "--nf-display",
  subsets: ["latin"],
  display: "swap",
});

const body = Hanken_Grotesk({
  variable: "--nf-body",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "profmaroc : trouvez un professeur particulier au Maroc",
    template: "%s | profmaroc",
  },
  description:
    "La plateforme pour trouver des professeurs particuliers au Maroc : cours à domicile ou en ligne, 0 DH de commission.",
  icons: {
    icon: [
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
  },
};

export const viewport: Viewport = {
  themeColor: "#FF5733",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="fr"
      className={`${display.variable} ${body.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

```

### app\middleware.ts
Last modified: 2026-11-12T19:26:13.314Z
Size: 1.76 KB

```typescript
import { type NextRequest, NextResponse } from 'next/server';
import { createServerClient } from '@supabase/ssr';

export async function middleware(request: NextRequest) {
  let response = NextResponse.next({
    request: {
      headers: request.headers,
    },
  });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) => request.cookies.set(name, value));
          response = NextResponse.next({
            request: {
              headers: request.headers,
            },
          });
          cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
        },
      },
    }
  );

  const { data: { user } } = await supabase.auth.getUser();
  const path = request.nextUrl.pathname;

  // Protection stricte de /prof/dashboard
  if (path.startsWith('/prof') && !user) {
    return NextResponse.redirect(new URL('/connexion', request.url));
  }

  // Protection stricte de /admin
  if (path.startsWith('/admin')) {
    if (!user) {
      return NextResponse.redirect(new URL('/connexion', request.url));
    }
    // Vérification du rôle admin en base (table admin_users ou métadonnées)
    const { data: adminCheck } = await supabase
      .from('admin_users')
      .select('email')
      .eq('email', user.email)
      .maybeSingle();

    if (!adminCheck) {
      return NextResponse.redirect(new URL('/', request.url));
    }
  }

  return response;
}

export const config = {
  matcher: ['/prof/:path*', '/admin/:path*'],
};
```

### app\page.tsx
Last modified: 2026-11-09T19:47:50.243Z
Size: 37.93 KB

```typescript
'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Navbar from './components/Navbar';
import HelpModal from './components/HelpModal';
import SiteFooter from './components/Footer';
import HeroBackground3D from './components/HeroBackground3D';
import { supabase } from '@/lib/supabase';
import { ROUTES } from '@/lib/siteconfig';
import gsap from 'gsap';
import { 
  Search, MapPin, BookOpen, CheckCircle2, 
  Filter, ShieldCheck, GraduationCap, DollarSign, Laptop,
  Loader2, RefreshCcw, UserPlus, ChevronRight, Star, User,
  ChevronDown, Sparkles, Users, Video, Wallet, BadgeCheck, Gift
} from 'lucide-react';

interface Professor {
  id: string;
  Nom?: string;
  Prénom?: string;
  nom?: string;
  prenom?: string;
  name?: string;
  email?: string;
  Email?: string;
  photo_URL?: string;
  photo_url?: string;
  avatar_url?: string;
  photo?: string;
  ville?: string;
  city?: string;
  niveau?: string;
  level?: string;
  matiere?: string;
  subject?: string;
  title?: string;
  tarif?: number | string;
  price?: number | string;
  lieu?: string;
  location?: string;
  is_admin?: boolean;
}

// ======================= DONNÉES =======================

const TYPING_WORDS = ["en Maths", "en Français", "en Anglais", "en Physique", "en SVT", "en Arabe"];

const SUBJECTS = [
  "Maths", "Physique", "Physique et Chimie", "Arabe", "Anglais",
  "Français", "Coach sportif", "SVT", "Étude supérieur"
];

const LEVELS = ["Primaire", "Collège", "Secondaire", "Niveau Supérieur"];

const SUBJECT_KEYWORDS: Record<string, string[]> = {
  "Maths": ["maths", "math", "mathematiques"],
  "Physique": ["physique"],
  "Physique et Chimie": ["physique", "chimie"],
  "Arabe": ["arabe"],
  "Anglais": ["anglais"],
  "Français": ["francais"],
  "Coach sportif": ["sport", "coach"],
  "SVT": ["svt", "biologie", "sciencesdelavie"],
  "Étude supérieur": ["superieur", "universit", "etudesup"],
};

const POPULAR_SUBJECTS = [
  { title: "Mathématiques", filter: "Maths", count: "120+ Profs", icon: "📐", color: "from-blue-500/10 to-indigo-500/10 text-blue-600" },
  { title: "Physique - Chimie", filter: "Physique", count: "85+ Profs", icon: "⚡", color: "from-purple-500/10 to-pink-500/10 text-purple-600" },
  { title: "Français & Langues", filter: "Français", count: "90+ Profs", icon: "📚", color: "from-emerald-500/10 to-teal-500/10 text-emerald-600" },
  { title: "Anglais", filter: "Anglais", count: "110+ Profs", icon: "🌐", color: "from-amber-500/10 to-orange-500/10 text-amber-600" },
  { title: "SVT & Biologie", filter: "SVT", count: "65+ Profs", icon: "🧬", color: "from-rose-500/10 to-red-500/10 text-rose-600" },
  { title: "Soutien Universitaire", filter: "Étude supérieur", count: "50+ Profs", icon: "🎓", color: "from-violet-500/10 to-purple-500/10 text-violet-600" },
];

const WHY_US = [
  { icon: BadgeCheck, title: "Profils vérifiés", desc: "Diplômes et pièces d'identité contrôlés avant chaque publication." },
  { icon: Wallet, title: "0 DH de commission", desc: "Vous payez uniquement le professeur, sans aucun frais d'agence." },
  { icon: Video, title: "À domicile ou en ligne", desc: "Choisissez le format qui vous convient, avec ou sans déplacement." },
  { icon: Users, title: "Contact direct", desc: "Échangez directement avec le professeur, sans intermédiaire." },
];

const STEPS = [
  { n: "1", title: "Trouvez votre prof", desc: "Choisissez une matière ou utilisez les filtres pour dénicher le professeur idéal selon votre niveau et votre budget." },
  { n: "2", title: "Contactez directement", desc: "Échangez sans intermédiaire ni commission d'agence avec le professeur pour organiser vos cours." },
  { n: "3", title: "Progressez sereinement", desc: "Suivez vos cours à domicile ou en ligne et progressez à votre rythme vers la réussite." },
];

const TEACHER_BENEFITS = [
  { icon: Gift, text: "Création de profil gratuite" },
  { icon: Wallet, text: "Vous fixez librement vos tarifs" },
  { icon: Users, text: "Recevez directement les demandes d'élèves" },
];

const FAQ_ITEMS = [
  {
    q: "Combien coûte la mise en relation avec un professeur ?",
    a: "C'est 100% gratuit ! ProfMaroc n'applique aucun frais de mise en relation ni aucune commission sur les cours."
  },
  {
    q: "Comment se déroule le premier cours offert ?",
    a: "La majorité de nos professeurs proposent un premier cours ou entretien de 30 minutes offert pour faire connaissance et évaluer le niveau de l'élève."
  },
  {
    q: "Les cours se déroulent-ils à domicile ou en ligne ?",
    a: "Vous avez le choix ! Chaque professeur indique sur son profil s'il se déplace à votre domicile, s'il reçoit chez lui, ou s'il donne des cours à distance via webcam."
  },
  {
    q: "Comment vérifier les compétences d'un professeur ?",
    a: "Tous les profils affichés sur ProfMaroc font l'objet d'une vérification stricte des diplômes, des pièces d'identité et des avis laissés par d'autres élèves."
  }
];

const DECOR_SYMBOLS = [
  { s: "π", cls: "top-8 left-[6%] text-6xl" },
  { s: "∑", cls: "top-24 right-[8%] text-7xl" },
  { s: "∫", cls: "bottom-10 left-[12%] text-7xl" },
  { s: "√", cls: "bottom-16 right-[14%] text-6xl" },
  { s: "Δ", cls: "top-1/2 left-[3%] text-5xl" },
  { s: "∞", cls: "top-1/3 right-[3%] text-6xl" },
];

// ======================= OUTILS =======================

const normalize = (text: string) =>
  text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]/g, "");

const formatCleanText = (val: any): string => {
  if (!val) return '';
  const str = String(val);
  try {
    const parsed = JSON.parse(str);
    if (Array.isArray(parsed)) return parsed.join(', ');
  } catch {}
  return str.replace(/[\[\]"]/g, '').trim();
};

const scrollToId = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
};

function SectionHeader({ num, label, title, subtitle }: { num: string; label: string; title: string; subtitle?: string }) {
  return (
    <div className="text-center space-y-3 max-w-2xl mx-auto">
      <div className="inline-flex items-center gap-2 bg-orange-50 text-orange-700 border border-orange-200/80 px-3.5 py-1 rounded-full text-xs font-bold">
        <span className="w-5 h-5 rounded-full bg-orange-600 text-white flex items-center justify-center text-[10px]">{num}</span>
        {label}
      </div>
      <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">{title}</h2>
      {subtitle && <p className="text-xs sm:text-sm text-slate-600">{subtitle}</p>}
    </div>
  );
}

// ======================= PAGE =======================

export default function HomePage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isHelpOpen, setIsHelpOpen] = useState(false);
  const [helpSection, setHelpSection] = useState<'recherche' | 'acceptee' | 'refusee' | 'avis' | 'inscription' | 'compte'>('recherche');

  const [professors, setProfessors] = useState<Professor[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const [selectedSubject, setSelectedSubject] = useState('');
  const [selectedLevel, setSelectedLevel] = useState('');
  const [priceRange, setPriceRange] = useState('');
  const [locationType, setLocationType] = useState('');

  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (heroRef.current) {
      gsap.fromTo(
        heroRef.current.children,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: 'power3.out' }
      );
    }
  }, []);

  // Arrivée depuis une autre page (ex. footer) avec /?matiere=Maths
  useEffect(() => {
    const m = new URLSearchParams(window.location.search).get('matiere');
    if (m && SUBJECTS.includes(m)) setSelectedSubject(m);
  }, []);

  // Machine à écrire
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(120);

  useEffect(() => {
    const fullText = TYPING_WORDS[currentWordIndex];
    const handleTyping = () => {
      if (!isDeleting) {
        setCurrentText(fullText.substring(0, currentText.length + 1));
        if (currentText === fullText) {
          setTimeout(() => setIsDeleting(true), 1500);
          setTypingSpeed(70);
        }
      } else {
        setCurrentText(fullText.substring(0, currentText.length - 1));
        if (currentText === "") {
          setIsDeleting(false);
          setCurrentWordIndex((prev) => (prev + 1) % TYPING_WORDS.length);
          setTypingSpeed(120);
        }
      }
    };
    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentWordIndex, typingSpeed]);

  // Chargement + filtrage
  const fetchProfessors = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('professors')
        .select('*')
        .or('is_admin.is.null,is_admin.eq.false')
        .not('email', 'in', '("berrada0amal@gmail.com","louizisalaheddine@gmail.com")');

      if (error) {
        setProfessors([]);
      } else {
        let results: Professor[] = data || [];
        results = results.filter(p => {
          const email = (p.email || p.Email || '').toLowerCase().trim();
          if (p.is_admin === true) return false;
          if (email === 'berrada0amal@gmail.com' || email === 'louizisalaheddine@gmail.com') return false;
          return true;
        });

        if (selectedSubject) {
          const keywords = SUBJECT_KEYWORDS[selectedSubject] || [normalize(selectedSubject)];
          results = results.filter(p => {
            const mat = normalize(String(p.matiere || p.subject || ''));
            if (!mat) return false;
            return keywords.some(k => mat.includes(k));
          });
        }

        if (selectedLevel) {
          const cleanLvl = normalize(selectedLevel);
          results = results.filter(p => {
            const lvl = normalize(String(p.niveau || p.level || ''));
            if (!lvl) return true;
            return lvl.includes(cleanLvl) || cleanLvl.includes(lvl);
          });
        }

        if (priceRange) {
          results = results.filter(p => {
            const priceVal = Number(p.tarif !== undefined && p.tarif !== null ? p.tarif : p.price) || 0;
            if (priceRange === '0-100') return priceVal <= 100;
            if (priceRange === '100-150') return priceVal >= 100 && priceVal <= 150;
            if (priceRange === '150-200') return priceVal >= 150 && priceVal <= 200;
            if (priceRange === '200+') return priceVal >= 200;
            return true;
          });
        }

        if (locationType) {
          results = results.filter(p => {
            const loc = normalize(String(p.lieu || p.location || ''));
            if (!loc) return true;
            return loc.includes(normalize(locationType));
          });
        }

        setProfessors(results);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfessors();
  }, [selectedSubject, selectedLevel, priceRange, locationType]);

  const handleReset = () => {
    setSelectedSubject('');
    setSelectedLevel('');
    setPriceRange('');
    setLocationType('');
  };

  const handleSubjectClick = (subject: string) => {
    setSelectedSubject(prev => (prev === subject ? '' : subject));
    scrollToId('professeurs');
  };

  const handleFooterSubject = (subject: string) => {
    setSelectedSubject(subject);
    scrollToId('professeurs');
  };

  const selectClass =
    "w-full bg-white border border-slate-200 rounded-xl px-3 py-2.5 text-xs text-slate-800 font-medium focus:border-slate-700 focus:ring-4 focus:ring-slate-100 focus:outline-none transition duration-200 cursor-pointer";

  const dotGrid = {
    backgroundImage: 'radial-gradient(#e2e8f0 1px, transparent 1px)',
    backgroundSize: '24px 24px',
  };

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col justify-between selection:bg-orange-500 selection:text-white">
      
      <Navbar 
        isLoggedIn={false}
        isMenuOpen={isMenuOpen}
        setIsMenuOpen={setIsMenuOpen}
        onLogoutClick={() => {}}
        onOpenHelp={() => setIsHelpOpen(true)}
      />

      {/* ================= HERO ================= */}
      <section className="bg-white border-b border-slate-200/60 py-16 lg:py-24 px-4 sm:px-8 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none opacity-60" style={dotGrid} />
        <HeroBackground3D />
        <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[700px] h-[700px] bg-orange-100/40 rounded-full blur-[160px] pointer-events-none -z-10" />

        {DECOR_SYMBOLS.slice(0, 4).map((d, i) => (
          <span key={i} aria-hidden className={`absolute font-serif font-black text-orange-200/50 select-none pointer-events-none ${d.cls}`}>
            {d.s}
          </span>
        ))}
        
        <div ref={heroRef} className="max-w-[90rem] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center relative z-10">
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left lg:pl-12">
            
            <div className="inline-flex items-center gap-2 bg-orange-50 text-orange-700 border border-orange-200/80 px-4 py-1.5 rounded-full text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5 text-orange-600" />
              <span>N°1 du soutien scolaire sur mesure au Maroc</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 leading-[1.2] tracking-tight min-h-[140px] sm:min-h-[180px]">
              Trouvez le meilleur professeur <br />
              <span className="text-orange-600 inline-flex items-center">
                {currentText}
                <span className="inline-block w-1 h-8 sm:h-12 ml-1 bg-orange-500 animate-pulse"></span>
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl mx-auto lg:mx-0">
              Recherchez librement parmi nos professeurs qualifiés partout au Maroc. <strong className="text-slate-900 font-semibold">Aucun frais d'agence, 0 DH de commission</strong> : contactez directement votre enseignant idéal.
            </p>

            <div className="flex justify-center lg:justify-start pt-1">
              <button
                onClick={() => scrollToId('matieres')}
                className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-extrabold px-7 py-4 rounded-2xl text-sm shadow-xl transition-all duration-300 hover:-translate-y-0.5 active:scale-95 cursor-pointer"
              >
                <Search className="w-4 h-4" />
                Trouver mon professeur
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 text-xs sm:text-sm font-semibold">
              <span className="flex items-center gap-2 text-emerald-700 bg-emerald-50 px-3.5 py-2 rounded-xl border border-emerald-200/60">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                Profils Vérifiés
              </span>
              <span className="flex items-center gap-2 text-slate-700 bg-slate-100 px-3.5 py-2 rounded-xl">
                <CheckCircle2 className="w-4 h-4 text-slate-700" />
                0 DH de frais
              </span>
            </div>
          </div>

          <div className="lg:col-span-6 relative w-full flex items-center justify-center lg:justify-end">
            <div className="relative w-full max-w-4xl transform hover:scale-[1.02] transition duration-500">
              <img 
                src="/Design sans titre(6).png" 
                alt="Illustration ProfMaroc" 
                className="w-full h-auto object-contain mix-blend-multiply scale-125"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ================= STATS ================= */}
      <section className="bg-orange-50 border-y border-orange-100 py-10 px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { v: "100%", l: "Sans frais d'agence" },
            { v: "Vérifiés", l: "Diplômes & identités" },
            { v: "Tout le Maroc", l: "Toutes les villes" },
            { v: "1er cours", l: "Généralement offert" },
          ].map((s, i) => (
            <div key={i} className="space-y-1">
              <p className="text-2xl lg:text-4xl font-black text-orange-600">{s.v}</p>
              <p className="text-xs sm:text-sm text-slate-600 font-medium">{s.l}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= 1. MATIÈRES ================= */}
      <section id="matieres" className="relative overflow-hidden bg-slate-50 py-20 px-4 sm:px-8 scroll-mt-16">
        <div className="absolute inset-0 pointer-events-none opacity-70" style={dotGrid} />
        {DECOR_SYMBOLS.slice(2).map((d, i) => (
          <span key={i} aria-hidden className={`absolute font-serif font-black text-orange-200/40 select-none pointer-events-none ${d.cls}`}>
            {d.s}
          </span>
        ))}

        <div className="relative z-10 max-w-7xl mx-auto space-y-10">
          <SectionHeader
            num="1"
            label="Matières"
            title="Explorez par matière populaire"
            subtitle="Cliquez sur la matière de votre choix pour afficher directement les enseignants disponibles."
          />

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {POPULAR_SUBJECTS.map((item, idx) => {
              const isActive = selectedSubject === item.filter;
              return (
                <button
                  key={idx}
                  onClick={() => handleSubjectClick(item.filter)}
                  className={`bg-white p-5 rounded-3xl border shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center space-y-3 group cursor-pointer hover:-translate-y-1 ${
                    isActive ? 'border-orange-500 ring-4 ring-orange-100' : 'border-slate-200/80'
                  }`}
                >
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center text-2xl shadow-inner group-hover:scale-110 transition duration-300`}>
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-xs sm:text-sm">{item.title}</h3>
                    <span className={`text-[10px] font-semibold ${isActive ? 'text-orange-600' : 'text-slate-500'}`}>
                      {isActive ? '✓ Sélectionnée' : item.count}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= 2. PROFESSEURS ================= */}
      <section id="professeurs" className="bg-white border-y border-slate-200/60 py-20 px-4 sm:px-8 scroll-mt-16">
        <div className="max-w-[90rem] mx-auto space-y-10">
          <SectionHeader
            num="2"
            label="Professeurs"
            title="Nos professeurs au Maroc"
            subtitle="Affinez votre recherche : les résultats se mettent à jour automatiquement."
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

            <aside className="lg:col-span-3 lg:sticky lg:top-24">
              <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200/85 shadow-sm space-y-5">
                <div className="flex items-center justify-between border-b border-slate-200 pb-3.5">
                  <h3 className="font-bold text-slate-900 flex items-center gap-2 text-sm">
                    <Filter className="w-4 h-4 text-orange-600" />
                    Filtres
                  </h3>
                  <button 
                    type="button" 
                    onClick={handleReset} 
                    className="text-xs text-slate-500 hover:text-slate-900 font-semibold cursor-pointer flex items-center gap-1 transition group"
                  >
                    <RefreshCcw className="w-3 h-3 group-hover:rotate-180 transition duration-500" />
                    Réinitialiser
                  </button>
                </div>

                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                      <BookOpen className="w-3.5 h-3.5" /> Matière
                    </label>
                    <select value={selectedSubject} onChange={(e) => setSelectedSubject(e.target.value)} className={selectClass}>
                      <option value="">Toutes les matières</option>
                      {SUBJECTS.map((sub, idx) => (
                        <option key={idx} value={sub}>{sub}</option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                      <GraduationCap className="w-3.5 h-3.5" /> Niveau d'études
                    </label>
                    <select value={selectedLevel} onChange={(e) => setSelectedLevel(e.target.value)} className={selectClass}>
                      <option value="">Tous les niveaux</option>
                      {LEVELS.map((lvl, idx) => (
                        <option key={idx} value={lvl}>{lvl}</option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                      <DollarSign className="w-3.5 h-3.5" /> Tarif horaire
                    </label>
                    <select value={priceRange} onChange={(e) => setPriceRange(e.target.value)} className={selectClass}>
                      <option value="">Tous les tarifs</option>
                      <option value="0-100">Moins de 100 DH/h</option>
                      <option value="100-150">100 DH - 150 DH/h</option>
                      <option value="150-200">150 DH - 200 DH/h</option>
                      <option value="200+">Plus de 200 DH/h</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                      <Laptop className="w-3.5 h-3.5" /> Lieu du cours
                    </label>
                    <select value={locationType} onChange={(e) => setLocationType(e.target.value)} className={selectClass}>
                      <option value="">Tous les lieux</option>
                      <option value="domicile">À domicile</option>
                      <option value="en_ligne">En ligne</option>
                    </select>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-200 text-center">
                  <span className="font-bold bg-orange-100 text-orange-800 px-3.5 py-1.5 rounded-full text-xs inline-block">
                    {professors.length} professeur(s) trouvé(s)
                  </span>
                </div>
              </div>
            </aside>

            <div className="lg:col-span-9">
              {loading ? (
                <div className="bg-slate-50 rounded-3xl border border-slate-200/80 p-16 text-center flex flex-col items-center justify-center gap-3">
                  <Loader2 className="w-8 h-8 text-orange-600 animate-spin" />
                  <p className="text-sm font-semibold text-slate-600">Recherche des professeurs en cours...</p>
                </div>
              ) : professors.length === 0 ? (
                <div className="bg-slate-50 rounded-3xl border border-slate-200/80 p-16 text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-white text-slate-700 flex items-center justify-center mx-auto shadow-xs">
                    <Search className="w-6 h-6" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-base font-bold text-slate-900">Aucun professeur trouvé</p>
                    <p className="text-xs text-slate-500">Aucun profil ne correspond à vos critères actuels.</p>
                  </div>
                  <button 
                    onClick={handleReset} 
                    className="bg-white text-slate-800 text-xs font-bold px-5 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-100 transition cursor-pointer shadow-xs"
                  >
                    Réinitialiser les filtres
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {professors.map((prof) => {
                    const nomField = prof.Nom || prof.nom || '';
                    const prenomField = prof.Prénom || prof.prenom || '';
                    const fullName = (nomField || prenomField) ? `${prenomField} ${nomField}`.trim() : (prof.name || 'Professeur');
                    const photo = prof.photo_URL || prof.photo_url || prof.photo || prof.avatar_url;
                    const city = formatCleanText(prof.ville || prof.city) || "Maroc";
                    const subject = formatCleanText(prof.matiere || prof.subject) || "Soutien scolaire";
                    const levelText = formatCleanText(prof.niveau || prof.level);
                    const price = Number(prof.tarif !== undefined && prof.tarif !== null ? prof.tarif : prof.price) || 0;

                    return (
                      <Link
                        key={prof.id}
                        href={ROUTES.professor(prof.id)}
                        className="bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col group"
                      >
                        <div className="relative h-60 w-full bg-slate-900 overflow-hidden">
                          {photo ? (
                            <img src={photo} alt={fullName} className="w-full h-full object-cover group-hover:scale-105 transition duration-700" />
                          ) : (
                            <div className="w-full h-full bg-gradient-to-br from-slate-700 via-slate-800 to-slate-900 flex items-center justify-center group-hover:scale-105 transition duration-700">
                              <div className="w-20 h-20 rounded-full bg-slate-600/60 border-2 border-slate-500/50 flex items-center justify-center text-slate-200 shadow-inner">
                                <User className="w-10 h-10 stroke-[1.5]" />
                              </div>
                            </div>
                          )}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                          <div className="absolute top-3 left-3 bg-black/40 backdrop-blur-md text-white text-[10px] font-bold px-2.5 py-1 rounded-full border border-white/10 flex items-center gap-1.5">
                            <ShieldCheck className="w-3 h-3 text-emerald-400" />
                            Vérifié
                          </div>
                          <div className="absolute bottom-3 left-3 right-3 text-white">
                            <h3 className="text-lg font-black tracking-tight">{fullName}</h3>
                            <p className="text-[11px] text-slate-200 font-medium flex items-center gap-1 mt-0.5">
                              <MapPin className="w-3 h-3 text-slate-300" />
                              {city}
                            </p>
                          </div>
                        </div>

                        <div className="p-5 space-y-4 flex flex-col justify-between flex-grow">
                          <div className="space-y-2">
                            <div className="flex items-center justify-between text-xs font-bold text-slate-700">
                              <div className="flex items-center gap-1">
                                <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                                <span>5 (6 avis)</span>
                              </div>
                              <span className="bg-emerald-50 text-emerald-700 border border-emerald-200/60 px-2.5 py-0.5 rounded-full text-[10px]">
                                Disponible
                              </span>
                            </div>
                            <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed font-medium">
                              <strong className="text-slate-900">{subject}</strong> {levelText ? `- Niveau : ${levelText}. ` : ''}Professeur qualifié prêt à vous accompagner vers la réussite.
                            </p>
                          </div>

                          <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                            <div>
                              <div className="text-sm font-black text-slate-900">
                                {price} MAD<span className="text-[10px] font-normal text-slate-500">/h</span>
                              </div>
                              <div className="text-[10px] font-bold text-orange-700">1er cours offert</div>
                            </div>
                            <span className="inline-flex items-center gap-1 text-xs font-extrabold text-orange-700 group-hover:gap-2 transition-all">
                              Voir le profil <ChevronRight className="w-3.5 h-3.5" />
                            </span>
                          </div>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ================= 3. AVANTAGES ================= */}
      <section className="relative overflow-hidden bg-slate-50 py-20 px-4 sm:px-8">
        <div className="absolute inset-0 pointer-events-none opacity-60" style={dotGrid} />
        <div className="relative z-10 max-w-7xl mx-auto space-y-12">
          <SectionHeader
            num="3"
            label="Avantages"
            title="Pourquoi choisir ProfMaroc ?"
            subtitle="Une plateforme simple, transparente et 100% gratuite pour les familles."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_US.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="bg-white p-7 rounded-3xl border border-slate-200/80 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 space-y-3">
                  <div className="w-12 h-12 rounded-2xl bg-orange-50 text-orange-600 flex items-center justify-center">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-black text-slate-900 text-sm">{item.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= 4. COMMENT ÇA MARCHE ================= */}
      <section id="comment-ca-marche" className="bg-white border-y border-slate-200/60 py-20 px-4 sm:px-8 scroll-mt-16">
        <div className="max-w-7xl mx-auto space-y-14">
          <SectionHeader
            num="4"
            label="En 3 étapes"
            title="Comment ça fonctionne ?"
            subtitle="Trouvez et contactez votre professeur en toute simplicité."
          />

          <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8">
            <div aria-hidden className="hidden md:block absolute top-[3.25rem] left-[16%] right-[16%] border-t-2 border-dashed border-orange-200" />
            {STEPS.map((step) => (
              <div key={step.n} className="relative bg-slate-50 p-10 rounded-[2.5rem] border border-slate-200/80 shadow-md space-y-5 text-center">
                <div className="w-14 h-14 rounded-2xl bg-slate-900 text-white flex items-center justify-center font-black text-lg shadow-md mx-auto ring-8 ring-white">
                  {step.n}
                </div>
                <h3 className="font-bold text-slate-900 text-lg">{step.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= 5. FAQ ================= */}
      <section id="faq" className="relative overflow-hidden bg-slate-50 py-20 px-4 sm:px-8 scroll-mt-16">
        <div className="absolute inset-0 pointer-events-none opacity-60" style={dotGrid} />
        <div className="relative z-10 max-w-4xl mx-auto space-y-12">
          <SectionHeader num="5" label="FAQ" title="Des questions ? Nous avons les réponses" />

          <div className="space-y-4">
            {FAQ_ITEMS.map((item, index) => (
              <div key={index} className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
                <button
                  onClick={() => setOpenFaqIndex(openFaqIndex === index ? null : index)}
                  className="w-full p-6 text-left font-extrabold text-slate-900 flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-50"
                >
                  <span className="text-sm sm:text-base">{item.q}</span>
                  <ChevronDown className={`w-5 h-5 text-slate-500 shrink-0 transition-transform duration-300 ${openFaqIndex === index ? 'rotate-180 text-orange-600' : ''}`} />
                </button>
                {openFaqIndex === index && (
                  <div className="px-6 pb-6 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-4">
                    {item.a}
                  </div>
                )}
              </div>
            ))}
          </div>

          <p className="text-center text-xs text-slate-600">
            Une autre question ?{' '}
            <Link href={ROUTES.contact} className="font-extrabold text-orange-700 hover:text-orange-800 underline underline-offset-2">
              Contactez-nous
            </Link>
          </p>
        </div>
      </section>

      {/* ================= 6. BANNIÈRE PROFESSEURS (ORANGE) ================= */}
      <section className="bg-gradient-to-br from-orange-500 to-orange-600 py-16 px-4 sm:px-8 text-white relative overflow-hidden">
        <span aria-hidden className="absolute -left-4 -top-8 font-serif font-black text-[11rem] leading-none text-white/10 select-none pointer-events-none">∑</span>
        <span aria-hidden className="absolute -right-2 -bottom-10 font-serif font-black text-[11rem] leading-none text-white/10 select-none pointer-events-none">π</span>

        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center relative z-10">
          <div className="space-y-5 text-center md:text-left">
            <div className="inline-flex items-center gap-2 bg-white/15 border border-white/30 px-4 py-1.5 rounded-full text-xs font-bold">
              <UserPlus className="w-3.5 h-3.5" />
              Rejoignez notre réseau
            </div>
            <h2 className="text-2xl sm:text-4xl font-black tracking-tight">
              Vous êtes professeur ? Rejoignez ProfMaroc !
            </h2>
            <p className="text-sm sm:text-base text-orange-50 leading-relaxed">
              Créez votre profil, fixez vos tarifs librement et recevez directement les demandes des élèves près de chez vous.
            </p>
            <Link
              href={ROUTES.becomeTeacher}
              className="inline-flex items-center gap-2 bg-white text-slate-900 hover:bg-orange-50 font-extrabold px-7 py-4 rounded-2xl text-xs sm:text-sm shadow-xl transition-all duration-300 hover:-translate-y-1 group"
            >
              Créer mon profil
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition duration-200" />
            </Link>
          </div>

          <ul className="space-y-3">
            {TEACHER_BENEFITS.map((b, i) => {
              const Icon = b.icon;
              return (
                <li key={i} className="flex items-center gap-4 bg-white/15 border border-white/25 rounded-2xl px-5 py-4">
                  <div className="w-10 h-10 rounded-xl bg-white text-orange-600 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-sm font-bold">{b.text}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <SiteFooter onSelectSubject={handleFooterSubject} onOpenHelp={() => setIsHelpOpen(true)} />

      <HelpModal 
        isOpen={isHelpOpen} 
        onClose={() => setIsHelpOpen(false)} 
        helpSection={helpSection} 
        setHelpSection={setHelpSection} 
      />

    </main>
  );
}
```

### app\prof\dashboard\gestion_demande\page.tsx
Last modified: 2026-11-07T19:53:06.538Z
Size: 20.97 KB

```typescript
'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { 
  Clock, CheckCircle2, 
  ExternalLink, X, Phone, Mail, BookOpen, Filter, Calendar, RotateCcw, Table
} from 'lucide-react';

interface Lead {
  id: string | number;
  student_name?: string;
  student_family_name?: string;
  email?: string;
  telephone?: string;
  student_phone?: string;
  student_ville?: string;
  'student subjects'?: string[] | string;
  student_subjects?: string[] | string;
  'student grade'?: string;
  student_grade?: string; 
  status: 'accepted' | 'pending' | 'refused';
  created_at?: string;
  lead_date?: string;
  message?: string;
}

interface GestionDemandeProps {
  initialSubTab?: 'accepted' | 'pending';
}

export default function GestionDemandePage({ initialSubTab = 'accepted' }: GestionDemandeProps) {
  const [activeTab, setActiveTab] = useState<'accepted' | 'pending'>(initialSubTab);
  const [profMatiere, setProfMatiere] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('prof_theme') === 'dark';
    }
    return false;
  });

  const [leads, setLeads] = useState<Lead[]>([]);
  const [selectedStudent, setSelectedStudent] = useState<Lead | null>(null);

  // États pour les filtres compacts
  const [filterVille, setFilterVille] = useState('all');
  const [filterMatiere, setFilterMatiere] = useState('all');
  const [filterNiveau, setFilterNiveau] = useState('all');

  // Synchronisation si le parent change l'onglet
  useEffect(() => {
    setActiveTab(initialSubTab);
  }, [initialSubTab]);

  useEffect(() => {
    async function fetchProfAndLeads() {
      try {
        setLoading(true);
        const { data: { user } } = await supabase.auth.getUser();
        const storedId = localStorage.getItem('professor_id') || localStorage.getItem('user_id');
        const rawEmail = user?.email || localStorage.getItem('professor_email') || 'samielfidrissi@gmail.com';

        let currentEmail = rawEmail;
        let matieres: string[] = [];

        const { data: allProfs } = await supabase.from('professors').select('*');
        const typedProfs = allProfs as Record<string, unknown>[] | null;

        if (typedProfs) {
          let prof = storedId ? typedProfs.find((p) => String(p.id) === String(storedId)) : null;
          if (!prof && rawEmail) {
            prof = typedProfs.find((p) => typeof p.email === 'string' && p.email.toLowerCase().trim() === rawEmail.toLowerCase().trim());
          }
          if (prof) {
            if (typeof prof.email === 'string') currentEmail = prof.email;
            
            const rawMatiere = prof.matiere;
            if (Array.isArray(rawMatiere)) {
              matieres = rawMatiere as string[];
            } else if (typeof rawMatiere === 'string') {
              try {
                matieres = JSON.parse(rawMatiere);
              } catch {
                const cleaned = rawMatiere.replace(/^\{|\}$/g, '').replace(/"/g, '');
                matieres = cleaned.split(',').map((s: string) => s.trim());
              }
            }
          }
        }
        setProfMatiere(matieres);

        if (currentEmail) {
          const { data: leadsData, error } = await supabase
            .from('leads')
            .select('*')
            .ilike('professor_email', currentEmail.trim());

          if (!error && leadsData) {
            setLeads(leadsData as Lead[]);
          }
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchProfAndLeads();
  }, []);

  const getMatchedSubjects = (item: Lead) => {
    const rawSubjects = item['student subjects'] || item.student_subjects;
    let subjectsList: string[] = [];

    if (rawSubjects) {
      if (Array.isArray(rawSubjects)) {
        subjectsList = rawSubjects;
      } else if (typeof rawSubjects === 'string') {
        const trimmed = rawSubjects.trim();
        try {
          const parsed = JSON.parse(trimmed);
          if (Array.isArray(parsed)) subjectsList = parsed;
          else subjectsList = [trimmed];
        } catch {
          const cleaned = trimmed.replace(/^\{|\}$/g, '').replace(/"/g, '');
          subjectsList = cleaned.split(',').map(s => s.trim());
        }
      }
    }

    if (subjectsList.length === 0 || subjectsList.includes('null') || subjectsList.includes('NULL')) {
      subjectsList = profMatiere;
    }

    const filtered = subjectsList.filter(s => s && s.toLowerCase() !== 'null' && s !== '[]');
    return filtered.length > 0 ? filtered.join(', ') : 'Non spécifié';
  };

  const getStudentGrade = (item: Lead) => {
    return item['student grade'] || item.student_grade || '';
  };

  const normalizeText = (text: string) => {
    return text
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .trim();
  };

  const availableVilles = Array.from(new Set(leads.map(l => l.student_ville).filter(Boolean))) as string[];
  const availableMatieres = Array.from(new Set(leads.map(l => getMatchedSubjects(l)).filter(Boolean)));
  const availableNiveaux = Array.from(new Set(leads.map(l => getStudentGrade(l)).filter(Boolean)));

  const filteredLeads = leads.filter(l => {
    const matchesTab = activeTab === 'accepted' ? l.status === 'accepted' : l.status === 'pending';

    const villeMatch = filterVille === 'all' || normalizeText(l.student_ville || '') === normalizeText(filterVille);
    const matiereMatch = filterMatiere === 'all' || normalizeText(getMatchedSubjects(l)) === normalizeText(filterMatiere);
    const niveauMatch = filterNiveau === 'all' || normalizeText(getStudentGrade(l)) === normalizeText(filterNiveau);

    return matchesTab && villeMatch && matiereMatch && niveauMatch;
  });

  const resetFilters = () => {
    setFilterVille('all');
    setFilterMatiere('all');
    setFilterNiveau('all');
  };

  const hasActiveFilters = filterVille !== 'all' || filterMatiere !== 'all' || filterNiveau !== 'all';

  return (
    <div className="w-full space-y-4">
      
      {/* BARRE DE FILTRES COMPACTE (Bulle de filtre discrète au-dessus du tableau) */}
      <div className={`p-3 rounded-2xl border shadow-xs flex flex-wrap items-center justify-between gap-3 ${
        isDarkMode ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-slate-200'
      }`}>
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-orange-500/10 text-orange-500 text-xs font-bold">
            <Filter className="w-3.5 h-3.5" />
            <span>Filtres :</span>
          </div>

          {/* Sélecteur Ville */}
          <select
            value={filterVille}
            onChange={(e) => setFilterVille(e.target.value)}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium border outline-none transition ${
              isDarkMode ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
            }`}
          >
            <option value="all">📍 Toutes les villes</option>
            {availableVilles.map(ville => (
              <option key={ville} value={ville}>{ville}</option>
            ))}
          </select>

          {/* Sélecteur Matière */}
          <select
            value={filterMatiere}
            onChange={(e) => setFilterMatiere(e.target.value)}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium border outline-none transition capitalize ${
              isDarkMode ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
            }`}
          >
            <option value="all">📚 Toutes les matières</option>
            {availableMatieres.map(mat => (
              <option key={mat} value={mat}>{mat}</option>
            ))}
          </select>

          {/* Sélecteur Niveau */}
          <select
            value={filterNiveau}
            onChange={(e) => setFilterNiveau(e.target.value)}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium border outline-none transition capitalize ${
              isDarkMode ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
            }`}
          >
            <option value="all">🎓 Tous les niveaux</option>
            {availableNiveaux.map(niv => (
              <option key={niv} value={niv}>{niv}</option>
            ))}
          </select>
        </div>

        {hasActiveFilters && (
          <button 
            onClick={resetFilters}
            className="text-xs font-bold text-rose-500 hover:text-rose-600 flex items-center gap-1 px-3 py-1.5 rounded-xl bg-rose-500/10 transition cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" /> Réinitialiser
          </button>
        )}
      </div>

      {/* TABLEAU PLEINE LARGEUR STYLE EXCEL */}
      <div className={`rounded-2xl border overflow-hidden shadow-xl w-full ${
        isDarkMode ? 'bg-slate-900/80 border-slate-700' : 'bg-white border-slate-300'
      }`}>
        
        <div className={`px-5 py-3 border-b flex items-center justify-between text-xs font-bold ${
          isDarkMode ? 'bg-slate-950 border-slate-700 text-slate-400' : 'bg-slate-100 border-slate-300 text-slate-600'
        }`}>
          <div className="flex items-center gap-2">
            <Table className="w-4 h-4 text-orange-500" />
            <span className="capitalize">
              {activeTab === 'accepted' ? 'Étudiants Acceptés' : 'Demandes en attente'}
            </span>
          </div>
          <span className="text-xs font-black bg-orange-500/10 text-orange-500 px-3 py-1 rounded-lg border border-orange-500/20">
            {filteredLeads.length} ligne(s)
          </span>
        </div>

        <div className="overflow-x-auto w-full">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className={`text-[11px] uppercase tracking-wider font-extrabold ${
                isDarkMode ? 'bg-slate-900/90 text-slate-300' : 'bg-slate-200 text-slate-700'
              }`}>
                <th className="py-3.5 px-5 border-r border-b border-slate-300 dark:border-slate-700">Nom de l&apos;étudiant</th>
                <th className="py-3.5 px-5 border-r border-b border-slate-300 dark:border-slate-700">Matière(s) / Cours</th>
                <th className="py-3.5 px-5 border-r border-b border-slate-300 dark:border-slate-700">Niveau (Grade)</th>
                <th className="py-3.5 px-5 border-r border-b border-slate-300 dark:border-slate-700">Statut / Engagement</th>
                <th className="py-3.5 px-5 border-r border-b border-slate-300 dark:border-slate-700">Date et Heure</th>
                <th className="py-3.5 px-5 border-b border-slate-300 dark:border-slate-700 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="text-xs">
              {loading ? (
                <tr>
                  <td colSpan={6} className="py-16 text-center text-slate-400">Chargement des données du tableau...</td>
                </tr>
              ) : filteredLeads.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-16 text-center text-slate-400">Aucun étudiant trouvé avec ces critères.</td>
                </tr>
              ) : (
                filteredLeads.map((item, index) => {
                  const fullName = `${item.student_name || ''} ${item.student_family_name || ''}`.trim() || 'Étudiant';
                  const subjectsText = getMatchedSubjects(item);
                  const studentGrade = getStudentGrade(item);
                  const dateValue = item.lead_date || item.created_at;

                  const parsedDate = dateValue ? new Date(dateValue) : null;
                  const isValidDate = parsedDate && !isNaN(parsedDate.getTime());
                  const hasTime = isValidDate && (parsedDate.getHours() !== 0 || parsedDate.getMinutes() !== 0);

                  const isEven = index % 2 === 0;
                  const rowBg = isDarkMode 
                    ? (isEven ? 'bg-slate-900/40' : 'bg-slate-950/40') 
                    : (isEven ? 'bg-white' : 'bg-slate-50/70');

                  return (
                    <tr key={item.id} className={`${rowBg} transition-colors ${
                      isDarkMode ? 'hover:bg-slate-800/60' : 'hover:bg-amber-50/40'
                    }`}>
                      <td className="py-3.5 px-5 font-bold border-r border-b border-slate-200 dark:border-slate-800 flex items-center gap-3">
                        <div className="w-7 h-7 rounded-lg bg-orange-500/10 text-orange-500 font-black flex items-center justify-center shrink-0 text-xs">
                          {fullName[0] || 'E'}
                        </div>
                        <div className="truncate">
                          <span className={isDarkMode ? 'text-slate-100' : 'text-slate-900'}>{fullName}</span>
                          {item.student_ville && (
                            <p className="text-[10px] text-slate-400 font-normal">{item.student_ville}</p>
                          )}
                        </div>
                      </td>

                      <td className="py-3.5 px-5 font-medium border-r border-b border-slate-200 dark:border-slate-800">
                        <span className="bg-orange-500/10 text-orange-500 px-2.5 py-1 rounded-md border border-orange-500/20 font-semibold capitalize">
                          {subjectsText}
                        </span>
                      </td>

                      <td className="py-3.5 px-5 font-medium capitalize border-r border-b border-slate-200 dark:border-slate-800">
                        {studentGrade ? (
                          <span className={`px-2.5 py-1 rounded-md border font-semibold ${isDarkMode ? 'bg-slate-800 text-slate-200 border-slate-700' : 'bg-slate-100 text-slate-700 border-slate-200'}`}>
                            {studentGrade}
                          </span>
                        ) : (
                          '-'
                        )}
                      </td>

                      <td className="py-3.5 px-5 border-r border-b border-slate-200 dark:border-slate-800">
                        {item.status === 'accepted' ? (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-black bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>Engagé</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-black bg-amber-500/10 text-amber-500 border border-amber-500/20">
                            <Clock className="w-3.5 h-3.5" />
                            <span>En attente</span>
                          </span>
                        )}
                      </td>

                      <td className="py-3.5 px-5 border-r border-b border-slate-200 dark:border-slate-800">
                        {isValidDate ? (
                          <div className="space-y-0.5">
                            <div className={`font-bold flex items-center gap-1.5 ${isDarkMode ? 'text-slate-200' : 'text-slate-900'}`}>
                              <Calendar className="w-3 h-3 text-orange-500 shrink-0" />
                              {parsedDate.toLocaleDateString('fr-FR', {
                                day: '2-digit',
                                month: '2-digit',
                                year: 'numeric'
                              })}
                            </div>
                            {hasTime && (
                              <div className={`text-[10px] font-medium flex items-center gap-1.5 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                                <Clock className="w-2.5 h-2.5 text-orange-400 shrink-0" />
                                {parsedDate.toLocaleTimeString('fr-FR', {
                                  hour: '2-digit',
                                  minute: '2-digit'
                                })}
                              </div>
                            )}
                          </div>
                        ) : (
                          <span className="text-slate-400">-</span>
                        )}
                      </td>

                      <td className="py-3.5 px-5 border-b border-slate-200 dark:border-slate-800 text-right">
                        <button
                          onClick={() => setSelectedStudent(item)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-orange-500/10 text-orange-500 font-bold hover:bg-orange-500 hover:text-white transition-all cursor-pointer shadow-xs"
                        >
                          <ExternalLink className="w-3 h-3" />
                          <span>Voir</span>
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* MODALE DE LA FICHE ÉTUDIANT */}
      {selectedStudent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className={`p-6 rounded-3xl border shadow-2xl max-w-md w-full space-y-6 relative ${
            isDarkMode ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-slate-200 text-slate-900'
          }`}>
            <button 
              onClick={() => setSelectedStudent(null)}
              className="absolute top-5 right-5 text-slate-400 hover:text-white p-1 rounded-lg transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-orange-500 text-white font-black text-xl flex items-center justify-center shadow-lg shadow-orange-500/30 shrink-0">
                {selectedStudent.student_name?.[0] || 'E'}
              </div>
              <div>
                <h3 className="text-lg font-black">{`${selectedStudent.student_name || ''} ${selectedStudent.student_family_name || ''}`}</h3>
                <p className="text-xs text-orange-500 font-bold capitalize">Niveau : {getStudentGrade(selectedStudent) || 'Non spécifié'}</p>
                {selectedStudent.student_ville && (
                  <p className="text-[11px] text-slate-400">Ville : {selectedStudent.student_ville}</p>
                )}
              </div>
            </div>

            <div className="space-y-3 pt-2 border-t border-slate-700/50 text-xs">
              <div className="flex items-center gap-3 text-slate-300">
                <Mail className="w-4 h-4 text-orange-500 shrink-0" />
                <span>{selectedStudent.email || 'Non renseigné'}</span>
              </div>
              <div className="flex items-center gap-3 text-slate-300">
                <Phone className="w-4 h-4 text-orange-500 shrink-0" />
                <span>{selectedStudent.telephone || selectedStudent.student_phone || 'Non renseigné'}</span>
              </div>
              <div className="flex items-start gap-3 text-slate-300">
                <BookOpen className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
                <div className="leading-relaxed bg-slate-800/40 p-3 rounded-xl border border-slate-700/50 w-full space-y-1">
                  <span className="font-bold text-orange-400">Matière(s) choisie(s) :</span>
                  <p className="capitalize">{getMatchedSubjects(selectedStudent)}</p>
                </div>
              </div>
              {selectedStudent.message && (
                <div className="flex items-start gap-3 text-slate-300">
                  <div className="leading-relaxed bg-slate-800/40 p-3 rounded-xl border border-slate-700/50 w-full space-y-1">
                    <span className="font-bold text-orange-400">Message :</span>
                    <p>{selectedStudent.message}</p>
                  </div>
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-slate-700/50 flex justify-end">
              <button
                onClick={() => setSelectedStudent(null)}
                className="bg-orange-500 hover:bg-orange-600 text-white text-xs font-black px-5 py-2.5 rounded-xl transition shadow-lg cursor-pointer"
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
```

### app\prof\dashboard\page.tsx
Last modified: 2026-11-12T19:43:10.514Z
Size: 85.13 KB

```typescript
'use client';

import { useState, useEffect, useMemo, useCallback, type ReactNode } from 'react';
import Link from 'next/link';
import Logo from '@/app/components/Logo';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import {
  Users, X, Sun, Moon, LogOut, ChevronDown, User, Coins, Plus, Minus,
  LayoutGrid, ChevronsLeft, ChevronsRight, ArrowUpRight, ArrowDownRight, Megaphone,
  CheckCircle2, Clock, Menu, MapPin, BookOpen, Check, Copy, Share2, ExternalLink,
  MessageCircle, Scissors, Flame, ChevronRight, Eye, Inbox,
  Heart, Trash2, Power, Tag, Info, Loader2, Sparkles, Target, Percent
} from 'lucide-react';

import GestionDemandeView from './gestion_demande/page';

/* ------------------------------------------------------------------ */
/*  CONFIG — à ajuster                                                 */
/* ------------------------------------------------------------------ */
const PACK_PRICE_DH = 100;               // prix d'une recharge
const LEADS_PER_PACK = 10;               // leads inclus dans une recharge
const LOW_LEADS_THRESHOLD = 3;           // alerte crédits bas
const HOURS_PER_MONTH = 4;               // heures/mois estimées par élève
const SUPPORT_WHATSAPP = '212600000000'; // ⚠️ REMPLACER (format international, sans +)
const MAX_ACTIVE_PROMOS = 3;
const BOOST_CAP = 50;
const REFRESH_MS = 30_000;               // resynchronisation du solde et des demandes

/* ------------------------------------------------------------------ */
/*  BASE DE DONNÉES — noms de colonnes réels                           */
/* ------------------------------------------------------------------ */
const BASE_COLS = 'id,email,"Prénom","Nom",telephone,niveau,ville,tarif,bio,is_approved,experience,"Type_cours","photo_URL",disponibilites,leads_restants,matiere';
const EXT_COLS = `${BASE_COLS},available,monthly_goal`;

/* ------------------------------------------------------------------ */
/*  TYPES                                                              */
/* ------------------------------------------------------------------ */
interface Professor {
  id: string;
  email?: string;
  leads_restants?: number;
  available?: boolean;
  monthly_goal?: number;
  [key: string]: any;
}
interface Lead {
  id?: string | number;
  status?: string;
  lead_date?: string;
  is_read?: boolean;
  [key: string]: any;
}
interface Promo {
  id: string;
  title: string;
  body: string;
  discount_percent: number | null;
  ends_at: string;
  is_active: boolean;
  likes_count: number;
  created_at: string;
}
type Tab = 'overview' | 'demandes' | 'credits' | 'publicites';
type Range = 'semaine' | 'mois' | 'annee';
type Bucket = { label: string; start: number; end: number };
type Point = { label: string; views: number; leads: number };
type TodoKind = 'available' | 'credits' | 'pending' | 'profile' | 'share' | 'none';

/* ------------------------------------------------------------------ */
/*  HELPERS                                                            */
/* ------------------------------------------------------------------ */
const DAY = 86_400_000;
const WEEKDAYS = ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'];
const WEEKDAYS_FULL = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
const MONTHS = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil', 'Août', 'Sep', 'Oct', 'Nov', 'Déc'];
const SLOTS = ['0-4h', '4-8h', '8-12h', '12-16h', '16-20h', '20-24h'];

const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();

function buildBuckets(range: Range, now: Date): Bucket[] {
  const today = startOfDay(now);
  if (range === 'semaine' || range === 'mois') {
    const n = range === 'semaine' ? 7 : 30;
    return Array.from({ length: n }, (_, k) => {
      const i = n - 1 - k;
      const start = today - i * DAY;
      const d = new Date(start);
      return { label: range === 'semaine' ? WEEKDAYS[d.getDay()] : `${d.getDate()}/${d.getMonth() + 1}`, start, end: start + DAY };
    });
  }
  return Array.from({ length: 12 }, (_, k) => {
    const i = 11 - k;
    const start = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const end = new Date(now.getFullYear(), now.getMonth() - i + 1, 1);
    return { label: MONTHS[start.getMonth()], start: start.getTime(), end: end.getTime() };
  });
}

const countIn = (times: number[], start: number, end: number) =>
  times.reduce((a, t) => (t >= start && t < end ? a + 1 : a), 0);

const toTimes = (rows: any[], field: string) =>
  rows.map((r) => new Date(r[field]).getTime()).filter((t) => Number.isFinite(t));

function delta(cur: number, prev: number): { text: string; dir: 'up' | 'down' | 'flat' } {
  if (prev === 0 && cur === 0) return { text: '0%', dir: 'flat' };
  if (prev === 0) return { text: 'Nouveau', dir: 'up' };
  const pct = ((cur - prev) / prev) * 100;
  if (Math.abs(pct) < 0.5) return { text: '0%', dir: 'flat' };
  return { text: `${pct > 0 ? '+' : ''}${pct.toFixed(1)}%`, dir: pct > 0 ? 'up' : 'down' };
}

const niceMax = (v: number) => {
  if (v <= 4) return 4;
  const pow = Math.pow(10, Math.floor(Math.log10(v)));
  const n = v / pow;
  return (n <= 2 ? 2 : n <= 5 ? 5 : 10) * pow;
};

const asList = (v: any): string[] => {
  if (Array.isArray(v)) return v.map((x) => String(x).trim()).filter(Boolean);
  if (typeof v === 'string') return v.replace(/^\{|\}$/g, '').split(',').map((x) => x.replace(/^"|"$/g, '').trim()).filter(Boolean);
  return [];
};

const toNumber = (v: any) => {
  const n = Number(String(v ?? '').replace(',', '.').replace(/[^\d.]/g, ''));
  return Number.isFinite(n) ? n : 0;
};

const isAccepted = (s?: string) => (s || '').toLowerCase() === 'accepted';
const isPending = (s?: string) => (s || '').toLowerCase() === 'pending';

const timeAgo = (iso?: string) => {
  if (!iso) return '';
  const diff = Date.now() - new Date(iso).getTime();
  if (!Number.isFinite(diff)) return '';
  const m = Math.floor(diff / 60000);
  if (m < 1) return "à l'instant";
  if (m < 60) return `il y a ${m} min`;
  const h = Math.floor(m / 60);
  if (h < 24) return `il y a ${h} h`;
  const d = Math.floor(h / 24);
  if (d < 30) return `il y a ${d} j`;
  const mo = Math.floor(d / 30);
  return mo < 12 ? `il y a ${mo} mois` : 'il y a plus d’un an';
};

const since = (iso?: string) => {
  const ms = Date.now() - new Date(iso || '').getTime();
  if (!Number.isFinite(ms) || ms < 0) return '';
  const m = Math.floor(ms / 60000);
  if (m < 60) return `${Math.max(m, 1)} min`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h} h`;
  const d = Math.floor(h / 24);
  if (d < 30) return `${d} jour${d > 1 ? 's' : ''}`;
  const mo = Math.floor(d / 30);
  return mo < 12 ? `${mo} mois` : 'plus d’un an';
};

const topCounts = (items: string[], n = 3) => {
  const map = new Map<string, number>();
  items.filter(Boolean).forEach((i) => map.set(i.trim(), (map.get(i.trim()) || 0) + 1));
  return [...map.entries()].sort((a, b) => b[1] - a[1]).slice(0, n);
};

const fmt = (n: number) => n.toLocaleString('fr-FR');
const inDays = (n: number) => new Date(Date.now() + n * DAY).toISOString().slice(0, 10);
const isLivePromo = (p: Promo) => p.is_active && new Date(p.ends_at).getTime() > Date.now();

async function fetchProfessor(apply: (q: any) => any): Promise<Professor | null> {
  for (const cols of [EXT_COLS, BASE_COLS, '*']) {
    const { data, error } = await apply(supabase.from('professors').select(cols)).limit(1).maybeSingle();
    if (error) continue;
    if (!data) return null;
    const safe: any = { ...data };
    delete safe.password;
    delete safe.is_admin;
    return safe as Professor;
  }
  return null;
}

/* ------------------------------------------------------------------ */
/*  STYLES GLOBAUX                                                     */
/* ------------------------------------------------------------------ */
const CSS = `
.pm-light{--paper:#F7F8FA;--rule:#F1F3F6;--sheet:#FFFFFF;--edge:#E8EBF0;--ink:#0B1220;--muted:#667085;--blue:#DC3B18;--onblue:#FFFFFF;--red:#E11D48;--accent:#FF5733;--accent-ink:#B52E12;--hl:rgba(255,87,51,.09);--green:#0E9F6E;--side:#FFFFFF;--shadow:rgba(16,24,40,.22);--dark:#0B1220;--ondark:#FFFFFF}
.pm-dark{--paper:#0F1217;--rule:#1E232C;--sheet:#171B22;--edge:#272D38;--ink:#F5F7FA;--muted:#9AA3B2;--blue:#FF5733;--onblue:#1A0E05;--red:#FF6B8A;--accent:#FF6F4D;--accent-ink:#FF9A80;--hl:rgba(255,87,51,.15);--green:#3DDC97;--side:#12151B;--shadow:rgba(0,0,0,.7);--dark:#F5F7FA;--ondark:#0B1220}

.pm{font-family:var(--font-sans);color:var(--ink);background:var(--paper)}
.pm *{box-sizing:border-box}
.pm :focus-visible{outline:2px solid var(--blue);outline-offset:2px;border-radius:8px}
.pm-display{font-family:var(--font-display);font-variation-settings:'opsz' 60;letter-spacing:-.025em}
.pm-num{font-variant-numeric:tabular-nums}
.pm-muted{color:var(--muted)}
.pm-paper{background:var(--paper)}
.pm-sheet{background:var(--sheet);border:1px solid var(--edge);border-radius:16px;box-shadow:0 1px 2px rgba(16,24,40,.04),0 10px 26px -18px var(--shadow)}
.pm-edge{border-color:var(--edge)}
.pm-pill{display:inline-flex;align-items:center;gap:.375rem;border-radius:999px;padding:.25rem .65rem;font-size:11px;font-weight:700;background:var(--hl);color:var(--accent-ink);border:1px solid color-mix(in srgb,var(--blue) 25%,transparent)}
.pm-icon{display:grid;place-items:center;width:40px;height:40px;border-radius:12px;background:var(--hl);color:var(--accent-ink)}
:where(.pm-btn){display:inline-flex;align-items:center;justify-content:center;gap:.5rem;border-radius:10px;font-weight:700;cursor:pointer;transition:transform .15s,box-shadow .15s,background-color .15s,border-color .15s}
.pm-btn:hover{transform:translateY(-1px)}
.pm-btn:active{transform:translateY(0)}
.pm-btn-blue{background:var(--blue);color:var(--onblue);box-shadow:0 8px 18px -10px var(--blue)}
.pm-btn-dark{background:var(--dark);color:var(--ondark)}
.pm-btn-red{background:var(--red);color:#fff}
.pm-btn-green{background:var(--green);color:#fff}
.pm-btn-ghost{background:var(--sheet);color:var(--ink);border:1px solid var(--edge)}
.pm-btn-ghost:hover{border-color:var(--blue)}
.pm-input{width:100%;border:1px solid var(--edge);border-radius:10px;padding:.625rem .75rem;font-size:.875rem;background:var(--paper);color:var(--ink)}
.pm-dots{background-image:linear-gradient(to right,var(--edge) 50%,transparent 0);background-size:6px 1px;background-repeat:repeat-x;background-position:bottom}
.pm-nav{color:var(--muted)}
.pm-nav:hover{background:var(--rule);color:var(--ink)}
.pm-nav-on{background:var(--hl);color:var(--accent-ink)}
.pm-seg{display:inline-flex;gap:2px;padding:3px;border-radius:12px;background:var(--rule)}
@media(prefers-reduced-motion:reduce){.pm-btn{transition:none}}
`;

/* ------------------------------------------------------------------ */
/*  PETITS COMPOSANTS                                                  */
/* ------------------------------------------------------------------ */
function Delta({ text, dir }: { text: string; dir: 'up' | 'down' | 'flat' }) {
  const Icon = dir === 'up' ? ArrowUpRight : dir === 'down' ? ArrowDownRight : Minus;
  const color = dir === 'up' ? 'var(--green)' : dir === 'down' ? 'var(--red)' : 'var(--muted)';
  return (
    <span className="inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 text-[11px] font-bold" style={{ color, background: `color-mix(in srgb, ${color} 12%, transparent)` }}>
      <Icon className="size-3 stroke-[2.5]" />{text}
    </span>
  );
}

function Tickets({ n, low }: { n: number; low?: boolean }) {
  const total = Math.min(Math.max(LEADS_PER_PACK, Math.ceil(n / LEADS_PER_PACK) * LEADS_PER_PACK), 40);
  const filled = Math.min(n, total);
  const color = low ? 'var(--red)' : 'var(--blue)';
  return (
    <div className="flex flex-wrap gap-1.5" role="img" aria-label={`${n} leads restants`}>
      {Array.from({ length: total }, (_, i) => {
        const on = i < filled;
        return (
          <span
            key={i}
            style={{
              width: 22, height: 32, borderRadius: 4,
              border: on ? 'none' : '1.5px dashed var(--edge)',
              background: on
                ? `radial-gradient(circle at 0 50%, var(--sheet) 3.5px, transparent 4px), radial-gradient(circle at 100% 50%, var(--sheet) 3.5px, transparent 4px), ${color}`
                : 'transparent',
            }}
          />
        );
      })}
    </div>
  );
}

function Grade({ score20, comment, missing }: { score20: number; comment: string; missing: string[] }) {
  const r = 44;
  const c = 2 * Math.PI * r;
  const pct = Math.min(Math.max(score20 / 20, 0), 1);
  return (
    <div className="pm-sheet p-5 w-full lg:w-[360px] self-start" style={{ background: 'var(--paper)' }}>
      <div className="flex items-center gap-5">
        <div className="relative size-[96px] shrink-0">
          <svg viewBox="0 0 112 112" className="size-full -rotate-90" aria-hidden>
            <circle cx="56" cy="56" r={r} fill="none" strokeWidth="9" style={{ stroke: 'var(--edge)' }} />
            <circle cx="56" cy="56" r={r} fill="none" strokeWidth="9" strokeLinecap="round"
              strokeDasharray={c} strokeDashoffset={c * (1 - pct)} className="transition-all duration-700"
              style={{ stroke: 'var(--blue)' }} />
          </svg>
          <div className="absolute inset-0 grid place-items-center">
            <p className="pm-display pm-num text-2xl font-extrabold leading-none">{score20}<span className="text-xs font-bold pm-muted">/20</span></p>
          </div>
        </div>
        <div className="min-w-0">
          <p className="text-[11px] font-bold uppercase tracking-wider pm-muted">Qualité du profil</p>
          <p className="pm-display text-xl font-bold mt-0.5 leading-6">{comment}</p>
        </div>
      </div>
      {missing.length > 0 ? (
        <div className="mt-4">
          <p className="text-xs font-semibold pm-muted mb-2">À compléter</p>
          <div className="flex flex-wrap gap-2">
            {missing.slice(0, 4).map((m) => (
              <Link key={m} href="/prof/profile" className="inline-flex items-center gap-1 rounded-full border pm-edge px-3 py-1 text-xs font-semibold transition-colors hover:border-[var(--blue)] hover:bg-[var(--hl)]" style={{ background: 'var(--sheet)' }}>
                <Plus className="size-3" />{m}
              </Link>
            ))}
            {missing.length > 4 && <span className="text-xs font-semibold pm-muted self-center">+{missing.length - 4}</span>}
          </div>
        </div>
      ) : (
        <p className="mt-4 text-sm font-semibold" style={{ color: 'var(--green)' }}>Profil complet, bravo !</p>
      )}
    </div>
  );
}

function AreaChart({ data, labelEvery }: { data: Point[]; labelEvery: number }) {
  const [hover, setHover] = useState<number | null>(null);
  const W = 640, H = 260, pl = 34, pr = 12, pt = 16, pb = 30;
  const n = data.length;
  const maxY = niceMax(Math.max(...data.map((d) => Math.max(d.views, d.leads)), 1));
  const x = (i: number) => pl + (n === 1 ? 0 : (i * (W - pl - pr)) / (n - 1));
  const y = (v: number) => pt + (1 - v / maxY) * (H - pt - pb);
  const base = H - pb;
  const line = (key: 'views' | 'leads') => {
    let d = `M ${x(0)} ${y(data[0]?.[key] ?? 0)}`;
    for (let i = 1; i < n; i++) {
      const cx = (x(i - 1) + x(i)) / 2;
      d += ` C ${cx} ${y(data[i - 1][key])} ${cx} ${y(data[i][key])} ${x(i)} ${y(data[i][key])}`;
    }
    return d;
  };
  const area = `${line('views')} L ${x(n - 1)} ${base} L ${x(0)} ${base} Z`;
  return (
    <div className="relative">
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" onMouseLeave={() => setHover(null)} role="img" aria-label="Courbe des vues et des demandes">
        <defs>
          <linearGradient id="pmViews" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" style={{ stopColor: 'var(--blue)', stopOpacity: 0.22 }} />
            <stop offset="100%" style={{ stopColor: 'var(--blue)', stopOpacity: 0 }} />
          </linearGradient>
        </defs>
        {[0, 0.25, 0.5, 0.75, 1].map((g) => {
          const yy = pt + g * (H - pt - pb);
          return (
            <g key={g}>
              <line x1={pl} x2={W - pr} y1={yy} y2={yy} style={{ stroke: 'var(--edge)' }} strokeDasharray="2 5" />
              <text x={pl - 8} y={yy + 4} textAnchor="end" fontSize="11" fontWeight="600" style={{ fill: 'var(--muted)' }}>{Math.round(maxY * (1 - g))}</text>
            </g>
          );
        })}
        <path d={area} fill="url(#pmViews)" />
        <path d={line('views')} fill="none" style={{ stroke: 'var(--blue)' }} strokeWidth="2.75" strokeLinecap="round" />
        <path d={line('leads')} fill="none" style={{ stroke: 'var(--ink)' }} strokeWidth="2.5" strokeLinecap="round" strokeDasharray="1 7" />
        {data.map((d, i) => (i % labelEvery === 0 || i === n - 1) ? (
          <text key={i} x={x(i)} y={H - 8} textAnchor="middle" fontSize="11" fontWeight="600" style={{ fill: 'var(--muted)' }}>{d.label}</text>
        ) : null)}
        {hover !== null && (
          <g>
            <line x1={x(hover)} x2={x(hover)} y1={pt} y2={base} style={{ stroke: 'var(--blue)' }} strokeOpacity="0.35" />
            <circle cx={x(hover)} cy={y(data[hover].views)} r="5" style={{ fill: 'var(--blue)', stroke: 'var(--sheet)' }} strokeWidth="2.5" />
            <circle cx={x(hover)} cy={y(data[hover].leads)} r="5" style={{ fill: 'var(--ink)', stroke: 'var(--sheet)' }} strokeWidth="2.5" />
          </g>
        )}
        {data.map((_, i) => {
          const w = n === 1 ? W : (W - pl - pr) / (n - 1);
          return <rect key={i} x={x(i) - w / 2} y={pt} width={w} height={H - pt - pb} fill="transparent" onMouseEnter={() => setHover(i)} onTouchStart={() => setHover(i)} />;
        })}
      </svg>
      {hover !== null && (
        <div className="pm-sheet pointer-events-none absolute -top-2 z-10 -translate-x-1/2 px-3 py-2 text-xs"
          style={{ left: `${Math.min(Math.max((x(hover) / W) * 100, 12), 88)}%` }}>
          <p className="font-bold mb-1">{data[hover].label}</p>
          <p className="flex items-center gap-1.5 font-semibold"><span className="size-2 rounded-full" style={{ background: 'var(--blue)' }} />{data[hover].views} vue(s)</p>
          <p className="flex items-center gap-1.5 font-semibold"><span className="size-2 rounded-full" style={{ background: 'var(--ink)' }} />{data[hover].leads} demande(s)</p>
        </div>
      )}
    </div>
  );
}

function RoiNote(props: { tarif: number; breakEvenHours: number; monthlyPerStudent: number; roiMultiple: number }) {
  const { tarif, breakEvenHours, monthlyPerStudent, roiMultiple } = props;
  if (tarif <= 0) {
    return (
      <p className="text-sm pm-muted leading-relaxed">
        Indiquez votre tarif horaire dans <Link href="/prof/profile" className="font-bold underline" style={{ color: 'var(--blue)' }}>votre profil</Link> pour voir combien rapporte chaque lead.
      </p>
    );
  }
  const rows: [string, string][] = [
    ['Amortie en (à ' + tarif + ' DH/h)', `${String(breakEvenHours).replace('.', ',')} h de cours`],
    [`1 élève × ${HOURS_PER_MONTH} h par mois`, `${fmt(monthlyPerStudent)} MAD`],
  ];
  return (
    <div className="space-y-4">
      <dl className="text-sm">
        {rows.map(([k, v]) => (
          <div key={k} className="flex items-baseline justify-between gap-3 py-2 pm-dots">
            <dt className="pm-muted">{k}</dt><dd className="font-bold pm-num text-right">{v}</dd>
          </div>
        ))}
      </dl>
      <div className="rounded-xl p-4 flex items-center gap-4" style={{ background: 'var(--hl)' }}>
        <p className="pm-display pm-num text-4xl font-extrabold leading-none" style={{ color: 'var(--accent-ink)' }}>×{roiMultiple}</p>
        <p className="text-sm font-semibold leading-5">le prix d&apos;un lead, dès le premier élève.</p>
      </div>
      <p className="text-[11px] pm-muted">Estimation indicative, sur la base de {HOURS_PER_MONTH} h de cours par mois.</p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  PROMOTIONS                                                         */
/* ------------------------------------------------------------------ */
function PromoManager({ profId }: { profId: string }) {
  const [promos, setPromos] = useState<Promo[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [missingTable, setMissingTable] = useState(false);

  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [discount, setDiscount] = useState('');
  const [endDate, setEndDate] = useState(inDays(7));

  const load = useCallback(async () => {
    const { data, error: err } = await supabase
      .from('promotions')
      .select('*')
      .eq('professor_id', profId)
      .order('created_at', { ascending: false });
    if (err) setMissingTable(true);
    else { setMissingTable(false); setPromos((data as Promo[]) || []); }
    setLoading(false);
  }, [profId]);

  useEffect(() => { load(); }, [load]);

  useEffect(() => {
    const ch = supabase
      .channel(`promos-${profId}`)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'promotions', filter: `professor_id=eq.${profId}` }, () => load())
      .subscribe();
    return () => { supabase.removeChannel(ch); };
  }, [profId, load]);

  const live = promos.filter(isLivePromo);
  const boost = Math.min(live.reduce((a, p) => a + p.likes_count, 0), BOOST_CAP);
  const totalLikes = promos.reduce((a, p) => a + p.likes_count, 0);
  const canCreate = live.length < MAX_ACTIVE_PROMOS;

  const create = async () => {
    setError('');
    if (title.trim().length < 3) return setError('Le titre doit contenir au moins 3 caractères.');
    if (body.trim().length < 10) return setError('Décrivez votre promotion en au moins 10 caractères.');
    const d = Number(discount);
    if (discount && (!Number.isFinite(d) || d < 1 || d > 90)) return setError('La réduction doit être entre 1 et 90 %.');

    setSaving(true);
    const { error: err } = await supabase.from('promotions').insert({
      professor_id: profId,
      title: title.trim(),
      body: body.trim(),
      discount_percent: discount ? d : null,
      ends_at: new Date(`${endDate}T23:59:59`).toISOString(),
    });
    setSaving(false);
    if (err) return setError(err.message.includes('row-level security') ? "Publication refusée par la base (droits RLS) : la connexion du professeur n'est pas reconnue." : err.message);
    setTitle(''); setBody(''); setDiscount(''); setEndDate(inDays(7));
    load();
  };

  const toggle = async (p: Promo) => {
    setError('');
    const { data, error: err } = await supabase.from('promotions').update({ is_active: !p.is_active }).eq('id', p.id).select('id');
    if (err) return setError(err.message);
    if (!data?.length) return setError('Modification refusée par la base (droits RLS).');
    load();
  };

  const remove = async (p: Promo) => {
    if (!confirm('Supprimer cette promotion ? Ses likes seront perdus.')) return;
    setError('');
    const { data, error: err } = await supabase.from('promotions').delete().eq('id', p.id).select('id');
    if (err) return setError(err.message);
    if (!data?.length) return setError('Suppression refusée par la base (droits RLS).');
    load();
  };

  const st = 'pm-display text-xl font-bold leading-7';

  if (missingTable) {
    return (
      <section className="pm-sheet p-6 flex gap-3 items-start" style={{ borderColor: 'var(--red)' }}>
        <Info className="size-5 shrink-0 mt-0.5" style={{ color: 'var(--red)' }} />
        <div>
          <p className="font-bold">Les promotions ne sont pas encore activées.</p>
          <p className="text-sm pm-muted mt-1">Exécutez le fichier <code>supabase_dashboard.sql</code> dans le SQL Editor de Supabase, puis rechargez la page.</p>
        </div>
      </section>
    );
  }

  const stats = [
    { label: 'Promotions actives', value: `${live.length}/${MAX_ACTIVE_PROMOS}`, hint: '', icon: Megaphone },
    { label: 'Likes reçus (total)', value: String(totalLikes), hint: '', icon: Heart },
    { label: 'Bonus de classement', value: `+${boost}`, hint: `plafonné à ${BOOST_CAP}`, icon: Flame },
  ];

  return (
    <section className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {stats.map((s, i) => {
          const Icon = s.icon;
          return (
            <div key={s.label} className="pm-sheet p-5 flex items-center gap-4">
              <span className="pm-icon shrink-0"><Icon className="size-5" /></span>
              <div className="min-w-0">
                <p className="text-sm font-semibold pm-muted">{s.label}</p>
                <p className="pm-display pm-num text-3xl font-extrabold leading-none mt-1" style={i === 2 ? { color: 'var(--accent-ink)' } : undefined}>{s.value}</p>
                {s.hint && <p className="text-xs pm-muted mt-1">{s.hint}</p>}
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        <div className="pm-sheet xl:col-span-5 p-6">
          <h3 className={st}>Nouvelle promotion</h3>
          <p className="text-sm pm-muted mt-1">Elle s&apos;affiche sur votre profil public. Chaque like d&apos;un parent vous fait monter dans la liste des professeurs. Les commentaires sont interdits.</p>

          <div className="mt-5 space-y-4">
            <label className="block">
              <span className="text-sm font-bold">Titre</span>
              <input className="pm-input mt-1.5" value={title} onChange={(e) => setTitle(e.target.value)} maxLength={80} placeholder="Ex : Pack révision du Bac" />
            </label>

            <label className="block">
              <span className="flex justify-between text-sm font-bold">Description <span className="pm-muted font-medium pm-num">{body.length}/280</span></span>
              <textarea className="pm-input mt-1.5 resize-none" value={body} onChange={(e) => setBody(e.target.value)} maxLength={280} rows={4}
                placeholder="Ex : -20 % sur le 1er mois pour toute inscription avant le 30." />
            </label>

            <div className="grid grid-cols-2 gap-3">
              <label className="block">
                <span className="text-sm font-bold">Réduction (%)</span>
                <input className="pm-input mt-1.5" value={discount} onChange={(e) => setDiscount(e.target.value.replace(/\D/g, '').slice(0, 2))} inputMode="numeric" placeholder="Optionnel" />
              </label>
              <label className="block">
                <span className="text-sm font-bold">Valable jusqu&apos;au</span>
                <input className="pm-input mt-1.5" type="date" value={endDate} min={inDays(1)} max={inDays(90)} onChange={(e) => setEndDate(e.target.value)} />
              </label>
            </div>

            {error && <p className="text-sm font-semibold" style={{ color: 'var(--red)' }}>{error}</p>}

            <button onClick={create} disabled={saving || !canCreate} className="pm-btn pm-btn-blue w-full py-3 text-sm disabled:opacity-50 disabled:cursor-not-allowed">
              {saving ? <Loader2 className="size-4 animate-spin" /> : <Plus className="size-4" />}Publier la promotion
            </button>
            {!canCreate && <p className="text-xs pm-muted text-center">Vous avez déjà {MAX_ACTIVE_PROMOS} promotions actives. Désactivez-en une pour en publier une nouvelle.</p>}
          </div>
        </div>

        <div className="pm-sheet xl:col-span-7 p-6">
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <h3 className={st}>Mes promotions</h3>
            {boost > 0 && <span className="pm-pill"><Flame className="size-3.5" />Bonus de visibilité : +{boost}</span>}
          </div>

          {loading ? (
            <div className="py-10 grid place-items-center"><Loader2 className="size-5 animate-spin pm-muted" /></div>
          ) : promos.length === 0 ? (
            <div className="py-10 text-center space-y-2">
              <p className="font-bold">Aucune promotion pour l&apos;instant</p>
              <p className="text-sm pm-muted">Publiez votre première offre : chaque like vous fait monter dans la liste.</p>
            </div>
          ) : (
            <ul className="mt-3 divide-y divide-[var(--edge)]">
              {promos.map((p) => {
                const isLive = isLivePromo(p);
                const expired = new Date(p.ends_at).getTime() <= Date.now();
                return (
                  <li key={p.id} className="py-4 flex gap-4" style={{ opacity: isLive ? 1 : 0.6 }}>
                    <div className="shrink-0 w-14 text-center">
                      <Heart className="size-6 mx-auto" style={{ color: 'var(--red)', fill: p.likes_count > 0 ? 'var(--red)' : 'none' }} />
                      <p className="pm-display pm-num text-xl font-bold leading-none mt-1">{p.likes_count}</p>
                      <p className="text-[10px] pm-muted">likes</p>
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="text-sm font-bold">{p.title}</p>
                        {p.discount_percent && <span className="pm-pill"><Tag className="size-3" />-{p.discount_percent}%</span>}
                      </div>
                      <p className="text-sm pm-muted mt-1 leading-relaxed">{p.body}</p>
                      <p className="text-[11px] mt-2 font-semibold" style={{ color: isLive ? 'var(--green)' : 'var(--muted)' }}>
                        {expired ? 'Expirée' : !p.is_active ? 'Désactivée' : 'Active'} · jusqu&apos;au {new Date(p.ends_at).toLocaleDateString('fr-FR')}
                      </p>
                    </div>
                    <div className="flex flex-col gap-1.5 shrink-0">
                      {!expired && (
                        <button onClick={() => toggle(p)} aria-label={p.is_active ? 'Désactiver' : 'Activer'} title={p.is_active ? 'Désactiver' : 'Activer'} className="pm-btn pm-btn-ghost size-8">
                          <Power className="size-3.5" />
                        </button>
                      )}
                      <button onClick={() => remove(p)} aria-label="Supprimer" title="Supprimer" className="pm-btn pm-btn-ghost size-8" style={{ color: 'var(--red)' }}>
                        <Trash2 className="size-3.5" />
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  PAGE                                                               */
/* ------------------------------------------------------------------ */
export default function ProfDashboard() {
  const router = useRouter();
  const [profData, setProfData] = useState<Professor | null>(null);
  const [isAvailable, setIsAvailable] = useState(true);
  const [loading, setLoading] = useState(true);

  const [leads, setLeads] = useState<Lead[]>([]);
  const [viewTimes, setViewTimes] = useState<number[]>([]);

  const [activeTab, setActiveTab] = useState<Tab>('overview');
  const [demandeSubTab, setDemandeSubTab] = useState<'accepted' | 'pending'>('accepted');
  const [demandesOpen, setDemandesOpen] = useState(true);
  const [timeRange, setTimeRange] = useState<Range>('semaine');

  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const [packQty, setPackQty] = useState(1);
  const [goal, setGoal] = useState(5);
  const [copied, setCopied] = useState('');
  const [origin, setOrigin] = useState('');
  const [loadError, setLoadError] = useState('');
  const [notice, setNotice] = useState<{ msg: string; ok: boolean } | null>(null);

  const flash = (msg: string, ok = false) => {
    setNotice({ msg, ok });
    setTimeout(() => setNotice(null), 5000);
  };

  const dark = isDarkMode;
  const theme = dark ? 'pm-dark' : 'pm-light';

  useEffect(() => {
    try { setIsDarkMode(localStorage.getItem('prof_theme') === 'dark'); } catch {}
    setOrigin(window.location.origin);
  }, []);

  const toggleTheme = () => {
    const next = !isDarkMode;
    setIsDarkMode(next);
    try { localStorage.setItem('prof_theme', next ? 'dark' : 'light'); } catch {}
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    localStorage.clear();
    router.push('/connexion');
  };

  const changeGoal = async (v: number) => {
    const next = Math.min(Math.max(v, 1), 50);
    setGoal(next);
    try { if (profData) localStorage.setItem(`prof_goal_${profData.id}`, String(next)); } catch {}
    if (!profData) return;
    const { data, error } = await supabase.from('professors').update({ monthly_goal: next }).eq('id', profData.id).select('id');
    if (error || !data?.length) {
      flash(error ? `Objectif non enregistré dans la base : ${error.message}` : "Objectif non enregistré : la base a refusé la modification (droits RLS).");
    }
  };

  const toggleAvailability = async () => {
    if (!profData) return;
    const next = !isAvailable;
    setIsAvailable(next);
    const { data, error } = await supabase.from('professors').update({ available: next }).eq('id', profData.id).select('id');
    if (error || !data?.length) {
      setIsAvailable(!next);
      flash(error ? `Disponibilité inchangée : ${error.message}` : 'Disponibilité inchangée : la base a refusé la modification (droits RLS).');
    }
  };

  const copy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(key);
      setTimeout(() => setCopied(''), 1800);
    } catch {}
  };

  const goTo = (tab: Tab) => { setActiveTab(tab); setMobileOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }); };

  const refresh = useCallback(async (id: string, rawEmail: string) => {
    const email = rawEmail.toLowerCase().trim();
    const [leadsRes, viewsRes, balRes] = await Promise.all([
      supabase.from('leads').select('*').ilike('professor_email', email),
      supabase.from('profile_views').select('viewed_at').eq('professor_id', id)
        .gte('viewed_at', new Date(Date.now() - 800 * DAY).toISOString()),
      supabase.from('professors').select('leads_restants').eq('id', id).maybeSingle(),
    ]);
    if (!leadsRes.error) setLeads((leadsRes.data as Lead[]) || []);
    if (!viewsRes.error) setViewTimes(toTimes(viewsRes.data || [], 'viewed_at'));
    setLoadError(
      leadsRes.error ? `Demandes : ${leadsRes.error.message}`
      : viewsRes.error ? `Vues du profil : ${viewsRes.error.message}`
      : balRes.error ? `Solde de leads : ${balRes.error.message}`
      : ''
    );
    if (balRes.data) setProfData((p) => (p ? { ...p, leads_restants: (balRes.data as any).leads_restants } : p));
  }, []);

  useEffect(() => {
    let alive = true;
    async function load() {
      try {
        setLoading(true);
        const { data: { user } } = await supabase.auth.getUser();
        const rawEmail =
          user?.email || localStorage.getItem('professor_email') || localStorage.getItem('profEmail') ||
          localStorage.getItem('user_email') || localStorage.getItem('email');
        const storedId = localStorage.getItem('professor_id') || localStorage.getItem('user_id');

        if (!rawEmail && !storedId) { router.push('/connexion'); return; }

        let prof: Professor | null = null;
        if (storedId) prof = await fetchProfessor((q) => q.eq('id', storedId));
        if (!prof && rawEmail) prof = await fetchProfessor((q) => q.ilike('email', rawEmail.trim()));
        if (!prof || !alive) return;

        setProfData(prof);
        setIsAvailable(prof.available ?? true);
        const g = Number(prof.monthly_goal) || Number(localStorage.getItem(`prof_goal_${prof.id}`)) || 5;
        setGoal(g);
        await refresh(String(prof.id), prof.email || rawEmail || '');
      } catch (err) {
        console.error('Erreur dashboard:', err);
      } finally {
        if (alive) setLoading(false);
      }
    }
    load();
    return () => { alive = false; };
  }, [router, refresh]);

  useEffect(() => {
    if (!profData?.id || !profData.email) return;
    const id = String(profData.id);
    const email = profData.email;
    const sync = () => refresh(id, email);

    const channel = supabase
      .channel(`leads-${id}`)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'leads', filter: `professor_email=eq.${email}` }, sync)
      .subscribe();
    const onVisible = () => { if (document.visibilityState === 'visible') sync(); };
    document.addEventListener('visibilitychange', onVisible);
    const timer = setInterval(sync, REFRESH_MS);

    return () => {
      supabase.removeChannel(channel);
      document.removeEventListener('visibilitychange', onVisible);
      clearInterval(timer);
    };
  }, [profData?.id, profData?.email, refresh]);

  const profFullName = profData
    ? `${profData['Prénom'] || ''} ${profData['Nom'] || ''}`.trim() || profData.email || 'Professeur'
    : 'Professeur';
  const profImage: string = profData?.['photo_URL'] || '';
  const subjects = asList(profData?.matiere);
  const levels = asList(profData?.niveau);
  const courseTypes = asList(profData?.['Type_cours']);
  const subjectName = subjects.join(', ') || 'Soutien scolaire';
  const cityName: string = profData?.ville || 'Maroc';
  const tarif = toNumber(profData?.tarif);

  const stats = useMemo(() => {
    const now = new Date();
    const buckets = buildBuckets(timeRange, now);
    const from = buckets[0].start;
    const to = buckets[buckets.length - 1].end;
    const prevFrom = from - (to - from);

    const leadTimes = toTimes(leads, 'lead_date');
    const acceptedTimes = toTimes(leads.filter((l) => isAccepted(l.status)), 'lead_date');

    const points: Point[] = buckets.map((b) => ({
      label: b.label, views: countIn(viewTimes, b.start, b.end), leads: countIn(leadTimes, b.start, b.end),
    }));

    const views = countIn(viewTimes, from, to);
    const prevViews = countIn(viewTimes, prevFrom, from);
    const leadsIn = countIn(leadTimes, from, to);
    const prevLeadsIn = countIn(leadTimes, prevFrom, from);

    const acceptedAll = leads.filter((l) => isAccepted(l.status)).length;
    const pendingAll = leads.filter((l) => isPending(l.status)).length;
    const refusedAll = leads.length - acceptedAll - pendingAll;
    const decided = acceptedAll + refusedAll;
    const acceptRate = decided > 0 ? Math.round((acceptedAll / decided) * 100) : 0;
    const conv = views > 0 ? (leadsIn / views) * 100 : 0;

    const today = startOfDay(now);
    const leads30 = countIn(leadTimes, today - 29 * DAY, today + DAY);
    const perDay = leads30 / 30;

    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1).getTime();
    const acceptedThisMonth = countIn(acceptedTimes, monthStart, today + DAY);

    const heat: number[][] = Array.from({ length: 7 }, () => Array(6).fill(0));
    let heatTotal = 0;
    viewTimes.forEach((t) => {
      if (t < today - 90 * DAY) return;
      const d = new Date(t);
      heat[d.getDay()][Math.floor(d.getHours() / 4)]++;
      heatTotal++;
    });
    let best = { d: 0, s: 0, v: 0 };
    heat.forEach((row, d) => row.forEach((v, s) => { if (v > best.v) best = { d, s, v }; }));

    const pendingSorted = leads
      .filter((l) => isPending(l.status))
      .sort((a, b) => new Date(a.lead_date || 0).getTime() - new Date(b.lead_date || 0).getTime());

    return {
      points, views, prevViews, leadsIn, prevLeadsIn, acceptedAll, pendingAll, decided,
      acceptRate, conv, perDay, leads30, acceptedThisMonth, heat, heatTotal, best,
      pendingSorted, oldestPending: pendingSorted[0],
      topSubjects: topCounts(leads.flatMap((l) => asList(l.student_subjects))),
      topCities: topCounts(leads.map((l) => String(l.student_city || ''))),
      viewsDelta: delta(views, prevViews), leadsDelta: delta(leadsIn, prevLeadsIn),
    };
  }, [leads, viewTimes, timeRange]);

  const leadBalance = Number(profData?.leads_restants ?? 0);
  const isLow = leadBalance <= LOW_LEADS_THRESHOLD;
  const autonomyDays = stats.perDay > 0 ? Math.floor(leadBalance / stats.perDay) : null;

  const costPerLead = PACK_PRICE_DH / LEADS_PER_PACK;
  const monthlyPerStudent = tarif * HOURS_PER_MONTH;
  const roiMultiple = costPerLead > 0 && monthlyPerStudent > 0 ? Math.round(monthlyPerStudent / costPerLead) : 0;
  const breakEvenHours = tarif > 0 ? Math.ceil((PACK_PRICE_DH / tarif) * 10) / 10 : 0;

  const missingLeads = Math.max(0, stats.leads30 - leadBalance);
  const suggestedPacks = Math.max(1, Math.ceil(missingLeads / LEADS_PER_PACK));
  const publicUrl = profData ? `${origin}/professeurs/${profData.id}` : '';

  const completeness = useMemo(() => {
    if (!profData) return { score: 0, missing: [] as string[] };
    const checks: [string, boolean][] = [
      ['Photo de profil', !!profImage],
      ['Description', !!String(profData.bio || '').trim()],
      ['Matière', subjects.length > 0],
      ['Niveau', levels.length > 0],
      ['Ville', !!profData.ville],
      ['Tarif horaire', tarif > 0],
      ['Type de cours', courseTypes.length > 0],
      ['Disponibilités', asList(profData.disponibilites).length > 0],
      ['Expérience', !!String(profData.experience || '').trim()],
      ['Téléphone', !!String(profData.telephone || '').trim()],
    ];
    const done = checks.filter(([, ok]) => ok).length;
    return { score: Math.round((done / checks.length) * 100), missing: checks.filter(([, ok]) => !ok).map(([l]) => l) };
  }, [profData, profImage, subjects, levels, courseTypes, tarif]);

  const score20 = Math.round((completeness.score / 100) * 20);
  const gradeComment = score20 >= 18 ? 'Excellent !' : score20 >= 15 ? 'Bien.' : score20 >= 10 ? 'Peut mieux faire.' : 'Profil à compléter.';

  const queue = useMemo(() => {
    if (stats.pendingSorted.length > 0) return { rows: stats.pendingSorted.slice(0, 5), pending: true };
    const recent = [...leads].sort((a, b) => new Date(b.lead_date || 0).getTime() - new Date(a.lead_date || 0).getTime()).slice(0, 5);
    return { rows: recent, pending: false };
  }, [leads, stats.pendingSorted]);

  const todo: { text: string; cta?: string; kind: TodoKind } = useMemo(() => {
    if (!isAvailable) return { text: 'Vous êtes masqué : les élèves ne peuvent pas vous contacter.', cta: 'Me rendre disponible', kind: 'available' };
    if (leadBalance === 0) return { text: "Vous n'avez plus de leads : vous ne voyez plus les nouvelles demandes.", cta: 'Recharger mes leads', kind: 'credits' };
    if (stats.oldestPending) return { text: `Une demande attend votre réponse depuis ${since(stats.oldestPending.lead_date)}.`, cta: 'Répondre aux demandes', kind: 'pending' };
    if (completeness.missing[0]) return { text: `Pour inspirer confiance aux parents, complétez votre profil : ${completeness.missing[0].toLowerCase()}.`, cta: 'Compléter mon profil', kind: 'profile' };
    if (stats.heatTotal > 0) return { text: `Vos visiteurs viennent surtout le ${WEEKDAYS_FULL[stats.best.d]} entre ${SLOTS[stats.best.s]}. Soyez joignable à ce moment.`, kind: 'none' };
    return { text: 'Partagez votre lien de profil pour recevoir vos prochaines demandes.', cta: 'Partager mon profil', kind: 'share' };
  }, [isAvailable, leadBalance, stats.oldestPending, stats.heatTotal, stats.best, completeness.missing]);

  const runTodo = () => {
    switch (todo.kind) {
      case 'available': return toggleAvailability();
      case 'credits': return goTo('credits');
      case 'pending': setDemandeSubTab('pending'); return goTo('demandes');
      case 'profile': return router.push('/prof/profile');
      case 'share': return goTo('publicites');
    }
  };

  if (loading) {
    return (
      <div className={`pm ${theme} min-h-screen flex flex-col items-center justify-center gap-5`}>
        <style dangerouslySetInnerHTML={{ __html: CSS }} />
        <div className="pm-sheet px-8 py-7 flex flex-col items-center gap-4">
          <span className="flex size-11 items-center justify-center rounded-xl font-extrabold pm-display text-lg" style={{ background: 'var(--blue)', color: 'var(--onblue)' }}>P</span>
          <p className="pm-display text-lg font-bold">Préparation de votre espace…</p>
          <div className="w-52 h-1.5 rounded-full overflow-hidden" style={{ background: 'var(--rule)' }}>
            <div className="h-full w-1/3 rounded-full animate-pulse" style={{ background: 'var(--blue)' }} />
          </div>
        </div>
      </div>
    );
  }

  const rangeLabel = timeRange === 'semaine' ? '7 derniers jours' : timeRange === 'mois' ? '30 derniers jours' : '12 derniers mois';
  const prevLabel = timeRange === 'semaine' ? 'sem. préc.' : timeRange === 'mois' ? 'mois préc.' : 'année préc.';
  const labelEvery = timeRange === 'mois' ? 5 : 1;
  const firstName = (profData?.['Prénom'] as string) || profFullName.split(' ')[0];
  const todayLabel = new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
  const todayCap = todayLabel.charAt(0).toUpperCase() + todayLabel.slice(1);

  const orderMsg = `Bonjour ProfMaroc, je souhaite recharger mes leads.\n\nProfesseur : ${profFullName}\nEmail : ${profData?.email || ''}\nRéférence : ${profData?.id}\nQuantité : ${packQty} recharge(s) = ${packQty * LEADS_PER_PACK} leads\nMontant : ${packQty * PACK_PRICE_DH} DH`;
  const orderUrl = `https://wa.me/${SUPPORT_WHATSAPP}?text=${encodeURIComponent(orderMsg)}`;

  const shareText = `Je donne des cours de ${subjectName} à ${cityName}${tarif ? ` (${tarif} MAD/h)` : ''}. Retrouvez mon profil vérifié sur ProfMaroc : ${publicUrl}`;
  const bioText = `${subjectName} • ${cityName} • 1er cours offert ${publicUrl}`;
  const waShareUrl = `https://wa.me/?text=${encodeURIComponent(shareText)}`;
  const fbShareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(publicUrl)}`;

  const navCls = (active: boolean) =>
    `relative w-full flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors cursor-pointer ${collapsed ? 'lg:justify-center lg:px-0' : ''} ${active ? 'pm-nav-on' : 'pm-nav'}`;

  const statusInfo = (s?: string) =>
    isAccepted(s) ? { t: 'Accepté', c: 'var(--green)' } : isPending(s) ? { t: 'À traiter', c: 'var(--blue)' } : { t: 'Refusé', c: 'var(--red)' };

  const kpis: { k: string; icon: typeof Eye; label: string; value: string | number; sub: string; badge: ReactNode; onClick?: () => void }[] = [
    { k: 'views', icon: Eye, label: 'Vues du profil', value: stats.views, sub: `contre ${stats.prevViews} (${prevLabel})`, badge: <Delta {...stats.viewsDelta} /> },
    { k: 'req', icon: Inbox, label: 'Demandes reçues', value: stats.leadsIn, sub: `contre ${stats.prevLeadsIn} (${prevLabel})`, badge: <Delta {...stats.leadsDelta} />, onClick: () => { setDemandeSubTab(stats.pendingAll > 0 ? 'pending' : 'accepted'); goTo('demandes'); } },
    { k: 'conv', icon: Percent, label: 'Visiteurs qui écrivent', value: `${stats.conv.toFixed(1)}%`, sub: 'demandes ÷ vues, sur la période', badge: null },
    { k: 'rate', icon: CheckCircle2, label: "Taux d'acceptation", value: `${stats.acceptRate}%`, sub: stats.decided > 0 ? `${stats.acceptedAll} acceptée(s) sur ${stats.decided} traitée(s)` : 'Aucune demande traitée', badge: null },
  ];

  const sectionTitle = 'pm-display text-xl font-bold leading-7';

  return (
    <div className={`pm ${theme} min-h-screen flex transition-colors duration-300`}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />

      {notice && (
        <div role="status" className="pm-sheet fixed bottom-5 right-5 z-[60] max-w-sm px-4 py-3 text-sm font-semibold"
          style={{ borderColor: notice.ok ? 'var(--green)' : 'var(--red)' }}>
          {notice.msg}
        </div>
      )}

      {/* ============================ SIDEBAR ============================ */}
      {mobileOpen && <div className="fixed inset-0 z-40 bg-black/50 lg:hidden" onClick={() => setMobileOpen(false)} />}

      <aside className={`fixed inset-y-0 left-0 z-50 flex flex-col border-r pm-edge transition-all duration-200 lg:sticky lg:top-0 lg:h-screen ${
        mobileOpen ? 'translate-x-0 w-64' : '-translate-x-full lg:translate-x-0'} ${collapsed ? 'lg:w-[76px]' : 'lg:w-[260px]'}`}
        style={{ background: 'var(--side)' }}>
        <div className={`flex h-16 items-center justify-between px-4 ${collapsed ? 'lg:justify-center lg:px-2' : ''}`}>
          <button onClick={() => goTo('overview')} className="flex items-center gap-2.5 text-left cursor-pointer">
            <Logo size="md" markOnly />
            <span className={`pm-display text-lg font-bold tracking-tight ${collapsed ? 'lg:hidden' : ''}`}>prof<span style={{ color: 'var(--blue)' }}>maroc</span></span>
          </button>
          <button onClick={() => setCollapsed(!collapsed)} aria-label="Réduire le menu" className={`pm-btn pm-btn-ghost hidden size-7 lg:flex ${collapsed ? 'lg:hidden' : ''}`}>
            <ChevronsLeft className="size-4" />
          </button>
          <button onClick={() => setMobileOpen(false)} aria-label="Fermer le menu" className="pm-btn pm-btn-ghost size-7 lg:hidden"><X className="size-4" /></button>
        </div>

        {collapsed && (
          <button onClick={() => setCollapsed(false)} aria-label="Ouvrir le menu" className="pm-btn pm-btn-ghost mx-auto mt-2 hidden size-8 lg:flex">
            <ChevronsRight className="size-4" />
          </button>
        )}

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-5">
          <button onClick={() => goTo('overview')} className={navCls(activeTab === 'overview')}>
            <LayoutGrid className="size-[18px]" />
            <span className={`flex-1 text-left ${collapsed ? 'lg:hidden' : ''}`}>Vue d&apos;ensemble</span>
          </button>

          <div>
            <button onClick={() => { setActiveTab('demandes'); setDemandesOpen(!demandesOpen); }}
              className={`${navCls(activeTab === 'demandes')} justify-between`}>
              <span className="flex items-center gap-3">
                <span className="relative">
                  <Users className="size-[18px]" />
                  {stats.pendingAll > 0 && <span className="absolute -top-1 -right-1 size-2 rounded-full ring-2" style={{ background: 'var(--blue)', ['--tw-ring-color' as any]: 'var(--side)' }} />}
                </span>
                <span className={collapsed ? 'lg:hidden' : ''}>Demandes</span>
              </span>
              {!collapsed && <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${demandesOpen ? 'rotate-180' : ''}`} />}
            </button>

            {demandesOpen && !collapsed && (
              <div className="pm-edge ml-5 mt-1 space-y-0.5 border-l pl-3">
                {([
                  { key: 'accepted', label: 'Étudiants acceptés', icon: CheckCircle2, n: stats.acceptedAll },
                  { key: 'pending', label: 'Demandes en attente', icon: Clock, n: stats.pendingAll },
                ] as const).map((s) => {
                  const Icon = s.icon;
                  const active = activeTab === 'demandes' && demandeSubTab === s.key;
                  return (
                    <button key={s.key} onClick={() => { setActiveTab('demandes'); setDemandeSubTab(s.key); setMobileOpen(false); }}
                      className={`w-full flex items-center justify-between rounded-lg px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${active ? 'pm-nav-on' : 'pm-nav'}`}>
                      <span className="flex items-center gap-2"><Icon className="size-3.5" />{s.label}</span>
                      <span className="pm-num text-[11px] font-bold" style={{ color: s.key === 'pending' && s.n > 0 ? 'var(--blue)' : undefined }}>{s.n}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <button onClick={() => goTo('credits')} className={navCls(activeTab === 'credits')}>
            <Coins className="size-[18px]" />
            <span className={`flex-1 text-left ${collapsed ? 'lg:hidden' : ''}`}>Leads et crédits</span>
          </button>

          <button onClick={() => goTo('publicites')} className={navCls(activeTab === 'publicites')}>
            <Megaphone className="size-[18px]" />
            <span className={`flex-1 text-left ${collapsed ? 'lg:hidden' : ''}`}>Gérer mes publicités</span>
          </button>

          <Link href="/prof/profile" onClick={() => setMobileOpen(false)} className={navCls(false)}>
            <User className="size-[18px]" />
            <span className={`flex-1 ${collapsed ? 'lg:hidden' : ''}`}>Mon profil</span>
          </Link>
        </nav>

        <div className="pm-edge border-t p-3">
          <button onClick={handleLogout} className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors hover:bg-[var(--rule)] cursor-pointer ${collapsed ? 'lg:justify-center lg:px-0' : ''}`} style={{ color: 'var(--red)' }}>
            <LogOut className="size-[18px]" /><span className={collapsed ? 'lg:hidden' : ''}>Déconnexion</span>
          </button>
        </div>
      </aside>

      {/* ============================ MAIN ============================ */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-40 border-b pm-edge backdrop-blur-md" style={{ background: 'color-mix(in srgb, var(--sheet) 90%, transparent)' }}>
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 py-3 flex items-center justify-end">
            <div className="flex items-center gap-2 sm:gap-2.5">
              <button onClick={() => goTo('credits')} className="pm-btn pm-btn-ghost px-3 py-1.5 text-xs" style={isLow ? { color: 'var(--red)', borderColor: 'var(--red)' } : undefined}>
                <Coins className="size-3.5" /><span className="pm-num">{leadBalance} leads</span>
              </button>

              <button onClick={toggleAvailability} aria-pressed={isAvailable}
                title={isAvailable ? 'Visible : cliquez pour passer indisponible' : 'Masqué : cliquez pour redevenir disponible'}
                className="pm-btn pm-btn-ghost px-3 py-1.5 text-xs">
                <span className="size-2.5 rounded-full" style={{ background: isAvailable ? 'var(--green)' : 'var(--red)' }} />
                <span className="hidden md:inline">{isAvailable ? 'Disponible' : 'Indisponible'}</span>
              </button>

              <button onClick={toggleTheme} aria-label={dark ? 'Passer en thème clair' : 'Passer en thème sombre'} className="pm-btn pm-btn-ghost size-9">
                {dark ? <Sun className="size-4" /> : <Moon className="size-4" />}
              </button>

              <div className="relative">
                <button onClick={() => setShowProfileMenu(!showProfileMenu)} className="pm-btn pm-btn-ghost gap-2 p-1 pr-2.5">
                  <span className="size-8 rounded-full overflow-hidden grid place-items-center text-xs font-bold" style={{ background: 'var(--hl)', color: 'var(--accent-ink)' }}>
                    {profImage ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={profImage} alt="" className="w-full h-full object-cover" />
                    ) : (profFullName[0] || 'P').toUpperCase()}
                  </span>
                  <span className="text-xs font-bold hidden sm:inline">{firstName}</span>
                  <ChevronDown className="size-3.5 pm-muted" />
                </button>

                {showProfileMenu && (
                  <div className="pm-sheet absolute right-0 mt-2 w-60 p-2 z-50">
                    <div className="px-3 py-2 border-b pm-edge mb-1">
                      <p className="text-xs font-bold truncate">{profFullName}</p>
                      <p className="text-[11px] pm-muted truncate">{profData?.email || 'Professeur'}</p>
                    </div>
                    <Link href="/prof/profile" onClick={() => setShowProfileMenu(false)} className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold hover:bg-[var(--rule)]"><User className="size-4" />Mon profil</Link>
                    {profData && <Link href={`/professeurs/${profData.id}`} onClick={() => setShowProfileMenu(false)} className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold hover:bg-[var(--rule)]"><ExternalLink className="size-4" />Voir mon profil public</Link>}
                    <button onClick={handleLogout} className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold cursor-pointer hover:bg-[var(--rule)]" style={{ color: 'var(--red)' }}><LogOut className="size-4" />Se déconnecter</button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </header>

        <main className="pm-paper flex-1">
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 py-8 sm:py-10 space-y-8">

            {loadError && (
              <div role="alert" className="pm-sheet flex items-start gap-3 p-4" style={{ borderColor: 'var(--red)' }}>
                <Info className="size-5 shrink-0 mt-0.5" style={{ color: 'var(--red)' }} />
                <div className="min-w-0">
                  <p className="text-sm font-bold">Certaines données ne se chargent pas.</p>
                  <p className="text-xs pm-muted mt-0.5 break-words">{loadError}</p>
                </div>
              </div>
            )}

            {/* ===================== VUE D'ENSEMBLE ===================== */}
            {activeTab === 'overview' && (
              <>
                <section className="pm-sheet relative overflow-hidden p-6 sm:p-8">
                  <div aria-hidden className="pointer-events-none absolute -right-24 -top-28 size-80 rounded-full"
                    style={{ background: 'radial-gradient(closest-side, var(--hl), transparent)' }} />
                  <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                    <div className="min-w-0 max-w-2xl">
                      <span className="pm-pill"><Sparkles className="size-3" />{todayCap}</span>
                      <h1 className="pm-display text-[38px] sm:text-[50px] font-extrabold leading-[1.05] mt-3">
                        Bonjour <span style={{ color: 'var(--blue)' }}>{firstName}</span>
                      </h1>
                      <div className="mt-4 flex items-start gap-3 rounded-xl border pm-edge p-4" style={{ background: 'var(--paper)' }}>
                        <Info className="size-4 shrink-0 mt-0.5" style={{ color: 'var(--accent-ink)' }} />
                        <p className="text-[15px] leading-6 font-semibold">{todo.text}</p>
                      </div>
                      {todo.cta && (
                        <button onClick={runTodo} className="pm-btn pm-btn-dark mt-5 px-5 py-3 text-sm">{todo.cta}<ChevronRight className="size-4" /></button>
                      )}
                    </div>
                    <Grade score20={score20} comment={gradeComment} missing={completeness.missing} />
                  </div>
                </section>

                <section>
                  <div className="flex items-end justify-between flex-wrap gap-3 mb-4">
                    <div>
                      <span className="pm-pill">Activité</span>
                      <h3 className={`${sectionTitle} mt-2`}>Vos chiffres sur les {rangeLabel}</h3>
                    </div>
                    <div className="pm-seg" role="tablist" aria-label="Période">
                      {(['semaine', 'mois', 'annee'] as const).map((r) => (
                        <button key={r} role="tab" aria-selected={timeRange === r} onClick={() => setTimeRange(r)}
                          className={`px-3.5 py-1.5 rounded-[10px] text-sm font-bold cursor-pointer transition-all ${timeRange === r ? 'bg-[var(--sheet)] shadow-sm' : 'pm-muted hover:text-[var(--ink)]'}`}>
                          {r === 'semaine' ? 'Semaine' : r === 'mois' ? 'Mois' : 'Année'}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                    {kpis.map((c) => {
                      const Icon = c.icon;
                      const Wrap: any = c.onClick ? 'button' : 'div';
                      return (
                        <Wrap key={c.k} onClick={c.onClick}
                          className={`pm-sheet text-left p-5 ${c.onClick ? 'cursor-pointer transition-all hover:-translate-y-0.5 hover:shadow-lg' : ''}`}>
                          <div className="flex items-center justify-between gap-2">
                            <span className="pm-icon"><Icon className="size-5" /></span>
                            {c.badge}
                          </div>
                          <p className="text-sm font-semibold pm-muted mt-4">{c.label}</p>
                          <p className="pm-display pm-num text-[40px] font-extrabold leading-none mt-1.5">{c.value}</p>
                          <p className="text-xs pm-muted mt-2">{c.sub}</p>
                        </Wrap>
                      );
                    })}
                  </div>
                </section>

                <section className="grid grid-cols-1 xl:grid-cols-12 gap-6">
                  <div className="pm-sheet xl:col-span-8 p-6">
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                      <h3 className={sectionTitle}>Vues et demandes</h3>
                      <div className="flex items-center gap-4 text-xs font-semibold">
                        <span className="flex items-center gap-1.5"><span className="h-0.5 w-5 rounded" style={{ background: 'var(--blue)' }} />Vues</span>
                        <span className="flex items-center gap-1.5"><span className="w-5 border-t-2 border-dotted" style={{ borderColor: 'var(--ink)' }} />Demandes</span>
                      </div>
                    </div>
                    {stats.views === 0 && stats.leadsIn === 0 ? (
                      <div className="h-56 grid place-items-center text-center px-4 rounded-xl border border-dashed pm-edge" style={{ background: 'var(--paper)' }}>
                        <div className="space-y-1">
                          <p className="font-bold">Aucune activité sur cette période</p>
                          <p className="text-sm pm-muted">Vos premières visites arrivent dès que votre lien circule.</p>
                        </div>
                      </div>
                    ) : <AreaChart data={stats.points} labelEvery={labelEvery} />}
                  </div>

                  <div className="pm-sheet xl:col-span-4 p-6 flex flex-col" style={isLow ? { borderColor: 'var(--red)' } : undefined}>
                    <h3 className={sectionTitle}>Mes leads</h3>
                    <p className="pm-display pm-num text-7xl font-extrabold leading-none mt-4" style={{ color: isLow ? 'var(--red)' : undefined }}>{leadBalance}</p>
                    <p className="text-sm mt-1" style={{ color: isLow ? 'var(--red)' : 'var(--muted)', fontWeight: isLow ? 700 : 400 }}>
                      {isLow ? (leadBalance === 0 ? 'Plus de leads : vous ne voyez plus les demandes.' : 'Solde bas : rechargez pour ne rien rater.') : autonomyDays !== null ? `environ ${autonomyDays} jour${autonomyDays > 1 ? 's' : ''} d'autonomie` : '1 lead = 1 demande d’élève'}
                    </p>
                    <div className="mt-5"><Tickets n={leadBalance} low={isLow} /></div>
                    <button onClick={() => goTo('credits')} className="pm-btn pm-btn-blue mt-auto w-full py-3 text-sm" style={{ marginTop: 24 }}>Recharger mes leads</button>
                  </div>
                </section>

                <section className="grid grid-cols-1 xl:grid-cols-12 gap-6">
                  <div className="pm-sheet xl:col-span-7 p-6">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className={sectionTitle}>{queue.pending ? 'Demandes à traiter' : 'Dernières demandes'}</h3>
                      {stats.pendingAll > 0 && <span className="pm-pill pm-num">{stats.pendingAll} en attente</span>}
                    </div>

                    {queue.rows.length === 0 ? (
                      <div className="py-10 text-center space-y-1">
                        <p className="font-bold">Aucune demande pour l&apos;instant</p>
                        <p className="text-sm pm-muted">Elles apparaîtront ici dès qu&apos;un parent vous contacte.</p>
                      </div>
                    ) : (
                      <ul className="mt-3 divide-y divide-[var(--edge)]">
                        {queue.rows.map((l, i) => {
                          const name = `${l.student_name || ''} ${l.student_family_name || ''}`.trim() || 'Élève';
                          const subj = asList(l.student_subjects).join(', ');
                          const city = String(l.student_city || '');
                          const grade = String(l.student_grade || '');
                          const st = statusInfo(l.status);
                          const old = isPending(l.status) && l.lead_date && Date.now() - new Date(l.lead_date).getTime() > DAY;
                          return (
                            <li key={l.id ?? i} className="flex items-center gap-3 py-3.5">
                              <span className="relative size-10 shrink-0 rounded-full grid place-items-center font-bold text-sm" style={{ background: 'var(--hl)', color: 'var(--accent-ink)' }}>
                                {name[0]?.toUpperCase()}
                                {l.is_read === false && <span className="absolute -top-0.5 -right-0.5 size-2.5 rounded-full ring-2 ring-[var(--sheet)]" style={{ background: 'var(--blue)' }} aria-label="Non lue" />}
                              </span>
                              <div className="min-w-0 flex-1">
                                <p className="text-sm font-bold truncate">{name}</p>
                                <p className="text-xs pm-muted flex flex-wrap items-center gap-x-3">
                                  {subj && <span className="inline-flex items-center gap-1"><BookOpen className="size-3" />{subj}{grade && ` · ${grade}`}</span>}
                                  {city && <span className="inline-flex items-center gap-1"><MapPin className="size-3" />{city}</span>}
                                </p>
                              </div>
                              <div className="text-right shrink-0">
                                <p className="text-xs font-bold" style={{ color: st.c }}>{st.t}</p>
                                <p className="text-[11px]" style={{ color: old ? 'var(--red)' : 'var(--muted)' }}>{timeAgo(l.lead_date)}</p>
                              </div>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                    {queue.rows.length > 0 && (
                      <button onClick={() => { setDemandeSubTab(stats.pendingAll > 0 ? 'pending' : 'accepted'); goTo('demandes'); }} className="pm-btn pm-btn-ghost mt-4 px-5 py-2.5 text-sm">
                        {stats.pendingAll > 0 ? 'Répondre aux demandes' : 'Gérer mes demandes'}<ChevronRight className="size-4" />
                      </button>
                    )}
                  </div>

                  <div className="pm-sheet xl:col-span-5 p-6">
                    <h3 className={sectionTitle}>Ce que demandent les élèves</h3>
                    {stats.topSubjects.length === 0 && stats.topCities.length === 0 ? (
                      <p className="mt-3 text-sm pm-muted">Les matières et villes les plus demandées apparaîtront avec vos premières demandes.</p>
                    ) : (
                      <div className="mt-4 space-y-5">
                        {[{ title: 'Matières', rows: stats.topSubjects }, { title: 'Villes', rows: stats.topCities }].map((g) => g.rows.length > 0 && (
                          <div key={g.title}>
                            <p className="text-sm font-bold mb-2">{g.title}</p>
                            <div className="space-y-2">
                              {g.rows.map(([label, n]) => (
                                <div key={label}>
                                  <div className="flex justify-between text-xs font-semibold mb-1"><span className="truncate">{label}</span><span className="pm-num">{n}</span></div>
                                  <div className="h-2 rounded-full overflow-hidden" style={{ background: 'var(--rule)' }}>
                                    <div className="h-full rounded-full" style={{ width: `${(n / g.rows[0][1]) * 100}%`, background: 'var(--blue)' }} />
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </section>

                <section className="grid grid-cols-1 xl:grid-cols-12 gap-6">
                  <div className="pm-sheet xl:col-span-4 p-6">
                    <div className="flex items-center justify-between">
                      <h3 className={`${sectionTitle} flex items-center gap-2`}><Target className="size-5" style={{ color: 'var(--blue)' }} />Objectif du mois</h3>
                      <div className="flex gap-1">
                        <button onClick={() => changeGoal(goal - 1)} aria-label="Réduire l'objectif" className="pm-btn pm-btn-ghost size-8"><Minus className="size-3.5" /></button>
                        <button onClick={() => changeGoal(goal + 1)} aria-label="Augmenter l'objectif" className="pm-btn pm-btn-ghost size-8"><Plus className="size-3.5" /></button>
                      </div>
                    </div>
                    <p className="mt-3 pm-display pm-num text-5xl font-extrabold leading-none">{stats.acceptedThisMonth}<span className="text-2xl pm-muted font-bold"> sur {goal}</span></p>
                    <p className="text-sm pm-muted mt-1">nouveaux élèves acceptés ce mois-ci</p>
                    <div className="mt-5 flex flex-wrap gap-2" role="img" aria-label={`${stats.acceptedThisMonth} élèves sur ${goal}`}>
                      {Array.from({ length: Math.min(goal, 20) }, (_, i) => {
                        const done = i < stats.acceptedThisMonth;
                        return (
                          <span key={i} className="size-8 rounded-lg grid place-items-center" style={{ border: `2px solid ${done ? 'var(--green)' : 'var(--edge)'}`, background: done ? 'color-mix(in srgb, var(--green) 10%, transparent)' : 'transparent' }}>
                            {done && <Check className="size-5 stroke-[3]" style={{ color: 'var(--green)' }} />}
                          </span>
                        );
                      })}
                    </div>
                    {stats.acceptedThisMonth >= goal && <p className="text-sm font-bold mt-4" style={{ color: 'var(--green)' }}>Objectif atteint, bravo !</p>}
                  </div>

                  <div className="pm-sheet xl:col-span-8 p-6">
                    <h3 className={sectionTitle}>Quand vos visiteurs viennent</h3>
                    <p className="text-sm pm-muted">Vues par jour et par créneau, sur 90 jours</p>
                    {stats.heatTotal === 0 ? (
                      <div className="mt-4 rounded-xl border border-dashed pm-edge py-10 text-center text-sm font-semibold pm-muted" style={{ background: 'var(--paper)' }}>Pas encore assez de visites pour dégager des horaires.</div>
                    ) : (
                      <>
                        <div className="mt-4 overflow-x-auto">
                          <div className="min-w-[440px]">
                            <div className="grid grid-cols-[48px_repeat(6,1fr)] gap-1.5 text-[11px] font-semibold pm-muted mb-1.5">
                              <span />{SLOTS.map((s) => <span key={s} className="text-center">{s}</span>)}
                            </div>
                            {[1, 2, 3, 4, 5, 6, 0].map((d) => (
                              <div key={d} className="grid grid-cols-[48px_repeat(6,1fr)] gap-1.5 mb-1.5 items-center">
                                <span className="text-xs font-semibold pm-muted">{WEEKDAYS[d]}</span>
                                {stats.heat[d].map((v, s) => {
                                  const pct = v === 0 ? 0 : Math.round(18 + 82 * (v / Math.max(stats.best.v, 1)));
                                  return (
                                    <div key={s} title={`${WEEKDAYS_FULL[d]} ${SLOTS[s]} : ${v} vue(s)`}
                                      className="h-8 rounded-lg grid place-items-center text-[11px] font-bold pm-num"
                                      style={{ background: v === 0 ? 'var(--rule)' : `color-mix(in srgb, var(--blue) ${pct}%, transparent)`, color: v === 0 ? 'transparent' : pct > 55 ? 'var(--onblue)' : 'var(--ink)' }}>{v}</div>
                                  );
                                })}
                              </div>
                            ))}
                          </div>
                        </div>
                        <p className="mt-3 flex items-center gap-2 text-sm font-semibold"><Flame className="size-4" style={{ color: 'var(--accent-ink)' }} />Meilleur moment : le {WEEKDAYS_FULL[stats.best.d]}, entre {SLOTS[stats.best.s]}.</p>
                      </>
                    )}
                  </div>
                </section>
              </>
            )}

            {/* ===================== DEMANDES ===================== */}
            {activeTab === 'demandes' && <GestionDemandeView />}

            {/* ===================== LEADS ET CRÉDITS ===================== */}
            {activeTab === 'credits' && (
              <>
                <p className="text-[16px] max-w-xl pm-muted">Chaque lead ouvre une demande d&apos;élève. Rechargez en une minute, sans quitter votre tableau de bord.</p>

                <section className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
                  <div className="pm-sheet xl:col-span-5 p-7">
                    <h3 className={sectionTitle}>Votre solde</h3>
                    <p className="pm-display pm-num text-[88px] font-extrabold leading-none mt-3" style={{ color: isLow ? 'var(--red)' : undefined }}>{leadBalance}</p>
                    <p className="text-sm pm-muted mt-1">leads disponibles</p>
                    <div className="mt-5"><Tickets n={leadBalance} low={isLow} /></div>
                    {isLow && <p className="mt-5 text-sm font-semibold" style={{ color: 'var(--red)' }}>Solde bas : rechargez pour continuer à recevoir des demandes.</p>}
                    <dl className="mt-6 text-sm">
                      {[
                        ['Demandes reçues (30 jours)', String(stats.leads30)],
                        ['Autonomie estimée', autonomyDays !== null ? `${autonomyDays} jour(s)` : 'non calculable'],
                      ].map(([k, v]) => (
                        <div key={k} className="flex items-baseline justify-between gap-3 py-2 pm-dots">
                          <dt className="pm-muted">{k}</dt><dd className="font-bold pm-num">{v}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>

                  <div className="pm-sheet xl:col-span-7 p-7">
                    <div className="flex items-center justify-between">
                      <h3 className={sectionTitle}>Bon de recharge</h3>
                      <Scissors className="size-4 pm-muted" aria-hidden />
                    </div>
                    <div className="mt-4 border-t-2 border-dashed pm-edge pt-5">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                          <p className="font-bold">Pack de {LEADS_PER_PACK} leads</p>
                          <p className="text-sm pm-muted">{PACK_PRICE_DH} DH le pack, soit {fmt(costPerLead)} DH la demande</p>
                        </div>
                        <div className="flex items-center gap-3">
                          <button onClick={() => setPackQty(Math.max(1, packQty - 1))} aria-label="Retirer un pack" className="pm-btn pm-btn-ghost size-10"><Minus className="size-4" /></button>
                          <span className="pm-display pm-num w-10 text-center text-3xl font-bold" aria-live="polite">{packQty}</span>
                          <button onClick={() => setPackQty(Math.min(10, packQty + 1))} aria-label="Ajouter un pack" className="pm-btn pm-btn-ghost size-10"><Plus className="size-4" /></button>
                        </div>
                      </div>

                      <div className="mt-6 grid grid-cols-2 gap-4">
                        <div className="rounded-xl p-4" style={{ background: 'color-mix(in srgb, var(--green) 9%, transparent)' }}><p className="text-sm pm-muted">Vous recevez</p><p className="pm-display pm-num text-4xl font-extrabold" style={{ color: 'var(--green)' }}>+{packQty * LEADS_PER_PACK}</p><p className="text-xs pm-muted">leads</p></div>
                        <div className="rounded-xl p-4" style={{ background: 'var(--rule)' }}><p className="text-sm pm-muted">Total à payer</p><p className="pm-display pm-num text-4xl font-extrabold">{packQty * PACK_PRICE_DH}</p><p className="text-xs pm-muted">DH</p></div>
                      </div>

                      {stats.leads30 > 0 && (
                        <button onClick={() => setPackQty(Math.min(10, suggestedPacks))} className="mt-6 w-full text-left rounded-xl border pm-edge px-4 py-3 text-sm cursor-pointer transition-colors hover:border-[var(--blue)] hover:bg-[var(--hl)]">
                          {missingLeads === 0
                            ? <>Vous recevez environ <b>{stats.leads30}</b> demandes par mois : votre solde actuel vous couvre.</>
                            : <>Vous recevez environ <b>{stats.leads30}</b> demandes par mois. Nous vous conseillons <b>{suggestedPacks} pack{suggestedPacks > 1 ? 's' : ''}</b>. <span className="font-bold underline" style={{ color: 'var(--blue)' }}>Appliquer</span></>}
                        </button>
                      )}

                      <a href={orderUrl} target="_blank" rel="noopener noreferrer" className="pm-btn pm-btn-green mt-6 w-full py-3.5 text-sm">
                        <MessageCircle className="size-5" />Commander sur WhatsApp
                      </a>
                      <p className="mt-3 text-xs pm-muted text-center">Le message contient déjà votre référence. Votre solde se met à jour ici dès la confirmation du paiement.</p>
                      <button onClick={() => copy('ref', String(profData?.id ?? ''))} className="mt-2 mx-auto flex items-center gap-1.5 text-xs font-semibold pm-muted cursor-pointer hover:text-[var(--ink)]">
                        {copied === 'ref' ? <Check className="size-3.5" style={{ color: 'var(--green)' }} /> : <Copy className="size-3.5" />}Ma référence : {String(profData?.id ?? '')}
                      </button>
                    </div>
                  </div>
                </section>

                <section className="pm-sheet p-7 grid grid-cols-1 md:grid-cols-[auto_1fr] gap-6 items-center">
                  <h3 className={`${sectionTitle} md:max-w-[200px]`}>Ce que rapporte un lead</h3>
                  <RoiNote tarif={tarif} breakEvenHours={breakEvenHours} monthlyPerStudent={monthlyPerStudent} roiMultiple={roiMultiple} />
                </section>
              </>
            )}

            {/* ===================== PUBLICITÉS ===================== */}
            {activeTab === 'publicites' && (
              <>
                <p className="text-[16px] max-w-xl pm-muted">Publiez vos promotions et partagez votre profil : chaque like des parents vous fait monter dans la liste des professeurs.</p>

                {profData && <PromoManager profId={String(profData.id)} />}

                <section className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
                  <div className="xl:col-span-4">
                    <p className="text-sm font-semibold pm-muted mb-3">Votre carte telle que les élèves la voient</p>
                    <div className="pm-sheet overflow-hidden">
                      <div className="relative h-56" style={{ background: 'var(--dark)' }}>
                        {profImage ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={profImage} alt={profFullName} className="w-full h-full object-cover" />
                        ) : <div className="w-full h-full grid place-items-center" style={{ color: 'var(--ondark)', opacity: 0.4 }}><User className="size-14" /></div>}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                        <div className="absolute bottom-3 left-4 right-4 text-white">
                          <p className="pm-display text-xl font-bold">{profFullName}</p>
                          <p className="text-xs flex items-center gap-1 text-white/80"><MapPin className="size-3" />{cityName}</p>
                        </div>
                      </div>
                      <div className="p-4 flex items-center justify-between gap-3">
                        <div className="min-w-0"><p className="text-sm font-bold truncate">{subjectName}</p><p className="pm-display pm-num text-lg font-bold">{tarif > 0 ? tarif : '—'} MAD<span className="text-xs font-medium pm-muted">/h</span></p></div>
                        <span className="pm-pill shrink-0">1er cours offert</span>
                      </div>
                    </div>
                  </div>

                  <div className="pm-sheet xl:col-span-8 p-6 space-y-7">
                    <div>
                      <h3 className={sectionTitle}>Votre lien de profil</h3>
                      <div className="mt-3 flex items-center gap-2 rounded-xl border pm-edge p-1.5 pl-4" style={{ background: 'var(--paper)' }}>
                        <span className="flex-1 truncate text-sm font-semibold">{publicUrl || '…'}</span>
                        <button onClick={() => copy('url', publicUrl)} className="pm-btn pm-btn-blue shrink-0 px-4 py-2 text-xs">
                          {copied === 'url' ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}{copied === 'url' ? 'Copié' : 'Copier le lien'}
                        </button>
                      </div>
                      <div className="mt-3 flex flex-wrap gap-2.5">
                        <a href={waShareUrl} target="_blank" rel="noopener noreferrer" className="pm-btn pm-btn-green px-4 py-2.5 text-xs"><MessageCircle className="size-4" />Partager sur WhatsApp</a>
                        <a href={fbShareUrl} target="_blank" rel="noopener noreferrer" className="pm-btn pm-btn-ghost px-4 py-2.5 text-xs"><Share2 className="size-4" />Partager sur Facebook</a>
                      </div>
                    </div>

                    <div>
                      <h3 className={sectionTitle}>Textes prêts à publier</h3>
                      <div className="mt-3 space-y-3">
                        {[
                          { k: 'msg', title: 'Message WhatsApp ou Facebook', text: shareText },
                          { k: 'bio', title: 'Bio Instagram ou TikTok', text: bioText },
                        ].map((t) => (
                          <div key={t.k} className="rounded-xl border pm-edge p-4" style={{ background: 'var(--paper)' }}>
                            <div className="flex items-center justify-between mb-1.5">
                              <p className="text-sm font-bold">{t.title}</p>
                              <button onClick={() => copy(t.k, t.text)} className="flex items-center gap-1 text-xs font-bold cursor-pointer" style={{ color: 'var(--blue)' }}>
                                {copied === t.k ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}{copied === t.k ? 'Copié' : 'Copier'}
                              </button>
                            </div>
                            <p className="text-sm pm-muted leading-relaxed">{t.text}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </section>
              </>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

```

### app\prof\page.tsx
Last modified: 2026-11-07T12:44:22.126Z
Size: 24.51 KB

```typescript
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Footer from '../components/Footer';
import HelpModal from '../components/HelpModal';
import ProfNavbar from './profNavbar';
import { supabase } from '@/lib/supabase';
import { 
  Search, MapPin, BookOpen, CheckCircle2, 
  Filter, ShieldCheck, PhoneCall,
  GraduationCap, DollarSign, Laptop, Home, 
  Award, Loader2, RefreshCcw, User
} from 'lucide-react';

interface Professor {
  id: string;
  Nom?: string;
  Prénom?: string;
  nom?: string;
  prenom?: string;
  name?: string;
  email?: string;
  Email?: string;
  photo_URL?: string;
  photo_url?: string;
  avatar_url?: string;
  photo?: string;
  ville?: string;
  city?: string;
  niveau?: string;
  level?: string;
  matiere?: string;
  subject?: string;
  title?: string;
  tarif?: number | string;
  price?: number | string;
  lieu?: string;
  location?: string;
  is_admin?: boolean;
}

export default function ProfPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isHelpOpen, setIsHelpOpen] = useState(false);
  const [helpSection, setHelpSection] = useState<'recherche' | 'acceptee' | 'refusee' | 'avis' | 'inscription' | 'compte'>('recherche');

  const [professors, setProfessors] = useState<Professor[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // États des filtres
  const [selectedSubject, setSelectedSubject] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedLevel, setSelectedLevel] = useState('');
  const [priceRange, setPriceRange] = useState('');
  const [locationType, setLocationType] = useState('');

  // Machine à écrire fluide
  const words = ["en Maths", "en Français", "en Anglais", "en Physique", "en SVT", "en Arabe"];
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(120);

  useEffect(() => {
    const fullText = words[currentWordIndex];

    const handleTyping = () => {
      if (!isDeleting) {
        setCurrentText(fullText.substring(0, currentText.length + 1));
        if (currentText === fullText) {
          setTimeout(() => setIsDeleting(true), 1500);
          setTypingSpeed(70);
        }
      } else {
        setCurrentText(fullText.substring(0, currentText.length - 1));
        if (currentText === "") {
          setIsDeleting(false);
          setCurrentWordIndex((prev) => (prev + 1) % words.length);
          setTypingSpeed(120);
        }
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentWordIndex, typingSpeed, words]);

  const subjects = [
    "Maths", "Physique", "Physique et Chimie", "Arabe", "Anglais", 
    "Français", "Coach sportif", "SVT", "Étude supérieur"
  ];

  const levels = [
    "Primaire", "Collège", "Secondaire", "Niveau Supérieur"
  ];

  // Chargement des professeurs avec exclusion stricte des administrateurs
  useEffect(() => {
    let isMounted = true;

    const loadProfessors = async () => {
      setLoading(true);
      try {
        const { data, error } = await supabase
          .from('professors')
          .select('*')
          .or('is_admin.is.null,is_admin.eq.false')
          .not('email', 'in', '("berrada0amal@gmail.com","louizisalaheddine@gmail.com")');

        if (!isMounted) return;

        if (error) {
          console.error('Erreur Supabase:', error);
          setProfessors([]);
        } else {
          let results = data || [];

          results = results.filter(p => {
            const email = (p.email || p.Email || '').toLowerCase().trim();
            if (p.is_admin === true) return false;
            if (email === 'berrada0amal@gmail.com' || email === 'louizisalaheddine@gmail.com') return false;
            return true;
          });

          const normalize = (text: string) => {
            return text
              .toLowerCase()
              .normalize("NFD")
              .replace(/[\u0300-\u036f]/g, "")
              .replace(/[^a-z0-9]/g, "");
          };

          if (selectedSubject) {
            const cleanSub = normalize(selectedSubject);
            results = results.filter(p => {
              const mat = normalize(String(p.matiere || p.subject || ''));
              return mat.includes(cleanSub) || cleanSub.includes(mat);
            });
          }

          if (selectedCity.trim()) {
            const cleanCity = normalize(selectedCity);
            results = results.filter(p => {
              const city = normalize(String(p.ville || p.city || ''));
              if (!city) return false;
              if (city.includes(cleanCity) || cleanCity.includes(city)) return true;
              if (cleanCity.includes('casa') && city.includes('casa')) return true;
              return false;
            });
          }

          if (selectedLevel) {
            const cleanLvl = normalize(selectedLevel);
            results = results.filter(p => {
              const lvl = normalize(String(p.niveau || p.level || ''));
              if (!lvl) return true;
              return lvl.includes(cleanLvl) || cleanLvl.includes(lvl);
            });
          }

          if (priceRange) {
            results = results.filter(p => {
              const priceVal = Number(p.tarif !== undefined && p.tarif !== null ? p.tarif : p.price) || 0;
              if (priceRange === '0-100') return priceVal <= 100;
              if (priceRange === '100-150') return priceVal >= 100 && priceVal <= 150;
              if (priceRange === '150-200') return priceVal >= 150 && priceVal <= 200;
              if (priceRange === '200+') return priceVal >= 200;
              return true;
            });
          }

          if (locationType) {
            results = results.filter(p => {
              const loc = normalize(String(p.lieu || p.location || ''));
              if (!loc) return true; 
              return loc.includes(normalize(locationType));
            });
          }

          setProfessors(results);
        }
      } catch (err) {
        if (isMounted) console.error('Erreur de chargement:', err);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    loadProfessors();

    return () => {
      isMounted = false;
    };
  }, [selectedSubject, selectedCity, selectedLevel, priceRange, locationType]);

  const handleApplyFilters = (e: React.FormEvent) => {
    e.preventDefault();
  };

  const handleReset = () => {
    setSelectedSubject('');
    setSelectedCity('');
    setSelectedLevel('');
    setPriceRange('');
    setLocationType('');
  };

  return (
    <main className="min-h-screen bg-slate-50/50 text-slate-900 font-sans flex flex-col justify-between selection:bg-slate-700 selection:text-white">
      
      <ProfNavbar 
        isMenuOpen={isMenuOpen}
        setIsMenuOpen={setIsMenuOpen}
        onOpenHelp={() => setIsHelpOpen(true)}
        onSelectCity={(city) => {
          setSelectedCity(city === "En ligne" ? "" : city);
          if(city === "En ligne") setLocationType("en_ligne");
        }}
        onSelectSubject={(subject) => setSelectedSubject(subject)}
      />

      <>
        <section className="bg-white border-b border-slate-200/60 py-16 lg:py-24 px-4 sm:px-8 relative overflow-hidden">
          <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[700px] h-[700px] bg-slate-100/60 rounded-full blur-[160px] pointer-events-none -z-10" />
          
          <div className="max-w-[90rem] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            
            <div className="lg:col-span-6 space-y-6 text-center lg:text-left lg:pl-12">
              
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 leading-[1.2] tracking-tight">
                Trouvez le meilleur professeur <br />
                <span className="text-purple-600 inline-block min-w-[280px]">
                  {currentText}
                  <span className="inline-block w-1 h-8 sm:h-12 ml-1 bg-purple-500 animate-pulse align-middle"></span>
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl mx-auto lg:mx-0">
                Recherchez librement parmi nos meilleurs professeurs qualifiés. <strong className="text-slate-900 font-semibold">Aucun frais d'agence, aucun paiement requis</strong> : contactez directement votre professeur en un clic.
              </p>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs sm:text-sm font-semibold pt-2">
                <span className="flex items-center gap-2 text-emerald-700 bg-emerald-50 px-3.5 py-2 rounded-xl border border-emerald-200/60 shadow-2xs">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  Profils Vérifiés
                </span>
                <span className="flex items-center gap-2 text-slate-700 bg-slate-100 px-3.5 py-2 rounded-xl shadow-2xs">
                  <CheckCircle2 className="w-4 h-4 text-slate-700" />
                  0 DH de frais
                </span>
                <span className="flex items-center gap-2 text-slate-700 bg-slate-100 px-3.5 py-2 rounded-xl shadow-2xs">
                  <PhoneCall className="w-4 h-4 text-slate-700" />
                  Contact Direct
                </span>
              </div>
            </div>

            <div className="lg:col-span-6 relative w-full flex items-center justify-center lg:justify-end">
              <div className="relative w-full max-w-4xl transform hover:scale-[1.02] transition duration-500">
                <img 
                  src="/Design sans titre(6).png" 
                  alt="Illustration Design" 
                  className="w-full h-auto object-contain mix-blend-multiply scale-125"
                />
              </div>
            </div>

          </div>
        </section>

        <section className="max-w-[90rem] mx-auto px-4 sm:px-8 py-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          <aside className="lg:col-span-3 space-y-6">
            <form onSubmit={handleApplyFilters} className="bg-white p-6 rounded-3xl border border-slate-200/85 shadow-sm space-y-5 sticky top-24 backdrop-blur-md">
              
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <h3 className="font-bold text-slate-900 flex items-center gap-2 text-sm">
                  <Filter className="w-4 h-4 text-slate-700" />
                  Filtrer les professeurs
                </h3>
                <button 
                  type="button" 
                  onClick={handleReset} 
                  className="text-xs text-slate-500 hover:text-slate-900 font-semibold cursor-pointer flex items-center gap-1 transition group"
                >
                  <RefreshCcw className="w-3 h-3 group-hover:rotate-180 transition duration-500" />
                  Réinitialiser
                </button>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-slate-700" />
                  Matière
                </label>
                <select 
                  value={selectedSubject}
                  onChange={(e) => setSelectedSubject(e.target.value)}
                  className="w-full bg-slate-50/80 border border-slate-200 rounded-xl px-3 py-2.5 text-xs text-slate-800 font-medium focus:bg-white focus:border-slate-700 focus:ring-4 focus:ring-slate-100 focus:outline-none transition duration-200 cursor-pointer"
                >
                  <option value="">Toutes les matières</option>
                  {subjects.map((sub, idx) => (
                    <option key={idx} value={sub}>{sub}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-slate-700" />
                  Ville
                </label>
                <input 
                  type="text" 
                  placeholder="Ex: Casablanca, Rabat..." 
                  value={selectedCity}
                  onChange={(e) => setSelectedCity(e.target.value)}
                  className="w-full bg-slate-50/80 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-800 font-medium focus:bg-white focus:border-slate-700 focus:ring-4 focus:ring-slate-100 focus:outline-none transition duration-200"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                  <GraduationCap className="w-3.5 h-3.5 text-slate-700" />
                  Niveau d'études
                </label>
                <select 
                  value={selectedLevel}
                  onChange={(e) => setSelectedLevel(e.target.value)}
                  className="w-full bg-slate-50/80 border border-slate-200 rounded-xl px-3 py-2.5 text-xs text-slate-800 font-medium focus:bg-white focus:border-slate-700 focus:ring-4 focus:ring-slate-100 focus:outline-none transition duration-200 cursor-pointer"
                >
                  <option value="">Tous les niveaux</option>
                  {levels.map((lvl, idx) => (
                    <option key={idx} value={lvl}>{lvl}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                  <DollarSign className="w-3.5 h-3.5 text-slate-700" />
                  Tarif horaire
                </label>
                <select 
                  value={priceRange}
                  onChange={(e) => setPriceRange(e.target.value)}
                  className="w-full bg-slate-50/80 border border-slate-200 rounded-xl px-3 py-2.5 text-xs text-slate-800 font-medium focus:bg-white focus:border-slate-700 focus:ring-4 focus:ring-slate-100 focus:outline-none transition duration-200 cursor-pointer"
                >
                  <option value="">Tous les tarifs</option>
                  <option value="0-100">Moins de 100 DH/h</option>
                  <option value="100-150">100 DH - 150 DH/h</option>
                  <option value="150-200">150 DH - 200 DH/h</option>
                  <option value="200+">Plus de 200 DH/h</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">Lieu du cours</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setLocationType(locationType === 'domicile' ? '' : 'domicile')}
                    className={`flex flex-col items-center justify-center p-3 rounded-xl border text-xs font-semibold transition-all duration-200 cursor-pointer ${
                      locationType === 'domicile' ? 'bg-slate-100 border-slate-800 text-slate-900 shadow-xs scale-[1.02]' : 'bg-slate-50/80 border-slate-200 text-slate-600 hover:bg-slate-100 hover:border-slate-300'
                    }`}
                  >
                    <Home className="w-4 h-4 mb-1" />
                    À domicile
                  </button>
                  <button
                    type="button"
                    onClick={() => setLocationType(locationType === 'en_ligne' ? '' : 'en_ligne')}
                    className={`flex flex-col items-center justify-center p-3 rounded-xl border text-xs font-semibold transition-all duration-200 cursor-pointer ${
                      locationType === 'en_ligne' ? 'bg-slate-100 border-slate-800 text-slate-900 shadow-xs scale-[1.02]' : 'bg-slate-50/80 border-slate-200 text-slate-600 hover:bg-slate-100 hover:border-slate-300'
                    }`}
                  >
                    <Laptop className="w-4 h-4 mb-1" />
                    En ligne
                  </button>
                </div>
              </div>

              <button 
                type="submit" 
                className="w-full bg-slate-900 hover:bg-slate-800 text-white font-extrabold py-3.5 rounded-xl text-xs transition-all duration-300 shadow-md shadow-slate-900/10 hover:shadow-slate-900/20 flex items-center justify-center gap-2 cursor-pointer active:scale-95"
              >
                <Search className="w-4 h-4" />
                Appliquer les filtres
              </button>

            </form>
          </aside>

          <div className="lg:col-span-9 space-y-6">
            
            <div className="flex items-center justify-between text-xs px-1">
              <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
                <Award className="w-5 h-5 text-slate-700" />
                Nos Professeurs au Maroc
              </h2>
              <span className="font-bold bg-slate-200/70 text-slate-700 px-3 py-1 rounded-full">{professors.length} trouvé(s)</span>
            </div>

            {loading ? (
              <div className="bg-white rounded-3xl border border-slate-200/80 p-16 text-center flex flex-col items-center justify-center gap-3 shadow-xs">
                <Loader2 className="w-8 h-8 text-slate-700 animate-spin" />
                <p className="text-sm font-semibold text-slate-600">Recherche des professeurs en cours...</p>
              </div>
            ) : professors.length === 0 ? (
              <div className="bg-white rounded-3xl border border-slate-200/80 p-16 text-center space-y-4 shadow-xs">
                <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-700 flex items-center justify-center mx-auto animate-bounce">
                  <Search className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <p className="text-base font-bold text-slate-900">Aucun professeur trouvé</p>
                  <p className="text-xs text-slate-500">Aucun profil ne correspond exactement à vos critères de recherche actuels.</p>
                </div>
                <button 
                  onClick={handleReset} 
                  className="bg-slate-100 text-slate-800 text-xs font-bold px-5 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-200 transition cursor-pointer shadow-xs active:scale-95"
                >
                  Réinitialiser les filtres
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {professors.map((prof) => {
                  const nomField = prof.Nom || prof.nom || '';
                  const prenomField = prof.Prénom || prof.prenom || '';
                  
                  const fullName = (nomField || prenomField)
                    ? `${prenomField} ${nomField}`.trim()
                    : (prof.name || 'Professeur');

                  const photo = prof.photo_URL || prof.photo_url || prof.photo || prof.avatar_url;
                  const city = prof.ville || prof.city || "Maroc";
                  const subject = prof.matiere || prof.subject || "Soutien scolaire";
                  const price = Number(prof.tarif !== undefined && prof.tarif !== null ? prof.tarif : prof.price) || 0;

                  return (
                    <div key={prof.id} className="bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between group">
                      
                      <div className="relative h-72 w-full bg-slate-900 overflow-hidden">
                        {photo ? (
                          <img 
                            src={photo} 
                            alt={fullName} 
                            className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
                          />
                        ) : (
                          <div className="w-full h-full bg-gradient-to-br from-slate-700 via-slate-800 to-slate-900 flex items-center justify-center relative overflow-hidden group-hover:scale-105 transition duration-700">
                            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
                            <div className="w-24 h-24 rounded-full bg-slate-600/60 border-2 border-slate-500/50 flex items-center justify-center text-slate-200 shadow-inner backdrop-blur-sm">
                              <User className="w-12 h-12 stroke-[1.5]" />
                            </div>
                          </div>
                        )}

                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                        <div className="absolute top-4 left-4 bg-black/40 backdrop-blur-md text-white text-[10px] font-bold px-3 py-1 rounded-full border border-white/10 flex items-center gap-1.5">
                          <ShieldCheck className="w-3 h-3 text-emerald-400" />
                          Vérifié
                        </div>

                        <div className="absolute bottom-4 left-4 right-4 text-white">
                          <h3 className="text-xl font-black tracking-tight">{fullName}</h3>
                          <p className="text-xs text-slate-200 font-medium flex items-center gap-1 mt-0.5">
                            <MapPin className="w-3.5 h-3.5 text-slate-300" />
                            {city} (face à face & webcam)
                          </p>
                        </div>
                      </div>

                      <div className="p-5 space-y-4 flex flex-col justify-between flex-grow bg-white">
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-xs font-bold text-slate-700">
                            <span className="bg-emerald-50 text-emerald-700 border border-emerald-200/60 px-2.5 py-0.5 rounded-full text-[10px]">
                              Disponible
                            </span>
                          </div>

                          <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed font-medium">
                            <strong className="text-slate-900">{subject}</strong> - {prof.niveau ? `Niveau : ${prof.niveau}. ` : ''} Professeur qualifié prêt à vous accompagner vers la réussite.
                          </p>
                        </div>

                        <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                          <div>
                            <div className="text-sm font-black text-slate-900">
                              {price} MAD<span className="text-[10px] font-normal text-slate-500">/h</span>
                            </div>
                            <div className="text-[10px] font-bold text-rose-600">
                              1er cours offert
                            </div>
                          </div>

                          <Link 
                            href={`/professeurs/${prof.id}`}
                            className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-extrabold px-5 py-2.5 rounded-xl transition duration-200 shadow-sm active:scale-95"
                          >
                            Contacter
                          </Link>
                        </div>

                      </div>

                    </div>
                  );
                })}
              </div>
            )}

          </div>

        </section>
      </>

      <Footer 
        onNavigateHome={() => {}} 
        onOpenHelp={() => setIsHelpOpen(true)} 
      />

      <HelpModal 
        isOpen={isHelpOpen} 
        onClose={() => setIsHelpOpen(false)} 
        helpSection={helpSection} 
        setHelpSection={setHelpSection} 
      />

    </main>
  );
}
```

### app\prof\profile\page.tsx
Last modified: 2026-11-12T19:43:42.035Z
Size: 21.73 KB

```typescript
'use client';

import { useState, useEffect } from 'react';
import Logo from '@/app/components/Logo';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Footer from '../../components/Footer';
import HelpModal from '../../components/HelpModal';
import { supabase } from '@/lib/supabase';
import { 
  MapPin, Star, Share2, Heart, Loader2, 
  ArrowLeft, Calendar, Clock, Save, Edit3, Check, ShieldAlert
} from 'lucide-react';

export default function ProfessorPrivateProfile() {
  const router = useRouter();
  const [loading, setLoading] = useState<boolean>(true);
  const [saving, setSaving] = useState<boolean>(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  
  const [isHelpOpen, setIsHelpOpen] = useState(false);
  const [helpSection, setHelpSection] = useState<'recherche' | 'acceptee' | 'refusee' | 'avis' | 'inscription' | 'compte'>('recherche');

  // Identifiants et emails
  const [profEmail, setProfEmail] = useState<string>('');
  const [professorId, setProfessorId] = useState<any>(null);

  // États modifiables
  const [nom, setNom] = useState('');
  const [prenom, setPrenom] = useState('');
  const [matiere, setMatiere] = useState('');
  const [ville, setVille] = useState('');
  const [niveau, setNiveau] = useState('');
  const [tarif, setTarif] = useState<number | string>('');
  const [photoUrl, setPhotoUrl] = useState('');
  const [bio, setBio] = useState('');
  
  // Données d'affichage
  const [createdAt, setCreatedAt] = useState('');
  const [totalEtoiles, setTotalEtoiles] = useState('15 étoiles');
  const [age, setAge] = useState('24 ans');
  const [statut, setStatut] = useState('Professeur Confirmé');
  const [typeCours, setTypeCours] = useState('domicile');
  const [experience, setExperience] = useState('1-3ans');
  const [dernierDiplome, setDernierDiplome] = useState('Licence / Master');
  const [profession, setProfession] = useState('etudiant');
  const [availabilities, setAvailabilities] = useState<string[]>([]);

  useEffect(() => {
    const fetchProfessorProfile = async () => {
      setLoading(true);
      try {
        // Recherche robuste : on regarde toutes les clés possibles dans le localStorage
        const rawEmail = 
          localStorage.getItem('professor_email') || 
          localStorage.getItem('user_email') || 
          localStorage.getItem('email');
        
        const storedId = 
          localStorage.getItem('professor_id') || 
          localStorage.getItem('user_id');

        if (!rawEmail && !storedId) {
          setErrorMessage("Aucun professeur connecté. Veuillez vous connecter.");
          setLoading(false);
          return;
        }

        // Récupération de tous les profs pour une vérification robuste insensible à la casse
        const { data: allProfs, error } = await supabase.from('professors').select('*');

        if (error) {
          throw error;
        }

        if (allProfs) {
          let matchedProf = null;

          // 1. On essaie de retrouver par ID si l'ID est stocké
          if (storedId) {
            matchedProf = allProfs.find((p: any) => String(p.id) === String(storedId));
          }

          // 2. Sinon, on cherche par email
          if (!matchedProf && rawEmail) {
            const cleanTarget = rawEmail.toLowerCase().trim();
            matchedProf = allProfs.find((p: any) => {
              const emailField = p.email || p.Email;
              if (!emailField) return false;
              return emailField.toLowerCase().trim() === cleanTarget;
            });
          }

          if (matchedProf) {
            const finalEmail = matchedProf.email || matchedProf.Email || rawEmail || '';
            setProfEmail(finalEmail);
            setProfessorId(matchedProf.id);
            
            // On sécurise le localStorage pour les prochaines fois
            localStorage.setItem('professor_email', finalEmail);
            localStorage.setItem('professor_id', matchedProf.id);

            fillData(matchedProf);
          } else {
            setErrorMessage(`Aucun profil professeur trouvé pour : ${rawEmail || storedId}`);
          }
        }
      } catch (err: any) {
        console.error('Erreur de chargement:', err);
        setErrorMessage("Erreur lors de la récupération de votre profil.");
      } finally {
        setLoading(false);
      }
    };

    fetchProfessorProfile();
  }, []);

  const fillData = (data: any) => {
    setNom(data.Nom || data.nom || '');
    setPrenom(data.Prénom || data.prenom || '');
    setMatiere(data.matiere || data.subject || data.Matiere || '');
    setVille(data.ville || data.city || data.Ville || '');
    setNiveau(data.niveau || data.level || data.Niveau || '');
    setTarif(data.tarif !== undefined && data.tarif !== null ? data.tarif : (data.price || data.Tarif || '250'));
    setPhotoUrl(data.photo_URL || data.photo_url || data.photo || data.avatar_url || '');
    setBio(data.bio && data.bio !== 'EMPTY' ? data.bio : '');
    setCreatedAt(data.created_at || '');
    setTotalEtoiles(data.total_etoiles || '15 étoiles');
    setAge(data.age || '24 ans');
    setStatut(data.statut || 'Professeur Confirmé');
    setTypeCours(data.type_cours || 'domicile');
    setExperience(data.experience || '1-3ans');
    setDernierDiplome(data.dernier_diplome || 'Licence / Master');
    setProfession(data.profession || 'etudiant');

    const disp = data.disponibilites || data.Disponibilites;
    if (Array.isArray(disp)) {
      setAvailabilities(disp);
    } else if (typeof disp === 'string') {
      try {
        const parsed = JSON.parse(disp);
        if (Array.isArray(parsed)) setAvailabilities(parsed);
      } catch {
        const cleaned = disp.replace(/[{}]/g, '');
        setAvailabilities(cleaned.split(',').map((s: string) => s.trim().replace(/^["']|["']$/g, '')));
      }
    }
  };

  const handleSave = async () => {
    setSaving(true);
    setSuccessMessage(null);
    try {
      if (!professorId) {
        throw new Error("Action non autorisée : ID de profil manquant.");
      }

      const { error } = await supabase
        .from('professors')
        .update({
          Nom: nom,
          Prénom: prenom,
          matiere: matiere,
          ville: ville,
          niveau: niveau,
          tarif: Number(tarif),
          photo_URL: photoUrl, 
          bio: bio,
        })
        .eq('id', professorId);

      if (error) throw error;

      setSuccessMessage('Modifications enregistrées ! Redirection...');
      
      setTimeout(() => {
        router.push('/');
      }, 1200);

    } catch (err: any) {
      console.error('Erreur lors de la sauvegarde:', err);
      alert(`Erreur lors de la sauvegarde: ${err.message || 'Erreur inconnue'}`);
      setSaving(false);
    }
  };

  const fullName = `${prenom} ${nom}`.trim() || 'Professeur';
  const displayPrice = Number(tarif) || 250;

  const formatSlot = (slot: string) => {
    const parts = slot.split('-');
    if (parts.length !== 2) return slot;
    const [time, day] = parts;
    const dayMap: Record<string, string> = { lu: 'Lundi', ma: 'Mardi', me: 'Mercredi', je: 'Jeudi', ve: 'Vendredi', sa: 'Samedi', di: 'Dimanche' };
    const timeMap: Record<string, string> = { matin: 'Matin', midi: 'Midi', apresmidi: 'Après-midi', 'apres-midi': 'Après-midi' };
    return `${dayMap[day.toLowerCase()] || day} (${timeMap[time.toLowerCase()] || time})`;
  };

  const createdAtFormatted = createdAt 
    ? new Date(createdAt).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }) 
    : "28 août 2026";

  const getInitials = (name: string) => {
    return name.split(' ').map((n) => n[0]).join('').toUpperCase().substring(0, 2);
  };

  if (loading) {
    return (
      <main className="min-h-screen bg-canvas flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="w-8 h-8 text-brand-500 animate-spin" />
          <p className="text-sm font-semibold text-slate-600">Vérification de vos accès sécurisés...</p>
        </div>
      </main>
    );
  }

  // ÉCRAN DE SÉCURITÉ SI LE COMPTE N'EXISTE PAS
  if (errorMessage) {
    return (
      <main className="min-h-screen bg-canvas flex items-center justify-center p-6">
        <div className="bg-white border border-brand-200 rounded-3xl p-8 max-w-md w-full text-center space-y-4 shadow-xl">
          <div className="w-12 h-12 bg-brand-50 text-brand-500 rounded-full flex items-center justify-center mx-auto">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <h2 className="text-lg font-black text-slate-900">Accès restreint</h2>
          <p className="text-xs text-slate-600 leading-relaxed">{errorMessage}</p>
          <div className="pt-2">
            <Link href="/prof" className="inline-block bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs px-6 py-3 rounded-xl transition">
              Retourner à l'espace connexion
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-canvas text-slate-900 font-sans flex flex-col justify-between relative overflow-x-hidden">
      
      <div className="bg-slate-900 text-white px-6 py-2.5 flex items-center justify-between sticky top-0 z-40 shadow-md">
        <div className="flex items-center gap-2 text-xs font-bold">
          <Edit3 className="w-4 h-4 text-brand-400" /> Mon Espace Professeur ({profEmail})
        </div>
        <div className="flex items-center gap-4">
          {successMessage && (
            <span className="text-emerald-400 text-xs font-bold flex items-center gap-1 animate-pulse">
              <Check className="w-4 h-4" /> {successMessage}
            </span>
          )}
          <button 
            onClick={handleSave}
            disabled={saving}
            className="bg-brand-600 hover:bg-brand-700 text-white px-4 py-1.5 rounded-xl text-xs font-extrabold flex items-center gap-2 transition cursor-pointer shadow"
          >
            {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
            Enregistrer les modifications
          </button>
        </div>
      </div>

      <header className="bg-white/85 backdrop-blur-md border-b border-slate-200/60 px-6 py-4 flex items-center justify-between sticky top-[45px] z-30">
        <Link href="/prof" className="flex items-center gap-2 text-xs font-bold text-slate-700 hover:text-slate-900 transition">
          <ArrowLeft className="w-4 h-4" /> Retour au tableau de bord
        </Link>
        <Logo size="sm" />
      </header>

      <div className="w-full relative border-b border-slate-200/40 pt-10 pb-16 min-h-[420px] flex items-center bg-canvas">
        <div className="absolute inset-0 w-full h-full overflow-hidden">
          <img src="/minimaal.jpg" alt="Arrière-plan minimaliste" className="w-full h-full object-cover opacity-35" />
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full">
          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap gap-2 items-center">
              <input 
                type="text" 
                value={matiere} 
                onChange={(e) => setMatiere(e.target.value)} 
                placeholder="Matière"
                className="bg-brand-600 text-white px-3.5 py-1.5 rounded-full text-xs font-bold shadow-sm outline-none border border-brand-400 capitalize w-44"
              />
              <span className="text-[11px] text-slate-400 italic">← modifiable</span>
            </div>

            <div className="flex flex-wrap gap-3 items-center">
              <input 
                type="text" 
                value={prenom} 
                onChange={(e) => setPrenom(e.target.value)} 
                placeholder="Prénom"
                className="text-3xl sm:text-4xl font-black text-slate-900 bg-white/80 border border-slate-300 rounded-xl px-3 py-1.5 outline-none capitalize shadow-xs w-auto min-w-[180px]"
              />
              <input 
                type="text" 
                value={nom} 
                onChange={(e) => setNom(e.target.value)} 
                placeholder="Nom"
                className="text-3xl sm:text-4xl font-black text-slate-900 bg-white/80 border border-slate-300 rounded-xl px-3 py-1.5 outline-none capitalize shadow-xs w-auto min-w-[180px]"
              />
            </div>

            <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
              <Calendar className="w-3.5 h-3.5 text-brand-500" />
              <span>Profil créé le {createdAtFormatted}</span>
            </div>

            <div className="space-y-3">
              <h3 className="text-sm font-black text-slate-900">Lieux du cours & Ville</h3>
              <div className="inline-flex items-center gap-2 bg-white/90 backdrop-blur-md border border-slate-200/80 px-4 py-2.5 rounded-2xl text-xs font-semibold text-slate-700 shadow-xs">
                <MapPin className="w-4 h-4 text-brand-500" />
                <span>Chez le professeur :</span>
                <input 
                  type="text" 
                  value={ville} 
                  onChange={(e) => setVille(e.target.value)} 
                  placeholder="Ville"
                  className="bg-slate-50 border border-slate-200 rounded-lg px-2 py-0.5 text-xs font-bold text-slate-900 outline-none w-32 lowercase"
                />
              </div>
            </div>

            <div className="inline-flex items-center gap-3 bg-white/90 backdrop-blur-md border border-slate-200/80 px-5 py-3 rounded-2xl shadow-sm">
              <span className="text-xs font-bold text-slate-400">Tarif horaire (DH) :</span>
              <input 
                type="number" 
                value={tarif} 
                onChange={(e) => setTarif(e.target.value)} 
                className="w-24 bg-slate-50 border border-slate-200 rounded-xl px-2 py-1 text-base font-black text-slate-900 outline-none"
              />
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col items-center lg:items-end gap-3">
            <div className="w-full max-w-sm h-[280px] rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-white">
              {photoUrl ? (
                <img src={photoUrl} alt={fullName} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full bg-gradient-to-tr from-orange-500 to-brand-500 flex items-center justify-center text-white font-black text-4xl">
                  {getInitials(fullName)}
                </div>
              )}
            </div>
            <div className="w-full max-w-sm space-y-1">
              <label className="text-[11px] font-bold text-slate-600">Lien URL de la photo :</label>
              <input 
                type="text" 
                value={photoUrl} 
                onChange={(e) => setPhotoUrl(e.target.value)} 
                placeholder="Collez le lien de votre photo ici..."
                className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-[11px] text-slate-700 outline-none shadow-xs"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 relative">
        <div className="lg:col-span-7 space-y-8">
          <div className="space-y-3">
            <h3 className="text-sm font-black text-slate-900">À propos du cours (Niveau)</h3>
            <input 
              type="text" 
              value={niveau} 
              onChange={(e) => setNiveau(e.target.value)} 
              placeholder="ex: lyceecollege"
              className="w-full max-w-sm bg-white border border-slate-200 px-3.5 py-2 rounded-xl text-xs font-medium text-slate-800 outline-none shadow-xs"
            />
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-black text-slate-900">Créneaux de disponibilité</h3>
            {availabilities.length === 0 ? (
              <p className="text-xs text-slate-400 italic">Aucune disponibilité renseignée pour le moment.</p>
            ) : (
              <div className="flex flex-wrap gap-2.5">
                {availabilities.map((slot, index) => (
                  <div key={index} className="bg-white border border-slate-200 text-slate-800 px-4 py-2.5 rounded-xl text-xs font-bold shadow-2xs flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-brand-500" />
                    {formatSlot(slot)}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-5 relative">
          <div className="bg-white/95 backdrop-blur-xl border border-slate-200/90 rounded-3xl p-6 shadow-2xl sticky top-24 space-y-6 z-20">
            <div className="flex justify-end gap-2 text-slate-400">
              <button className="p-2 hover:bg-slate-50 rounded-full transition"><Heart className="w-4 h-4" /></button>
              <button className="p-2 hover:bg-slate-50 rounded-full transition"><Share2 className="w-4 h-4" /></button>
            </div>

            <div className="flex flex-col items-center text-center space-y-2">
              <h2 className="text-xl font-black text-slate-900 capitalize">{fullName.toLowerCase()}</h2>
              <div className="flex items-center justify-center gap-1 text-xs font-bold text-amber-500">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <span>5</span>
                <span className="text-slate-400 font-normal">(1 avis)</span>
              </div>
            </div>

            <div className="space-y-2 pt-2">
              <h3 className="text-xs font-black text-slate-900">Votre biographie (Modifiable)</h3>
              <textarea 
                rows={4}
                value={bio} 
                onChange={(e) => setBio(e.target.value)} 
                placeholder="Écrivez votre description détaillée ici..."
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-3 text-xs text-slate-800 outline-none focus:bg-white transition"
              />
            </div>

            <div className="divide-y divide-slate-100 text-xs font-medium text-slate-600">
              <div className="py-2.5 flex items-center justify-between">
                <span className="text-slate-400">Tarif</span>
                <span className="text-base font-black text-slate-900">{displayPrice} DH</span>
              </div>
              <div className="py-2.5 flex items-center justify-between">
                <span className="text-slate-400">Total des étoiles</span>
                <span className="font-bold text-amber-500 flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 fill-amber-400" /> {totalEtoiles}
                </span>
              </div>
              <div className="py-2.5 flex items-center justify-between">
                <span className="text-slate-400">Âge</span>
                <span className="font-bold text-slate-800">{age}</span>
              </div>
              <div className="py-2.5 flex items-center justify-between">
                <span className="text-slate-400">Statut</span>
                <span className="font-bold text-slate-800">{statut}</span>
              </div>
              <div className="py-2.5 flex items-center justify-between">
                <span className="text-slate-400">Type de cours</span>
                <span className="font-bold text-slate-800">{typeCours}</span>
              </div>
              <div className="py-2.5 flex items-center justify-between">
                <span className="text-slate-400">Expérience</span>
                <span className="font-bold text-slate-800">{experience}</span>
              </div>
              <div className="py-2.5 flex items-center justify-between">
                <span className="text-slate-400">Niveau enseigné</span>
                <span className="font-bold text-slate-800">{niveau || 'lyceecollege'}</span>
              </div>
              <div className="py-2.5 flex items-center justify-between">
                <span className="text-slate-400">Dernier diplôme</span>
                <span className="font-bold text-slate-800">{dernierDiplome}</span>
              </div>
              <div className="py-2.5 flex items-center justify-between">
                <span className="text-slate-400">Profession</span>
                <span className="font-bold text-slate-800">{profession}</span>
              </div>
            </div>

            <button 
              onClick={handleSave}
              disabled={saving}
              className="w-full bg-brand-600 hover:bg-brand-700 text-white font-extrabold py-3.5 rounded-2xl text-sm transition shadow-lg shadow-brand-500/25 active:scale-95 cursor-pointer flex items-center justify-center gap-2"
            >
              {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
              Enregistrer les modifications
            </button>
          </div>
        </div>
      </div>

      <Footer onNavigateHome={() => {}} onOpenHelp={() => setIsHelpOpen(true)} />
      <HelpModal isOpen={isHelpOpen} onClose={() => setIsHelpOpen(false)} helpSection={helpSection} setHelpSection={setHelpSection} />
    </main>
  );
}

```

### app\prof\profNavbar.tsx
Last modified: 2026-11-12T19:43:57.046Z
Size: 10.23 KB

```typescript
'use client';

import { useState } from 'react';
import Logo from '@/app/components/Logo';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { 
  MapPin, BookOpen, ChevronDown, 
  HelpCircle, Menu, X, User, Info, LayoutDashboard, ArrowRight 
} from 'lucide-react';

const VILLES = [
  "Casablanca", "Rabat", "Marrakech", "Tanger", "Agadir", 
  "Fès", "Meknès", "Kénitra", "Mohammedia", "Oujda", "En ligne"
];

const MATIERES = [
  "Maths", "Physique", "Chimie", "SVT / Biologie", "Français", 
  "Anglais", "Arabe", "Économie", "Informatique", "Aide aux devoirs"
];

interface ProfNavbarProps {
  isMenuOpen: boolean;
  setIsMenuOpen: (open: boolean) => void;
  onOpenHelp: () => void;
  onSelectCity?: (city: string) => void;
  onSelectSubject?: (subject: string) => void;
}

export default function ProfNavbar({
  isMenuOpen,
  setIsMenuOpen,
  onOpenHelp,
  onSelectCity,
  onSelectSubject,
}: ProfNavbarProps) {
  const router = useRouter();
  const [openDropdown, setOpenDropdown] = useState<'villes' | 'matieres' | null>(null);

  return (
    <>
      <nav className="bg-white border-b border-gray-100 sticky top-0 z-40 shadow-sm w-full">
        <div className="flex items-center justify-between h-16 px-4 sm:px-6 w-full">
          
          {/* GAUCHE : Bouton Burger + Logo Prof */}
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setIsMenuOpen(true)}
              className="p-2 text-gray-700 hover:text-brand-600 hover:bg-orange-50 rounded-xl transition cursor-pointer border border-gray-200 shadow-xs flex items-center justify-center -ml-2 sm:ml-0"
              title="Ouvrir le menu"
            >
              <Menu className="w-5 h-5" />
            </button>

            <Link href="/prof" aria-label="profmaroc Espace Prof" className="flex items-center gap-2.5 group">
              <Logo size="md" markOnly />
              <div className="flex flex-col">
                <span className="font-display text-xl font-extrabold leading-none tracking-tight text-slate-900">prof<span className="text-brand-600">maroc</span></span>
                <span className="mt-1 text-[10px] font-bold uppercase leading-none tracking-wider text-brand-600">Espace Prof</span>
              </div>
            </Link>
          </div>

          {/* CENTRE : Menu Horizontal */}
          <div className="hidden lg:flex items-center gap-7 text-sm font-bold text-gray-700">
            <Link href="/prof" className="hover:text-brand-600 transition cursor-pointer">
              ACCUEIL
            </Link>

            {/* Dropdown VILLES */}
            <div 
              className="relative"
              onMouseEnter={() => setOpenDropdown('villes')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button className="flex items-center gap-1.5 hover:text-brand-600 py-2 transition cursor-pointer">
                <MapPin className="w-4 h-4 text-brand-600" />
                <span>VILLES</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${openDropdown === 'villes' ? 'rotate-180' : ''}`} />
              </button>

              {openDropdown === 'villes' && (
                <div className="absolute top-full left-0 w-64 bg-white rounded-2xl shadow-xl border border-gray-100 p-3 grid grid-cols-2 gap-1 z-50">
                  {VILLES.map((v, i) => (
                    <button
                      key={i}
                      onClick={() => {
                        if (onSelectCity) onSelectCity(v);
                        setOpenDropdown(null);
                      }}
                      className="text-left px-2.5 py-1.5 rounded-lg text-xs font-medium text-gray-600 hover:bg-orange-50 hover:text-brand-600 transition cursor-pointer"
                    >
                      {v}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Dropdown MATIÈRES */}
            <div 
              className="relative"
              onMouseEnter={() => setOpenDropdown('matieres')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button className="flex items-center gap-1.5 hover:text-brand-600 py-2 transition cursor-pointer">
                <BookOpen className="w-4 h-4 text-brand-600" />
                <span>MATIÈRES</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${openDropdown === 'matieres' ? 'rotate-180' : ''}`} />
              </button>

              {openDropdown === 'matieres' && (
                <div className="absolute top-full left-0 w-64 bg-white rounded-2xl shadow-xl border border-gray-100 p-3 grid grid-cols-2 gap-1 z-50">
                  {MATIERES.map((m, i) => (
                    <button
                      key={i}
                      onClick={() => {
                        if (onSelectSubject) onSelectSubject(m);
                        setOpenDropdown(null);
                      }}
                      className="text-left px-2.5 py-1.5 rounded-lg text-xs font-medium text-gray-600 hover:bg-orange-50 hover:text-brand-600 transition cursor-pointer"
                    >
                      {m}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <Link href="/qui-sommes-nous" className="hover:text-brand-600 transition">
              QUI SOMMES NOUS ?
            </Link>

            <button onClick={onOpenHelp} className="hover:text-brand-600 transition flex items-center gap-1.5 cursor-pointer">
              <HelpCircle className="w-4 h-4 text-brand-600" />
              <span>AIDE</span>
            </button>
          </div>

          {/* DROITE : Dashboard / Site Public */}
          <div className="flex items-center gap-3">
            <Link 
              href="/prof/dashboard"
              className="hidden sm:inline-flex items-center gap-1.5 border border-brand-600 text-brand-600 hover:bg-brand-600 hover:text-white text-xs font-bold px-4 py-2 rounded-xl transition shadow-sm cursor-pointer"
            >
              <LayoutDashboard className="w-3.5 h-3.5" />
              <span>Dashboard</span>
            </Link>

            <Link 
              href="/"
              className="bg-gray-900 hover:bg-gray-800 text-white text-xs font-bold px-4 py-2.5 rounded-xl transition shadow-sm flex items-center gap-1.5"
            >
              <span>Site Public</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

        </div>
      </nav>

      {/* --- PANNEAU LATÉRAL (DRAWER PROF) --- */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div 
            className="fixed inset-0 bg-black/50 backdrop-blur-xs transition-opacity" 
            onClick={() => setIsMenuOpen(false)}
          />

          <div className="relative w-80 bg-gray-900 text-gray-200 h-full shadow-2xl flex flex-col z-10 animate-in slide-in-from-left duration-200">
            
            <div className="flex items-center justify-between px-6 py-5 border-b border-gray-800">
              <Logo tone="dark" size="md" />
              <button 
                onClick={() => setIsMenuOpen(false)}
                className="p-1.5 text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-6 space-y-1">
              <div className="text-[10px] font-extrabold uppercase tracking-widest text-gray-500 px-3 mb-2">Espace Professeur</div>
              
              {/* Redirection vers /prof/profile */}
              <Link 
                href="/prof/profile"
                onClick={() => setIsMenuOpen(false)}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium hover:bg-gray-800 hover:text-white transition text-left cursor-pointer"
              >
                <User className="w-4 h-4 text-brand-600" />
                <span>Mon Profil Prof</span>
              </Link>

              {/* Redirection vers /prof/dashboard */}
              <Link 
                href="/prof/dashboard"
                onClick={() => setIsMenuOpen(false)}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium hover:bg-gray-800 hover:text-white transition text-left cursor-pointer"
              >
                <LayoutDashboard className="w-4 h-4 text-brand-600" />
                <span>Dashboard & Demandes</span>
              </Link>

              <Link 
                href="/qui-sommes-nous" 
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium hover:bg-gray-800 hover:text-white transition"
              >
                <Info className="w-4 h-4 text-brand-600" />
                <span>Qui sommes-nous ?</span>
              </Link>

              <button 
                onClick={() => {
                  setIsMenuOpen(false);
                  onOpenHelp();
                }}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium hover:bg-gray-800 hover:text-white transition text-left cursor-pointer"
              >
                <HelpCircle className="w-4 h-4 text-brand-600" />
                <span>Aide & Support</span>
              </button>
            </div>

            <div className="p-4 border-t border-gray-800 bg-gray-950/50">
              <Link
                href="/"
                onClick={() => setIsMenuOpen(false)}
                className="w-full py-2.5 bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold rounded-xl transition flex items-center justify-center gap-2 shadow-sm"
              >
                <span>Quitter l'espace prof (Site Public)</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

          </div>
        </div>
      )}
    </>
  );
}

```

### app\professeurs\[id]\contacter\page.tsx
Last modified: 2026-11-12T19:44:20.468Z
Size: 14.69 KB

```typescript
'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import { Send, Loader2, CheckCircle2 } from 'lucide-react';

interface Professor {
  id: string;
  Nom?: string;
  Prénom?: string;
  nom?: string;
  prenom?: string;
  name?: string;
  email?: string;
  Email?: string;
}

const MOROCCAN_CITIES = [
  'Casablanca', 'Rabat', 'Marrakech', 'Fès', 'Tanger', 
  'Agadir', 'Meknès', 'Oujda', 'Kénitra', 'Tétouan', 
  'Salé', 'El Jadida', 'Mohammedia', 'Beni Mellal', 'Nador', 'Saffi'
];

export default function ContacterProfesseur() {
  const params = useParams();
  const router = useRouter();
  const professorId = params?.id as string;

  const [loadingProfessor, setLoadingProfessor] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [professorEmail, setProfessorEmail] = useState('');
  const [professorName, setProfessorName] = useState('');
  const [professorSubjects, setProfessorSubjects] = useState<string[]>([]);

  const [formData, setFormData] = useState({
    student_name: '',
    student_family_name: '',
    student_phone: '',
    student_adress: '',
    student_ville: 'Casablanca',
    student_age: '',
    student_price_monthly: '',
    private_school: 'Non',
    message: '',
    student_subjects: '',
    student_grade: 'Lycée',
  });

  useEffect(() => {
    if (!professorId) return;

    const fetchProfessorInfo = async () => {
      try {
        const { data, error } = await supabase
          .from('professors')
          .select('*')
          .eq('id', professorId)
          .single();

        if (data && !error) {
          const email = data.email || data.Email || '';
          const nom = data.Nom || data.nom || '';
          const prenom = data.Prénom || data.prenom || '';
          const name = (nom || prenom) ? `${prenom} ${nom}`.trim() : (data.name || 'Professeur');

          setProfessorEmail(email);
          setProfessorName(name);

          const rawSubject = data.matiere || data.subject || "Français";
          let subjectsList: string[] = [];
          if (Array.isArray(rawSubject)) {
            subjectsList = rawSubject;
          } else if (typeof rawSubject === 'string') {
            try {
              const parsed = JSON.parse(rawSubject);
              subjectsList = Array.isArray(parsed) ? parsed : [rawSubject];
            } catch {
              subjectsList = rawSubject.replace(/^\{|\}$/g, '').replace(/"/g, '').split(',').map((s: string) => s.trim());
            }
          }
          setProfessorSubjects(subjectsList);
          if (subjectsList.length > 0) {
            setFormData(prev => ({ ...prev, student_subjects: subjectsList[0] }));
          }
        }
      } catch (err) {
        console.error('Erreur récupération professeur:', err);
      } finally {
        setLoadingProfessor(false);
      }
    };

    fetchProfessorInfo();
  }, [professorId]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const payload = {
        professor_email: professorEmail,
        student_name: formData.student_name,
        student_family_name: formData.student_family_name,
        student_phone: formData.student_phone,
        student_adress: formData.student_adress,
        student_ville: formData.student_ville,
        'student age': formData.student_age ? Number(formData.student_age) : null,
        student_price_monthly: formData.student_price_monthly ? Number(formData.student_price_monthly) : null,
        private_school: formData.private_school === 'Oui',
        status: 'pending',
        is_read: false, // Définit explicitement is_read à false par défaut
        message: formData.message,
        'student subjects': formData.student_subjects ? [formData.student_subjects] : [],
        'student grade': formData.student_grade,
        lead_date: new Date().toISOString(),
      };

      const { error } = await supabase.from('leads').insert([payload]);

      if (error) {
        console.error('Détail Erreur Supabase:', error);
        alert(`Erreur d'insertion: ${error.message || JSON.stringify(error)}`);
      } else {
        setSuccess(true);
      }
    } catch (err) {
      console.error('Erreur technique:', err);
      alert("Une erreur technique est survenue.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loadingProfessor) {
    return (
      <div className="min-h-screen bg-canvas flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-brand-500 animate-spin" />
      </div>
    );
  }

  if (success) {
    return (
      <main className="min-h-screen bg-canvas flex flex-col items-center justify-center p-6 text-center">
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200/80 max-w-md w-full space-y-4">
          <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h1 className="text-xl font-black text-slate-900">Demande envoyée avec succès !</h1>
          <p className="text-xs text-slate-500 leading-relaxed">
            Votre demande a bien été transmise à <span className="font-bold text-slate-800">{professorName}</span>. Il vous contactera très prochainement.
          </p>
          <Link 
            href="/" 
            className="block w-full bg-slate-900 hover:bg-slate-800 text-white font-extrabold py-3 rounded-2xl text-xs transition"
          >
            Retour à l'accueil
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-canvas text-slate-900 font-sans py-10 px-4 sm:px-6">
      <div className="max-w-2xl mx-auto space-y-6">

        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200/80 space-y-6">
          <div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">Contacter {professorName}</h1>
            <p className="text-xs text-slate-500 mt-1">Remplissez ce formulaire pour planifier vos cours particuliers.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-700 uppercase">Prénom</label>
                <input 
                  type="text" 
                  name="student_name" 
                  required 
                  value={formData.student_name} 
                  onChange={handleChange}
                  placeholder="Yassine"
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-xs font-medium focus:bg-white focus:border-slate-900 focus:outline-none transition"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-700 uppercase">Nom</label>
                <input 
                  type="text" 
                  name="student_family_name" 
                  required 
                  value={formData.student_family_name} 
                  onChange={handleChange}
                  placeholder="Alami"
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-xs font-medium focus:bg-white focus:border-slate-900 focus:outline-none transition"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-700 uppercase">Téléphone</label>
                <input 
                  type="text" 
                  name="student_phone" 
                  required 
                  value={formData.student_phone} 
                  onChange={handleChange}
                  placeholder="0600000000"
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-xs font-medium focus:bg-white focus:border-slate-900 focus:outline-none transition"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-700 uppercase">Âge</label>
                <input 
                  type="number" 
                  name="student_age" 
                  value={formData.student_age} 
                  onChange={handleChange}
                  placeholder="16"
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-xs font-medium focus:bg-white focus:border-slate-900 focus:outline-none transition"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-700 uppercase">Ville</label>
                <select 
                  name="student_ville" 
                  value={formData.student_ville} 
                  onChange={handleChange}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-xs font-medium focus:bg-white focus:border-slate-900 focus:outline-none transition"
                >
                  {MOROCCAN_CITIES.map((city) => (
                    <option key={city} value={city}>{city}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-700 uppercase">Adresse</label>
                <input 
                  type="text" 
                  name="student_adress" 
                  value={formData.student_adress} 
                  onChange={handleChange}
                  placeholder="Ex: Rue Mohammed V, Quartier..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-xs font-medium focus:bg-white focus:border-slate-900 focus:outline-none transition"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-700 uppercase">Matières souhaitées</label>
                <select 
                  name="student_subjects" 
                  value={formData.student_subjects} 
                  onChange={handleChange}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-xs font-medium focus:bg-white focus:border-slate-900 focus:outline-none transition capitalize"
                >
                  {professorSubjects.map((sub, idx) => (
                    <option key={idx} value={sub}>{sub}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-700 uppercase">Niveau scolaire</label>
                <select 
                  name="student_grade" 
                  value={formData.student_grade} 
                  onChange={handleChange}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-xs font-medium focus:bg-white focus:border-slate-900 focus:outline-none transition"
                >
                  <option value="Lycée">Lycée</option>
                  <option value="Collège">Collège</option>
                  <option value="Primaire">Primaire</option>
                  <option value="Lycée / Collège">Lycée / Collège</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-700 uppercase">Budget mensuel (DH)</label>
                <input 
                  type="number" 
                  name="student_price_monthly" 
                  value={formData.student_price_monthly} 
                  onChange={handleChange}
                  placeholder="1000"
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-xs font-medium focus:bg-white focus:border-slate-900 focus:outline-none transition"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-slate-700 uppercase">Scolarisé en école privée ?</label>
              <select 
                name="private_school" 
                value={formData.private_school} 
                onChange={handleChange}
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-xs font-medium focus:bg-white focus:border-slate-900 focus:outline-none transition"
              >
                <option value="Non">Non</option>
                <option value="Oui">Oui</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-slate-700 uppercase">Message / Précisions</label>
              <textarea 
                name="message" 
                rows={4} 
                value={formData.message} 
                onChange={handleChange}
                placeholder="Décrivez vos besoins spécifiques..."
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 text-xs font-medium focus:bg-white focus:border-slate-900 focus:outline-none transition resize-none"
              />
            </div>

            <button 
              type="submit" 
              disabled={submitting}
              className="w-full bg-brand-600 hover:bg-brand-700 text-white font-extrabold py-3.5 rounded-2xl text-sm transition shadow-lg shadow-brand-500/25 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
              Envoyer la demande
            </button>

          </form>
        </div>

      </div>
    </main>
  );
}

```

### app\professeurs\[id]\page.tsx
Last modified: 2026-11-12T19:44:33.240Z
Size: 17.52 KB

```typescript
'use client';

import { useState, useEffect } from 'react';
import Logo from '@/app/components/Logo';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import Footer from '../../components/Footer';
import HelpModal from '../../components/HelpModal';
import { supabase } from '@/lib/supabase';
import { 
  MapPin, Star, Share2, Heart, Loader2, 
  AlertTriangle, ArrowLeft, Calendar, Clock
} from 'lucide-react';

interface Professor {
  id: string;
  Nom?: string;
  Prénom?: string;
  nom?: string;
  prenom?: string;
  name?: string;
  email?: string;
  Email?: string;
  photo_URL?: string;
  photo_url?: string;
  avatar_url?: string;
  photo?: string;
  ville?: string;
  city?: string;
  niveau?: string;
  level?: string;
  matiere?: any;
  subject?: any;
  title?: string;
  tarif?: number | string;
  price?: number | string;
  lieu?: string;
  location?: string;
  bio?: string;
  description?: string;
  statut?: string;
  type_cours?: string;
  experience?: string;
  dernier_diplome?: string;
  profession?: string;
  age?: number | string;
  total_etoiles?: number | string;
  disponibilites?: any;
  created_at?: string;
}

export default function ProfessorDetail() {
  const params = useParams();
  const id = params?.id as string;

  const [professor, setProfessor] = useState<Professor | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [isHelpOpen, setIsHelpOpen] = useState(false);
  const [helpSection, setHelpSection] = useState<'recherche' | 'acceptee' | 'refusee' | 'avis' | 'inscription' | 'compte'>('recherche');

  useEffect(() => {
    if (!id) return;

    const fetchProfessor = async () => {
      setLoading(true);
      try {
        const { data, error } = await supabase
          .from('professors')
          .select('*')
          .eq('id', id)
          .single();

        if (error) {
          console.error('Erreur Supabase:', error);
          setProfessor(null);
        } else {
          setProfessor(data);
        }
      } catch (err) {
        console.error('Erreur de chargement:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProfessor();
  }, [id]);

  if (loading) {
    return (
      <main className="min-h-screen bg-canvas flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="w-8 h-8 text-brand-500 animate-spin" />
          <p className="text-sm font-semibold text-slate-600">Chargement du profil...</p>
        </div>
      </main>
    );
  }

  if (!professor) {
    return (
      <main className="min-h-screen bg-canvas flex flex-col items-center justify-center p-6 text-center space-y-4">
        <h1 className="text-2xl font-black text-slate-900">Professeur introuvable</h1>
        <p className="text-sm text-slate-500">Le profil que vous recherchez n'existe pas ou a été supprimé.</p>
        <Link href="/" className="bg-slate-900 text-white px-5 py-2.5 rounded-xl text-xs font-bold shadow">
          Retour à l'accueil
        </Link>
      </main>
    );
  }

  const nomField = professor.Nom || professor.nom || '';
  const prenomField = professor.Prénom || professor.prenom || '';
  const fullName = (nomField || prenomField)
    ? `${prenomField} ${nomField}`.trim()
    : (professor.name || 'Professeur');

  const photo = professor.photo_URL || professor.photo_url || professor.photo || professor.avatar_url;
  const city = professor.ville || professor.city || "Marrakech";

  // --- TRAITEMENT ROBUSTE DE LA MATIÈRE ---
  const rawSubject = professor.matiere || professor.subject || "Français";
  let subjectDisplay = "Français";
  if (Array.isArray(rawSubject)) {
    subjectDisplay = rawSubject.join(', ');
  } else if (typeof rawSubject === 'string') {
    try {
      const parsed = JSON.parse(rawSubject);
      subjectDisplay = Array.isArray(parsed) ? parsed.join(', ') : rawSubject;
    } catch {
      subjectDisplay = rawSubject.replace(/^\{|\}$/g, '').replace(/"/g, '');
    }
  }

  const price = Number(professor.tarif !== undefined && professor.tarif !== null ? professor.tarif : professor.price) || 250;
  const bio = professor.bio || professor.description || "";
  const level = professor.niveau || professor.level || "lyceecollege";

  const statut = professor.statut || "Professeur Confirmé";
  const typeCours = professor.type_cours || "domicile";
  const experience = professor.experience || "1-3ans";
  const niveauEnseigne = level;
  const dernierDiplome = professor.dernier_diplome || "Licence / Master";
  const profession = professor.profession || "etudiant";
  const age = professor.age || "24 ans";
  const totalEtoiles = professor.total_etoiles || "15 étoiles";

  // --- TRAITEMENT ROBUSTE DES DISPONIBILITÉS ---
  let availabilities: string[] = [];
  if (Array.isArray(professor.disponibilites)) {
    availabilities = professor.disponibilites;
  } else if (typeof professor.disponibilites === 'string') {
    try {
      const parsed = JSON.parse(professor.disponibilites);
      if (Array.isArray(parsed)) availabilities = parsed;
    } catch {
      const cleaned = professor.disponibilites.replace(/[{}]/g, '');
      availabilities = cleaned.split(',').map(s => s.trim().replace(/^["']|["']$/g, ''));
    }
  }

  const formatSlot = (slot: string) => {
    const parts = slot.split('-');
    if (parts.length !== 2) return slot;
    const [time, day] = parts;

    const dayMap: Record<string, string> = {
      lu: 'Lundi', ma: 'Mardi', me: 'Mercredi', je: 'Jeudi', ve: 'Vendredi', sa: 'Samedi', di: 'Dimanche'
    };
    const timeMap: Record<string, string> = {
      matin: 'Matin', midi: 'Midi', apresmidi: 'Après-midi', 'apres-midi': 'Après-midi'
    };

    const readableDay = dayMap[day.toLowerCase()] || day;
    const readableTime = timeMap[time.toLowerCase()] || time;

    return `${readableDay} (${readableTime})`;
  };

  const createdAtFormatted = professor.created_at 
    ? new Date(professor.created_at).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }) 
    : "28 août 2026";

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);
  };

  return (
    <main className="min-h-screen bg-canvas text-slate-900 font-sans flex flex-col justify-between relative overflow-x-hidden">
      
      {/* Top Header Navigation */}
      <header className="bg-white/85 backdrop-blur-md border-b border-slate-200/60 px-6 py-4 flex items-center justify-between sticky top-0 z-30">
        <Link href="/" className="flex items-center gap-2 text-xs font-bold text-slate-700 hover:text-slate-900 transition">
          <ArrowLeft className="w-4 h-4" /> Retour aux recherches
        </Link>
        <div className="flex items-center gap-4">
          <Logo href="/" size="sm" />
        </div>
      </header>

      {/* SECTION PLEINE LARGEUR AVEC IMAGE DE FOND */}
      <div className="w-full relative border-b border-slate-200/40 pt-10 pb-16 min-h-[420px] flex items-center bg-canvas">
        
        <div className="absolute inset-0 w-full h-full overflow-hidden">
          <img 
            src="/minimaal.jpg" 
            alt="Arrière-plan minimaliste" 
            className="w-full h-full object-cover opacity-35"
          />
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full">
          
          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap gap-2">
              <span className="bg-brand-600 text-white px-3.5 py-1 rounded-full text-xs font-bold shadow-sm capitalize">
                {subjectDisplay.toLowerCase()}
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl font-black text-slate-900 capitalize tracking-tight">
              {fullName.toLowerCase()}
            </h1>

            <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
              <Calendar className="w-3.5 h-3.5 text-brand-500" />
              <span>Profil créé le {createdAtFormatted}</span>
            </div>

            <div className="space-y-3">
              <h3 className="text-sm font-black text-slate-900">Lieux du cours</h3>
              <div className="inline-flex items-center gap-2 bg-white/90 backdrop-blur-md border border-slate-200/80 px-4 py-2.5 rounded-2xl text-xs font-semibold text-slate-700 shadow-xs">
                <MapPin className="w-4 h-4 text-brand-500" />
                Chez {fullName.toLowerCase()} : {city.toLowerCase()}
              </div>
            </div>

            <div className="inline-flex items-center gap-3 bg-white/90 backdrop-blur-md border border-slate-200/80 px-5 py-3 rounded-2xl shadow-sm">
              <span className="text-xs font-bold text-slate-400">Tarif horaire :</span>
              <span className="text-lg font-black text-slate-900">{price} DH</span>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="w-full max-w-sm h-[320px] rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-white">
              {photo ? (
                <img src={photo} alt={fullName} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full bg-gradient-to-tr from-orange-500 to-brand-500 flex items-center justify-center text-white font-black text-4xl">
                  {getInitials(fullName)}
                </div>
              )}
            </div>
          </div>

        </div>
      </div>

      {/* RESTE DU CONTENU */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 relative">
        
        <div className="lg:col-span-7 space-y-8">
          
          <div className="space-y-3">
            <h3 className="text-sm font-black text-slate-900">À propos du cours</h3>
            <div className="flex flex-wrap gap-2">
              <span className="bg-white border border-slate-200 px-3 py-1 rounded-full text-xs font-medium text-slate-600">
                {level}
              </span>
              <span className="bg-white border border-slate-200 px-3 py-1 rounded-full text-xs font-medium text-slate-600">
                {subjectDisplay}
              </span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed pt-2">
              Concernant mes cours, je vise tous les niveaux. Mon but est de donner une meilleure formation aux élèves tout en travaillant sur leur réflexe artistique ou académique.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-black text-slate-900">Créneaux de disponibilité</h3>
            {availabilities.length === 0 ? (
              <p className="text-xs text-slate-400 italic">Aucune disponibilité renseignée pour le moment.</p>
            ) : (
              <div className="flex flex-wrap gap-2.5">
                {availabilities.map((slot, index) => (
                  <div 
                    key={index}
                    className="bg-white border border-slate-200 text-slate-800 px-4 py-2.5 rounded-xl text-xs font-bold shadow-2xs flex items-center gap-2 hover:border-brand-500 transition cursor-default"
                  >
                    <Clock className="w-3.5 h-3.5 text-brand-500" />
                    {formatSlot(slot)}
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>

        <div className="lg:col-span-5 relative">
          <div className="bg-white/95 backdrop-blur-xl border border-slate-200/90 rounded-3xl p-6 shadow-2xl sticky top-24 space-y-6 z-20">
            
            <div className="flex justify-end gap-2 text-slate-400">
              <button className="p-2 hover:bg-slate-50 rounded-full transition cursor-pointer">
                <Heart className="w-4 h-4" />
              </button>
              <button className="p-2 hover:bg-slate-50 rounded-full transition cursor-pointer">
                <Share2 className="w-4 h-4" />
              </button>
            </div>

            <div className="flex flex-col items-center text-center space-y-2">
              <h2 className="text-xl font-black text-slate-900 capitalize">{fullName.toLowerCase()}</h2>
              <div className="flex items-center justify-center gap-1 text-xs font-bold text-amber-500">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <span>5</span>
                <span className="text-slate-400 font-normal">(1 avis)</span>
              </div>
            </div>

            <div className="space-y-2 pt-2">
              <h3 className="text-xs font-black text-slate-900">À propos de {fullName.toLowerCase()}</h3>
              {!bio ? (
                <div className="bg-amber-50/95 backdrop-blur-md border border-amber-200/90 rounded-2xl p-3 flex gap-2.5 text-amber-900 shadow-xs">
                  <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <div className="space-y-0.5 text-[11px]">
                    <p className="font-bold">Ajoutez votre biographie !</p>
                    <p className="text-amber-700 leading-relaxed">
                      Aucune description détaillée n'a encore été renseignée.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-3 text-[11px] text-slate-700 leading-relaxed">
                  {bio}
                </div>
              )}
            </div>

            <div className="divide-y divide-slate-100 text-xs font-medium text-slate-600">
              <div className="py-2.5 flex items-center justify-between">
                <span className="text-slate-400">Tarif</span>
                <span className="text-base font-black text-slate-900">{price} DH</span>
              </div>
              <div className="py-2.5 flex items-center justify-between">
                <span className="text-slate-400">Total des étoiles</span>
                <span className="font-bold text-amber-500 flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 fill-amber-400" /> {totalEtoiles}
                </span>
              </div>
              <div className="py-2.5 flex items-center justify-between">
                <span className="text-slate-400">Âge</span>
                <span className="font-bold text-slate-800">{age}</span>
              </div>
              <div className="py-2.5 flex items-center justify-between">
                <span className="text-slate-400">Statut</span>
                <span className="font-bold text-slate-800">{statut}</span>
              </div>
              <div className="py-2.5 flex items-center justify-between">
                <span className="text-slate-400">Type de cours</span>
                <span className="font-bold text-slate-800">{typeCours}</span>
              </div>
              <div className="py-2.5 flex items-center justify-between">
                <span className="text-slate-400">Expérience</span>
                <span className="font-bold text-slate-800">{experience}</span>
              </div>
              <div className="py-2.5 flex items-center justify-between">
                <span className="text-slate-400">Niveau enseigné</span>
                <span className="font-bold text-slate-800">{niveauEnseigne}</span>
              </div>
              <div className="py-2.5 flex items-center justify-between">
                <span className="text-slate-400">Dernier diplôme</span>
                <span className="font-bold text-slate-800">{dernierDiplome}</span>
              </div>
              <div className="py-2.5 flex items-center justify-between">
                <span className="text-slate-400">Profession</span>
                <span className="font-bold text-slate-800">{profession}</span>
              </div>
            </div>

            {/* BOUTON CONTACTER MODIFIÉ EN LINK */}
            <Link 
              href={`/professeurs/${id}/contacter`}
              className="block w-full text-center bg-brand-600 hover:bg-brand-700 text-white font-extrabold py-3.5 rounded-2xl text-sm transition shadow-lg shadow-brand-500/25 active:scale-95 cursor-pointer"
            >
              Contacter
            </Link>

            <div className="border border-slate-200/80 rounded-2xl p-4 text-center space-y-2 bg-slate-50/50">
              <p className="text-[11px] font-bold text-slate-600">Donner votre avis sur {fullName.toLowerCase()}</p>
              <div className="flex justify-center gap-1 text-slate-300">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="w-5 h-5 hover:text-amber-400 hover:fill-amber-400 cursor-pointer transition" />
                ))}
              </div>
            </div>

          </div>
        </div>

      </div>

      <Footer 
        onNavigateHome={() => {}} 
        onOpenHelp={() => setIsHelpOpen(true)} 
      />

      <HelpModal 
        isOpen={isHelpOpen} 
        onClose={() => setIsHelpOpen(false)} 
        helpSection={helpSection} 
        setHelpSection={setHelpSection} 
      />

    </main>
  );
}

```

### app\set-password\page.tsx
Last modified: 2026-11-07T12:44:22.143Z
Size: 5.57 KB

```typescript
'use client';

import { useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

const supabase = createClient(supabaseUrl, supabaseAnonKey);

export default function SetPasswordPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  
  const initialEmail = searchParams.get('email') || '';
  const [email, setEmail] = useState(initialEmail);

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (initialEmail) {
      setEmail(initialEmail);
    }
  }, [initialEmail]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const targetEmail = email.trim();

    if (!targetEmail) {
      setError('Veuillez entrer une adresse e-mail.');
      setLoading(false);
      return;
    }

    if (password !== confirmPassword) {
      setError('Les mots de passe ne correspondent pas.');
      setLoading(false);
      return;
    }

    if (!supabaseUrl || !supabaseAnonKey) {
      setError("Configuration Supabase manquante dans le fichier .env.local.");
      setLoading(false);
      return;
    }

    try {
      console.log("Mise à jour du mot de passe pour:", targetEmail);

      // 1. Mettre à jour le mot de passe et récupérer les données (dont is_admin et id)
      const { data, error: dbError } = await supabase
        .from('professors')
        .update({ password: password })
        .ilike('email', targetEmail)
        .select()
        .single();

      if (dbError) {
        console.error("Erreur Supabase:", dbError);
        throw dbError;
      }

      // 2. Enregistrement de la session dans le localStorage
      localStorage.setItem('user_email', targetEmail);

      // 3. Vérification robuste du rôle admin pour rediriger vers /admin ou /prof/dashboard
      const isAdmin = data && (
        data.is_admin === true || 
        String(data.is_admin).toLowerCase() === 'true'
      );

      if (isAdmin) {
        localStorage.setItem('is_admin', 'true');
        localStorage.removeItem('professor_id');
        router.replace('/admin');
      } else {
        localStorage.setItem('professor_id', data.id);
        localStorage.removeItem('is_admin');
        router.replace('/prof/dashboard');
      }

    } catch (err: any) {
      setError(err.message || 'Une erreur est survenue lors de la mise à jour.');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-lg">
        <h2 className="text-2xl font-bold text-center text-gray-900 mb-2">
          Créez votre mot de passe
        </h2>
        <p className="text-sm text-gray-600 text-center mb-6">
          Définissez votre mot de passe pour accéder à votre espace sur ProfMaroc.
        </p>

        {error && (
          <div className="mb-4 p-3 bg-red-100 text-red-700 text-sm rounded-lg">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Votre e-mail</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="professeur@gmail.com"
              className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-lg shadow-sm focus:ring-orange-500 focus:border-orange-500 text-gray-900"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Nouveau mot de passe</label>
            <input
              type="password"
              required
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-orange-500 focus:border-orange-500 text-gray-900"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Confirmer le mot de passe</label>
            <input
              type="password"
              required
              placeholder="••••••••"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-orange-500 focus:border-orange-500 text-gray-900"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 px-4 border border-transparent rounded-lg shadow-sm text-white bg-orange-600 hover:bg-orange-700 font-medium focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 disabled:opacity-50 transition-colors mt-2 cursor-pointer"
          >
            {loading ? 'Traitement en cours...' : 'Activer mon compte'}
          </button>
        </form>
      </div>
    </div>
  );
}
```

### app\site.webmanifest
Last modified: 2026-11-07T12:44:22.143Z
Size: 0.26 KB

```
{"name":"","short_name":"","icons":[{"src":"/android-chrome-192x192.png","sizes":"192x192","type":"image/png"},{"src":"/android-chrome-512x512.png","sizes":"512x512","type":"image/png"}],"theme_color":"#ffffff","background_color":"#ffffff","display":"standalone"}
```

### app\subjects\page.tsx
Last modified: 2026-11-12T19:44:50.199Z
Size: 9.06 KB

```typescript
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import HelpModal from '../components/HelpModal';
import { detailedSubjects } from '../data/subjectsData';
import { Professor } from '@/types/professor';
import { 
  Sparkles, 
  ChevronLeft, 
  ArrowUpRight, 
  Search 
} from 'lucide-react';

const SUPABASE_URL = 'https://ydrswexzawreqrnuqwkh.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_tiN8U5jsxtqe-F10_98DTw_jdcEf-IX';

export default function SubjectsPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isHelpOpen, setIsHelpOpen] = useState(false);
  const [helpSection, setHelpSection] = useState<'recherche' | 'acceptee' | 'refusee' | 'avis' | 'inscription' | 'compte'>('acceptee');
  
  const [professors, setProfessors] = useState<Professor[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterQuery, setFilterQuery] = useState('');

  // Chargement des professeurs depuis Supabase pour afficher le nombre réel par matière
  useEffect(() => {
    async function fetchProfessors() {
      setLoading(true);
      try {
        const response = await fetch(`${SUPABASE_URL}/rest/v1/professors?select=*`, {
          headers: {
            'apikey': SUPABASE_ANON_KEY,
            'Authorization': `Bearer ${SUPABASE_ANON_KEY}`
          }
        });
        
        if (response.ok) {
          const data = await response.json();
          setProfessors(data);
        }
      } catch (error) {
        console.error('Erreur chargement professeurs :', error);
      } finally {
        setLoading(false);
      }
    }

    fetchProfessors();
  }, []);

  const getProfCountBySubject = (subjectName: string) => {
    if (!professors || professors.length === 0) return 0;

    const query = subjectName.toLowerCase();
    
    return professors.filter((prof) => {
      if (!prof.subject) return false;
      const profSubject = prof.subject.toLowerCase();

      if (query.includes('math')) return profSubject.includes('math');
      if (query.includes('physique')) return profSubject.includes('physique') || profSubject.includes('chimie');
      if (query.includes('svt')) return profSubject.includes('svt') || profSubject.includes('vie');
      if (query.includes('francais') || query.includes('français')) return profSubject.includes('francais') || profSubject.includes('français');
      if (query.includes('anglais')) return profSubject.includes('anglais') || profSubject.includes('english');
      if (query.includes('arabe')) return profSubject.includes('arabe');
      if (query.includes('soutien')) return profSubject.includes('soutien') || profSubject.includes('primaire');

      return profSubject.includes(query);
    }).length;
  };

  const filteredSubjects = detailedSubjects.filter((subject) =>
    subject.name.toLowerCase().includes(filterQuery.toLowerCase()) ||
    subject.category.toLowerCase().includes(filterQuery.toLowerCase()) ||
    subject.description.toLowerCase().includes(filterQuery.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-canvas text-gray-900 font-sans flex flex-col justify-between selection:bg-brand-600 selection:text-white">
      {/* NAVBAR */}
      <Navbar 
        isLoggedIn={false}
        currentPage="subjects"
        isMenuOpen={isMenuOpen}
        setIsMenuOpen={setIsMenuOpen}
        onOpenHelp={() => setIsHelpOpen(true)}
      />

      {/* CONTENU PRINCIPAL */}
      <section className="flex-1 max-w-5xl w-full mx-auto px-6 py-10 md:py-16 animate-in fade-in duration-300">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-red-50 border border-red-100 px-4 py-1.5 rounded-full mb-4 text-xs font-bold text-brand-600 shadow-sm">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Programme National & International</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-gray-900 tracking-tight mb-4">
            Toutes nos matières d'enseignement
          </h1>

          <p className="text-base text-gray-600 font-medium max-w-xl mx-auto mb-8">
            Choisissez votre matière pour découvrir les meilleurs professeurs particuliers certifiés près de chez vous ou en ligne.
          </p>

          {/* Barre de recherche locale pour filtrer rapidement les matières */}
          <div className="max-w-md mx-auto relative flex items-center mb-8">
            <Search className="w-4 h-4 text-gray-400 absolute left-4" />
            <input 
              type="text"
              value={filterQuery}
              onChange={(e) => setFilterQuery(e.target.value)}
              placeholder="Filtrer une matière (ex: Mathématiques, Physique...)"
              className="w-full bg-white border border-gray-200 focus:border-brand-600 rounded-xl pl-11 pr-4 py-3 text-sm text-gray-800 placeholder-gray-400 focus:outline-none shadow-sm transition"
            />
          </div>
        </div>

        {/* LISTE DES MATIÈRES */}
        <div className="space-y-4">
          {filteredSubjects.length > 0 ? (
            filteredSubjects.map((item) => {
              const IconComponent = item.icon;
              const count = getProfCountBySubject(item.name);

              return (
                <Link 
                  key={item.id}
                  href="/"
                  className="group bg-white rounded-2xl p-6 border border-gray-200/80 hover:border-brand-600/40 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 cursor-pointer block"
                >
                  <div className="flex items-start gap-5 flex-1">
                    <div className={`w-14 h-14 rounded-2xl ${item.iconBg} text-white flex items-center justify-center shrink-0 shadow-md group-hover:scale-105 transition-transform`}>
                      <IconComponent className="w-7 h-7 stroke-[1.8]" />
                    </div>

                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="text-xl font-extrabold text-gray-900 group-hover:text-brand-600 transition">
                          {item.name}
                        </h2>
                        <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${item.badgeColor}`}>
                          {item.category}
                        </span>
                      </div>

                      <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
                        {item.description}
                      </p>

                      <div className="flex flex-wrap items-center gap-1.5 pt-1">
                        {item.levels.map((lvl) => (
                          <span key={lvl} className="text-[10px] font-semibold bg-gray-100 text-gray-600 px-2 py-0.5 rounded-md">
                            {lvl}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto pt-4 sm:pt-0 border-t sm:border-t-0 border-gray-100 shrink-0 gap-2">
                    <span className="text-xs font-bold text-gray-500 bg-gray-100 px-2.5 py-1 rounded-lg">
                      {loading ? 'Chargement...' : `${count} prof${count > 1 ? 's' : ''} disponible${count > 1 ? 's' : ''}`}
                    </span>
                    <div className="flex items-center gap-1 text-xs font-extrabold text-brand-600 group-hover:translate-x-1 transition-transform">
                      <span>Voir les profs</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>
                </Link>
              );
            })
          ) : (
            <div className="text-center py-12 bg-white rounded-2xl border border-gray-200/80">
              <p className="text-gray-500 text-sm font-medium">Aucune matière ne correspond à votre recherche.</p>
            </div>
          )}
        </div>

        {/* BOUTON RETOUR */}
        <div className="mt-12 text-center">
          <Link 
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gray-900 hover:bg-black text-white font-bold rounded-xl text-sm transition shadow-md"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Retour à l'accueil</span>
          </Link>
        </div>
      </section>

      {/* FOOTER & MODALE D'AIDE */}
      <Footer 
        onNavigateHome={() => {}} 
        onOpenHelp={() => setIsHelpOpen(true)} 
      />

      <HelpModal 
        isOpen={isHelpOpen} 
        onClose={() => setIsHelpOpen(false)} 
        helpSection={helpSection} 
        setHelpSection={setHelpSection} 
      />
    </main>
  );
}

```

### CLAUDE.md
Last modified: 2026-11-07T12:44:21.902Z
Size: 0.01 KB

```markdown
@AGENTS.md

```

### eslint.config.mjs
Last modified: 2026-11-07T12:44:22.148Z
Size: 0.47 KB

```
import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;

```

### hooks\useStudentTracker.ts
Last modified: 2026-11-14T18:08:34.881Z
Size: 1.13 KB

```typescript
'use client';

import { useState, useCallback, useRef } from 'react';

export interface BehaviorMetrics {
  interactions: string[];
  timeSpentSeconds: number;
}

export function useStudentTracker() {
  const startTimeRef = useRef<number>(Date.now());
  const [interactions, setInteractions] = useState<string[]>([]);

  const trackInteraction = useCallback((action: string) => {
    setInteractions((prev) => (prev.includes(action) ? prev : [...prev, action]));
  }, []);

  const calculateFinalScore = useCallback(() => {
    const timeSpentSeconds = Math.floor((Date.now() - startTimeRef.current) / 1000);
    // Base score of 50 + 15 per meaningful click + up to 20 points for reading time
    const interactionPoints = interactions.length * 15;
    const timePoints = Math.min(20, Math.floor(timeSpentSeconds / 3));
    return Math.min(100, 50 + interactionPoints + timePoints);
  }, [interactions]);

  const metrics: BehaviorMetrics = {
    interactions,
    timeSpentSeconds: Math.floor((Date.now() - startTimeRef.current) / 1000),
  };

  return {
    metrics,
    trackInteraction,
    calculateFinalScore,
  };
}
```

### lib\siteconfig.ts
Last modified: 2026-11-09T19:40:57.815Z
Size: 0.33 KB

```typescript
// Toutes les routes du site au même endroit : si un lien est faux, corrige-le ici.
export const ROUTES = {
  home: '/',
  becomeTeacher: '/donner-cours',
  login: '/connexion',
  about: '/about',
  contact: '/contact',
  terms: '/conditions',
  privacy: '/confidentialite',
  professor: (id: string) => `/professeurs/${id}`,
};
```

### lib\supabase.ts
Last modified: 2026-11-12T19:22:59.626Z
Size: 0.47 KB

```typescript
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn("⚠️ Variables d'environnement Supabase manquantes dans .env.local");
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
  },
});
```

### next-env.d.ts
Last modified: 2026-11-14T18:45:40.368Z
Size: 0.29 KB

```typescript
/// <reference types="next" />
/// <reference types="next/image-types/global" />
import "./.next/types/routes.d.ts";
import "./.next/types/root-params.d.ts";

// NOTE: This file should not be edited
// see https://nextjs.org/docs/app/api-reference/config/typescript for more information.

```

### next.config.ts
Last modified: 2026-11-14T19:18:13.954Z
Size: 0.15 KB

```typescript
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
```

### open-next.config.ts
Last modified: 2026-11-14T19:09:34.400Z
Size: 0.11 KB

```typescript
import { defineCloudflareConfig } from "@opennextjs/cloudflare";

export default defineCloudflareConfig();
```

### package.json
Last modified: 2026-11-14T19:13:35.176Z
Size: 1.50 KB

```json
{
  "name": "moroccan-tutors",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint",
    "preview": "opennextjs-cloudflare build && opennextjs-cloudflare preview",
    "deploy": "opennextjs-cloudflare build && opennextjs-cloudflare deploy"
  },
  "dependencies": {
    "@radix-ui/react-dialog": "^1.1.23",
    "@radix-ui/react-select": "^2.3.7",
    "@supabase/auth-helpers-nextjs": "^0.15.0",
    "@supabase/ssr": "^0.12.7",
    "@supabase/supabase-js": "^2.112.3",
    "@tremor/react": "^3.18.7",
    "@types/leaflet": "^1.9.22",
    "@types/three": "^0.186.0",
    "framer-motion": "^14.0.0",
    "gsap": "^3.15.0",
    "leaflet": "^1.9.4",
    "lottie-react": "^3.1.2",
    "lottie-web": "^5.13.0",
    "lucide-react": "^1.31.0",
    "next": "16.3.1",
    "react": "19.2.8",
    "react-dom": "19.2.8",
    "react-google-recaptcha": "^3.1.0",
    "react-leaflet": "^5.0.0",
    "recharts": "^3.10.1",
    "resend": "^6.24.0",
    "three": "^0.186.1"
  },
  "devDependencies": {
    "@opennextjs/cloudflare": "^1.20.17",
    "@tailwindcss/postcss": "^4",
    "@types/node": "^20",
    "@types/react": "^19",
    "@types/react-dom": "^19",
    "@types/react-google-recaptcha": "^2.1.9",
    "autoprefixer": "^10.5.4",
    "eslint": "^9",
    "eslint-config-next": "16.3.1",
    "postcss": "^8.5.26",
    "tailwindcss": "^4.3.3",
    "typescript": "^5",
    "wrangler": "^4.162.0"
  }
}

```

### postcss.config.mjs
Last modified: 2026-11-07T12:44:22.163Z
Size: 0.10 KB

```
const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};

export default config;

```

### public\file.svg
Last modified: 2026-11-07T12:44:22.174Z
Size: 0.38 KB

```
<svg fill="none" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg"><path d="M14.5 13.5V5.41a1 1 0 0 0-.3-.7L9.8.29A1 1 0 0 0 9.08 0H1.5v13.5A2.5 2.5 0 0 0 4 16h8a2.5 2.5 0 0 0 2.5-2.5m-1.5 0v-7H8v-5H3v12a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1M9.5 5V2.12L12.38 5zM5.13 5h-.62v1.25h2.12V5zm-.62 3h7.12v1.25H4.5zm.62 3h-.62v1.25h7.12V11z" clip-rule="evenodd" fill="#666" fill-rule="evenodd"/></svg>
```

### public\globe.svg
Last modified: 2026-11-07T12:44:22.174Z
Size: 1.01 KB

```
<svg fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><g clip-path="url(#a)"><path fill-rule="evenodd" clip-rule="evenodd" d="M10.27 14.1a6.5 6.5 0 0 0 3.67-3.45q-1.24.21-2.7.34-.31 1.83-.97 3.1M8 16A8 8 0 1 0 8 0a8 8 0 0 0 0 16m.48-1.52a7 7 0 0 1-.96 0H7.5a4 4 0 0 1-.84-1.32q-.38-.89-.63-2.08a40 40 0 0 0 3.92 0q-.25 1.2-.63 2.08a4 4 0 0 1-.84 1.31zm2.94-4.76q1.66-.15 2.95-.43a7 7 0 0 0 0-2.58q-1.3-.27-2.95-.43a18 18 0 0 1 0 3.44m-1.27-3.54a17 17 0 0 1 0 3.64 39 39 0 0 1-4.3 0 17 17 0 0 1 0-3.64 39 39 0 0 1 4.3 0m1.1-1.17q1.45.13 2.69.34a6.5 6.5 0 0 0-3.67-3.44q.65 1.26.98 3.1M8.48 1.5l.01.02q.41.37.84 1.31.38.89.63 2.08a40 40 0 0 0-3.92 0q.25-1.2.63-2.08a4 4 0 0 1 .85-1.32 7 7 0 0 1 .96 0m-2.75.4a6.5 6.5 0 0 0-3.67 3.44 29 29 0 0 1 2.7-.34q.31-1.83.97-3.1M4.58 6.28q-1.66.16-2.95.43a7 7 0 0 0 0 2.58q1.3.27 2.95.43a18 18 0 0 1 0-3.44m.17 4.71q-1.45-.12-2.69-.34a6.5 6.5 0 0 0 3.67 3.44q-.65-1.27-.98-3.1" fill="#666"/></g><defs><clipPath id="a"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></svg>
```

### public\next.svg
Last modified: 2026-11-07T12:44:22.174Z
Size: 1.34 KB

```
<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 394 80"><path fill="#000" d="M262 0h68.5v12.7h-27.2v66.6h-13.6V12.7H262V0ZM149 0v12.7H94v20.4h44.3v12.6H94v21h55v12.6H80.5V0h68.7zm34.3 0h-17.8l63.8 79.4h17.9l-32-39.7 32-39.6h-17.9l-23 28.6-23-28.6zm18.3 56.7-9-11-27.1 33.7h17.8l18.3-22.7z"/><path fill="#000" d="M81 79.3 17 0H0v79.3h13.6V17l50.2 62.3H81Zm252.6-.4c-1 0-1.8-.4-2.5-1s-1.1-1.6-1.1-2.6.3-1.8 1-2.5 1.6-1 2.6-1 1.8.3 2.5 1a3.4 3.4 0 0 1 .6 4.3 3.7 3.7 0 0 1-3 1.8zm23.2-33.5h6v23.3c0 2.1-.4 4-1.3 5.5a9.1 9.1 0 0 1-3.8 3.5c-1.6.8-3.5 1.3-5.7 1.3-2 0-3.7-.4-5.3-1s-2.8-1.8-3.7-3.2c-.9-1.3-1.4-3-1.4-5h6c.1.8.3 1.6.7 2.2s1 1.2 1.6 1.5c.7.4 1.5.5 2.4.5 1 0 1.8-.2 2.4-.6a4 4 0 0 0 1.6-1.8c.3-.8.5-1.8.5-3V45.5zm30.9 9.1a4.4 4.4 0 0 0-2-3.3 7.5 7.5 0 0 0-4.3-1.1c-1.3 0-2.4.2-3.3.5-.9.4-1.6 1-2 1.6a3.5 3.5 0 0 0-.3 4c.3.5.7.9 1.3 1.2l1.8 1 2 .5 3.2.8c1.3.3 2.5.7 3.7 1.2a13 13 0 0 1 3.2 1.8 8.1 8.1 0 0 1 3 6.5c0 2-.5 3.7-1.5 5.1a10 10 0 0 1-4.4 3.5c-1.8.8-4.1 1.2-6.8 1.2-2.6 0-4.9-.4-6.8-1.2-2-.8-3.4-2-4.5-3.5a10 10 0 0 1-1.7-5.6h6a5 5 0 0 0 3.5 4.6c1 .4 2.2.6 3.4.6 1.3 0 2.5-.2 3.5-.6 1-.4 1.8-1 2.4-1.7a4 4 0 0 0 .8-2.4c0-.9-.2-1.6-.7-2.2a11 11 0 0 0-2.1-1.4l-3.2-1-3.8-1c-2.8-.7-5-1.7-6.6-3.2a7.2 7.2 0 0 1-2.4-5.7 8 8 0 0 1 1.7-5 10 10 0 0 1 4.3-3.5c2-.8 4-1.2 6.4-1.2 2.3 0 4.4.4 6.2 1.2 1.8.8 3.2 2 4.3 3.4 1 1.4 1.5 3 1.5 5h-5.8z"/></svg>
```

### public\vercel.svg
Last modified: 2026-11-07T12:44:22.174Z
Size: 0.13 KB

```
<svg fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1155 1000"><path d="m577.3 0 577.4 1000H0z" fill="#fff"/></svg>
```

### public\window.svg
Last modified: 2026-11-07T12:44:22.174Z
Size: 0.38 KB

```
<svg fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><path fill-rule="evenodd" clip-rule="evenodd" d="M1.5 2.5h13v10a1 1 0 0 1-1 1h-11a1 1 0 0 1-1-1zM0 1h16v11.5a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 0 12.5zm3.75 4.5a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5M7 4.75a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0m1.75.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5" fill="#666"/></svg>
```

### README.md
Last modified: 2026-11-07T12:44:21.929Z
Size: 1.45 KB

```markdown
This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

```

### tsconfig.json
Last modified: 2026-11-07T12:44:22.174Z
Size: 0.68 KB

```json
{
  "compilerOptions": {
    "target": "ES2017",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "react-jsx",
    "incremental": true,
    "plugins": [
      {
        "name": "next"
      }
    ],
    "paths": {
      "@/*": ["./*"]
    }
  },
  "include": [
    "next-env.d.ts",
    "**/*.ts",
    "**/*.tsx",
    ".next/types/**/*.ts",
    ".next/dev/types/**/*.ts",
    "**/*.mts"
  ],
  "exclude": ["node_modules"]
}

```

### types\professor.ts
Last modified: 2026-11-07T12:44:22.148Z
Size: 0.36 KB

```typescript
export interface Professor {
  id: string;
  name: string;
  email: string;
  phone: string;
  level: string;
  subject: string;
  city: string;
  price: number;
  bio: string;
  avatar_url: string | null;
  rating: number;
  total_reviews: number;
  is_approved: boolean;
  created_at: string;
  offers_free_trial?: boolean;
  is_online?: boolean;
}
```

### wrangler.jsonc
Last modified: 2026-11-14T19:10:29.003Z
Size: 0.28 KB

```
{
  "$schema": "node_modules/wrangler/config-schema.json",
  "main": ".open-next/worker.js",
  "name": "prof-maroc",
  "compatibility_date": "2026-01-01",
  "compatibility_flags": ["nodejs_compat"],
  "assets": {
    "directory": ".open-next/assets",
    "binding": "ASSETS"
  }
}
```
