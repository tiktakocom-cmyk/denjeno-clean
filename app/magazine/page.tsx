import type { Metadata } from 'next'
import { MagazineTabs } from '@/components/magazine-tabs'
import Icon from '@/components/icons'
import SiteLink from '@/components/site-link'
import { asset } from '@/lib/asset'
import { CONTACT, SITE_URL } from '@/lib/site'

export const metadata: Metadata = {
  title: { absolute: 'مجله دنج نو | دانش‌نامه طراحی، متریال و کابینت' },
  description: '۱۵ پژوهش و راهنمای تخصصی دنج نو درباره انتخاب برند و متریال کابینت، پالت رنگ، ارگونومی آشپزخانه، کلوزت روم و قرارداد کابینت؛ بر پایه تجربه اجرا در تهران و کرج.',
  alternates: { canonical: `${SITE_URL}/magazine/` },
  openGraph: {
    title: 'مجله دنج نو | دانش‌نامه طراحی، متریال و کابینت',
    description: 'پژوهش‌های کاربردی درباره طراحی، متریال و اجرای کابینت و معماری داخلی در ایران.',
    url: `${SITE_URL}/magazine/`,
    images: [{ url: '/images/kitchen.webp', width: 1200, height: 800, alt: 'طراحی آشپزخانه دنج نو' }],
  },
}

