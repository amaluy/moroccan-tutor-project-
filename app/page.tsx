'use client';

import { useState, useEffect, useRef, useMemo } from 'react';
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
  ChevronDown, Sparkles, Users, Video, Wallet, BadgeCheck, Gift, X
} from 'lucide-react';

type HelpSectionType = 'recherche' | 'acceptee' | 'refusee' | 'avis' | 'inscription' | 'compte';
type Lang = 'en' | 'ma';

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

interface MoroccoCity {
  name: string;
  nameMa: string;
  region: string;
  popular?: boolean;
  isOnline?: boolean;
}

// ======================= VILLES DU MAROC =======================

const MOROCCO_CITIES: MoroccoCity[] = [
  { name: "En ligne", nameMa: "عن بُعد", region: "À distance", popular: true, isOnline: true },
  { name: "Casablanca", nameMa: "الدار البيضاء", region: "Casablanca-Settat", popular: true },
  { name: "Rabat", nameMa: "الرباط", region: "Rabat-Salé-Kénitra", popular: true },
  { name: "Marrakech", nameMa: "مراكش", region: "Marrakech-Safi", popular: true },
  { name: "Tanger", nameMa: "طنجة", region: "Tanger-Tétouan-Al Hoceïma", popular: true },
  { name: "Fès", nameMa: "فاس", region: "Fès-Meknès", popular: true },
  { name: "Agadir", nameMa: "أكادير", region: "Souss-Massa", popular: true },
  { name: "Salé", nameMa: "سلا", region: "Rabat-Salé-Kénitra" },
  { name: "Kénitra", nameMa: "القنيطرة", region: "Rabat-Salé-Kénitra" },
  { name: "Témara", nameMa: "تمارة", region: "Rabat-Salé-Kénitra" },
  { name: "Khémisset", nameMa: "الخميسات", region: "Rabat-Salé-Kénitra" },
  { name: "Sidi Kacem", nameMa: "سيدي قاسم", region: "Rabat-Salé-Kénitra" },
  { name: "Sidi Slimane", nameMa: "سيدي سليمان", region: "Rabat-Salé-Kénitra" },
  { name: "Mohammedia", nameMa: "المحمدية", region: "Casablanca-Settat" },
  { name: "El Jadida", nameMa: "الجديدة", region: "Casablanca-Settat" },
  { name: "Settat", nameMa: "سطات", region: "Casablanca-Settat" },
  { name: "Berrechid", nameMa: "برشيد", region: "Casablanca-Settat" },
  { name: "Benslimane", nameMa: "بنسليمان", region: "Casablanca-Settat" },
  { name: "Azemmour", nameMa: "أزمور", region: "Casablanca-Settat" },
  { name: "Sidi Bennour", nameMa: "سيدي بنور", region: "Casablanca-Settat" },
  { name: "Médiouna", nameMa: "مديونة", region: "Casablanca-Settat" },
  { name: "Nouaceur", nameMa: "النواصر", region: "Casablanca-Settat" },
  { name: "Safî", nameMa: "آسفي", region: "Marrakech-Safi" },
  { name: "El Kelâa des Sraghna", nameMa: "قلعة السراغنة", region: "Marrakech-Safi" },
  { name: "Essaouira", nameMa: "الصويرة", region: "Marrakech-Safi" },
  { name: "Youssoufia", nameMa: "اليوسفية", region: "Marrakech-Safi" },
  { name: "Ben Guerir", nameMa: "ابن جرير", region: "Marrakech-Safi" },
  { name: "Tétouan", nameMa: "تطوان", region: "Tanger-Tétouan-Al Hoceïma" },
  { name: "Larache", nameMa: "العرائش", region: "Tanger-Tétouan-Al Hoceïma" },
  { name: "Ksar El Kébir", nameMa: "القصر الكبير", region: "Tanger-Tétouan-Al Hoceïma" },
  { name: "Al Hoceïma", nameMa: "الحسيمة", region: "Tanger-Tétouan-Al Hoceïma" },
  { name: "Fnideq", nameMa: "الفنيدق", region: "Tanger-Tétouan-Al Hoceïma" },
  { name: "M'diq", nameMa: "المضيق", region: "Tanger-Tétouan-Al Hoceïma" },
  { name: "Chefchaouen", nameMa: "شفشاون", region: "Tanger-Tétouan-Al Hoceïma" },
  { name: "Meknès", nameMa: "مكناس", region: "Fès-Meknès" },
  { name: "Taza", nameMa: "تازة", region: "Fès-Meknès" },
  { name: "Sefrou", nameMa: "صفرو", region: "Fès-Meknès" },
  { name: "Ifrane", nameMa: "إفران", region: "Fès-Meknès" },
  { name: "Azrou", nameMa: "أزرو", region: "Fès-Meknès" },
  { name: "Errachidia", nameMa: "الرشيدية", region: "Drâa-Tafilalet" },
  { name: "Ouarzazate", nameMa: "ورزازات", region: "Drâa-Tafilalet" },
  { name: "Midelt", nameMa: "ميدلت", region: "Drâa-Tafilalet" },
  { name: "Tinghir", nameMa: "تنغير", region: "Drâa-Tafilalet" },
  { name: "Zagora", nameMa: "زاكورة", region: "Drâa-Tafilalet" },
  { name: "Oujda", nameMa: "وجدة", region: "Oriental" },
  { name: "Nador", nameMa: "الناظور", region: "Oriental" },
  { name: "Berkane", nameMa: "بركان", region: "Oriental" },
  { name: "Taourirt", nameMa: "تاوريرت", region: "Oriental" },
  { name: "Jerada", nameMa: "جرادة", region: "Oriental" },
  { name: "Inezgane", nameMa: "إنزكان", region: "Souss-Massa" },
  { name: "Aït Melloul", nameMa: "آيت ملول", region: "Souss-Massa" },
  { name: "Tiznit", nameMa: "تيزنيت", region: "Souss-Massa" },
  { name: "Taroudant", nameMa: "تارودانت", region: "Souss-Massa" },
  { name: "Béni Mellal", nameMa: "بني ملال", region: "Béni Mellal-Khénifra" },
  { name: "Khénifra", nameMa: "خنيفرة", region: "Béni Mellal-Khénifra" },
  { name: "Khouribga", nameMa: "خريبكة", region: "Béni Mellal-Khénifra" },
  { name: "Fquih Ben Salah", nameMa: "الفقيه بن صالح", region: "Béni Mellal-Khénifra" },
  { name: "Azilal", nameMa: "أزيلال", region: "Béni Mellal-Khénifra" },
  { name: "Guelmim", nameMa: "كلميم", region: "Guelmim-Oued Noun" },
  { name: "Tan-Tan", nameMa: "طانطان", region: "Guelmim-Oued Noun" },
  { name: "Sidi Ifni", nameMa: "سيدي إفني", region: "Guelmim-Oued Noun" },
  { name: "Laâyoune", nameMa: "العيون", region: "Laâyoune-Sakia El Hamra" },
  { name: "Es-Semara", nameMa: "السمارة", region: "Laâyoune-Sakia El Hamra" },
  { name: "Boujdour", nameMa: "بوجدور", region: "Laâyoune-Sakia El Hamra" },
  { name: "Dakhla", nameMa: "الداخلة", region: "Dakhla-Oued Ed-Dahab" },
];

