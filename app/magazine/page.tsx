import type { Metadata } from 'next'
import { MagazineTabs } from '@/components/magazine-tabs'
import Icon from '@/components/icons'
import SiteLink from '@/components/site-link'
import { asset } from '@/lib/asset'
import { CONTACT, SITE_URL } from '@/lib/site'

export const metadata: Metadata = {
  title: { absolute: 'دنجِ نو — مجله' },
  description: 'مجله دنج نو؛ راهنماهای انتخاب متریال، ایده‌های طراحی آشپزخانه و کمد دیواری و نکات اجرایی از کارگاه اختصاصی دنج نو در تهران و کرج.',
  alternates: { canonical: `${SITE_URL}/magazine/` },
  openGraph: {
    title: 'دنجِ نو — مجله',
    description: 'مجله دنج نو؛ راهنماهای انتخاب متریال، ایده‌های طراحی آشپزخانه و کمد دیواری و نکات اجرایی از کارگاه اختصاصی دنج نو در تهران و کرج.',
    url: `${SITE_URL}/magazine/`,
  },
}

export default function Magazine() {
  return (
<div id="top" className="flex-1">
      
      <section className="py-12 md:py-section border-b border-light-outline-variant bg-light-surface">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
            <div className="inline-flex items-center gap-gutter-sm self-start px-gutter-md py-1.5 rounded-full bg-light-surface-container-low border border-light-outline-variant">
              <Icon name="menu_book" className="text-light-secondary text-title-md" />
              <span className="font-label text-label-sm text-light-on-surface">مجله دنج نو • راهنمای طراحی و اجرا</span>
            </div>

            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
              الهام بگیرید، آگاهانه انتخاب کنید.
            </h1>

            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              راهنماهای انتخاب متریال، ایده‌های طراحی آشپزخانه و نکات اجرایی کارگاه دنج نو؛ نوشته‌شده بر اساس تجربه پروژه‌های واقعی در تهران و کرج.
            </p>

            
            <form id="journal-search-form" className="flex flex-col gap-gutter-xs max-w-xl">
              <div className="flex items-center gap-gutter-sm bg-light-surface-container-lowest border border-light-outline rounded-full p-1.5">
                <Icon name="search" className="text-light-on-surface-variant text-title-md mr-gutter-sm shrink-0" />
                <input id="journal-search-input" type="search" placeholder="جست‌وجوی مقاله، متریال یا موضوع..." aria-label="جست‌وجوی مقاله" className="w-full bg-transparent border-0 text-light-on-surface font-body text-body-md focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-full px-gutter-sm py-1.5" />
                <button type="submit" className="px-gutter-lg py-2 rounded-full bg-light-secondary text-light-on-secondary hover:bg-light-secondary-container font-label text-label-lg shrink-0 transition-colors duration-state-change cursor-pointer">
                  جست‌وجو
                </button>
              </div>
              <span className="font-label text-label-sm text-light-on-surface-variant px-gutter-sm">
                مثال: ممبران، هایگلاس، آشپزخانه کوچک، قرارداد کابینت، کلوزت روم
              </span>
            </form>
          </div>

          
          <div className="lg:col-span-5">
            <div className="bg-light-surface-container-low border border-light-outline-variant rounded-xl p-gutter-xl flex flex-col gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-light-secondary">موضوعات محبوب</span>
                <h2 className="font-title text-title-lg text-light-on-surface">
                  دنبال چه چیزی هستید؟
                </h2>
              </div>

              <div className="flex flex-wrap gap-gutter-sm">
                <button type="button" data-topic="guidance" className="topic-chip px-gutter-md py-2 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:border-light-primary hover:text-light-primary font-label text-label-lg transition-colors duration-state-change cursor-pointer">
                  راهنمای انتخاب
                </button>
                <button type="button" data-topic="kitchen" className="topic-chip px-gutter-md py-2 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:border-light-primary hover:text-light-primary font-label text-label-lg transition-colors duration-state-change cursor-pointer">
                  طراحی آشپزخانه
                </button>
                <button type="button" data-topic="pricing" className="topic-chip px-gutter-md py-2 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:border-light-primary hover:text-light-primary font-label text-label-lg transition-colors duration-state-change cursor-pointer">
                  متریال و قیمت
                </button>
                <button type="button" data-topic="closet" className="topic-chip px-gutter-md py-2 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:border-light-primary hover:text-light-primary font-label text-label-lg transition-colors duration-state-change cursor-pointer">
                  کمد و کلوزت
                </button>
                <button type="button" data-topic="lifestyle" className="topic-chip px-gutter-md py-2 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:border-light-primary hover:text-light-primary font-label text-label-lg transition-colors duration-state-change cursor-pointer">
                  سبک زندگی
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      
      <section className="py-12 md:py-section border-b border-light-outline-variant bg-light-surface-container-low">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-lg text-light-secondary">منتخب سردبیر</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
              خواندنی‌های پیشنهادی
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              از انتخاب متریال تا طراحی هوشمندانه؛ این مقاله‌ها کمک می‌کنند با اطمینان بیشتری تصمیم بگیرید.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
            
            <article className="lg:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded-xl overflow-hidden grid grid-cols-1 sm:grid-cols-12 h-full">
              <div className="sm:col-span-6 p-gutter-xl flex flex-col justify-between gap-gutter-md">
                <div className="flex flex-col gap-gutter-sm">
                  <div className="flex items-center gap-gutter-xs font-label text-label-sm text-light-secondary">
                    <span>سبک زندگی</span>
                    <span>•</span>
                    <span>۷ دقیقه مطالعه</span>
                  </div>
                  <h3 className="font-headline text-headline-md text-light-on-surface text-balance">
                    خانه ایرانی، آشپزخانه مدرن؛ چطور گرما و مدرنیته را کنار هم بچینیم؟
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    مدرن بودن یعنی حذف زوائد، نه حذف گرما و صمیمیت. در این راهنما بررسی می‌کنیم چطور با ترکیب چوب طبیعی، رنگ‌های خنثی و نورپردازی خطی، آشپزخانه‌ای مدرن و دل‌نشین بسازیم.
                  </p>
                </div>

                <SiteLink href="/magazine/modern-iranian-kitchen/" className="article-open-btn inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-primary hover:text-light-primary-container self-start transition-colors duration-state-change">
                  <span>خواندن مقاله</span>
                  <Icon name="arrow_back" className="text-title-md" />
                </SiteLink>
              </div>

              <div className="sm:col-span-6 min-h-64">
                <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="آشپزخانه مدرن گرم با ترکیب چوب طبیعی و کابینت خنثی" className="w-full h-full object-cover" />
              </div>
            </article>

            
            <div className="lg:col-span-5 flex flex-col gap-gutter-lg justify-between">
              <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl overflow-hidden grid grid-cols-12 flex-1">
                <div className="col-span-7 p-gutter-lg flex flex-col justify-between gap-gutter-sm">
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-sm text-light-secondary">راهنمای انتخاب • ۵ دقیقه</span>
                    <h3 className="font-title text-title-md text-light-on-surface">
                      کابینت ممبران یا هایگلاس؟ کدام برای خانه شما مناسب‌تر است؟
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      مقایسه دوام، نظافت‌پذیری و هزینه در پروژه‌های تهران.
                    </p>
                  </div>
                  <SiteLink href="/magazine/membrane-vs-highgloss-cabinet/" className="article-open-btn inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-primary hover:text-light-primary-container self-start">
                    <span>خواندن مقاله</span>
                    <Icon name="arrow_back" className="text-title-md" />
                  </SiteLink>
                </div>
                <div className="col-span-5">
                  <img src={asset("/images/home-kitchen-neoclassic.webp")} width={1000} height={563} alt="کابینت آشپزخانه نئوکلاسیک و مدرن پروژه آقای عزیزی" className="w-full h-full object-cover" />
                </div>
              </article>

              <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl overflow-hidden grid grid-cols-12 flex-1">
                <div className="col-span-7 p-gutter-lg flex flex-col justify-between gap-gutter-sm">
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-sm text-light-secondary">راهنمای قرارداد • ۶ دقیقه</span>
                    <h3 className="font-title text-title-md text-light-on-surface">
                      قبل از بستن قرارداد کابینت این ۷ نکته را حتماً چک کنید
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      چک‌لیست پیش‌فاکتور، نوع یراق، نوار PVC و زمان تحویل.
                    </p>
                  </div>
                  <SiteLink href="/magazine/cabinet-contract-tips/" className="article-open-btn inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-primary hover:text-light-primary-container self-start">
                    <span>خواندن مقاله</span>
                    <Icon name="arrow_back" className="text-title-md" />
                  </SiteLink>
                </div>
                <div className="col-span-5">
                  <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="بررسی نقشه اجرایی و کیفیت ساخت در کارگاه کن" className="w-full h-full object-cover" />
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      
      <section id="articles-grid" className="py-12 md:py-section border-b border-light-outline-variant bg-light-surface">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-lg text-light-secondary">همه مطالب مجله</span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
                راهنما و الهام برای انتخاب بهتر
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                مطالب کاربردی برای طراحی، انتخاب متریال، کمد و کلوزت و اجرای دقیق.
              </p>
            </div>

            <span id="journal-count" className="font-label text-label-lg text-light-on-surface-variant shrink-0">
              ۶ مقاله
            </span>
          </div>

          
          <div className="flex flex-wrap items-center gap-gutter-sm" role="tablist" aria-label="فیلتر دسته‌بندی مقالات">
            <button type="button" data-filter="all" className="journal-tab px-gutter-md py-2 rounded-full bg-light-secondary text-light-on-secondary font-label text-label-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change cursor-pointer">
              همه
            </button>
            <button type="button" data-filter="guidance" className="journal-tab px-gutter-md py-2 rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-on-surface-variant hover:text-light-primary font-label text-label-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change cursor-pointer">
              راهنمای انتخاب
            </button>
            <button type="button" data-filter="kitchen" className="journal-tab px-gutter-md py-2 rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-on-surface-variant hover:text-light-primary font-label text-label-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change cursor-pointer">
              طراحی آشپزخانه
            </button>
            <button type="button" data-filter="closet" className="journal-tab px-gutter-md py-2 rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-on-surface-variant hover:text-light-primary font-label text-label-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change cursor-pointer">
              کمد و کلوزت
            </button>
            <button type="button" data-filter="pricing" className="journal-tab px-gutter-md py-2 rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-on-surface-variant hover:text-light-primary font-label text-label-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change cursor-pointer">
              متریال و قیمت
            </button>
            <button type="button" data-filter="lifestyle" className="journal-tab px-gutter-md py-2 rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-on-surface-variant hover:text-light-primary font-label text-label-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change cursor-pointer">
              سبک زندگی
            </button>
          </div>

          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">

            
            <article data-category="guidance" data-search="ممبران هایگلاس کابینت راهنمای انتخاب" className="journal-card bg-light-surface-container-low border border-light-outline-variant rounded-xl overflow-hidden flex flex-col h-full">
              <div className="relative">
                <img src={asset("/images/home-kitchen-neoclassic.webp")} width={1000} height={563} alt="کابینت ممبران و نئوکلاسیک اجراشده در پروژه یوسف‌آباد" className="w-full h-52 object-cover border-b border-light-outline-variant" />
                <span className="absolute top-3 right-3 px-gutter-sm py-1 rounded-full bg-light-surface-container-lowest border border-light-outline-variant font-label text-label-sm text-light-on-surface">
                  راهنمای انتخاب
                </span>
              </div>
              <div className="p-gutter-lg flex flex-col justify-between gap-gutter-md flex-1">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-light-secondary">۵ دقیقه مطالعه • مقایسه متریال</span>
                  <h3 className="font-title text-title-lg text-light-on-surface">
                    کابینت ممبران یا هایگلاس؟ کدام برای خانه شما مناسب‌تر است؟
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    اگر میان سبک نئوکلاسیک و براقیت مدرن مردد هستید، این مقایسه به شما کمک می‌کند بر اساس نور و متراژ انتخاب کنید.
                  </p>
                </div>
                <SiteLink href="/magazine/membrane-vs-highgloss-cabinet/" className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-primary hover:text-light-primary-container"><span>خواندن مقاله</span>
                  <Icon name="arrow_back" className="text-title-md" /></SiteLink>
              </div>
            </article>

            
            <article data-category="kitchen" data-search="آشپزخانه کوچک دلباز بزرگتر چیدمان جزیره" className="journal-card bg-light-surface-container-low border border-light-outline-variant rounded-xl overflow-hidden flex flex-col h-full">
              <div className="relative">
                <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="طراحی آشپزخانه روشن با چیدمان هوشمندانه جزیره" className="w-full h-52 object-cover border-b border-light-outline-variant" />
                <span className="absolute top-3 right-3 px-gutter-sm py-1 rounded-full bg-light-surface-container-lowest border border-light-outline-variant font-label text-label-sm text-light-on-surface">
                  طراحی آشپزخانه
                </span>
              </div>
              <div className="p-gutter-lg flex flex-col justify-between gap-gutter-md flex-1">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-light-secondary">۴ دقیقه مطالعه • طراحی فضا</span>
                  <h3 className="font-title text-title-lg text-light-on-surface">
                    چطور آشپزخانه کوچک را بزرگ‌تر و دلبازتر نشان دهیم؟
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    با چیدمان هوشمندانه، رنگ‌های روشن، دستگیره‌های مخفی و نورپردازی زیرکابینتی، آشپزخانه کوچک هم دلباز و کاربردی می‌شود.
                  </p>
                </div>
                <SiteLink href="/magazine/small-kitchen-design/" className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-primary hover:text-light-primary-container"><span>خواندن مقاله</span>
                  <Icon name="arrow_back" className="text-title-md" /></SiteLink>
              </div>
            </article>

            
            <article data-category="pricing" data-search="متریال قیمت ورق روکش چوب پلی اورتان دوام" className="journal-card bg-light-surface-container-low border border-light-outline-variant rounded-xl overflow-hidden flex flex-col h-full">
              <div className="relative">
                <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="جزئیات متریال چوب و یراق‌آلات دقیق" className="w-full h-52 object-cover border-b border-light-outline-variant" />
                <span className="absolute top-3 right-3 px-gutter-sm py-1 rounded-full bg-light-surface-container-lowest border border-light-outline-variant font-label text-label-sm text-light-on-surface">
                  متریال و قیمت
                </span>
              </div>
              <div className="p-gutter-lg flex flex-col justify-between gap-gutter-md flex-1">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-light-secondary">۶ دقیقه مطالعه • راهنمای متریال</span>
                  <h3 className="font-title text-title-lg text-light-on-surface">
                    راهنمای انتخاب متریال کابینت؛ زیبایی که ماندگار بماند
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    شناخت ورق‌های مقاوم در برابر رطوبت، روکش چوب، پلی‌اورتان و نقش یراق بلوم و نوار PVC در طول عمر کار.
                  </p>
                </div>
                <SiteLink href="/magazine/cabinet-materials-guide/" className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-primary hover:text-light-primary-container"><span>خواندن مقاله</span>
                  <Icon name="arrow_back" className="text-title-md" /></SiteLink>
              </div>
            </article>

            
            <article data-category="closet" data-search="کلوزت روم کمد دیواری تخت تاشو اتاق خواب" className="journal-card bg-light-surface-container-low border border-light-outline-variant rounded-xl overflow-hidden flex flex-col h-full">
              <div className="relative">
                <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="کمد دیواری تمام‌قد و کلوزت روم سفارشی" className="w-full h-52 object-cover border-b border-light-outline-variant" />
                <span className="absolute top-3 right-3 px-gutter-sm py-1 rounded-full bg-light-surface-container-lowest border border-light-outline-variant font-label text-label-sm text-light-on-surface">
                  کمد و کلوزت
                </span>
              </div>
              <div className="p-gutter-lg flex flex-col justify-between gap-gutter-md flex-1">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-light-secondary">۵ دقیقه مطالعه • نظم‌دهی فضا</span>
                  <h3 className="font-title text-title-lg text-light-on-surface">
                    کمد دیواری تمام‌قد یا کلوزت روم؟ انتخاب متناسب با سبک زندگی
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    در این راهنما بررسی می‌کنیم چطور با تقسیم‌بندی دقیق کشوها، آویزها و نورپردازی داخلی، بهترین استفاده را از فضای اتاق ببریم.
                  </p>
                </div>
                <SiteLink href="/magazine/closet-room-vs-wardrobe/" className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-primary hover:text-light-primary-container"><span>خواندن مقاله</span>
                  <Icon name="arrow_back" className="text-title-md" /></SiteLink>
              </div>
            </article>

            
            <article data-category="lifestyle" data-search="خانه ایرانی آشپزخانه مدرن گرما چوب طبیعی" className="journal-card bg-light-surface-container-low border border-light-outline-variant rounded-xl overflow-hidden flex flex-col h-full">
              <div className="relative">
                <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="آشپزخانه مدرن با حس گرم خانه ایرانی" className="w-full h-52 object-cover border-b border-light-outline-variant" />
                <span className="absolute top-3 right-3 px-gutter-sm py-1 rounded-full bg-light-surface-container-lowest border border-light-outline-variant font-label text-label-sm text-light-on-surface">
                  سبک زندگی
                </span>
              </div>
              <div className="p-gutter-lg flex flex-col justify-between gap-gutter-md flex-1">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-light-secondary">۷ دقیقه مطالعه • معماری داخلی</span>
                  <h3 className="font-title text-title-lg text-light-on-surface">
                    خانه ایرانی، آشپزخانه مدرن؛ چطور گرما و مدرنیته را کنار هم بچینیم؟
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    مدرن بودن فقط سادگی و خطوط صاف نیست؛ با انتخاب بافت چوب گرم و نورپردازی ملایم می‌توان حس صمیمیت خانه را حفظ کرد.
                  </p>
                </div>
                <SiteLink href="/magazine/modern-iranian-kitchen/" className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-primary hover:text-light-primary-container"><span>خواندن مقاله</span>
                  <Icon name="arrow_back" className="text-title-md" /></SiteLink>
              </div>
            </article>

            
            <article data-category="guidance" data-search="قرارداد کابینت پیش فاکتور ضمانت ریل لولا پایه نوار PVC" className="journal-card bg-light-surface-container-low border border-light-outline-variant rounded-xl overflow-hidden flex flex-col h-full">
              <div className="relative">
                <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="بررسی نقشه اجرایی و قرارداد ساخت کابینت در کارگاه کن" className="w-full h-52 object-cover border-b border-light-outline-variant" />
                <span className="absolute top-3 right-3 px-gutter-sm py-1 rounded-full bg-light-surface-container-lowest border border-light-outline-variant font-label text-label-sm text-light-on-surface">
                  راهنمای انتخاب
                </span>
              </div>
              <div className="p-gutter-lg flex flex-col justify-between gap-gutter-md flex-1">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-light-secondary">۶ دقیقه مطالعه • پیش‌فاکتور و ضمانت</span>
                  <h3 className="font-title text-title-lg text-light-on-surface">
                    قبل از بستن قرارداد کابینت این ۷ نکته را حتماً چک کنید
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant text-balance">
                    شفافیت در پیش‌فاکتور، مشخص بودن برند یراق‌آلات، نوار لبه PVC و شرایط پرداخت ۶۰/۳۰/۱۰ خیال شما را راحت می‌کند.
                  </p>
                </div>
                <SiteLink href="/magazine/cabinet-contract-tips/" className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-primary hover:text-light-primary-container"><span>خواندن مقاله</span>
                  <Icon name="arrow_back" className="text-title-md" /></SiteLink>
              </div>
            </article>

          </div>

          <div id="journal-empty" hidden className="bg-light-surface-container-low border border-light-outline-variant rounded-xl p-gutter-xl text-center flex flex-col items-center gap-gutter-sm">
            <Icon name="search_off" className="text-headline-lg text-light-secondary" />
            <p className="font-title text-title-md text-light-on-surface">مقاله‌ای با این عنوان یا دسته‌بندی پیدا نشد.</p>
            <button type="button" id="journal-reset-btn" className="px-gutter-lg py-2 rounded-full bg-light-secondary text-light-on-secondary font-label text-label-lg cursor-pointer">
              نمایش همه مقاله‌ها
            </button>
          </div>
        </div>
      </section>

      
      <section className="py-12 md:py-section bg-light-surface">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin">
          <div className="bg-light-primary text-light-on-primary rounded-xl p-gutter-xl md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-7 flex flex-col gap-gutter-sm">
              <span className="font-label text-label-lg text-light-secondary-container">از ایده تا اجرا</span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-primary text-balance">
                الهام را به یک آشپزخانه واقعی تبدیل کنید.
              </h2>
              <p className="font-body text-body-lg text-light-on-primary max-w-prose">
                اگر در حال انتخاب متریال یا چیدمان هستید، با مشاوره رایگان می‌توانید مسیرتان را مطمئن‌تر کنید. همکاران دنج نو در تهران و کرج کنار شما هستند.
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-col items-start lg:items-end gap-gutter-md">
              <div className="flex flex-wrap items-center gap-gutter-md">
                <SiteLink href="/#contact" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3 rounded-full bg-light-surface-container-lowest text-light-primary hover:bg-light-surface-container-low transition-colors duration-state-change">
                  <Icon name="edit_document" className="text-title-md" />
                  <span className="font-label text-label-lg">درخواست مشاوره رایگان</span>
                </SiteLink>

                <SiteLink href="/portfolio/" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full border border-light-on-primary text-light-on-secondary hover:bg-light-secondary-container transition-colors duration-state-change">
                  <span className="font-label text-label-lg">دیدن نمونه‌کارها</span>
                </SiteLink>
              </div>
              <span className="font-label text-label-sm text-light-on-primary">
                مشاوره تلفنی شنبه تا پنجشنبه: <span className="font-mono tabular-nums" dir="ltr">02147006700</span>
              </span>
            </div>
          </div>
        </div>
      </section>

    
      <MagazineTabs />
    </div>
  )
}
