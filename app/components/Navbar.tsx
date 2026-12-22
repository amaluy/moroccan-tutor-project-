'use client';

import { useEffect, useMemo, useState } from 'react';
import { usePathname } from 'next/navigation';
import { createPortal } from 'react-dom';
import Logo from '@/app/components/Logo';
import Link from 'next/link';
import {
  MapPin, BookOpen, ChevronDown,
  HelpCircle, Menu, X, Home, Info, ArrowRight, LogOut,
  Search
} from 'lucide-react';

interface MoroccoCity {
  name: string;
  nameMa: string;
  region: string;
  popular?: boolean;
  isOnline?: boolean;
}

const MOROCCO_CITIES: MoroccoCity[] = [
  { name: 'En ligne', nameMa: 'عن بُعد', region: 'À distance', popular: true, isOnline: true },
  { name: 'Casablanca', nameMa: 'الدار البيضاء', region: 'Casablanca-Settat', popular: true },
  { name: 'Rabat', nameMa: 'الرباط', region: 'Rabat-Salé-Kénitra', popular: true },
  { name: 'Marrakech', nameMa: 'مراكش', region: 'Marrakech-Safi', popular: true },
  { name: 'Tanger', nameMa: 'طنجة', region: 'Tanger-Tétouan-Al Hoceïma', popular: true },
  { name: 'Fès', nameMa: 'فاس', region: 'Fès-Meknès', popular: true },
  { name: 'Agadir', nameMa: 'أكادير', region: 'Souss-Massa', popular: true },
  { name: 'Salé', nameMa: 'سلا', region: 'Rabat-Salé-Kénitra' },
  { name: 'Kénitra', nameMa: 'القنيطرة', region: 'Rabat-Salé-Kénitra' },
  { name: 'Témara', nameMa: 'تمارة', region: 'Rabat-Salé-Kénitra' },
  { name: 'Khémisset', nameMa: 'الخميسات', region: 'Rabat-Salé-Kénitra' },
  { name: 'Sidi Kacem', nameMa: 'سيدي قاسم', region: 'Rabat-Salé-Kénitra' },
  { name: 'Sidi Slimane', nameMa: 'سيدي سليمان', region: 'Rabat-Salé-Kénitra' },
  { name: 'Mohammedia', nameMa: 'المحمدية', region: 'Casablanca-Settat' },
  { name: 'El Jadida', nameMa: 'الجديدة', region: 'Casablanca-Settat' },
  { name: 'Settat', nameMa: 'سطات', region: 'Casablanca-Settat' },
  { name: 'Berrechid', nameMa: 'برشيد', region: 'Casablanca-Settat' },
  { name: 'Benslimane', nameMa: 'بنسليمان', region: 'Casablanca-Settat' },
  { name: 'Azemmour', nameMa: 'أزمور', region: 'Casablanca-Settat' },
  { name: 'Sidi Bennour', nameMa: 'سيدي بنور', region: 'Casablanca-Settat' },
  { name: 'Médiouna', nameMa: 'مديونة', region: 'Casablanca-Settat' },
  { name: 'Nouaceur', nameMa: 'النواصر', region: 'Casablanca-Settat' },
  { name: 'Safî', nameMa: 'آسفي', region: 'Marrakech-Safi' },
  { name: 'El Kelâa des Sraghna', nameMa: 'قلعة السراغنة', region: 'Marrakech-Safi' },
  { name: 'Essaouira', nameMa: 'الصويرة', region: 'Marrakech-Safi' },
  { name: 'Youssoufia', nameMa: 'اليوسفية', region: 'Marrakech-Safi' },
  { name: 'Ben Guerir', nameMa: 'ابن جرير', region: 'Marrakech-Safi' },
  { name: 'Tétouan', nameMa: 'تطوان', region: 'Tanger-Tétouan-Al Hoceïma' },
  { name: 'Larache', nameMa: 'العرائش', region: 'Tanger-Tétouan-Al Hoceïma' },
  { name: 'Ksar El Kébir', nameMa: 'القصر الكبير', region: 'Tanger-Tétouan-Al Hoceïma' },
  { name: 'Al Hoceïma', nameMa: 'الحسيمة', region: 'Tanger-Tétouan-Al Hoceïma' },
  { name: 'Fnideq', nameMa: 'الفنيدق', region: 'Tanger-Tétouan-Al Hoceïma' },
  { name: "M'diq", nameMa: 'المضيق', region: 'Tanger-Tétouan-Al Hoceïma' },
  { name: 'Chefchaouen', nameMa: 'شفشاون', region: 'Tanger-Tétouan-Al Hoceïma' },
  { name: 'Meknès', nameMa: 'مكناس', region: 'Fès-Meknès' },
  { name: 'Taza', nameMa: 'تازة', region: 'Fès-Meknès' },
  { name: 'Sefrou', nameMa: 'صفرو', region: 'Fès-Meknès' },
  { name: 'Ifrane', nameMa: 'إفران', region: 'Fès-Meknès' },
  { name: 'Azrou', nameMa: 'أزرو', region: 'Fès-Meknès' },
  { name: 'Errachidia', nameMa: 'الرشيدية', region: 'Drâa-Tafilalet' },
  { name: 'Ouarzazate', nameMa: 'ورزازات', region: 'Drâa-Tafilalet' },
  { name: 'Midelt', nameMa: 'ميدلت', region: 'Drâa-Tafilalet' },
  { name: 'Tinghir', nameMa: 'تنغير', region: 'Drâa-Tafilalet' },
  { name: 'Zagora', nameMa: 'زاكورة', region: 'Drâa-Tafilalet' },
  { name: 'Oujda', nameMa: 'وجدة', region: 'Oriental' },
  { name: 'Nador', nameMa: 'الناظور', region: 'Oriental' },
  { name: 'Berkane', nameMa: 'بركان', region: 'Oriental' },
  { name: 'Taourirt', nameMa: 'تاوريرت', region: 'Oriental' },
  { name: 'Jerada', nameMa: 'جرادة', region: 'Oriental' },
  { name: 'Inezgane', nameMa: 'إنزكان', region: 'Souss-Massa' },
  { name: 'Aït Melloul', nameMa: 'آيت ملول', region: 'Souss-Massa' },
  { name: 'Tiznit', nameMa: 'تيزنيت', region: 'Souss-Massa' },
  { name: 'Taroudant', nameMa: 'تارودانت', region: 'Souss-Massa' },
  { name: 'Béni Mellal', nameMa: 'بني ملال', region: 'Béni Mellal-Khénifra' },
  { name: 'Khénifra', nameMa: 'خنيفرة', region: 'Béni Mellal-Khénifra' },
  { name: 'Khouribga', nameMa: 'خريبكة', region: 'Béni Mellal-Khénifra' },
  { name: 'Fquih Ben Salah', nameMa: 'الفقيه بن صالح', region: 'Béni Mellal-Khénifra' },
  { name: 'Azilal', nameMa: 'أزيلال', region: 'Béni Mellal-Khénifra' },
  { name: 'Guelmim', nameMa: 'كلميم', region: 'Guelmim-Oued Noun' },
  { name: 'Tan-Tan', nameMa: 'طانطان', region: 'Guelmim-Oued Noun' },
  { name: 'Sidi Ifni', nameMa: 'سيدي إفني', region: 'Guelmim-Oued Noun' },
  { name: 'Laâyoune', nameMa: 'العيون', region: 'Laâyoune-Sakia El Hamra' },
  { name: 'Es-Semara', nameMa: 'السمارة', region: 'Laâyoune-Sakia El Hamra' },
  { name: 'Boujdour', nameMa: 'بوجدور', region: 'Laâyoune-Sakia El Hamra' },
  { name: 'Dakhla', nameMa: 'الداخلة', region: 'Dakhla-Oued Ed-Dahab' },
];

