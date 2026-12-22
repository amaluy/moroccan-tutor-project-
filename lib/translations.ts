type Lang = 'en' | 'ma';

const TRANSLATIONS: Record<Lang, {
  badge: string;
  heroTitle: string;
  heroDescStart: string;
  heroDescBold: string;
  heroDescEnd: string;
  ctaFind: string;
  verifiedProfiles: string;
  zeroFees: string;
  typingWords: string[];
  stats: { v: string; l: string }[];
  section1: { label: string; title: string; subtitle: string };
  section2: { label: string; title: string; subtitle: string };
  filters: {
    title: string;
    reset: string;
    subject: string;
    allSubjects: string;
    level: string;
    allLevels: string;
    price: string;
    allPrices: string;
    location: string;
    allLocations: string;
    inPerson: string;
    online: string;
    found: string;
  };
  loading: string;
  noResultsTitle: string;
  noResultsDesc: string;
  available: string;
  verified: string;
  freeFirst: string;
  viewProfile: string;
}> = {
  en: {
    badge: "Morocco's #1 tailored tutoring platform",
    heroTitle: "Find the best teacher",
    heroDescStart: "Browse freely among our qualified teachers across Morocco. ",
    heroDescBold: "No agency fees, 0 DH commission",
    heroDescEnd: ": contact your ideal tutor directly.",
    ctaFind: "Find my teacher",
    verifiedProfiles: "Verified Profiles",
    zeroFees: "0 DH fees",
    typingWords: ["in Math", "in French", "in English", "in Physics", "in Biology", "in Arabic"],
    stats: [
      { v: "100%", l: "No agency fees" },
      { v: "Verified", l: "Diplomas & IDs" },
      { v: "All Morocco", l: "Every city" },
      { v: "1st class", l: "Usually free" },
    ],
    section1: {
      label: "Subjects",
      title: "Explore by popular subject",
      subtitle: "Click on a subject to immediately view available teachers.",
    },
    section2: {
      label: "Teachers",
      title: "Our teachers in Morocco",
      subtitle: "Refine your search: results update automatically.",
    },
    filters: {
      title: "Filters",
      reset: "Reset",
      subject: "Subject",
      allSubjects: "All subjects",
      level: "Education level",
      allLevels: "All levels",
      price: "Hourly rate",
      allPrices: "All prices",
      location: "Class location",
      allLocations: "All locations",
      inPerson: "At home",
      online: "Online",
      found: "teacher(s) found",
    },
    loading: "Searching for teachers...",
    noResultsTitle: "No teacher found",
    noResultsDesc: "No profile matches your current criteria.",
    available: "Available",
    verified: "Verified",
    freeFirst: "1st class free",
    viewProfile: "View profile",
  },
  ma: {
    badge: "المنصة رقم 1 للدعم المدرسي فالمغرب",
    heroTitle: "لقى أحسن أستاذ",
    heroDescStart: "قلّب بحرية بين الأساتذة المؤهلين ديالنا فالمغرب كامل. ",
    heroDescBold: "بلا مصاريف وكالة، 0 درهم عمولة",
    heroDescEnd: ": تواصل مباشرة مع الأستاذ اللي يناسبك.",
    ctaFind: "لقى الأستاذ ديالي",
    verifiedProfiles: "بروفيلات موثّقة",
    zeroFees: "0 درهم مصاريف",
    typingWords: ["فـ الماط", "فـ الفرنسية", "فـ الإنجليزية", "فـ الفيزيك", "فـ علوم الحياة", "فـ العربية"],
    stats: [
      { v: "100%", l: "بلا مصاريف وكالة" },
      { v: "موثّقين", l: "ديبلومات وهويات" },
      { v: "المغرب كامل", l: "جميع المدن" },
      { v: "أول حصة", l: "غالباً فابور" },
    ],
    section1: {
      label: "المواد",
      title: "تصفّح حسب المواد المشهورة",
      subtitle: "كليكي على المادة اللي بغيتي باش تشوف الأساتذة المتاحين مباشرة.",
    },
    section2: {
      label: "الأساتذة",
      title: "الأساتذة ديالنا فالمغرب",
      subtitle: "حدد البحث ديالك: النتائج كتحدث تلقائياً.",
    },
    filters: {
      title: "الفلتر",
      reset: "إعادة تعيين",
      subject: "المادة",
      allSubjects: "جميع المواد",
      level: "المستوى الدراسي",
      allLevels: "جميع المستويات",
      price: "الثمن للساعة",
      allPrices: "جميع الأثمنة",
      location: "مكان الحصة",
      allLocations: "جميع الأماكن",
      inPerson: "فالدار",
      online: "عن بُعد",
      found: "أستاذ(ة) لقيناهم",
    },
    loading: "كنقلّبو على الأساتذة...",
    noResultsTitle: "مالقينا تا أستاذ",
    noResultsDesc: "ما كاين تا بروفيل كيوافق هاد المعايير.",
    available: "متاح",
    verified: "موثّق",
    freeFirst: "أول حصة فابور",
    viewProfile: "شوف البروفيل",
  }
};
