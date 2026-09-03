import { useState } from 'react';
import {
  ArrowLeft,
  ChevronDown,
  Clock3,
  Facebook,
  Fish,
  Instagram,
  MapPin,
  Menu as MenuIcon,
  MessageCircle,
  Phone,
  ShieldCheck,
  Utensils,
  Waves,
  X,
} from 'lucide-react';

type MenuItem = {
  name: string;
  hall?: string;
  takeaway?: string;
  note?: string;
};

type MenuCategory = {
  id: string;
  name: string;
  items: MenuItem[];
};

const logoPath = '/images/لوقو.jpg';
const heroImage = '/images/صور_عاديه_(9).jpg';
const dishImages = [
  '/images/صور_عاديه_(1).jpg',
  '/images/صور_عاديه_(2).jpg',
  '/images/صور_عاديه_(3).jpg',
  '/images/صور_عاديه_(4).jpg',
  '/images/صور_عاديه_(5).jpg',
  '/images/صور_عاديه_(6).jpg',
  '/images/صور_عاديه_(7).jpg',
  '/images/صور_عاديه_(8).jpg',
  '/images/صور_عاديه_(10).jpg',
  '/images/صور_عاديه_(11).jpg',
  '/images/صور_عاديه_(12).jpg',
  '/images/صور_عاديه_(13).jpg',
  '/images/صور_عاديه_(14).jpg',
  '/images/صور_عاديه_(15).jpg',
  '/images/صور_عاديه_(16).jpg',
  '/images/صور_عاديه_(17).jpg',
];
const heroFeatureImage = '/images/صور_عاديه_(1).jpg';
const phone = '0799663077';
const whatsappLink = 'https://wa.me/962799663077';
const facebookLink = 'https://www.facebook.com/Alzawraq.seafood';
const mapLink = 'https://maps.app.goo.gl/GnGDWuiuvBF2b83r9';