const MATIERES = [
  "Maths", "Physique", "Chimie", "SVT / Biologie", "Français",
  "Anglais", "Arabe", "Économie", "Informatique", "Aide aux devoirs"
];

interface CitiesSectionProps {
  cities: MoroccoCity[];
  selectedCity: string;
  lang: 'en' | 'ma';
  onPick: (name: string) => void; // '' = retirer le filtre
}

const cleanText = (s: string) =>
  s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();

function CitiesSection({ cities, selectedCity, lang, onPick }: CitiesSectionProps) {
  const [query, setQuery] = useState('');
  const [region, setRegion] = useState('ALL');
  const ar = lang === 'ma';
  const q = cleanText(query);

  const local = cities.filter((c) => !c.isOnline);
  const regions = Array.from(new Set(local.map((c) => c.region)));
  const popular = local.filter((c) => c.popular);
  const matches = local.filter((c) => [c.name, c.nameMa, c.region].some((v) => cleanText(v).includes(q)));
  const name = (c: MoroccoCity) => (ar ? c.nameMa : c.name);

  return (
    <section id="villes" className="scroll-mt-20 bg-white px-4 py-20">
      <div className="mx-auto flex max-w-6xl flex-col gap-8">
        <div className="flex w-full items-center gap-3 rounded-full bg-orange-50 px-4 py-3 focus-within:ring-2 focus-within:ring-orange-300">
          <Search className="ms-2 h-6 w-6 shrink-0 text-orange-500" />
          <input
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setRegion('ALL');
            }}
            placeholder={ar ? 'قلّب على مدينة...' : 'Où cherchez-vous un prof ?'}
            className="min-w-0 flex-1 bg-transparent py-2 text-lg text-gray-900 !border-0 !outline-none !ring-0 !shadow-none"
          />
          {query && (
            <button type="button" onClick={() => setQuery('')} aria-label="Effacer" className="p-1 text-gray-400 cursor-pointer">
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {q ? (
          matches.length === 0 ? (
            <p className="py-12 text-center text-sm text-gray-500">Aucune ville trouvée pour « {query} ».</p>
          ) : (
            <div className="grid grid-cols-2 gap-2">
              {matches.map((c) => (
                <button type="button" key={c.name} onClick={() => onPick(c.name)} className="flex items-center gap-3 rounded-3xl p-2.5 text-start hover:bg-orange-50 cursor-pointer">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-orange-100 text-orange-600">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-bold text-gray-900">{name(c)}</span>
                    <span className="mt-1 block truncate text-sm text-gray-500">{c.region}</span>
                  </span>
                </button>
              ))}
            </div>
          )
        ) : region === 'ALL' ? (
          <>
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
              {popular.map((c) => (
                <button
                  type="button"
                  key={c.name}
                  onClick={() => onPick(c.name)}
                  className={`py-2 transition hover:text-orange-600 cursor-pointer ${
                    selectedCity === c.name ? 'text-orange-600' : 'text-gray-900'
                  }`}
                >
                  <span className="block truncate text-xl font-black">{name(c)}</span>
                </button>
              ))}
            </div>
            <h2 className="mt-12 text-center text-3xl font-black text-gray-900 sm:text-4xl">{ar ? 'قلّب حسب الجهة' : 'Explorez par région'}</h2>
            <div className="grid grid-cols-1 gap-x-10 gap-y-12 text-center sm:grid-cols-2 lg:grid-cols-4">
              {regions.map((r) => (
                <button type="button" key={r} onClick={() => setRegion(r)} className="group cursor-pointer">
                  <span className="block truncate text-xl font-extrabold text-orange-600 group-hover:text-orange-800">{r}</span>
                  <span className="block truncate text-xs text-gray-400">
                    {local.filter((c) => c.region === r).slice(0, 3).map(name).join(', ')}
                  </span>
                </button>
              ))}
            </div>
          </>
        ) : (
          <div className="py-4 text-center">
            <button type="button" onClick={() => setRegion('ALL')} className="rounded-full bg-gray-100 px-4 py-1.5 text-xs font-bold text-gray-600 hover:bg-gray-200 cursor-pointer">
              {ar ? 'جميع الجهات' : 'Toutes les régions'}
            </button>
            <h3 className="my-5 text-xl font-extrabold text-gray-900">{region}</h3>
            <div className="flex flex-wrap justify-center gap-2.5">
              {local.filter((c) => c.region === region).map((c) => (
                <button
                  type="button"
                  key={c.name}
                  onClick={() => onPick(c.name)}
                  className="rounded-full bg-orange-50 px-5 py-3 text-sm font-bold text-gray-900 transition hover:-translate-y-1 hover:bg-orange-100 cursor-pointer"
                >
                  {name(c)}
                </button>
              ))}
            </div>
          </div>
        )}

      </div>
    </section>
  );
}

