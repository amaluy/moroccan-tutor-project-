'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Logo from '@/app/components/Logo';
import Link from 'next/link';
import {
  MapPin, BookOpen, ChevronDown,
  HelpCircle, Menu, X, Home, Info, ArrowRight, LogOut,
  Search, Laptop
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
  onSelectCity,
  onSelectSubject,
  selectedCity = '',
  lang = 'en',
}: PublicNavbarProps) {
  const [openDropdown, setOpenDropdown] = useState<'villes' | 'matieres' | null>(null);
  const [cityQuery, setCityQuery] = useState('');
  const [activeRegion, setActiveRegion] = useState<string>('ALL');

  const citiesWrapperRef = useRef<HTMLDivElement>(null);
  const cityInputRef = useRef<HTMLInputElement>(null);

  const isCitiesOpen = openDropdown === 'villes';

  const regions = useMemo(() => {
    const list = Array.from(new Set(MOROCCO_CITIES.filter((c) => !c.isOnline).map((c) => c.region)));
    return ['ALL', ...list];
  }, []);

  const popularCities = useMemo(
    () => MOROCCO_CITIES.filter((c) => c.popular && !c.isOnline),
    []
  );

  const filteredCities = useMemo(() => {
    const q = cityQuery.trim().toLowerCase();
    return MOROCCO_CITIES.filter((c) => {
      if (c.isOnline) return false;
      const matchesRegion = activeRegion === 'ALL' || c.region === activeRegion;
      if (!matchesRegion) return false;
      if (!q) return true;
      return (
        c.name.toLowerCase().includes(q) ||
        c.nameMa.includes(q) ||
        c.region.toLowerCase().includes(q)
      );
    });
  }, [cityQuery, activeRegion]);

  useEffect(() => {
    if (isCitiesOpen) {
      const timer = setTimeout(() => cityInputRef.current?.focus(), 70);
      return () => clearTimeout(timer);
    }
  }, [isCitiesOpen]);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (citiesWrapperRef.current && !citiesWrapperRef.current.contains(e.target as Node)) {
        setOpenDropdown((prev) => (prev === 'villes' ? null : prev));
      }
    };
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenDropdown(null);
    };
    document.addEventListener('mousedown', onOutside);
    document.addEventListener('keydown', onEsc);
    return () => {
      document.removeEventListener('mousedown', onOutside);
      document.removeEventListener('keydown', onEsc);
    };
  }, []);

  const handlePickCity = (cityName: string) => {
    onSelectCity?.(cityName);
    setOpenDropdown(null);
    setCityQuery('');
    document.getElementById('professeurs')?.scrollIntoView({ behavior: 'smooth' });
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

            {/* Méga-menu VILLES */}
            <div ref={citiesWrapperRef} className="relative">
              <button
                type="button"
                aria-expanded={isCitiesOpen}
                onClick={() => setOpenDropdown((prev) => (prev === 'villes' ? null : 'villes'))}
                className={`flex items-center gap-1.5 py-2 transition cursor-pointer ${
                  isCitiesOpen || selectedCity ? 'text-brand-600' : 'hover:text-brand-600'
                }`}
              >
                <MapPin className="w-4 h-4 text-brand-600" />
                <span>{selectedCity ? `VILLES · ${selectedCity}` : 'VILLES'}</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${isCitiesOpen ? 'rotate-180' : ''}`} />
              </button>

              <div
                className={`fixed left-1/2 -translate-x-1/2 top-16 w-[min(94vw,780px)] z-50 origin-top transition-all duration-300 ease-out ${
                  isCitiesOpen ? 'visible opacity-100 translate-y-0 scale-100' : 'invisible opacity-0 -translate-y-3 scale-95'
                }`}
              >
                <div className="mt-3 flex max-h-[calc(100vh-6rem)] flex-col gap-4 overflow-hidden rounded-[2.5rem] bg-white p-5 normal-case shadow-[0_24px_70px_-20px_rgba(234,88,12,0.35)] ring-1 ring-orange-100">
                  {/* Recherche + En ligne */}
                  <div className="flex items-center gap-2 rounded-full bg-orange-50 p-1.5 focus-within:ring-2 focus-within:ring-orange-300">
                    <Search className="ms-3 w-4 h-4 shrink-0 text-orange-500" />
                    <input
                      ref={cityInputRef}
                      type="text"
                      value={cityQuery}
                      onChange={(e) => {
                        setCityQuery(e.target.value);
                        setActiveRegion('ALL');
                      }}
                      placeholder={lang === 'ma' ? 'قلّب على مدينة...' : 'Où cherchez-vous un prof ?'}
                      className="min-w-0 flex-1 bg-transparent py-2 text-sm text-gray-900 !border-0 !outline-none !ring-0 !shadow-none"
                    />
                    {cityQuery && (
                      <button type="button" onClick={() => setCityQuery('')} aria-label="Effacer" className="p-1 text-gray-400 hover:text-gray-700 cursor-pointer">
                        <X className="w-4 h-4" />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => handlePickCity('En ligne')}
                      className="flex shrink-0 items-center gap-2 rounded-full bg-orange-600 px-5 py-2.5 text-xs font-bold text-white transition hover:bg-orange-700 active:scale-95 cursor-pointer"
                    >
                      <Laptop className="w-4 h-4" />
                      {lang === 'ma' ? 'عن بُعد' : 'En ligne'}
                    </button>
                  </div>

                  <div className="h-[22rem] min-h-0 overflow-y-auto px-1">
                    {cityQuery.trim() ? (
                      /* Résultats de recherche */
                      filteredCities.length === 0 ? (
                        <p className="py-20 text-center text-sm text-gray-500">Aucune ville trouvée pour « {cityQuery} ».</p>
                      ) : (
                        <div className="grid grid-cols-2 gap-2">
                          {filteredCities.map((c) => (
                            <button
                              type="button"
                              key={c.name}
                              onClick={() => handlePickCity(c.name)}
                              className="flex items-center gap-3 rounded-3xl p-2.5 text-start transition hover:bg-orange-50 cursor-pointer"
                            >
                              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-orange-100 text-orange-600">
                                <MapPin className="w-4 h-4" />
                              </span>
                              <span className="min-w-0">
                                <span className="block truncate text-sm font-bold text-gray-900">{lang === 'ma' ? c.nameMa : c.name}</span>
                                <span className="block truncate text-xs font-medium text-gray-400">{c.region}</span>
                              </span>
                            </button>
                          ))}
                        </div>
                      )
                    ) : activeRegion === 'ALL' ? (
                      /* Accueil : grandes villes puis régions */
                      <>
                        <div className="grid grid-cols-6 gap-2">
                          {popularCities.map((c) => (
                            <button
                              type="button"
                              key={c.name}
                              onClick={() => handlePickCity(c.name)}
                              className={`rounded-[1.75rem] px-1 py-3 text-center transition hover:-translate-y-1 motion-reduce:transform-none cursor-pointer ${
                                selectedCity === c.name ? 'bg-orange-600 text-white' : 'bg-orange-50 text-gray-900 hover:bg-orange-100'
                              }`}
                            >
                              <span className="block truncate text-[13px] font-bold">{c.name}</span>
                              <span className="block truncate text-xs font-medium opacity-60">{c.nameMa}</span>
                            </button>
                          ))}
                        </div>
                        <p className="mt-4 mb-2 px-2 text-xs font-semibold text-gray-400">Ou explorez par région</p>
                        <div className="grid grid-cols-3 gap-2">
                          {regions.slice(1).map((r) => (
                            <button
                              type="button"
                              key={r}
                              onClick={() => setActiveRegion(r)}
                              className="rounded-3xl bg-gray-50 px-4 py-2.5 text-start transition hover:bg-white hover:shadow-lg hover:shadow-orange-100 cursor-pointer"
                            >
                              <span className="block truncate text-[13px] font-bold text-gray-900">{r}</span>
                              <span className="block truncate text-[11px] font-medium text-gray-400">
                                {MOROCCO_CITIES.filter((c) => c.region === r).slice(0, 3).map((c) => c.name).join(', ')}
                              </span>
                            </button>
                          ))}
                        </div>
                      </>
                    ) : (
                      /* Une région */
                      <div className="text-center">
                        <button
                          type="button"
                          onClick={() => setActiveRegion('ALL')}
                          className="rounded-full bg-gray-100 px-4 py-1.5 text-xs font-bold text-gray-600 hover:bg-gray-200 cursor-pointer"
                        >
                          Toutes les régions
                        </button>
                        <h3 className="my-5 text-xl font-extrabold text-gray-900">{activeRegion}</h3>
                        <div className="flex flex-wrap justify-center gap-2.5">
                          {filteredCities.map((c) => (
                            <button
                              type="button"
                              key={c.name}
                              onClick={() => handlePickCity(c.name)}
                              className={`rounded-full px-5 py-3 text-sm font-bold transition hover:-translate-y-1 motion-reduce:transform-none cursor-pointer ${
                                selectedCity === c.name ? 'bg-orange-600 text-white' : 'bg-orange-50 text-gray-900 hover:bg-orange-100'
                              }`}
                            >
                              {lang === 'ma' ? c.nameMa : c.name}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Pied */}
                  <div className="flex items-center justify-between px-2 text-xs">
                    {selectedCity ? (
                      <button
                        type="button"
                        onClick={() => {
                          onSelectCity?.('');
                          setOpenDropdown(null);
                        }}
                        className="font-bold text-gray-500 hover:text-gray-900 cursor-pointer"
                      >
                        Réinitialiser la ville ({selectedCity})
                      </button>
                    ) : (
                      <span className="text-gray-400">{MOROCCO_CITIES.length - 1} villes couvertes au Maroc</span>
                    )}
                    <Link href="/donner-cours" onClick={() => setOpenDropdown(null)} className="font-bold text-orange-600 hover:text-orange-700">
                      Devenir professeur
                    </Link>
                  </div>
                </div>
              </div>
            </div>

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
