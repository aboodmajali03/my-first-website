import { FormEvent, useState } from 'react';
import {
  ArrowLeft,
  Clock3,
  Facebook,
  Fish,
  Instagram,
  MapPin,
  Menu as MenuIcon,
  MessageCircle,
  Phone,
  ShieldCheck,
  Star,
  Utensils,
  Waves,
  X,
} from 'lucide-react';

const logoPath = '/images/Gemini_Generated_Image_o5e3uto5e3uto5e3.jpg';
const gallery = [
  '/images/654441682_1253049250245118_5669825586311347252_n.jpg',
  '/images/672309412_18088990337105004_8555830880893443797_n.jpg',
  '/images/700118350_1301521738731202_4091318067743083452_n.jpg',
  '/images/683635223_18088990346105004_6785362821225451567_n.jpg',
  '/images/634735856_1228761699340540_8942566843900430185_n.jpg',
];
const phone = '0799663077';
const whatsappLink = 'https://wa.me/962799663077';
const facebookLink = 'https://www.facebook.com/Alzawraq.seafood';
const mapLink = 'https://maps.app.goo.gl/GnGDWuiuvBF2b83r9';

function App() {
  const [isEnglish, setIsEnglish] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [rating, setRating] = useState(0);
  const [reviewSent, setReviewSent] = useState(false);

  const t = (arabic: string, english: string) => (isEnglish ? english : arabic);
  const nav = [
    { href: '#home', ar: 'الرئيسية', en: 'Home' },
    { href: '#story', ar: 'من نحن', en: 'Our Story' },
    { href: '#gallery', ar: 'صورنا', en: 'Gallery' },
    { href: '#contact', ar: 'الموقع والتواصل', en: 'Contact' },
    { href: '#review', ar: 'قيّمنا', en: 'Review Us' },
  ];

  const handleReview = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setReviewSent(true);
  };

  return (
    <div dir={isEnglish ? 'ltr' : 'rtl'} className="min-h-screen overflow-hidden bg-[#fbfaf7] text-[#102d42]">
      <header className="absolute inset-x-0 top-0 z-50">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 lg:px-8">
          <a href="#home" className="flex items-center gap-3" aria-label={t('العودة للرئيسية', 'Back to home')}>
            <div className="logo-frame flex h-14 w-20 items-center justify-center overflow-hidden rounded-2xl bg-white px-1 shadow-lg ring-2 ring-white/30">
              <img src={logoPath} alt={t('شعار مطعم الزورق', 'Al-Zawraq logo')} className="h-full w-full object-contain" />
            </div>
            <div className="hidden text-white sm:block"><span className="block text-lg font-black leading-none">الزورق</span><span className="mt-1 block text-[10px] font-semibold tracking-[0.16em] text-cyan-100">SEAFOOD</span></div>
          </a>
          <nav className="hidden items-center gap-7 text-sm font-semibold text-white/90 lg:flex">
            {nav.map((item) => <a key={item.href} href={item.href} className="nav-link">{t(item.ar, item.en)}</a>)}
          </nav>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => setIsEnglish((value) => !value)} className="rounded-full border border-white/30 px-4 py-2 text-xs font-bold text-white transition hover:bg-white/15">{isEnglish ? 'العربية' : 'English'}</button>
            <a href={`tel:${phone}`} className="hidden items-center gap-2 rounded-full bg-[#f47c4d] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-orange-950/20 transition hover:-translate-y-0.5 hover:bg-[#ff8e60] sm:flex"><Phone size={16} /> {t('اتصل بنا', 'Call us')}</a>
            <button type="button" aria-label={t('فتح القائمة', 'Open menu')} onClick={() => setIsMenuOpen((open) => !open)} className="rounded-full border border-white/30 p-3 text-white lg:hidden">{isMenuOpen ? <X size={21} /> : <MenuIcon size={21} />}</button>
          </div>
        </div>
        {isMenuOpen && <div className="mx-4 rounded-2xl border border-white/10 bg-[#102d42]/95 p-4 shadow-2xl backdrop-blur-xl lg:hidden">{nav.map((item) => <a key={item.href} href={item.href} onClick={() => setIsMenuOpen(false)} className="block border-b border-white/10 px-3 py-3.5 text-sm font-semibold text-white last:border-0">{t(item.ar, item.en)}</a>)}</div>}
      </header>

      <main>
        <section id="home" className="hero-section relative isolate flex min-h-[720px] items-center overflow-hidden bg-[#0b2638] pt-28">
          <div className="hero-image absolute inset-0 -z-20" />
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(8,28,42,.32),rgba(8,28,42,.9))]" />
          <div className="mx-auto grid w-full max-w-7xl items-center gap-16 px-5 pb-24 lg:grid-cols-[1.1fr_.9fr] lg:px-8 lg:pb-28">
            <div className="max-w-2xl text-white">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-200/30 bg-cyan-100/10 px-4 py-2 text-xs font-semibold text-cyan-100 backdrop-blur-sm"><Waves size={15} /> {t('طازج من البحر إلى مائدتك', 'Fresh from the sea to your table')}</div>
              <h1 className="max-w-xl text-5xl font-black leading-[1.15] tracking-tight md:text-7xl">{t('نكهة البحر،', 'The taste of the sea,')}<br /><span className="text-[#ff9b70]">{t('في قلب الكرك.', 'in the heart of Karak.')}</span></h1>
              <p className="mt-7 max-w-lg text-base leading-8 text-slate-200 md:text-lg">{t('أشهى المأكولات البحرية والأسماك الطازجة يومياً، تُحضّر بحب لتعيش مع عائلتك لحظة لا تُنسى.', 'Fresh seafood and fish prepared daily with care, for memorable moments with your family.')}</p>
              <div className="mt-9 flex flex-wrap gap-3"><a href="#contact" className="group flex items-center gap-3 rounded-full bg-[#f47c4d] px-6 py-4 text-sm font-extrabold text-white shadow-xl transition hover:-translate-y-1 hover:bg-[#ff9167]">{t('احجز أو اطلب الآن', 'Book or order now')} <ArrowLeft size={17} className="transition group-hover:-translate-x-1" /></a><a href={whatsappLink} target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-full border border-white/35 bg-white/10 px-6 py-4 text-sm font-extrabold text-white backdrop-blur-sm transition hover:bg-white/20"><MessageCircle size={17} /> {t('واتساب', 'WhatsApp')}</a></div>
              <div className="mt-12 flex flex-wrap items-center gap-7 border-t border-white/15 pt-6 text-sm text-slate-200"><span className="flex items-center gap-2"><span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-cyan-200"><Fish size={15} /></span> {t('سمك طازج يومياً', 'Fresh fish daily')}</span><span className="flex items-center gap-2"><span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-cyan-200"><ShieldCheck size={15} /></span> {t('جودة نضمنها', 'Quality guaranteed')}</span></div>
            </div>
            <div className="hidden justify-end lg:flex"><div className="relative h-[410px] w-[330px] rotate-3 rounded-[11rem] border border-white/25 bg-white/10 p-3 shadow-2xl backdrop-blur-sm"><img src={gallery[1]} alt={t('سمك مشوي طازج', 'Fresh grilled fish')} className="h-full w-full rounded-[10rem] object-cover" /><div className="absolute -bottom-7 -right-16 rotate-[-3deg] rounded-2xl bg-white p-4 text-[#102d42] shadow-xl"><div className="mb-1 flex items-center gap-1 text-[#f47c4d]">{[1, 2, 3, 4, 5].map((star) => <Star key={star} size={14} fill="currentColor" />)}</div><p className="text-xs font-bold">{t('تجربة يحبها أهل الكرك', 'Loved by Karak locals')}</p></div></div></div>
          </div>
        </section>

        <section id="story" className="bg-[#fbfaf7] py-24 md:py-32"><div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-[.85fr_1.15fr] lg:px-8"><div className="relative mx-auto w-full max-w-md lg:mx-0"><div className="absolute -right-5 -top-5 h-full w-full rounded-[2rem] border border-[#d3e3e5]" /><img src={gallery[2]} alt={t('طبق بحري من مطعم الزورق', 'Seafood dish at Al-Zawraq')} className="relative h-[380px] w-full rounded-[2rem] object-cover shadow-xl md:h-[460px]" /><div className="absolute -bottom-7 -left-5 rounded-2xl bg-[#0f6a83] px-6 py-5 text-white shadow-xl"><p className="text-3xl font-black">15+</p><p className="mt-1 text-xs text-cyan-100">{t('عاماً من الشغف', 'years of passion')}</p></div></div><div><p className="section-kicker">{t('قصتنا مع البحر', 'Our story')}</p><h2 className="section-title mt-4 max-w-xl">{t('كل طبق له حكاية،', 'Every dish has a story,')}<br /><span>{t('وكل لقمة لها ذكرى.', 'every bite makes a memory.')}</span></h2><p className="mt-6 max-w-xl text-[15px] leading-8 text-[#5f7280]">{t('في مطعم الزورق، نختار أسماكنا بعناية ونقدّمها بوصفات تجمع بين نكهة البحر الأصيلة ولمسة عصرية تحبها كل العائلة.', 'At Al-Zawraq, we carefully select our fish and serve it with recipes that combine authentic seafood flavor with a modern touch everyone loves.')}</p><div className="mt-9 grid gap-5 sm:grid-cols-2"><div className="flex gap-4"><span className="feature-icon"><Fish size={20} /></span><div><h3 className="font-extrabold">{t('سمك طازج', 'Fresh fish')}</h3><p className="mt-1 text-xs leading-6 text-[#728490]">{t('اختيار يومي بعناية.', 'Carefully selected every day.')}</p></div></div><div className="flex gap-4"><span className="feature-icon"><Utensils size={20} /></span><div><h3 className="font-extrabold">{t('وصفات أصيلة', 'Authentic recipes')}</h3><p className="mt-1 text-xs leading-6 text-[#728490]">{t('خبرة تُترجم إلى مذاق.', 'Experience turned into flavor.')}</p></div></div></div></div></div></section>

        <section id="gallery" className="bg-[#f1f6f5] py-24 md:py-32"><div className="mx-auto max-w-7xl px-5 lg:px-8"><div className="flex flex-col items-center text-center"><p className="section-kicker">{t('من مطبخنا إلى مائدتكم', 'From our kitchen to your table')}</p><h2 className="section-title mt-4">{t('صور من أطباقنا.', 'A taste of our dishes.')}</h2></div><div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4"><img src={gallery[0]} alt={t('طبق سمك مشوي', 'Grilled fish dish')} className="h-64 w-full rounded-3xl object-cover shadow-sm md:col-span-2 md:h-80" /><img src={gallery[3]} alt={t('طبق سلطة بحرية', 'Seafood salad')} className="h-64 w-full rounded-3xl object-cover shadow-sm md:h-80" /><img src={gallery[4]} alt={t('طبق بحري ساخن', 'Hot seafood dish')} className="h-64 w-full rounded-3xl object-cover shadow-sm md:h-80" /></div></div></section>

        <section id="contact" className="bg-[#fbfaf7] py-24 md:py-32"><div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[1fr_1.1fr] lg:px-8"><div><p className="section-kicker">{t('ننتظركم', 'Visit us')}</p><h2 className="section-title mt-4">{t('زورونا في الكرك.', 'Come visit us in Karak.')}</h2><p className="mt-6 max-w-md text-sm leading-8 text-[#6f8089]">{t('أهلاً بكم يومياً لتعيشوا تجربة بحرية مختلفة. للحجز أو الطلب، تواصلوا معنا مباشرة.', 'Welcome every day for a special seafood experience. Contact us directly for bookings or orders.')}</p><div className="mt-9 space-y-5"><a href={mapLink} target="_blank" rel="noreferrer" className="contact-row"><span className="contact-icon"><MapPin size={19} /></span><span><small>{t('العنوان', 'Address')}</small><strong>{t('الكرك، مثلث الثنية، بجانب بنك القاهرة عمان', 'Al-Karak, Al-Thuneya Triangle, next to Cairo Amman Bank')}</strong></span><ArrowLeft size={16} className="mr-auto text-[#9aaab0]" /></a><a href={`tel:${phone}`} className="contact-row"><span className="contact-icon"><Phone size={19} /></span><span><small>{t('اتصل بنا', 'Call us')}</small><strong dir="ltr">0799663077</strong></span><ArrowLeft size={16} className="mr-auto text-[#9aaab0]" /></a><div className="contact-row"><span className="contact-icon"><Clock3 size={19} /></span><span><small>{t('ساعات العمل', 'Opening hours')}</small><strong>{t('يومياً، من 9:30 صباحاً حتى المساء', 'Daily, from 9:30 AM until evening')}</strong></span></div></div><div className="mt-9 flex flex-wrap gap-3"><a href={whatsappLink} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-full bg-[#1a9b75] px-5 py-3 text-xs font-bold text-white transition hover:bg-[#148462]"><MessageCircle size={16} /> WhatsApp</a><a href={facebookLink} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-full bg-[#1877f2] px-5 py-3 text-xs font-bold text-white transition hover:bg-[#0e65d0]"><Facebook size={16} /> Facebook</a><a href="https://www.instagram.com/Alzawraq.karak" target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-full border border-[#ccd9d7] bg-white px-5 py-3 text-xs font-bold text-[#102d42] transition hover:border-[#102d42]"><Instagram size={16} /> Instagram</a></div></div><div className="min-h-[410px] overflow-hidden rounded-[2rem] border-8 border-white bg-[#d6e7e8] shadow-xl"><iframe title={t('موقع مطعم الزورق في الكرك', 'Al-Zawraq location in Karak')} src="https://www.google.com/maps?q=Al-Zawraq+Seafood+Karak+Jordan&output=embed" className="h-full min-h-[394px] w-full border-0 grayscale-[.25]" loading="lazy" /><a href={mapLink} target="_blank" rel="noreferrer" className="absolute" /></div></div></section>

        <section id="review" className="bg-[#102d42] py-24 text-white md:py-28"><div className="mx-auto max-w-3xl px-5 text-center lg:px-8"><p className="text-xs font-bold tracking-widest text-cyan-200">{t('رأيكم يهمنا', 'YOUR OPINION MATTERS')}</p><h2 className="mt-4 text-4xl font-black">{t('كيف كانت تجربتكم؟', 'How was your experience?')}</h2><p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-300">{t('شاركنا رأيك وساعدنا على تقديم تجربة أفضل دائماً.', 'Share your feedback and help us make every visit better.')}</p>{reviewSent ? <div className="mx-auto mt-10 rounded-2xl border border-emerald-300/30 bg-emerald-400/10 px-6 py-5 text-sm text-emerald-100">{t('شكراً لك، تم استلام تقييمك بنجاح.', 'Thank you, your review has been received.')}</div> : <form onSubmit={handleReview} className="mx-auto mt-10 max-w-xl rounded-3xl bg-white p-6 text-right shadow-2xl md:p-8"><div className="flex justify-center gap-2" dir="ltr">{[1, 2, 3, 4, 5].map((value) => <button key={value} type="button" aria-label={`${value} stars`} onClick={() => setRating(value)} className={`transition hover:scale-110 ${value <= rating ? 'text-[#f4a340]' : 'text-[#cbd6d8]'}`}><Star size={30} fill="currentColor" /></button>)}</div><div className="mt-6 grid gap-4 md:grid-cols-2"><input required type="text" placeholder={t('الاسم', 'Your name')} className="rounded-xl border border-[#dce7e5] px-4 py-3 text-sm outline-none transition focus:border-[#0f6a83]" /><input required type="email" placeholder={t('البريد الإلكتروني', 'Email address')} className="rounded-xl border border-[#dce7e5] px-4 py-3 text-sm outline-none transition focus:border-[#0f6a83]" /></div><textarea required rows={4} placeholder={t('اكتب رأيك هنا...', 'Write your review here...')} className="mt-4 w-full resize-none rounded-xl border border-[#dce7e5] px-4 py-3 text-sm outline-none transition focus:border-[#0f6a83]" /><button type="submit" disabled={rating === 0} className="mt-4 w-full rounded-xl bg-[#f47c4d] py-3.5 text-sm font-bold text-white transition hover:bg-[#e6673d] disabled:cursor-not-allowed disabled:opacity-50">{t('إرسال التقييم', 'Submit review')}</button></form>}</div></section>
      </main>

      <footer className="bg-[#0b2638] py-10 text-white"><div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 px-5 md:flex-row md:px-8"><div className="flex items-center gap-3"><div className="logo-frame flex h-12 w-20 items-center justify-center overflow-hidden rounded-xl bg-white px-1"><img src={logoPath} alt={t('شعار مطعم الزورق', 'Al-Zawraq logo')} className="h-full w-full object-contain" /></div><div><p className="font-black">مطعم الزورق</p><p className="mt-1 text-[10px] text-cyan-100/70">{t('للمأكولات البحرية والأسماك الطازجة', 'Seafood & fresh fish')}</p></div></div><div className="flex items-center gap-4 text-slate-300"><a href={facebookLink} target="_blank" rel="noreferrer" aria-label="Facebook" className="transition hover:text-white"><Facebook size={19} /></a><a href="https://www.instagram.com/Alzawraq.karak" target="_blank" rel="noreferrer" aria-label="Instagram" className="transition hover:text-white"><Instagram size={19} /></a><a href={whatsappLink} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="transition hover:text-white"><MessageCircle size={19} /></a></div><p className="text-[11px] text-slate-400">© 2024 Al-Zawraq. {t('جميع الحقوق محفوظة.', 'All rights reserved.')}</p></div></footer>
      <a href={whatsappLink} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="fixed bottom-5 left-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#1a9b75] text-white shadow-xl shadow-[#1a9b75]/30 transition hover:scale-110"><MessageCircle size={25} /></a>
    </div>
  );
}

export default App;