export interface PublicNavbarProps {
  isLoggedIn?: boolean;
  currentPage?: string;
  isMenuOpen: boolean;
  setIsMenuOpen: (open: boolean) => void;
  onLogoutClick?: () => void;
  onOpenHelp: () => void;
  onSelectCity?: (city: string) => void;
  onSelectSubject?: (subject: string) => void;
  selectedCity?: string;
  lang?: 'en' | 'ma';
}

export default function PublicNavbar({
  isLoggedIn,
  isMenuOpen,
  setIsMenuOpen,
  onLogoutClick,
  onOpenHelp,
  onSelectSubject,
  selectedCity = '',
  lang = 'en',
}: PublicNavbarProps) {
  const [openDropdown, setOpenDropdown] = useState<'matieres' | null>(null);
  const popularCities = useMemo(
    () => MOROCCO_CITIES.filter((c) => c.popular && !c.isOnline),
    []
  );

  useEffect(() => {
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenDropdown(null);
    };
    document.addEventListener('keydown', onEsc);
    return () => document.removeEventListener('keydown', onEsc);
  }, []);

  const isHome = usePathname() === '/';
  const [citiesHost, setCitiesHost] = useState<HTMLDivElement | null>(null);

  // Crée l'emplacement des villes juste après « How does it work? »
  useEffect(() => {
    const steps = isHome ? document.getElementById('comment-ca-marche') : null;
    if (!steps) return;
    const host = document.createElement('div');
    steps.after(host);
    setCitiesHost(host);
    return () => {
      host.remove();
      setCitiesHost(null);
    };
  }, [isHome]);

  // Arrivée depuis une autre page avec /#villes
  useEffect(() => {
    if (!citiesHost || window.location.hash !== '#villes') return;
    const timer = setTimeout(
      () => document.getElementById('villes')?.scrollIntoView({ behavior: 'smooth' }),
      600
    );
    return () => clearTimeout(timer);
  }, [citiesHost]);

  // La page d'accueil lit déjà ?ville=... et filtre les professeurs
  const handlePickCity = (cityName: string) => {
    setOpenDropdown(null);
    const query = cityName ? `?ville=${encodeURIComponent(cityName)}` : '';
    window.location.assign(`/${query}#professeurs`);
  };

  return (
    <>
      <nav className="bg-white/95 backdrop-blur-md border-b border-gray-100 sticky top-0 z-40 shadow-sm w-full">
        <div className="flex items-center justify-between h-16 px-4 sm:px-6 w-full">

          {/* GAUCHE : Bouton Burger + Logo */}
          <div className="flex items-center gap-3">
            <button
              type="button"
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

            {/* VILLES : va à la section de la page d'accueil */}
            <Link
              href="/#villes"
              onClick={() => document.getElementById('villes')?.scrollIntoView({ behavior: 'smooth' })}
              className={`flex items-center gap-1.5 py-2 transition ${selectedCity ? 'text-brand-600' : 'hover:text-brand-600'}`}
            >
              <MapPin className="w-4 h-4 text-brand-600" />
              <span>{selectedCity ? `VILLES · ${selectedCity}` : 'VILLES'}</span>
            </Link>

            {/* Dropdown MATIÈRES */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('matieres')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                onClick={() => setOpenDropdown((prev) => (prev === 'matieres' ? null : 'matieres'))}
                className="flex items-center gap-1.5 hover:text-brand-600 py-2 transition cursor-pointer"
              >
                <BookOpen className="w-4 h-4 text-brand-600" />
                <span>MATIÈRES</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${openDropdown === 'matieres' ? 'rotate-180' : ''}`} />
              </button>

              {openDropdown === 'matieres' && (
                <div className="absolute top-full left-0 w-64 bg-white rounded-2xl shadow-xl border border-gray-100 p-3 grid grid-cols-2 gap-1 z-50">
                  {MATIERES.map((m, i) => (
                    <button
                      type="button"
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

            <button type="button" onClick={onOpenHelp} className="hover:text-brand-600 transition flex items-center gap-1.5 cursor-pointer">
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
                type="button"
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

      {/* Section des villes, affichée dans la page d'accueil */}
      {citiesHost &&
        createPortal(
          <CitiesSection
            cities={MOROCCO_CITIES}
            selectedCity={selectedCity}
            lang={lang}
            onPick={handlePickCity}
          />,
          citiesHost
        )}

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
                type="button"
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
                type="button"
                onClick={() => {
                  setIsMenuOpen(false);
                  onOpenHelp();
                }}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium hover:bg-gray-800 hover:text-white transition text-left cursor-pointer"
              >
                <HelpCircle className="w-4 h-4 text-brand-600" />
                <span>Aide & Support</span>
              </button>

              <div className="pt-4 mt-4 border-t border-gray-800">
                <div className="text-[10px] font-extrabold uppercase tracking-widest text-gray-500 px-3 mb-2">
                  Villes populaires
                </div>
                <div className="grid grid-cols-2 gap-1 px-1">
                  {popularCities.map((c) => (
                    <button
                      type="button"
                      key={c.name}
                      onClick={() => {
                        setIsMenuOpen(false);
                        handlePickCity(c.name);
                      }}
                      className="text-left px-2.5 py-1.5 rounded-lg text-xs font-medium text-gray-300 hover:bg-gray-800 hover:text-white transition cursor-pointer"
                    >
                      {lang === 'ma' ? c.nameMa : c.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-4 border-t border-gray-800 bg-gray-950/50">
              {isLoggedIn && onLogoutClick ? (
                <button
                  type="button"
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