const menuCategories: MenuCategory[] = [
  {
    id: 'soups',
    name: 'الشوربات',
    items: [
      { name: 'شوربة جمبري', hall: '4.00', takeaway: '3.50' },
      { name: 'شوربة سي فود بالكريما', hall: '3.50', takeaway: '3.00' },
      { name: 'شوربة سي فود بدون كريما', hall: '3.50', takeaway: '3.00' },
    ],
  },
  {
    id: 'cold',
    name: 'مقبلات باردة وسلطات',
    items: [
      { name: 'حمص', hall: '1.00', takeaway: '1.00' },
      { name: 'متبل', hall: '1.00', takeaway: '1.00' },
      { name: 'بابا غنوج', hall: '1.50', takeaway: '1.50' },
      { name: 'طحينية', hall: '1.00', takeaway: '1.00' },
      { name: 'بقدونسية', hall: '1.00', takeaway: '1.00' },
      { name: 'كبس مشكل', hall: '1.00', takeaway: '1.00' },
      { name: 'محمرة', hall: '1.50', takeaway: '1.00' },
      { name: 'تبولة', hall: '2.00', takeaway: '1.50' },
      { name: 'فتوش', hall: '2.00', takeaway: '1.50' },
      { name: 'سلطة جرجير', hall: '2.00', takeaway: '1.50' },
      { name: 'سلطة يونانية', hall: '3.00', takeaway: '2.50' },
      { name: 'سلطة جرجير بالأناناس', hall: '2.50', takeaway: '2.00' },
      { name: 'سلطة عربية', hall: '2.00', takeaway: '1.50' },
      { name: 'سلطة حارة تركية', hall: '1.50', takeaway: '1.00' },
    ],
  },
  {
    id: 'hot',
    name: 'مقبلات ساخنة',
    items: [
      { name: 'كبة مقلية', hall: '0.75', takeaway: '0.60' },
      { name: 'بطاطا حارة', hall: '1.50', takeaway: '1.25' },
      { name: 'بطاطا مقلية', hall: '1.00', takeaway: '1.00' },
      { name: 'بطاطا ويدجز', hall: '1.50', takeaway: '1.50' },
      { name: 'يلنجي', hall: '1.50', takeaway: '1.50' },
    ],
  },
  {
    id: 'sea-salads',
    name: 'سلطات بحرية',
    items: [
      { name: 'سلطة سي فود', hall: '7.00', takeaway: '6.00' },
      { name: 'سلطة كالماري', hall: '6.00', takeaway: '5.00' },
      { name: 'سلطة جمبري', hall: '7.00', takeaway: '6.00' },
      { name: 'سلطة جمبري أفوكادو', hall: '8.00', takeaway: '7.00' },
      { name: 'سلطة كراب', hall: '6.00', takeaway: '5.00' },
      { name: 'سلطة سيزر جمبري', hall: '7.00', takeaway: '6.00' },
    ],
  },
  {
    id: 'specials',
    name: 'أكلاتنا الخاصة',
    items: [
      { name: 'صاجية الزورق', hall: '8.50', takeaway: '7.50' },
      { name: 'برغر الزورق', hall: '4.50', takeaway: '4.50' },
      { name: 'فتوتشيني', hall: '7.00', takeaway: '6.00' },
      { name: 'مقرمشات', hall: '7.00', takeaway: '6.00' },
      { name: 'فتة جمبري', hall: '8.00', takeaway: '7.00' },
    ],
  },
  {
    id: 'casseroles',
    name: 'طواجن حمرا / كريما',
    items: [
      { name: 'طاجن فيلية (كريما / صلصة)', hall: '7.00', takeaway: '7.00' },
      { name: 'طاجن جمبري (كريما / صلصة)', hall: '9.00', takeaway: '9.00' },
      { name: 'طاجن كالماري (الصلصة الحارة)', hall: '7.00', takeaway: '7.00' },
      { name: 'طاجن مشكل سي فود', hall: '8.00', takeaway: '8.00' },
    ],
  },
  {
    id: 'rice',
    name: 'الأرز',
    items: [
      { name: 'أرز صيادية', note: 'حسب الحجم' },
      { name: 'أرز بحري', note: 'حسب الحجم' },
      { name: 'بايلا', note: 'حسب الوزن / حجز مسبق / حسب الطلب' },
    ],
  },
  {
    id: 'bucket',
    name: 'السطل البحري',
    items: [
      { name: 'سطل بحري بالكريما', hall: '16.00', takeaway: '15.00' },
      { name: 'سطل بحري بالثوم والليمون', hall: '16.00', takeaway: '15.00' },
      { name: 'سطل بحري مع صوص أحمر (حار / عادي)', hall: '16.00', takeaway: '15.00' },
    ],
  },
  {
    id: 'meals',
    name: 'الوجبات',
    items: [
      { name: 'كالماري مقلي / بانية (300 غم)', hall: '5.50', takeaway: '5.00' },
      { name: 'جمبري مقلي / بانية / مشوي (300 غم)', hall: '8.00', takeaway: '7.50' },
      { name: 'فيلية مشوي / مقلي / بالأعشاب والخضار (300 غم)', hall: '7.50', takeaway: '7.00' },
      { name: 'وجبة دنيس مقلي / مشوي', hall: '7.50', takeaway: '7.00' },
      { name: 'وجبة سالمون (300 غم)', hall: '8.00', takeaway: '7.50' },
    ],
  },
  {
    id: 'by-weight',
    name: 'وجبات متنوعة حسب الوزن',
    items: [
      { name: 'الفيلية', note: 'فيلية مقلي، فيلية مشوي، فيلية مطفى بالثوم والليمون، فش اند شيبس، بطحينية، بالكريمة والفطر' },
      { name: 'الأسماك', note: 'سمك مشوي، سمك مقلي، سمك بالفرن' },
      { name: 'كالماري', note: 'كالماري مقلي، كالماري مشوي، كالماري محشي، مطفى بالثوم والليمون' },
      { name: 'جمبري', note: 'جمبري مشوي، مقلي، بالثوم والليمون، ديناميت، طمبورة، بالكريمة والفطر' },
      { name: 'داينمت شرم', hall: '8.00', takeaway: '7.00' },
      { name: 'المحار', note: 'محار مشوي، مطفى بالثوم والليمون، بالجبنة' },
    ],
  },
  {
    id: 'drinks',
    name: 'المشروبات',
    items: [
      { name: 'ليمون ونعنع', hall: '2.00', takeaway: '1.75' },
      { name: 'برتقال', hall: '2.00', takeaway: '1.75' },
      { name: 'قهوة تركية', hall: '1.00' },
      { name: 'شاي', hall: '0.75' },
      { name: 'مشروبات غازية', hall: '0.35', takeaway: '0.30' },
      { name: 'مياه معدنية صغيرة', hall: '0.25', takeaway: '0.25' },
    ],
  },
];