const articles = [
  { category: 'planning', label: 'برنامه‌ریزی و قرارداد', time: '۲۰ دقیقه', title: '۱۵ مجموعه و برند مطرح کابینت سفارشی در ایران (۱۴۰۵)', excerpt: 'مقایسه تخصصی تولیدکنندگان و کارگاه‌های ایران همراه با چک‌لیست بازدید نمایشگاه و جدول بررسی پیش‌فاکتور.', image: '/images/bespoke.webp', alt: 'جزئیات ساخت کابینت سفارشی', href: null, featured: true },
  { category: 'materials', label: 'متریال و رنگ', time: '۹ دقیقه', title: 'جدیدترین رنگ کابینت ۱۴۰۵ و ۱۴۰۶؛ ۷ پالت جایگزین طوسی سرد', excerpt: 'پالت‌های گرم و ماندگار شامل سبز مریم‌گلی، عاجی مات، چوب گردو و کاشمیر؛ متناسب با نور خانه‌های ایرانی.', image: '/images/kitchen.webp', alt: 'پالت رنگ و طراحی آشپزخانه' , href: '/magazine/kitchen-colour-trends/' },
  { category: 'planning', label: 'برنامه‌ریزی و قرارداد', time: '۷ دقیقه', title: '۷ نکته طلایی قبل از بستن قرارداد کابینت؛ از پیش‌فاکتور تا ضمانت', excerpt: 'چطور پیش‌فاکتور را شفاف بررسی کنید تا در میانه کار با هزینه‌های پنهان یا تأخیر تحویل روبه‌رو نشوید.', image: '/images/workspace.webp', alt: 'بررسی نقشه و پیش‌فاکتور کابینت', href: '/magazine/cabinet-contract-tips/' },
  { category: 'closet', label: 'کمد و کلوزت', time: '۶ دقیقه', title: 'کمد دیواری تمام‌قد یا کلوزت روم؟ انتخاب متناسب با سبک زندگی', excerpt: 'حداقل متراژ، عمق استاندارد آویز و انتخاب بین درب لولایی، ریلی یا فضای بدون درب.', image: '/images/closet.webp', alt: 'طراحی کمد دیواری و کلوزت روم', href: '/magazine/closet-room-vs-wardrobe/' },
  { category: 'materials', label: 'متریال و رنگ', time: '۶ دقیقه', title: 'کابینت ممبران یا هایگلاس؟ کدام برای خانه شما مناسب‌تر است؟', excerpt: 'بررسی دوام در برابر رطوبت و حرارت، نظافت روزمره و تناسب هر روکش با متراژ و نور آشپزخانه.', image: '/images/home-kitchen-neoclassic.webp', alt: 'کابینت نئوکلاسیک آشپزخانه', href: '/magazine/membrane-vs-highgloss-cabinet/' },
  { category: 'materials', label: 'متریال و رنگ', time: '۸ دقیقه', title: 'راهنمای انتخاب متریال کابینت؛ زیبایی که ماندگار بماند', excerpt: 'مقایسه MDF، پلی‌اورتان، روکش چوب طبیعی و ورق‌های سوپرمات ضدخش برای انتخابی متناسب با شیوه استفاده.', image: '/images/bespoke.webp', alt: 'جزئیات متریال و پرداخت کابینت', href: '/magazine/cabinet-materials-guide/' },
  { category: 'materials', label: 'متریال و رنگ', time: '۵ دقیقه', title: 'ساخت رنگ سفارشی کابینت پلی‌اورتان با کد رال (RAL) چطور انجام می‌شود؟', excerpt: 'از انتخاب کد دقیق و نمونه تست کارگاهی تا اجرای آستر و لایه نهایی؛ مسیر رسیدن به رنگ دلخواه.', image: '/images/workspace.webp', alt: 'نمونه‌سازی رنگ سفارشی در کارگاه', href: '/magazine/colour-matching/' },
  { category: 'closet', label: 'کمد و کلوزت', time: '۶ دقیقه', title: 'چطور اسپلیت و فن‌کوئل را داخل کمد یا دکور چوبی پنهان کنیم؟', excerpt: 'رعایت فاصله گردش هوا، دسترسی دریچه سرویس و جلوگیری از افت راندمان سرمایش و گرمایش.', image: '/images/media-wall.webp', alt: 'دکور چوبی و فضای تأسیسات', href: '/magazine/concealed-ac-joinery/' },
  { category: 'layout', label: 'چیدمان و ارگونومی', time: '۷ دقیقه', title: 'خانه ایرانی، آشپزخانه مدرن؛ چطور گرما و مدرنیته را کنار هم بچینیم؟', excerpt: 'ایجاد تعادل میان خطوط ساده و صمیمیت چوب برای آشپزخانه‌های گرم و پررفت‌وآمد.', image: '/images/home-kitchen-neoclassic.webp', alt: 'آشپزخانه مدرن با بافت گرم چوب', href: '/magazine/modern-iranian-kitchen/' },
  { category: 'layout', label: 'چیدمان و ارگونومی', time: '۵ دقیقه', title: 'چطور آشپزخانه کوچک را بزرگ‌تر و دلبازتر نشان دهیم؟', excerpt: 'تکنیک‌های کابینت تا سقف، رنگ‌های روشن، حذف جزئیات حجیم و نور خطی زیرکابینتی.', image: '/images/kitchen.webp', alt: 'طراحی آشپزخانه با چیدمان بهینه', href: '/magazine/small-kitchen-design/' },
  { category: 'layout', label: 'چیدمان و ارگونومی', time: '۵ دقیقه', title: 'ارتفاع استاندارد کابینت زمینی و صفحه کار آشپزخانه چقدر است؟', excerpt: 'محاسبه پاخور، ارتفاع بدنه و ضخامت صفحه متناسب با قد کاربر و تجهیزات آشپزخانه.', image: '/images/kitchen.webp', alt: 'صفحه کار و کابینت زمینی آشپزخانه', href: '/magazine/kitchen-worktop-height/' },
  { category: 'layout', label: 'چیدمان و ارگونومی', time: '۵ دقیقه', title: 'ارتفاع استاندارد کابینت دیواری و فاصله بین‌کابینتی چقدر است؟', excerpt: 'فاصله مناسب بین صفحه و کابینت دیواری و ارتفاع ایمن نصب کابینت بالای اجاق گاز.', image: '/images/kitchen.webp', alt: 'کابینت دیواری و فاصله بین کابینتی', href: '/magazine/wall-cabinet-height/' },
  { category: 'equipment', label: 'تجهیزات و نصب', time: '۵ دقیقه', title: 'جای هواپز در کابینت آشپزخانه کجاست؟ پنهان‌سازی اصولی بدون آسیب', excerpt: 'چرا روشن‌کردن هواپز در کمد بسته مناسب نیست و برای تهویه و ایمنی چه فضایی لازم است؟', image: '/images/workspace.webp', alt: 'فضای کار و تجهیزات آشپزخانه', href: '/magazine/air-fryer-cabinetry/' },
  { category: 'equipment', label: 'تجهیزات و نصب', time: '۵ دقیقه', title: 'هود دودکش‌دار بهتر است یا هود فیلتر زغالی بدون خروجی؟', excerpt: 'تأثیر بخار بر دوام کابینت، مسیر لوله در باکس بالای هود و هزینه نگهداری فیلترها.', image: '/images/kitchen.webp', alt: 'هود و کابینت آشپزخانه', href: '/magazine/ducted-vs-recirculating-hood/' },
  { category: 'layout', label: 'چیدمان و جزئیات', time: '۴ دقیقه', title: 'برای میز ناهارخوری گرد، رومیزی گرد بهتر است یا مربع؟', excerpt: 'تناسب آویز لبه‌ها با صندلی‌ها و هماهنگی میز غذاخوری با فضای آشپزخانه.', image: '/images/dorous-island.webp', alt: 'جزیره و فضای غذاخوری', href: '/magazine/round-tablecloth-shape/' },
]