// ======================= TRADUCTIONS (EN / DARIJA) =======================

const TRANSLATIONS: Record<Lang, {
  langLabel: string;
  flagSrc: string;
  flagAlt: string;
  badge: string;
  heroTitle: string;
  heroDescStart: string;
  heroDescBold: string;
  heroDescEnd: string;
  ctaFind: string;
  verifiedProfiles: string;
  zeroFees: string;
  searchBar: {
    cityLabel: string;
    cityPlaceholder: string;
    subjectLabel: string;
    allSubjects: string;
    formatLabel: string;
    allFormats: string;
    inPerson: string;
    online: string;
    searchBtn: string;
    popularTitle: string;
    noCityMatch: string;
    onlineShortcut: string;
    clearCity: string;
  };
  typingWords: string[];
  stats: { v: string; l: string }[];
  section1: { num: string; label: string; title: string; subtitle: string };
  popularSubjects: { title: string; filter: string; count: string; icon: string; color: string }[];
  section2: { num: string; label: string; title: string; subtitle: string };
  filters: {
    title: string;
    reset: string;
    city: string;
    allCities: string;
    subject: string;
    allSubjects: string;
    level: string;
    allLevels: string;
    price: string;
    allPrices: string;
    priceRanges: { value: string; label: string }[];
    location: string;
    allLocations: string;
    inPerson: string;
    online: string;
    found: string;
  };
  loading: string;
  noResultsTitle: string;
  noResultsDesc: string;
  defaultCity: string;
  defaultSubject: string;
  defaultTeacher: string;
  levelPrefix: string;
  teacherBioSuffix: string;
  verified: string;
  reviewsSuffix: string;
  available: string;
  freeFirst: string;
  viewProfile: string;
  section3: { num: string; label: string; title: string; subtitle: string };
  whyUs: { title: string; desc: string }[];
  section4: { num: string; label: string; title: string; subtitle: string };
  steps: { n: string; title: string; desc: string }[];
  section5: { num: string; label: string; title: string };
  faqItems: { q: string; a: string }[];
  faqMoreStart: string;
  faqMoreLink: string;
  banner: {
    badge: string;
    title: string;
    desc: string;
    cta: string;
    benefits: string[];
  };
}> = {
  en: {
    langLabel: 'الدارجة',
    flagSrc: 'https://flagcdn.com/w40/ma.png',
    flagAlt: 'Moroccan Flag',
    badge: "Morocco's #1 tailored tutoring platform",
    heroTitle: "Find the best teacher",
    heroDescStart: "Browse freely among our qualified teachers across Morocco. ",
    heroDescBold: "No agency fees, 0 DH commission",
    heroDescEnd: ": contact your ideal tutor directly.",
    ctaFind: "Find my teacher",
    verifiedProfiles: "Verified Profiles",
    zeroFees: "0 DH fees",
    searchBar: {
      cityLabel: "City",
      cityPlaceholder: "Search a city (Casablanca, Rabat, Oujda...)",
      subjectLabel: "Subject",
      allSubjects: "All subjects",
      formatLabel: "Format",
      allFormats: "All formats",
      inPerson: "At home",
      online: "Online",
      searchBtn: "Search",
      popularTitle: "Popular cities",
      noCityMatch: "No city matches your search.",
      onlineShortcut: "Online classes",
      clearCity: "Clear city",
    },
    typingWords: ["in Math", "in French", "in English", "in Physics", "in Biology", "in Arabic"],
    stats: [
      { v: "100%", l: "No agency fees" },
      { v: "Verified", l: "Diplomas & IDs" },
      { v: "All Morocco", l: "Every city" },
      { v: "1st class", l: "Usually free" },
    ],
    section1: {
      num: "1",
      label: "Subjects",
      title: "Explore by popular subject",
      subtitle: "Click on a subject to immediately display available teachers.",
    },
    popularSubjects: [
      { title: "Mathematics", filter: "Maths", count: "120+ Teachers", icon: "📐", color: "from-blue-500/10 to-indigo-500/10 text-blue-600" },
      { title: "Physics - Chemistry", filter: "Physique", count: "85+ Teachers", icon: "⚡", color: "from-purple-500/10 to-pink-500/10 text-purple-600" },
      { title: "French & Languages", filter: "Français", count: "90+ Teachers", icon: "📚", color: "from-emerald-500/10 to-teal-500/10 text-emerald-600" },
      { title: "English", filter: "Anglais", count: "110+ Teachers", icon: "🌐", color: "from-amber-500/10 to-orange-500/10 text-amber-600" },
      { title: "Biology (SVT)", filter: "SVT", count: "65+ Teachers", icon: "🧬", color: "from-rose-500/10 to-red-500/10 text-rose-600" },
      { title: "University Support", filter: "Étude supérieur", count: "50+ Teachers", icon: "🎓", color: "from-violet-500/10 to-purple-500/10 text-violet-600" },
    ],
    section2: {
      num: "2",
      label: "Teachers",
      title: "Our teachers in Morocco",
      subtitle: "Refine your search: results update automatically.",
    },
    filters: {
      title: "Filters",
      reset: "Reset",
      city: "City",
      allCities: "All cities",
      subject: "Subject",
      allSubjects: "All subjects",
      level: "Education level",
      allLevels: "All levels",
      price: "Hourly rate",
      allPrices: "All rates",
      priceRanges: [
        { value: "0-100", label: "Under 100 DH/h" },
        { value: "100-150", label: "100 DH - 150 DH/h" },
        { value: "150-200", label: "150 DH - 200 DH/h" },
        { value: "200+", label: "Over 200 DH/h" },
      ],
      location: "Class location",
      allLocations: "All locations",
      inPerson: "At home",
      online: "Online",
      found: "teacher(s) found",
    },
    loading: "Searching for teachers...",
    noResultsTitle: "No teacher found",
    noResultsDesc: "No profile matches your current criteria.",
    defaultCity: "Morocco",
    defaultSubject: "Tutoring",
    defaultTeacher: "Teacher",
    levelPrefix: "Level:",
    teacherBioSuffix: "Qualified teacher ready to guide you to success.",
    verified: "Verified",
    reviewsSuffix: "reviews",
    available: "Available",
    freeFirst: "1st class free",
    viewProfile: "View profile",
    section3: {
      num: "3",
      label: "Benefits",
      title: "Why choose ProfMaroc?",
      subtitle: "A simple, transparent, and 100% free platform for families.",
    },
    whyUs: [
      { title: "Verified profiles", desc: "Diplomas and IDs checked before every publication." },
      { title: "0 DH commission", desc: "You only pay the teacher, with zero agency fees." },
      { title: "At home or online", desc: "Pick the format that suits you, with or without travel." },
      { title: "Direct contact", desc: "Message the teacher directly, with no middleman." },
    ],
    section4: {
      num: "4",
      label: "3 simple steps",
      title: "How does it work?",
      subtitle: "Find and contact your teacher effortlessly.",
    },
    steps: [
      { n: "1", title: "Find your teacher", desc: "Pick a subject or use filters to find the ideal teacher for your level and budget." },
      { n: "2", title: "Contact directly", desc: "Connect with no middleman or agency fee to organize your classes." },
      { n: "3", title: "Make steady progress", desc: "Take classes at home or online and progress at your own pace." },
    ],
    section5: { num: "5", label: "FAQ", title: "Got questions? We have answers" },
    faqItems: [
      {
        q: "How much does it cost to connect with a teacher?",
        a: "It's 100% free! ProfMaroc charges no connection fees and no commission on lessons."
      },
      {
        q: "How does the free first lesson work?",
        a: "Most of our teachers offer a 30-minute intro or first lesson for free to get to know each other and assess the student's level."
      },
      {
        q: "Are lessons held at home or online?",
        a: "You choose! Each profile states whether the teacher travels to your home, hosts you, or teaches online via webcam."
      },
      {
        q: "How are teachers' skills verified?",
        a: "Every profile on ProfMaroc goes through strict verification of diplomas, IDs, and student reviews."
      }
    ],
    faqMoreStart: "Another question?",
    faqMoreLink: "Contact us",
    banner: {
      badge: "Join our network",
      title: "Are you a teacher? Join ProfMaroc!",
      desc: "Create your profile, set your own rates, and receive requests directly from students near you.",
      cta: "Create my profile",
      benefits: [
        "Free profile creation",
        "Set your rates freely",
        "Receive student requests directly",
      ],
    },
  },
  ma: {
    langLabel: 'EN',
    flagSrc: 'https://flagcdn.com/w40/gb.png',
    flagAlt: 'English Flag',
    badge: "المنصة رقم 1 للدعم المدرسي فالمغرب",
    heroTitle: "لقى أحسن أستاذ",
    heroDescStart: "قلّب بحرية بين الأساتذة المؤهلين ديالنا فالمغرب كامل. ",
    heroDescBold: "بلا مصاريف وكالة، 0 درهم عمولة",
    heroDescEnd: ": تواصل مباشرة مع الأستاذ اللي يناسبك.",
    ctaFind: "لقى الأستاذ ديالي",
    verifiedProfiles: "بروفيلات موثّقة",
    zeroFees: "0 درهم مصاريف",
    searchBar: {
      cityLabel: "المدينة",
      cityPlaceholder: "قلّب على مدينة (الدار البيضاء، الرباط، وجدة...)",
      subjectLabel: "المادة",
      allSubjects: "جميع المواد",
      formatLabel: "الطريقة",
      allFormats: "جميع الطرق",
      inPerson: "فالدار",
      online: "عن بُعد",
      searchBtn: "قلّب",
      popularTitle: "مدن معروفة",
      noCityMatch: "ما كاينة تا مدينة بهاد السمية.",
      onlineShortcut: "حصص عن بُعد",
      clearCity: "مسح المدينة",
    },
    typingWords: ["فـ الماط", "فـ الفرنسية", "فـ الإنجليزية", "فـ الفيزيك", "فـ علوم الحياة", "فـ العربية"],
    stats: [
      { v: "100%", l: "بلا مصاريف وكالة" },
      { v: "موثّقين", l: "ديبلومات وهويات" },
      { v: "المغرب كامل", l: "جميع المدن" },
      { v: "أول حصة", l: "غالباً فابور" },
    ],
    section1: {
      num: "1",
      label: "المواد",
      title: "تصفّح حسب المواد المشهورة",
      subtitle: "كليكي على المادة اللي بغيتي باش تشوف الأساتذة المتاحين مباشرة.",
    },
    popularSubjects: [
      { title: "الرياضيات", filter: "Maths", count: "+120 أستاذ", icon: "📐", color: "from-blue-500/10 to-indigo-500/10 text-blue-600" },
      { title: "الفيزيك والكيمياء", filter: "Physique", count: "+85 أستاذ", icon: "⚡", color: "from-purple-500/10 to-pink-500/10 text-purple-600" },
      { title: "الفرنسية واللغات", filter: "Français", count: "+90 أستاذ", icon: "📚", color: "from-emerald-500/10 to-teal-500/10 text-emerald-600" },
      { title: "الإنجليزية", filter: "Anglais", count: "+110 أستاذ", icon: "🌐", color: "from-amber-500/10 to-orange-500/10 text-amber-600" },
      { title: "علوم الحياة والأرض", filter: "SVT", count: "+65 أستاذ", icon: "🧬", color: "from-rose-500/10 to-red-500/10 text-rose-600" },
      { title: "الدعم الجامعي", filter: "Étude supérieur", count: "+50 أستاذ", icon: "🎓", color: "from-violet-500/10 to-purple-500/10 text-violet-600" },
    ],
    section2: {
      num: "2",
      label: "الأساتذة",
      title: "الأساتذة ديالنا فالمغرب",
      subtitle: "حدد البحث ديالك: النتائج كتحدث تلقائياً.",
    },
    filters: {
      title: "الفلتر",
      reset: "إعادة تعيين",
      city: "المدينة",
      allCities: "جميع المدن",
      subject: "المادة",
      allSubjects: "جميع المواد",
      level: "المستوى الدراسي",
      allLevels: "جميع المستويات",
      price: "الثمن للساعة",
      allPrices: "جميع الأثمنة",
      priceRanges: [
        { value: "0-100", label: "أقل من 100 درهم/س" },
        { value: "100-150", label: "100 - 150 درهم/س" },
        { value: "150-200", label: "150 - 200 درهم/س" },
        { value: "200+", label: "أكثر من 200 درهم/س" },
      ],
      location: "مكان الحصة",
      allLocations: "جميع الأماكن",
      inPerson: "فالدار",
      online: "عن بُعد",
      found: "أستاذ(ة) لقيناهم",
    },
    loading: "كنقلّبو على الأساتذة...",
    noResultsTitle: "مالقينا تا أستاذ",
    noResultsDesc: "ما كاين تا بروفيل كيوافق هاد المعايير.",
    defaultCity: "المغرب",
    defaultSubject: "دعم مدرسي",
    defaultTeacher: "أستاذ",
    levelPrefix: "المستوى:",
    teacherBioSuffix: "أستاذ مؤهل واجد يعاونك باش تنجح.",
    verified: "موثّق",
    reviewsSuffix: "آراء",
    available: "متاح",
    freeFirst: "أول حصة فابور",
    viewProfile: "شوف البروفيل",
    section3: {
      num: "3",
      label: "المزايا",
      title: "علاش تختار ProfMaroc؟",
      subtitle: "منصة بسيطة، واضحة، و100% فابور للعائلات.",
    },
    whyUs: [
      { title: "بروفيلات موثّقة", desc: "كنتحققو من الديبلومات والبطاقة الوطنية قبل النشر." },
      { title: "0 درهم عمولة", desc: "كتخلص غير الأستاذ، بلا تا مصاريف وكالة." },
      { title: "فالدار أو عن بُعد", desc: "اختار الطريقة اللي كتناسبك بلا عناء." },
      { title: "تواصل مباشر", desc: "هضر مع الأستاذ نيشان بلا وسيط." },
    ],
    section4: {
      num: "4",
      label: "فـ 3 خطوات",
      title: "كيفاش كيخدم؟",
      subtitle: "لقى الأستاذ ديالك وتواصل معاه بكل سهولة.",
    },
    steps: [
      { n: "1", title: "لقى الأستاذ ديالك", desc: "اختار المادة أو استعمل الفلتر باش تلقى الأستاذ المناسب لمستواك وميزانيتك." },
      { n: "2", title: "تواصل مباشرة", desc: "تواصل بلا وسيط ولا عمولة باش تنظمو الحصص." },
      { n: "3", title: "تقدّم براحتك", desc: "تبع حصصك فالدار أو أونلاين وتقدّم على خاطرك." },
    ],
    section5: { num: "5", label: "الأسئلة الشائعة", title: "عندك أسئلة؟ ها الأجوبة" },
    faqItems: [
      {
        q: "شحال كيتقام التواصل مع أستاذ؟",
        a: "100% فابور! ProfMaroc ما كياخد تا مصاريف ربط ولا عمولة على الحصص."
      },
      {
        q: "كيفاش كدوز أول حصة فابور؟",
        a: "أغلب الأساتذة كيعطيو أول حصة أو لقاء ديال 30 دقيقة فابور باش تعرفو بعضياتكم وتقيسو المستوى."
      },
      {
        q: "واش الحصص كيكونو فالدار ولا أونلاين؟",
        a: "الاختيار ديالك! كل أستاذ كيبين فالبروفيل ديالو واش كيجي للدار، كيستقبل، أو كيقري أونلاين."
      },
      {
        q: "كيفاش كتحققو من كفاءة الأساتذة؟",
        a: "جميع البروفيلات كيدوزو من تحقق صارم من الديبلومات، الهوية، وآراء التلاميذ."
      }
    ],
    faqMoreStart: "عندك سؤال آخر؟",
    faqMoreLink: "تواصل معنا",
    banner: {
      badge: "انضم للشبكة ديالنا",
      title: "واش نتا أستاذ؟ انضم لـ ProfMaroc!",
      desc: "صاوب البروفيل ديالك، حدد الأثمنة ديالك براسك، واستقبل طلبات التلاميذ قراب ليك.",
      cta: "صاوب البروفيل ديالي",
      benefits: [
        "إنشاء البروفيل فابور",
        "حدد الأثمنة ديالك بحرية",
        "استقبل طلبات التلاميذ مباشرة",
      ],
    },
  },
};