const menuTranslations: Record<string, string> = {
  الشوربات: 'Soups',
  'شوربة جمبري': 'Shrimp soup',
  'شوربة سي فود بالكريما': 'Creamy seafood soup',
  'شوربة سي فود بدون كريما': 'Seafood soup without cream',
  'مقبلات باردة وسلطات': 'Cold appetizers & salads',
  حمص: 'Hummus',
  متبل: 'Moutabal',
  'بابا غنوج': 'Baba ghanoush',
  طحينية: 'Tahini',
  بقدونسية: 'Parsley salad',
  'كبس مشكل': 'Mixed pickles',
  محمرة: 'Muhammara',
  تبولة: 'Tabbouleh',
  فتوش: 'Fattoush',
  'سلطة جرجير': 'Arugula salad',
  'سلطة يونانية': 'Greek salad',
  'سلطة جرجير بالأناناس': 'Arugula & pineapple salad',
  'سلطة عربية': 'Arabic salad',
  'سلطة حارة تركية': 'Turkish spicy salad',
  'مقبلات ساخنة': 'Hot appetizers',
  'كبة مقلية': 'Fried kibbeh',
  'بطاطا حارة': 'Spicy potatoes',
  'بطاطا مقلية': 'French fries',
  'بطاطا ويدجز': 'Potato wedges',
  يلنجي: 'Yalanji',
  'سلطات بحرية': 'Seafood salads',
  'سلطة سي فود': 'Seafood salad',
  'سلطة كالماري': 'Calamari salad',
  'سلطة جمبري': 'Shrimp salad',
  'سلطة جمبري أفوكادو': 'Shrimp avocado salad',
  'سلطة كراب': 'Crab salad',
  'سلطة سيزر جمبري': 'Shrimp Caesar salad',
  'أكلاتنا الخاصة': 'Our specialties',
  'صاجية الزورق': 'Al-Zawraq sajiyah',
  'برغر الزورق': 'Al-Zawraq burger',
  فتوتشيني: 'Fettuccine',
  مقرمشات: 'Crunchy seafood',
  'فتة جمبري': 'Shrimp fatteh',
  'طواجن حمرا / كريما': 'Red sauce / cream casseroles',
  'طاجن فيلية (كريما / صلصة)': 'Fillet casserole (cream / sauce)',
  'طاجن جمبري (كريما / صلصة)': 'Shrimp casserole (cream / sauce)',
  'طاجن كالماري (الصلصة الحارة)': 'Calamari casserole (spicy sauce)',
  'طاجن مشكل سي فود': 'Mixed seafood casserole',
  الأرز: 'Rice',
  'أرز صيادية': 'Sayadieh rice',
  'أرز بحري': 'Seafood rice',
  بايلا: 'Paella',
  'السطل البحري': 'Seafood bucket',
  'سطل بحري بالكريما': 'Creamy seafood bucket',
  'سطل بحري بالثوم والليمون': 'Seafood bucket with garlic & lemon',
  'سطل بحري مع صوص أحمر (حار / عادي)': 'Seafood bucket with red sauce (spicy / regular)',
  الوجبات: 'Meals',
  'كالماري مقلي / بانية (300 غم)': 'Fried / breaded calamari (300 g)',
  'جمبري مقلي / بانية / مشوي (300 غم)': 'Fried / breaded / grilled shrimp (300 g)',
  'فيلية مشوي / مقلي / بالأعشاب والخضار (300 غم)': 'Grilled / fried fillet with herbs & vegetables (300 g)',
  'وجبة دنيس مقلي / مشوي': 'Fried / grilled sea bream meal',
  'وجبة سالمون (300 غم)': 'Salmon meal (300 g)',
  'وجبات متنوعة حسب الوزن': 'Weight-based meals',
  الفيلية: 'Fillet',
  'الأسماك': 'Fish',
  كالماري: 'Calamari',
  جمبري: 'Shrimp',
  'داينمت شرم': 'Dynamite shrimp',
  المحار: 'Oysters',
  المشروبات: 'Drinks',
  'ليمون ونعنع': 'Lemon & mint',
  برتقال: 'Orange juice',
  'قهوة تركية': 'Turkish coffee',
  شاي: 'Tea',
  'مشروبات غازية': 'Soft drinks',
  'مياه معدنية صغيرة': 'Small mineral water',
  'حسب الحجم': 'By size',
  'حسب الوزن / حجز مسبق / حسب الطلب': 'By weight / advance booking / upon request',
  'فيلية مقلي، فيلية مشوي، فيلية مطفى بالثوم والليمون، فش اند شيبس، بطحينية، بالكريمة والفطر': 'Fried fillet, grilled fillet, fillet with garlic & lemon, fish & chips, tahini, cream & mushrooms',
  'سمك مشوي، سمك مقلي، سمك بالفرن': 'Grilled fish, fried fish, oven-baked fish',
  'كالماري مقلي، كالماري مشوي، كالماري محشي، مطفى بالثوم والليمون': 'Fried calamari, grilled calamari, stuffed calamari, garlic & lemon calamari',
  'جمبري مشوي، مقلي، بالثوم والليمون، ديناميت، طمبورة، بالكريمة والفطر': 'Grilled shrimp, fried shrimp, garlic & lemon, dynamite, tambora, cream & mushrooms',
  'محار مشوي، مطفى بالثوم والليمون، بالجبنة': 'Grilled oysters, garlic & lemon, with cheese',
};