const filters = [
  { id: 'all', label: 'همه مقالات' },
  { id: 'planning', label: 'برنامه‌ریزی و قرارداد' },
  { id: 'materials', label: 'متریال و رنگ' },
  { id: 'layout', label: 'چیدمان و ارگونومی' },
  { id: 'closet', label: 'کمد و کلوزت' },
  { id: 'equipment', label: 'تجهیزات و نصب' },
]

export default function Magazine() {
  return (
    <div id="top" className="flex-1">
      <section className="relative overflow-hidden border-b border-light-outline-variant bg-light-surface">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin pt-10 md:pt-14 pb-12 md:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
              <div className="inline-flex items-center gap-gutter-sm self-start px-gutter-md py-2 rounded-full bg-light-surface-container-low border border-light-outline-variant">
                <Icon name="menu_book" className="text-light-secondary text-title-md" />
                <span className="font-label text-label-sm text-light-on-surface">فصلنامه معماری داخلی و کابینت دنجِ نو • شماره پنجم</span>
              </div>
              <p className="font-label text-label-sm tracking-wide text-light-secondary">پاییز و زمستان ۱۴۰۵ • تهران و کرج</p>
              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance leading-tight">
                دانش طراحی، متریال و نجاری معماری؛ برای انتخابی ماندگار.
              </h1>
              <p className="font-body text-body-lg text-light-on-surface-variant max-w-2xl text-pretty">
                روایت فنی و زیباشناختی از آنچه پشت درهای آرام یک آشپزخانه ماندگار می‌گذرد؛ از شناخت برندها و پالت‌های رنگی تا مهندسی جزئیات و تجربه کارگاه اختصاصی دنج نو.
              </p>
              <div className="flex flex-wrap items-center gap-gutter-md pt-1">
                <a href="#articles-grid" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-light-secondary text-light-on-secondary hover:bg-light-secondary-container font-label text-label-lg transition-colors">
                  <span>فهرست کامل ۱۵ مقاله</span><Icon name="arrow_back" />
                </a>
                <a href="#editor-picks" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full border border-light-outline text-light-on-surface hover:bg-light-surface-container-low font-label text-label-lg transition-colors">
                  <span>منتخب سردبیر</span>
                </a>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-gutter-sm pt-3">
                {[
                  ['۱۸ سال', 'تجربه طراحی و اجرا'],
                  ['۱۵ راهنما', 'پژوهش و چک‌لیست'],
                  ['کارگاه کن', 'ساخت و کنترل کیفیت'],
                  ['۱ سال', 'ضمانت یراق و متعلقات'],
                ].map(([value, label]) => (
                  <div key={label} className="border-s border-light-outline-variant pe-3">
                    <strong className="block font-display text-title-lg text-light-primary">{value}</strong>
                    <span className="font-label text-label-sm text-light-on-surface-variant">{label}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="relative rounded-xl overflow-hidden border border-light-outline-variant bg-light-surface-container-low p-2">
                <div className="relative overflow-hidden rounded-lg">
                  <img src={asset('/images/kitchen.webp')} width={1200} height={900} alt="آشپزخانه اجراشده با طراحی دنج نو" className="w-full aspect-[4/5] max-h-[560px] object-cover" />
                  <div className="absolute inset-x-0 bottom-0 p-5 md:p-6 bg-gradient-to-t from-black/75 via-black/20 to-transparent text-white">
                    <span className="font-label text-label-sm text-white/80">پرونده ویژه این شماره</span>
                    <h2 className="font-headline text-headline-md text-white mt-2">۱۵ مجموعه و برند مطرح کابینت سفارشی در ایران</h2>
                    <p className="font-body text-body-md text-white/85 mt-2">راهنمای مقایسه پیش از انتخاب سازنده</p>
                  </div>
                </div>
              </div>
              <p className="font-label text-label-sm text-light-on-surface-variant mt-3 text-center">تصویر از پروژه‌های اجراشده دنج نو</p>
            </div>
          </div>
        </div>
      </section>

      <section id="editor-picks" className="py-12 md:py-section border-b border-light-outline-variant bg-light-surface-container-low">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-lg text-light-secondary">انتخاب سردبیر • مطالعه ضروری پیش از سفارش</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">سه راهنمای کلیدی برای تصمیم‌گیری هوشمندانه</h2>
            <p className="font-body text-body-md text-light-on-surface-variant">از شناخت متریال تا جزئیات قرارداد و فضای نگهداری؛ پیش از سفارش، آگاهانه‌تر انتخاب کنید.</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
            <article className="lg:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded-xl overflow-hidden grid grid-cols-1 sm:grid-cols-12">
              <div className="sm:col-span-6 p-gutter-xl flex flex-col justify-between gap-gutter-md">
                <div className="flex flex-col gap-gutter-sm">
                  <span className="font-label text-label-sm text-light-secondary">متریال و رنگ • ۹ دقیقه</span>
                  <h3 className="font-headline text-headline-md text-light-on-surface">جدیدترین رنگ کابینت ۱۴۰۵ و ۱۴۰۶؛ ۷ پالت جایگزین طوسی سرد</h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">ترکیب‌های گرم عاجی، سبز جنگلی، چوب گردو و کاشمیر متناسب با نور خانه‌های ایرانی.</p>
                </div>
                <SiteLink href="/magazine/kitchen-colour-trends/" className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-primary self-start">خواندن مقاله <Icon name="arrow_back" /></SiteLink>
              </div>
              <div className="sm:col-span-6 min-h-64"><img src={asset('/images/kitchen.webp')} width={900} height={1100} alt="پالت رنگ و کابینت آشپزخانه" className="w-full h-full object-cover" /></div>
            </article>
            <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
              <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl overflow-hidden grid grid-cols-12 flex-1">
                <div className="col-span-7 p-gutter-lg flex flex-col justify-between gap-gutter-sm">
                  <div><span className="font-label text-label-sm text-light-secondary">قرارداد و هزینه • ۷ دقیقه</span><h3 className="font-title text-title-md text-light-on-surface mt-2">۷ نکته طلایی قبل از بستن قرارداد کابینت</h3><p className="font-body text-body-md text-light-on-surface-variant mt-2">از پیش‌فاکتور تا ضمانت و زمان تحویل.</p></div>
                  <SiteLink href="/magazine/cabinet-contract-tips/" className="font-label text-label-lg text-light-primary self-start">خواندن مقاله ←</SiteLink>
                </div>
                <div className="col-span-5"><img src={asset('/images/workspace.webp')} width={700} height={700} alt="نقشه و پیش‌فاکتور اجرایی" className="w-full h-full object-cover" /></div>
              </article>
              <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl overflow-hidden grid grid-cols-12 flex-1">
                <div className="col-span-7 p-gutter-lg flex flex-col justify-between gap-gutter-sm">
                  <div><span className="font-label text-label-sm text-light-secondary">کمد و کلوزت • ۶ دقیقه</span><h3 className="font-title text-title-md text-light-on-surface mt-2">کمد دیواری تمام‌قد یا کلوزت روم؟</h3><p className="font-body text-body-md text-light-on-surface-variant mt-2">انتخاب متناسب با متراژ و سبک زندگی.</p></div>
                  <SiteLink href="/magazine/closet-room-vs-wardrobe/" className="font-label text-label-lg text-light-primary self-start">خواندن مقاله ←</SiteLink>
                </div>
                <div className="col-span-5"><img src={asset('/images/closet.webp')} width={700} height={700} alt="کمد دیواری و کلوزت روم" className="w-full h-full object-cover" /></div>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section id="articles-grid" className="py-12 md:py-section border-b border-light-outline-variant bg-light-surface">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-lg text-light-secondary">آرشیو جامع دانش‌نامه دنجِ نو</span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">همه مقالات و راهنماهای تخصصی</h2>
              <p className="font-body text-body-md text-light-on-surface-variant">۱۵ مقاله درباره برنامه‌ریزی، متریال، چیدمان، کمد و تجهیزات آشپزخانه.</p>
            </div>
            <span id="journal-count" className="font-label text-label-lg text-light-on-surface-variant shrink-0">۱۵ مقاله</span>
          </div>
          <form id="journal-search-form" className="flex flex-col gap-gutter-xs max-w-2xl">
            <div className="flex items-center gap-gutter-sm bg-light-surface-container-lowest border border-light-outline rounded-full p-1.5">
              <Icon name="search" className="text-light-on-surface-variant text-title-md mr-gutter-sm shrink-0" />
              <input id="journal-search-input" type="search" placeholder="جست‌وجوی مقاله، متریال یا موضوع..." aria-label="جست‌وجوی مقاله" className="w-full bg-transparent border-0 text-light-on-surface font-body text-body-md focus:outline-none rounded-full px-gutter-sm py-1.5" />
              <button type="submit" className="px-gutter-lg py-2 rounded-full bg-light-secondary text-light-on-secondary hover:bg-light-secondary-container font-label text-label-lg shrink-0">جست‌وجو</button>
            </div>
            <span className="font-label text-label-sm text-light-on-surface-variant px-gutter-sm">جست‌وجوی سریع: #مقایسه_برندها #پالت_رنگ_۱۴۰۵ #قرارداد_و_ضمانت #ابعاد_استاندارد</span>
          </form>
          <div className="flex flex-wrap items-center gap-gutter-sm" role="tablist" aria-label="فیلتر دسته‌بندی مقالات">
            {filters.map((filter) => (
              <button key={filter.id} type="button" data-filter={filter.id} aria-pressed={filter.id === 'all'} className={filter.id === 'all' ? 'journal-tab px-gutter-md py-2 rounded-full bg-light-secondary text-light-on-secondary font-label text-label-lg transition-colors cursor-pointer' : 'journal-tab px-gutter-md py-2 rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-on-surface-variant hover:text-light-primary font-label text-label-lg transition-colors cursor-pointer'}>
                {filter.label}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
            {articles.map((article, index) => (
              <article key={article.title} data-category={article.category} data-search={`${article.title} ${article.excerpt} ${article.label}`} className="journal-card bg-light-surface-container-low border border-light-outline-variant rounded-xl overflow-hidden flex flex-col h-full group">
                <div className="relative overflow-hidden">
                  <img src={asset(article.image)} width={900} height={650} alt={article.alt} loading={index > 2 ? 'lazy' : 'eager'} className="w-full h-52 object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
                  <span className="absolute top-3 right-3 px-gutter-sm py-1 rounded-full bg-light-surface-container-lowest/95 border border-light-outline-variant font-label text-label-sm text-light-on-surface">{article.label}</span>
                  <span className="absolute bottom-3 left-3 px-gutter-sm py-1 rounded-full bg-light-primary/90 text-white font-label text-label-sm">{article.time} مطالعه</span>
                  {article.featured && <span className="absolute top-3 left-3 px-gutter-sm py-1 rounded-full bg-light-secondary text-white font-label text-label-sm">پرونده ویژه</span>}
                </div>
                <div className="p-gutter-lg flex flex-col justify-between gap-gutter-md flex-1">
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-sm text-light-secondary">{article.label} • {article.time} مطالعه</span>
                    <h3 className="font-title text-title-lg text-light-on-surface">{article.title}</h3>
                    <p className="font-body text-body-md text-light-on-surface-variant">{article.excerpt}</p>
                  </div>
                  {article.href ? (
                    <SiteLink href={article.href} className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-primary hover:text-light-primary-container self-start">خواندن مقاله <Icon name="arrow_back" /></SiteLink>
                  ) : (
                    <span className="inline-flex items-center gap-gutter-xs font-label text-label-sm text-light-on-surface-variant self-start">پرونده ویژه این شماره • معرفی و چک‌لیست در همین صفحه</span>
                  )}
                </div>
              </article>
            ))}
          </div>
          <div id="journal-empty" hidden className="text-center py-10 rounded-xl border border-dashed border-light-outline-variant bg-light-surface-container-low">
            <Icon name="search_off" className="text-3xl text-light-on-surface-variant mb-2" />
            <p className="font-title text-title-md text-light-on-surface">مقاله‌ای با این عبارت پیدا نشد.</p>
            <button id="journal-reset-btn" type="button" className="mt-3 font-label text-label-lg text-light-primary underline">نمایش همه مقالات</button>
          </div>
        </div>
      </section>

      <section id="contact" className="py-12 md:py-section bg-light-primary text-light-on-primary">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin grid grid-cols-1 md:grid-cols-12 gap-gutter-xl items-center">
          <div className="md:col-span-8 flex flex-col gap-gutter-sm">
            <span className="font-label text-label-sm text-light-on-primary/75">مشاوره و بازدید کارشناسی در تهران و کرج</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-primary">آماده تبدیل ایده به نقشه اجرایی هستید؟</h2>
            <p className="font-body text-body-lg text-light-on-primary/80 max-w-2xl">تیم دنج نو ابعاد و نیازهای آشپزخانه یا کمد شما را بررسی می‌کند و برای انتخاب متریال و مسیر اجرا راهنمایی‌تان می‌کند.</p>
          </div>
          <div className="md:col-span-4 flex flex-col sm:flex-row md:flex-col gap-gutter-sm">
            <a href={CONTACT.whatsapp.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-light-surface text-light-primary font-label text-label-lg hover:bg-light-surface-container-low">درخواست مشاوره رایگان <Icon name="arrow_back" /></a>
            <SiteLink href="/portfolio/" className="inline-flex items-center justify-center px-gutter-lg py-3 rounded-full border border-light-on-primary/40 text-light-on-primary font-label text-label-lg hover:bg-light-on-primary/10">مشاهده نمونه‌کارها</SiteLink>
          </div>
        </div>
      </section>
      <MagazineTabs />
    </div>
  )
}