// ======================= DONNÉES =======================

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

const WHY_US_ICONS = [BadgeCheck, Wallet, Video, Users];
const TEACHER_BENEFIT_ICONS = [Gift, Wallet, Users];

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
  text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9\u0600-\u06FF]/g, "");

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
  const [lang, setLang] = useState<Lang>('en');
  const t = TRANSLATIONS[lang];

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isHelpOpen, setIsHelpOpen] = useState(false);
  const [helpSection, setHelpSection] = useState<HelpSectionType>('recherche');

  const [professors, setProfessors] = useState<Professor[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const [selectedCity, setSelectedCity] = useState('');
  const [cityQuery, setCityQuery] = useState('');
  const [isCityDropdownOpen, setIsCityDropdownOpen] = useState(false);

  const [selectedSubject, setSelectedSubject] = useState('');
  const [selectedLevel, setSelectedLevel] = useState('');
  const [priceRange, setPriceRange] = useState('');
  const [locationType, setLocationType] = useState('');

  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const heroRef = useRef<HTMLDivElement>(null);
  const citySearchRef = useRef<HTMLDivElement>(null);

  const toggleLang = () => {
    setLang((prev) => (prev === 'en' ? 'ma' : 'en'));
    setCurrentWordIndex(0);
    setCurrentText('');
    setIsDeleting(false);
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (citySearchRef.current && !citySearchRef.current.contains(e.target as Node)) {
        setIsCityDropdownOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsCityDropdownOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const filteredCities = useMemo(() => {
    const q = normalize(cityQuery.trim());
    if (!q) return MOROCCO_CITIES;
    return MOROCCO_CITIES.filter((c) =>
      normalize(c.name).includes(q) ||
      normalize(c.nameMa).includes(q) ||
      normalize(c.region).includes(q)
    );
  }, [cityQuery]);

  const popularCities = useMemo(
    () => MOROCCO_CITIES.filter((c) => c.popular && !c.isOnline),
    []
  );

  useEffect(() => {
    if (heroRef.current) {
      gsap.fromTo(
        heroRef.current.children,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: 'power3.out' }
      );
    }
  }, []);

  // Arrivée depuis une autre page (ex. footer) avec /?matiere=Maths ou /?ville=Casablanca
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const m = params.get('matiere');
    const v = params.get('ville');
    if (m && SUBJECTS.includes(m)) setSelectedSubject(m);
    if (v) {
      setSelectedCity(v);
      setCityQuery(v);
    }
  }, []);

  // Machine à écrire
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(120);

  useEffect(() => {
    const words = t.typingWords;
    const fullText = words[currentWordIndex % words.length];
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
  }, [currentText, isDeleting, currentWordIndex, typingSpeed, t.typingWords]);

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

        if (selectedCity) {
          const cleanCity = normalize(selectedCity);
          results = results.filter(p => {
            const city = normalize(String(p.ville || p.city || ''));
            const loc = normalize(String(p.lieu || p.location || ''));
            if (cleanCity === normalize("En ligne")) {
              return loc.includes("ligne") || city.includes("ligne");
            }
            return city.includes(cleanCity) || cleanCity.includes(city);
          });
        }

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
  }, [selectedCity, selectedSubject, selectedLevel, priceRange, locationType]);

  const handleSelectCity = (city: MoroccoCity) => {
    if (city.isOnline) {
      setSelectedCity("En ligne");
      setLocationType("en_ligne");
      setCityQuery(lang === 'ma' ? city.nameMa : city.name);
    } else {
      setSelectedCity(city.name);
      setCityQuery(lang === 'ma' ? city.nameMa : city.name);
    }
    setIsCityDropdownOpen(false);
  };

  const handleClearCity = () => {
    setSelectedCity('');
    setCityQuery('');
    if (locationType === 'en_ligne' && selectedCity === 'En ligne') {
      setLocationType('');
    }
  };

  const handleReset = () => {
    setSelectedCity('');
    setCityQuery('');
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
    <main
      dir={lang === 'ma' ? 'rtl' : 'ltr'}
      className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col justify-between selection:bg-orange-500 selection:text-white"
    >
      {/* Bouton Drapeau EN / الدارجة */}
      <button
        type="button"
        onClick={toggleLang}
        aria-label="Switch language"
        className="fixed top-20 right-4 z-50 flex items-center gap-2 bg-white/95 backdrop-blur-md border border-slate-200 hover:border-orange-400 shadow-lg hover:shadow-xl px-3.5 py-2 rounded-full text-xs font-bold text-slate-800 transition-all duration-200 cursor-pointer"
      >
        <img
          src={t.flagSrc}
          alt={t.flagAlt}
          className="w-5 h-3.5 object-cover rounded-[2px] border border-slate-200"
        />
        <span>{t.langLabel}</span>
      </button>

      <Navbar
        isLoggedIn={false}
        isMenuOpen={isMenuOpen}
        setIsMenuOpen={setIsMenuOpen}
        onLogoutClick={() => {}}
        onOpenHelp={() => setIsHelpOpen(true)}
      />

      {/* ================= HERO ================= */}
      <section className="bg-white border-b border-slate-200/60 pt-16 pb-20 lg:pt-24 lg:pb-24 px-4 sm:px-8 relative overflow-visible">
        <div className="absolute inset-0 pointer-events-none opacity-60 overflow-hidden" style={dotGrid} />
        <HeroBackground3D />
        <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[700px] h-[700px] bg-orange-100/40 rounded-full blur-[160px] pointer-events-none -z-10" />

        {DECOR_SYMBOLS.slice(0, 4).map((d, i) => (
          <span key={i} aria-hidden className={`absolute font-serif font-black text-orange-200/50 select-none pointer-events-none ${d.cls}`}>
            {d.s}
          </span>
        ))}

        <div ref={heroRef} className="max-w-[90rem] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center relative z-10">
          <div className="lg:col-span-6 space-y-6 text-center lg:text-start lg:ps-12">

            <div className="inline-flex items-center gap-2 bg-orange-50 text-orange-700 border border-orange-200/80 px-4 py-1.5 rounded-full text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5 text-orange-600" />
              <span>{t.badge}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 leading-[1.2] tracking-tight min-h-[140px] sm:min-h-[180px]">
              {t.heroTitle} <br />
              <span className="text-orange-600 inline-flex items-center">
                {currentText}
                <span className="inline-block w-1 h-8 sm:h-12 mx-1 bg-orange-500 animate-pulse"></span>
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl mx-auto lg:mx-0">
              {t.heroDescStart}
              <strong className="text-slate-900 font-semibold">{t.heroDescBold}</strong>
              {t.heroDescEnd}
            </p>

            <div className="flex justify-center lg:justify-start pt-1">
              <button
                type="button"
                onClick={() => scrollToId('recherche-ville')}
                className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-extrabold px-7 py-4 rounded-2xl text-sm shadow-xl transition-all duration-300 hover:-translate-y-0.5 active:scale-95 cursor-pointer"
              >
                <Search className="w-4 h-4" />
                {t.ctaFind}
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 text-xs sm:text-sm font-semibold">
              <span className="flex items-center gap-2 text-emerald-700 bg-emerald-50 px-3.5 py-2 rounded-xl border border-emerald-200/60">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                {t.verifiedProfiles}
              </span>
              <span className="flex items-center gap-2 text-slate-700 bg-slate-100 px-3.5 py-2 rounded-xl">
                <CheckCircle2 className="w-4 h-4 text-slate-700" />
                {t.zeroFees}
              </span>
            </div>
          </div>

          <div className="lg:col-span-6 relative w-full flex items-center justify-center lg:justify-end">
            <div className="relative w-full max-w-4xl transform hover:scale-[1.02] transition duration-500">
              <img
                src="/Design sans titre(6).png"
                alt="ProfMaroc"
                className="w-full h-auto object-contain mix-blend-multiply scale-125"
              />
            </div>
          </div>
        </div>

        {/* ================= BARRE DE RECHERCHE VILLE (CAPSULE) ================= */}
        <div id="recherche-ville" className="max-w-6xl mx-auto mt-12 relative z-30 scroll-mt-24">
          <div className="bg-white rounded-3xl lg:rounded-full border border-slate-200/90 shadow-xl p-2.5 lg:ps-5 lg:pe-2.5 flex flex-col lg:flex-row items-stretch lg:items-center gap-2">

            {/* Champ Ville avec autocomplétion */}
            <div ref={citySearchRef} className="relative flex-[1.5] flex items-center gap-3 px-3 py-2 rounded-2xl lg:rounded-full hover:bg-slate-50 transition">
              <MapPin className="w-5 h-5 text-orange-600 shrink-0" />
              <div className="flex-1 min-w-0">
                <span className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                  {t.searchBar.cityLabel}
                </span>
                <input
                  type="text"
                  value={cityQuery}
                  onFocus={() => setIsCityDropdownOpen(true)}
                  onChange={(e) => {
                    setCityQuery(e.target.value);
                    setIsCityDropdownOpen(true);
                    if (!e.target.value.trim()) {
                      setSelectedCity('');
                    }
                  }}
                  placeholder={t.searchBar.cityPlaceholder}
                  className="w-full bg-transparent text-sm font-semibold text-slate-900 placeholder:text-slate-400 focus:outline-none"
                />
              </div>
              {cityQuery && (
                <button
                  type="button"
                  onClick={handleClearCity}
                  aria-label={t.searchBar.clearCity}
                  className="p-1 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-200/70 transition cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}

              {/* Dropdown autocomplétion toutes villes du Maroc */}
              {isCityDropdownOpen && (
                <div className="absolute top-full start-0 end-0 mt-3 bg-white rounded-3xl border border-slate-200 shadow-2xl p-4 z-50 max-h-96 overflow-y-auto">
                  <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-slate-100">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      {t.searchBar.popularTitle}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        handleSelectCity({
                          name: "En ligne",
                          nameMa: "عن بُعد",
                          region: "À distance",
                          isOnline: true,
                        })
                      }
                      className="text-xs font-bold text-orange-700 bg-orange-50 hover:bg-orange-100 px-3 py-1 rounded-full transition cursor-pointer"
                    >
                      {t.searchBar.onlineShortcut}
                    </button>
                  </div>

                  {!cityQuery.trim() && (
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {popularCities.map((c) => (
                        <button
                          type="button"
                          key={c.name}
                          onClick={() => handleSelectCity(c)}
                          className={`text-xs font-semibold px-3 py-1.5 rounded-full border transition cursor-pointer ${
                            selectedCity === c.name
                              ? 'bg-orange-600 text-white border-orange-600'
                              : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-orange-400'
                          }`}
                        >
                          {lang === 'ma' ? c.nameMa : c.name}
                        </button>
                      ))}
                    </div>
                  )}

                  {filteredCities.length === 0 ? (
                    <p className="text-xs text-slate-500 py-6 text-center">
                      {t.searchBar.noCityMatch}
                    </p>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-1">
                      {filteredCities.map((city) => {
                        const isSelected = selectedCity === city.name;
                        return (
                          <button
                            type="button"
                            key={`${city.region}-${city.name}`}
                            onClick={() => handleSelectCity(city)}
                            className={`flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-start transition cursor-pointer ${
                              isSelected ? 'bg-orange-50 text-orange-700' : 'hover:bg-slate-50 text-slate-800'
                            }`}
                          >
                            <span className="text-xs font-bold truncate">
                              {lang === 'ma' ? city.nameMa : city.name}
                            </span>
                            <span className="text-[10px] text-slate-400 shrink-0">
                              {city.region}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="hidden lg:block w-px h-10 bg-slate-200" />

            {/* Champ Matière */}
            <div className="flex-1 flex items-center gap-2.5 px-3 py-2 rounded-2xl lg:rounded-full hover:bg-slate-50 transition">
              <BookOpen className="w-4 h-4 text-slate-400 shrink-0" />
              <div className="flex-1 min-w-0">
                <span className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                  {t.searchBar.subjectLabel}
                </span>
                <select
                  value={selectedSubject}
                  onChange={(e) => setSelectedSubject(e.target.value)}
                  className="w-full bg-transparent text-sm font-semibold text-slate-900 focus:outline-none cursor-pointer"
                >
                  <option value="">{t.searchBar.allSubjects}</option>
                  {SUBJECTS.map((sub) => (
                    <option key={sub} value={sub}>{sub}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="hidden lg:block w-px h-10 bg-slate-200" />

            {/* Champ Format */}
            <div className="flex-1 flex items-center gap-2.5 px-3 py-2 rounded-2xl lg:rounded-full hover:bg-slate-50 transition">
              <Laptop className="w-4 h-4 text-slate-400 shrink-0" />
              <div className="flex-1 min-w-0">
                <span className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                  {t.searchBar.formatLabel}
                </span>
                <select
                  value={locationType}
                  onChange={(e) => setLocationType(e.target.value)}
                  className="w-full bg-transparent text-sm font-semibold text-slate-900 focus:outline-none cursor-pointer"
                >
                  <option value="">{t.searchBar.allFormats}</option>
                  <option value="domicile">{t.searchBar.inPerson}</option>
                  <option value="en_ligne">{t.searchBar.online}</option>
                </select>
              </div>
            </div>

            {/* Bouton Rechercher */}
            <button
              type="button"
              onClick={() => {
                setIsCityDropdownOpen(false);
                scrollToId('professeurs');
              }}
              className="inline-flex items-center justify-center gap-2 bg-orange-600 hover:bg-orange-700 text-white font-extrabold px-7 py-4 rounded-2xl lg:rounded-full text-sm shadow-lg transition cursor-pointer shrink-0"
            >
              <Search className="w-4 h-4" />
              {t.searchBar.searchBtn}
            </button>
          </div>
        </div>
      </section>

      {/* ================= STATS ================= */}
      <section className="bg-orange-50 border-y border-orange-100 py-10 px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {t.stats.map((s, i) => (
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
            num={t.section1.num}
            label={t.section1.label}
            title={t.section1.title}
            subtitle={t.section1.subtitle}
          />

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {t.popularSubjects.map((item, idx) => {
              const isActive = selectedSubject === item.filter;
              return (
                <button
                  type="button"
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
                      {isActive ? '✓ ' : ''}{item.count}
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
            num={t.section2.num}
            label={t.section2.label}
            title={t.section2.title}
            subtitle={t.section2.subtitle}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

            <aside className="lg:col-span-3 lg:sticky lg:top-24">
              <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200/85 shadow-sm space-y-5">
                <div className="flex items-center justify-between border-b border-slate-200 pb-3.5">
                  <h3 className="font-bold text-slate-900 flex items-center gap-2 text-sm">
                    <Filter className="w-4 h-4 text-orange-600" />
                    {t.filters.title}
                  </h3>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="text-xs text-slate-500 hover:text-slate-900 font-semibold cursor-pointer flex items-center gap-1 transition group"
                  >
                    <RefreshCcw className="w-3 h-3 group-hover:rotate-180 transition duration-500" />
                    {t.filters.reset}
                  </button>
                </div>

                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5" /> {t.filters.city}
                    </label>
                    <select
                      value={selectedCity}
                      onChange={(e) => {
                        const val = e.target.value;
                        setSelectedCity(val);
                        const match = MOROCCO_CITIES.find((c) => c.name === val);
                        setCityQuery(match ? (lang === 'ma' ? match.nameMa : match.name) : val);
                      }}
                      className={selectClass}
                    >
                      <option value="">{t.filters.allCities}</option>
                      {MOROCCO_CITIES.map((c) => (
                        <option key={c.name} value={c.name}>
                          {lang === 'ma' ? c.nameMa : c.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                      <BookOpen className="w-3.5 h-3.5" /> {t.filters.subject}
                    </label>
                    <select value={selectedSubject} onChange={(e) => setSelectedSubject(e.target.value)} className={selectClass}>
                      <option value="">{t.filters.allSubjects}</option>
                      {SUBJECTS.map((sub, idx) => (
                        <option key={idx} value={sub}>{sub}</option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                      <GraduationCap className="w-3.5 h-3.5" /> {t.filters.level}
                    </label>
                    <select value={selectedLevel} onChange={(e) => setSelectedLevel(e.target.value)} className={selectClass}>
                      <option value="">{t.filters.allLevels}</option>
                      {LEVELS.map((lvl, idx) => (
                        <option key={idx} value={lvl}>{lvl}</option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                      <DollarSign className="w-3.5 h-3.5" /> {t.filters.price}
                    </label>
                    <select value={priceRange} onChange={(e) => setPriceRange(e.target.value)} className={selectClass}>
                      <option value="">{t.filters.allPrices}</option>
                      {t.filters.priceRanges.map((pr) => (
                        <option key={pr.value} value={pr.value}>{pr.label}</option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                      <Laptop className="w-3.5 h-3.5" /> {t.filters.location}
                    </label>
                    <select value={locationType} onChange={(e) => setLocationType(e.target.value)} className={selectClass}>
                      <option value="">{t.filters.allLocations}</option>
                      <option value="domicile">{t.filters.inPerson}</option>
                      <option value="en_ligne">{t.filters.online}</option>
                    </select>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-200 text-center">
                  <span className="font-bold bg-orange-100 text-orange-800 px-3.5 py-1.5 rounded-full text-xs inline-block">
                    {professors.length} {t.filters.found}
                  </span>
                </div>
              </div>
            </aside>

            <div className="lg:col-span-9">
              {loading ? (
                <div className="bg-slate-50 rounded-3xl border border-slate-200/80 p-16 text-center flex flex-col items-center justify-center gap-3">
                  <Loader2 className="w-8 h-8 text-orange-600 animate-spin" />
                  <p className="text-sm font-semibold text-slate-600">{t.loading}</p>
                </div>
              ) : professors.length === 0 ? (
                <div className="bg-slate-50 rounded-3xl border border-slate-200/80 p-16 text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-white text-slate-700 flex items-center justify-center mx-auto shadow-xs">
                    <Search className="w-6 h-6" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-base font-bold text-slate-900">{t.noResultsTitle}</p>
                    <p className="text-xs text-slate-500">{t.noResultsDesc}</p>
                  </div>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="bg-white text-slate-800 text-xs font-bold px-5 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-100 transition cursor-pointer shadow-xs"
                  >
                    {t.filters.reset}
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {professors.map((prof) => {
                    const nomField = prof.Nom || prof.nom || '';
                    const prenomField = prof.Prénom || prof.prenom || '';
                    const fullName = (nomField || prenomField) ? `${prenomField} ${nomField}`.trim() : (prof.name || t.defaultTeacher);
                    const photo = prof.photo_URL || prof.photo_url || prof.photo || prof.avatar_url;
                    const city = formatCleanText(prof.ville || prof.city) || t.defaultCity;
                    const subject = formatCleanText(prof.matiere || prof.subject) || t.defaultSubject;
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
                            {t.verified}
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
                                <span>5 (6 {t.reviewsSuffix})</span>
                              </div>
                              <span className="bg-emerald-50 text-emerald-700 border border-emerald-200/60 px-2.5 py-0.5 rounded-full text-[10px]">
                                {t.available}
                              </span>
                            </div>
                            <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed font-medium">
                              <strong className="text-slate-900">{subject}</strong> {levelText ? `- ${t.levelPrefix} ${levelText}. ` : ''}{t.teacherBioSuffix}
                            </p>
                          </div>

                          <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                            <div>
                              <div className="text-sm font-black text-slate-900">
                                {price} MAD<span className="text-[10px] font-normal text-slate-500">/h</span>
                              </div>
                              <div className="text-[10px] font-bold text-orange-700">{t.freeFirst}</div>
                            </div>
                            <span className="inline-flex items-center gap-1 text-xs font-extrabold text-orange-700 group-hover:gap-2 transition-all">
                              {t.viewProfile} <ChevronRight className="w-3.5 h-3.5" />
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
            num={t.section3.num}
            label={t.section3.label}
            title={t.section3.title}
            subtitle={t.section3.subtitle}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.whyUs.map((item, idx) => {
              const Icon = WHY_US_ICONS[idx];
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
            num={t.section4.num}
            label={t.section4.label}
            title={t.section4.title}
            subtitle={t.section4.subtitle}
          />

          <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8">
            <div aria-hidden className="hidden md:block absolute top-[3.25rem] left-[16%] right-[16%] border-t-2 border-dashed border-orange-200" />
            {t.steps.map((step) => (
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
          <SectionHeader num={t.section5.num} label={t.section5.label} title={t.section5.title} />

          <div className="space-y-4">
            {t.faqItems.map((item, index) => (
              <div key={index} className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(openFaqIndex === index ? null : index)}
                  className="w-full p-6 text-start font-extrabold text-slate-900 flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-50"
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
            {t.faqMoreStart}{' '}
            <Link href={ROUTES.contact} className="font-extrabold text-orange-700 hover:text-orange-800 underline underline-offset-2">
              {t.faqMoreLink}
            </Link>
          </p>
        </div>
      </section>

      {/* ================= 6. BANNIÈRE PROFESSEURS (ORANGE) ================= */}
      <section className="bg-gradient-to-br from-orange-500 to-orange-600 py-16 px-4 sm:px-8 text-white relative overflow-hidden">
        <span aria-hidden className="absolute -left-4 -top-8 font-serif font-black text-[11rem] leading-none text-white/10 select-none pointer-events-none">∑</span>
        <span aria-hidden className="absolute -right-2 -bottom-10 font-serif font-black text-[11rem] leading-none text-white/10 select-none pointer-events-none">π</span>

        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center relative z-10">
          <div className="space-y-5 text-center md:text-start">
            <div className="inline-flex items-center gap-2 bg-white/15 border border-white/30 px-4 py-1.5 rounded-full text-xs font-bold">
              <UserPlus className="w-3.5 h-3.5" />
              {t.banner.badge}
            </div>
            <h2 className="text-2xl sm:text-4xl font-black tracking-tight">
              {t.banner.title}
            </h2>
            <p className="text-sm sm:text-base text-orange-50 leading-relaxed">
              {t.banner.desc}
            </p>
            <Link
              href={ROUTES.becomeTeacher}
              className="inline-flex items-center gap-2 bg-white text-slate-900 hover:bg-orange-50 font-extrabold px-7 py-4 rounded-2xl text-xs sm:text-sm shadow-xl transition-all duration-300 hover:-translate-y-1 group"
            >
              {t.banner.cta}
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition duration-200" />
            </Link>
          </div>

          <ul className="space-y-3">
            {t.banner.benefits.map((text, i) => {
              const Icon = TEACHER_BENEFIT_ICONS[i];
              return (
                <li key={i} className="flex items-center gap-4 bg-white/15 border border-white/25 rounded-2xl px-5 py-4">
                  <div className="w-10 h-10 rounded-xl bg-white text-orange-600 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-sm font-bold">{text}</span>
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
        setHelpSection={(section) => setHelpSection(section as HelpSectionType)}
      />

    </main>
  );
}