const menuLabel = (value: string, isEnglish: boolean) => (isEnglish ? menuTranslations[value] ?? value : value);

function App() {
  const [isEnglish, setIsEnglish] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('soups');

  const t = (arabic: string, english: string) => (isEnglish ? english : arabic);
  const navigation = [
    { href: '#home', ar: 'الرئيسية', en: 'Home' },
    { href: '#menu', ar: 'تصفح المنيو', en: 'Menu' },
    { href: '#kitchen', ar: 'من مطبخنا', en: 'From our kitchen' },
    { href: '#story', ar: 'من نحن', en: 'Our story' },
    { href: '#contact', ar: 'الموقع والتواصل', en: 'Contact' },
  ];

  const activeMenu = menuCategories.find((category) => category.id === activeCategory) ?? menuCategories[0];

  return (
    <div dir={isEnglish ? 'ltr' : 'rtl'} className="min-h-screen overflow-hidden bg-[#fbfaf7] text-[#102d42]">
      <header className="absolute inset-x-0 top-0 z-50">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 lg:px-8">
          <a href="#home" className="flex items-center gap-3" aria-label={t('العودة للرئيسية', 'Back to home')}><div className="logo-frame flex h-14 w-20 items-center justify-center overflow-hidden rounded-2xl bg-white px-1 shadow-lg ring-2 ring-white/30"><img src={logoPath} alt={t('شعار مطعم الزورق', 'Al-Zawraq logo')} className="h-full w-full object-contain" /></div><div className="hidden text-white sm:block"><span className="block text-base font-black leading-tight">{t('مطعم الزورق للمأكولات البحرية', 'Al-Zawraq Seafood Restaurant')}</span><span className="mt-1 block text-[10px] font-semibold tracking-[0.16em] text-cyan-100">SEAFOOD</span></div></a>
          <nav className="hidden items-center gap-7 text-sm font-semibold text-white/90 lg:flex">{navigation.map((item) => <a key={item.href} href={item.href} className="nav-link">{t(item.ar, item.en)}</a>)}</nav>
          <div className="flex items-center gap-2"><button type="button" onClick={() => setIsEnglish((value) => !value)} className="rounded-full border border-white/30 px-4 py-2 text-xs font-bold text-white transition hover:bg-white/15">{isEnglish ? 'العربية' : 'English'}</button><a href={`tel:${phone}`} className="hidden items-center gap-2 rounded-full bg-[#f47c4d] px-5 py-3 text-sm font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-[#ff8e60] sm:flex"><Phone size={16} /> {t('اتصل بنا', 'Call us')}</a><button type="button" onClick={() => setIsMenuOpen((open) => !open)} aria-label={t('فتح القائمة', 'Open menu')} className="rounded-full border border-white/30 p-3 text-white lg:hidden">{isMenuOpen ? <X size={21} /> : <MenuIcon size={21} />}</button></div>
        </div>
        {isMenuOpen && <div className="mx-4 rounded-2xl border border-white/10 bg-[#102d42]/95 p-4 shadow-2xl backdrop-blur-xl lg:hidden">{navigation.map((item) => <a key={item.href} href={item.href} onClick={() => setIsMenuOpen(false)} className="block border-b border-white/10 px-3 py-3.5 text-sm font-semibold text-white last:border-0">{t(item.ar, item.en)}</a>)}</div>}
      </header>

      <main>
        <section id="home" className="hero-section relative isolate flex min-h-[720px] items-center overflow-hidden bg-[#0b2638] pt-28"><div className="hero-image absolute inset-0 -z-20" /><div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(8,28,42,.25),rgba(8,28,42,.88))]" /><div className="mx-auto grid w-full max-w-7xl items-center gap-16 px-5 pb-24 lg:grid-cols-[1.1fr_.9fr] lg:px-8 lg:pb-28"><div className="max-w-2xl text-white"><div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-200/30 bg-cyan-100/10 px-4 py-2 text-xs font-semibold text-cyan-100 backdrop-blur-sm"><Waves size={15} /> {t('من أعمق البحار.. لأشهى الموائد', 'From the deepest seas to the finest tables')}</div><h1 className="max-w-2xl text-5xl font-black leading-[1.15] tracking-tight md:text-7xl">{t('طعم البحر الأصيل', 'Authentic seafood flavor')}<br /><span className="text-[#ff9b70]">{t('بأيدي خبراء المأكولات البحرية', 'crafted by seafood experts')}</span></h1><p className="mt-7 max-w-lg text-base leading-8 text-slate-200 md:text-lg">{t('في مطعم الزورق، نختار أجود المكونات ونحضّرها بالطريقة التي تحبها، لتعيش تجربة بحرية أصيلة في قلب الكرك.', 'At Al-Zawraq, we choose the finest ingredients and prepare them your way for an authentic seafood experience in Karak.')}</p><div className="mt-9 flex flex-wrap gap-3"><a href="#menu" className="group flex items-center gap-3 rounded-full bg-[#f47c4d] px-6 py-4 text-sm font-extrabold text-white shadow-xl transition hover:-translate-y-1 hover:bg-[#ff9167]">{t('تصفح المنيو', 'Browse the menu')} <ArrowLeft size={17} className="transition group-hover:-translate-x-1" /></a><a href="#kitchen" className="flex items-center gap-3 rounded-full border border-cyan-100/40 bg-cyan-100/10 px-6 py-4 text-sm font-extrabold text-white backdrop-blur-sm transition hover:bg-cyan-100/20"><Utensils size={17} /> {t('من مطبخنا', 'From our kitchen')}</a><a href={whatsappLink} target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-full border border-white/35 bg-white/10 px-6 py-4 text-sm font-extrabold text-white backdrop-blur-sm transition hover:bg-white/20"><MessageCircle size={17} /> {t('اطلب عبر الواتساب', 'Order on WhatsApp')}</a></div><div className="mt-12 grid gap-4 border-t border-white/15 pt-6 text-sm text-slate-200 md:grid-cols-2"><span className="flex items-center gap-3"><span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-cyan-200"><Fish size={16} /></span>{t('مشوي، مقلي، أو في الفرن.. نعدّه لك بطريقتك المفضلة', 'Grilled, fried, or baked — prepared your favorite way')}</span><span className="flex items-center gap-3"><span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-cyan-200"><ShieldCheck size={16} /></span>{t('وجبات متكاملة ومعدّة لعشاق المأكولات البحرية على أصولها', 'Complete meals made for true seafood lovers')}</span></div></div><div className="hidden justify-end lg:flex"><div className="relative h-[420px] w-[350px] rotate-2 overflow-hidden rounded-[2rem] border border-white/25 bg-white/10 p-3 shadow-2xl backdrop-blur-sm"><img src={heroFeatureImage} alt={t('طبق من مطبخ الزورق', 'A dish from Al-Zawraq kitchen')} className="h-full w-full rounded-[1.5rem] object-cover" /><div className="absolute bottom-7 right-7 max-w-[240px] rounded-2xl bg-white/95 px-5 py-4 text-[#102d42] shadow-xl"><p className="text-sm font-black">{t('طعم الزورق للمأكولات البحرية', 'Al-Zawraq seafood taste')}</p><p className="mt-1 text-[11px] text-[#6d808a]">{t('أهلاً بكم يومياً من 9:30 صباحاً', 'Welcome daily from 9:30 AM')}</p></div></div></div></div><a href="#story" className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] font-bold tracking-widest text-white/70 md:flex"><span>{t('اكتشف قصتنا', 'Discover our story')}</span><ChevronDown size={16} className="animate-bounce" /></a></section>

        <section id="story" className="bg-[#fbfaf7] py-24 md:py-32"><div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-[.85fr_1.15fr] lg:px-8"><div className="relative mx-auto w-full max-w-md lg:mx-0"><div className="absolute -right-5 -top-5 h-full w-full rounded-[2rem] border border-[#d3e3e5]" /><img src={dishImages[0]} alt={t('طبق من مطبخ الزورق', 'A dish from Al-Zawraq kitchen')} className="relative h-[380px] w-full rounded-[2rem] object-cover shadow-xl md:h-[460px]" /><div className="absolute -bottom-7 -left-5 rounded-2xl bg-[#0f6a83] px-6 py-5 text-white shadow-xl"><p className="text-2xl font-black">{t('على طريقتك', 'Your way')}</p><p className="mt-1 text-xs text-cyan-100">{t('طعم يستحق التجربة', 'A taste worth trying')}</p></div></div><div><p className="section-kicker">{t('قصتنا مع البحر', 'Our story')}</p><h2 className="section-title mt-4 max-w-xl">{t('خبرة تُحضرها،', 'Experience prepared')}<br /><span>{t('ونكهة تتذكرها.', 'for a taste you remember.')}</span></h2><p className="mt-6 max-w-xl text-[15px] font-bold leading-8 text-[#0f6a83]">{t('طعم البحر الأصيل بأيدي خبراء المأكولات البحرية', 'Authentic seafood flavor crafted by seafood experts')}</p><div className="mt-9 grid gap-5 sm:grid-cols-2"><div className="flex gap-4"><span className="feature-icon"><Fish size={20} /></span><div><h3 className="font-extrabold">{t('سمك طازج', 'Fresh fish')}</h3><p className="mt-1 text-xs leading-6 text-[#728490]">{t('اختيار يومي بعناية.', 'Carefully selected daily.')}</p></div></div><div className="flex gap-4"><span className="feature-icon"><Utensils size={20} /></span><div><h3 className="font-extrabold">{t('وصفات أصيلة', 'Authentic recipes')}</h3><p className="mt-1 text-xs leading-6 text-[#728490]">{t('مشوي أو مقلي أو بالفرن.', 'Grilled, fried, or baked.')}</p></div></div></div></div></div></section>

        <section id="menu" className="bg-[#f1f6f5] py-24 md:py-32"><div className="mx-auto max-w-7xl px-5 lg:px-8"><div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end"><div><p className="section-kicker">{t('قائمة الزورق', 'Al-Zawraq menu')}</p><h2 className="section-title mt-4">{t('اختيارات تفتح النفس.', 'Something for every craving.')}</h2><p className="mt-4 max-w-xl text-sm leading-7 text-[#71838b]">{t('تصفح قائمتنا واختر ما يناسبك من أطباق البحر الطازجة، مع أسعار واضحة للصالة والسفري.', 'Explore fresh seafood favorites with clear dine-in and takeaway prices.')}</p></div><div className="rounded-2xl border border-[#cfe1dd] bg-white px-5 py-4 text-xs leading-6 text-[#627781]"><strong className="block text-[#102d42]">{t('الوجبات تشمل', 'Meals include')}</strong>{t('صحن أرز صغير + سلطة بقدونسية أو طحينية', 'Small rice plate + parsley salad or tahini')}</div></div><div className="mt-12 grid gap-8 lg:grid-cols-[220px_1fr]"><aside className="flex gap-2 overflow-x-auto pb-2 lg:block lg:space-y-2 lg:overflow-visible">{menuCategories.map((category) => <button key={category.id} type="button" onClick={() => setActiveCategory(category.id)} className={`whitespace-nowrap rounded-2xl px-4 py-3 text-right text-xs font-bold transition lg:block lg:w-full ${activeCategory === category.id ? 'bg-[#102d42] text-white shadow-lg' : 'bg-white text-[#687d89] hover:bg-[#dfeceb]'}`}>{menuLabel(category.name, isEnglish)}</button>)}</aside><div className="overflow-hidden rounded-[2rem] bg-white shadow-[0_16px_50px_rgba(16,45,66,.08)]"><div className="grid grid-cols-[1fr_90px_90px] gap-3 border-b border-[#e1ebe7] bg-[#e8f2ef] px-4 py-4 text-[11px] font-black text-[#0f6a83] sm:grid-cols-[1fr_120px_120px] sm:px-6"><span>{menuLabel(activeMenu.name, isEnglish)}</span><span className="text-center">{t('الصالة', 'Dine-in')}<small className="mt-1 block font-normal text-[#819198]">{t('د.أ', 'JD')}</small></span><span className="text-center">{t('السفري', 'Takeaway')}<small className="mt-1 block font-normal text-[#819198]">{t('د.أ', 'JD')}</small></span></div>{activeMenu.items.map((item, index) => <div key={item.name} className={`grid grid-cols-[1fr_90px_90px] gap-3 px-4 py-5 sm:grid-cols-[1fr_120px_120px] sm:px-6 ${index % 2 ? 'bg-[#fcfdfc]' : ''}`}><div><h3 className="text-sm font-extrabold text-[#102d42]">{menuLabel(item.name, isEnglish)}</h3>{item.note && <p className="mt-1 text-xs leading-6 text-[#7e8f95]">{menuLabel(item.note, isEnglish)}</p>}</div><span className="self-center text-center text-sm font-black text-[#f47c4d]">{item.hall ?? '—'}</span><span className="self-center text-center text-sm font-black text-[#f47c4d]">{item.takeaway ?? (item.hall ? '—' : t('حسب الطلب', 'Upon request'))}</span></div>)}</div></div></div></section>

        <section id="kitchen" className="bg-[#102d42] py-24 text-white md:py-32"><div className="mx-auto max-w-7xl px-5 lg:px-8"><div className="flex flex-col items-center text-center"><p className="text-xs font-bold tracking-widest text-cyan-200">{t('من مطبخنا', 'FROM OUR KITCHEN')}</p><h2 className="mt-4 text-4xl font-black">{t('صور من أطباقنا.', 'A look at our dishes.')}</h2><p className="mt-4 max-w-xl text-sm leading-7 text-slate-300">{t('نحضّر كل طبق بعناية ليصل إليكم ساخناً، طازجاً، وبالنكهة التي تحبونها.', 'Every dish is prepared with care to arrive fresh, hot, and full of flavor.')}</p></div><div className="mt-12 grid gap-5 sm:grid-cols-2 md:grid-cols-4">{dishImages.map((image, index) => <div key={image} className={`group overflow-hidden rounded-[2rem] ${index % 4 === 1 ? 'md:-translate-y-6' : ''}`}><img src={image} alt={`${t('طبق من مطبخ الزورق', 'Dish from Al-Zawraq kitchen')} ${index + 1}`} className="h-64 w-full object-cover transition duration-700 group-hover:scale-105" /></div>)}</div></div></section>

        <section id="contact" className="bg-[#fbfaf7] py-24 md:py-32"><div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[1fr_1.1fr] lg:px-8"><div><p className="section-kicker">{t('ننتظركم', 'Visit us')}</p><h2 className="section-title mt-4">{t('زورونا في الكرك.', 'Come visit us in Karak.')}</h2><p className="mt-6 max-w-md text-sm leading-8 text-[#6f8089]">{t('أهلاً بكم يومياً لتعيشوا تجربة بحرية مختلفة. للحجز أو الطلب، تواصلوا معنا مباشرة.', 'Welcome every day for a special seafood experience. Contact us directly for bookings or orders.')}</p><div className="mt-9 space-y-5"><a href={mapLink} target="_blank" rel="noreferrer" className="contact-row"><span className="contact-icon"><MapPin size={19} /></span><span><small>{t('العنوان', 'Address')}</small><strong>{t('الكرك، مثلث الثنية، بجانب بنك القاهرة عمان', 'Al-Karak, Al-Thuneya Triangle, next to Cairo Amman Bank')}</strong></span><ArrowLeft size={16} className="mr-auto text-[#9aaab0]" /></a><a href={`tel:${phone}`} className="contact-row"><span className="contact-icon"><Phone size={19} /></span><span><small>{t('اتصل بنا', 'Call us')}</small><strong dir="ltr">0799663077</strong></span><ArrowLeft size={16} className="mr-auto text-[#9aaab0]" /></a><div className="contact-row"><span className="contact-icon"><Clock3 size={19} /></span><span><small>{t('ساعات العمل', 'Opening hours')}</small><strong>{t('يومياً من الساعة 9:30 صباحاً', 'Daily from 9:30 AM')}</strong></span></div></div><div className="mt-9 flex flex-wrap gap-3"><a href={whatsappLink} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-full bg-[#1a9b75] px-5 py-3 text-xs font-bold text-white transition hover:bg-[#148462]"><MessageCircle size={16} /> WhatsApp</a><a href={facebookLink} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-full bg-[#1877f2] px-5 py-3 text-xs font-bold text-white transition hover:bg-[#0e65d0]"><Facebook size={16} /> Facebook</a><a href="https://www.instagram.com/Alzawraq.karak" target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-full border border-[#ccd9d7] bg-white px-5 py-3 text-xs font-bold text-[#102d42] transition hover:border-[#102d42]"><Instagram size={16} /> Instagram</a></div></div><div className="min-h-[410px] overflow-hidden rounded-[2rem] border-8 border-white bg-[#d6e7e8] shadow-xl"><iframe title={t('موقع مطعم الزورق في الكرك', 'Al-Zawraq location in Karak')} src="https://www.google.com/maps?q=Al-Zawraq+Seafood+Karak+Jordan&output=embed" className="h-full min-h-[394px] w-full border-0 grayscale-[.25]" loading="lazy" /></div></div></section>
      </main>

      <footer className="bg-[#0b2638] py-10 text-white"><div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 px-5 md:flex-row md:px-8"><div className="flex items-center gap-3"><div className="logo-frame flex h-12 w-20 items-center justify-center overflow-hidden rounded-xl bg-white px-1"><img src={logoPath} alt={t('شعار مطعم الزورق', 'Al-Zawraq logo')} className="h-full w-full object-contain" /></div><div><p className="font-black">{t('مطعم الزورق للمأكولات البحرية', 'Al-Zawraq Seafood Restaurant')}</p><p className="mt-1 text-[10px] text-cyan-100/70">{t('للمأكولات البحرية والأسماك الطازجة', 'Seafood & fresh fish')}</p></div></div><div className="flex items-center gap-4 text-slate-300"><a href={facebookLink} target="_blank" rel="noreferrer" aria-label="Facebook" className="transition hover:text-white"><Facebook size={19} /></a><a href="https://www.instagram.com/Alzawraq.karak" target="_blank" rel="noreferrer" aria-label="Instagram" className="transition hover:text-white"><Instagram size={19} /></a><a href={whatsappLink} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="transition hover:text-white"><MessageCircle size={19} /></a></div><p className="text-[11px] text-slate-400">© 2024 Al-Zawraq. {t('جميع الحقوق محفوظة.', 'All rights reserved.')}</p></div></footer>
      <a href={whatsappLink} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="fixed bottom-5 left-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#1a9b75] text-white shadow-xl shadow-[#1a9b75]/30 transition hover:scale-110"><MessageCircle size={25} /></a>
    </div>
  );
}

export default App;
