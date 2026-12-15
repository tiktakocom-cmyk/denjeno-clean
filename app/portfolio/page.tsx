import type { Metadata } from 'next'
import { PortfolioTabs } from '@/components/portfolio-tabs'
import Icon from '@/components/icons'
import SiteLink from '@/components/site-link'
import { asset } from '@/lib/asset'
import { CONTACT, SITE_URL } from '@/lib/site'

export const metadata: Metadata = {
  title: { absolute: 'دنج نو — نمونه‌کارها' },
  description: 'آرشیو نمونه‌کارهای اجراشده دنج نو از سال ۱۳۸۷؛ پروژه‌های کابینت آشپزخانه، کلوزت روم، کلینیک طاها، ایران گالری اطلس مال، بازسازی خانه سنتی دماوند و دیتیل‌های خاص مهندسی.',
  alternates: { canonical: `${SITE_URL}/portfolio/` },
  openGraph: {
    title: 'دنج نو — نمونه‌کارها',
    description: 'آرشیو نمونه‌کارهای اجراشده دنج نو از سال ۱۳۸۷؛ پروژه‌های کابینت آشپزخانه، کلوزت روم، کلینیک طاها، ایران گالری اطلس مال، بازسازی خانه سنتی دماوند و دیتیل‌های خاص مهندسی.',
    url: `${SITE_URL}/portfolio/`,
  },
}

export default function Portfolio() {
  return (
<div id="top" className="flex-1">
      
      <section className="py-12 md:py-section border-b border-light-outline-variant bg-light-surface">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-md max-w-3xl">
            <div className="inline-flex items-center gap-gutter-sm self-start px-gutter-md py-1.5 rounded-full bg-light-surface-container-low border border-light-outline-variant">
              <Icon name="photo_library" className="text-light-secondary text-title-md" />
              <span className="font-label text-label-sm text-light-on-surface">آرشیو پروژه‌های اجراشده • ۱۳۸۷ تا ۱۴۰۴</span>
            </div>

            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
              نمونه‌کارهای دنج نو: از آشپزخانه و کلوزت تا کلینیک و گالری تجاری
            </h1>

            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              تمامی تصاویر و ویدئوهای این صفحه حاصل اجرای واقعی تیم دنج نو در کارگاه اختصاصی کن و نصب در محل پروژه هستند؛ چه به صورت طراحی و اجرای صفر تا صد و چه در قالب اجرای دقیق نقشه‌های معماران.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-md">
            <div className="bg-light-surface-container-low border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-xs">
              <span className="font-display text-headline-lg text-light-primary tabular-nums">از ۱۳۸۷</span>
              <span className="font-body text-body-md text-light-on-surface-variant">۱۷+ سال اجرای مستمر و تخصصی</span>
            </div>
            <div className="bg-light-surface-container-low border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-xs">
              <span className="font-title text-title-lg text-light-primary">مسکونی و تجاری</span>
              <span className="font-body text-body-md text-light-on-surface-variant">کابینت، کلوزت، کلینیک و فروشگاه</span>
            </div>
            <div className="bg-light-surface-container-low border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-xs">
              <span className="font-title text-title-lg text-light-primary">صفر تا صد</span>
              <span className="font-body text-body-md text-light-on-surface-variant">طراحی سه‌بعدی یا اجرای طرح معمار</span>
            </div>
            <div className="bg-light-surface-container-low border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-xs">
              <span className="font-title text-title-lg text-light-primary">تهران، کرج و کیش</span>
              <span className="font-body text-body-md text-light-on-surface-variant">اعزام اکیپ نصب و پشتیبانی کارگاه کن</span>
            </div>
          </div>
        </div>
      </section>

      
      <section className="py-12 md:py-section border-b border-light-outline-variant bg-light-surface">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">

          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-gutter-md bg-light-surface-container-low border border-light-outline-variant rounded-lg p-gutter-md">
            <div className="flex flex-wrap items-center gap-gutter-sm" role="tablist" aria-label="فیلتر دسته‌بندی نمونه‌کارها">
              <button type="button" data-filter="all" className="portfolio-tab px-gutter-md py-2 rounded-full bg-light-secondary text-light-on-secondary font-label text-label-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change cursor-pointer">
                همه پروژه‌ها
              </button>
              <button type="button" data-filter="residential" className="portfolio-tab px-gutter-md py-2 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface-variant hover:text-light-primary font-label text-label-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change cursor-pointer">
                کابینت و مسکونی
              </button>
              <button type="button" data-filter="commercial" className="portfolio-tab px-gutter-md py-2 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface-variant hover:text-light-primary font-label text-label-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change cursor-pointer">
                تجاری و کلینیک
              </button>
              <button type="button" data-filter="villa" className="portfolio-tab px-gutter-md py-2 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface-variant hover:text-light-primary font-label text-label-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change cursor-pointer">
                بازسازی و ویلا
              </button>
              <button type="button" data-filter="engineering" className="portfolio-tab px-gutter-md py-2 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface-variant hover:text-light-primary font-label text-label-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change cursor-pointer">
                دیتیل و ارتفاع خاص
              </button>
            </div>

            <div className="flex items-center gap-gutter-xs text-light-on-surface-variant shrink-0 px-gutter-sm">
              <Icon name="filter_list" className="text-title-md text-light-secondary" />
              <span id="portfolio-count" className="font-label text-label-lg text-light-on-surface">نمایش ۱۲ پروژه منتخب</span>
            </div>
          </div>

          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">

            
            <article data-category="villa" className="portfolio-item md:col-span-2 lg:col-span-3 bg-light-surface-container-low border border-light-outline-variant rounded-xl p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-md">
                <div className="flex flex-col gap-gutter-xs">
                  <div className="inline-flex items-center gap-gutter-xs self-start px-gutter-sm py-1 rounded-full bg-light-surface-container-lowest border border-light-outline-variant">
                    <Icon name="compare" className="text-light-secondary text-title-md" />
                    <span className="font-label text-label-sm text-light-secondary">بازسازی ویژه • خیابان فرشته تهران</span>
                  </div>
                  <h2 className="font-headline text-headline-md text-light-on-surface">
                    بازسازی آشپزخانه خیابان فرشته — قبل و بعد از اجرا
                  </h2>
                  <p className="font-body text-body-md text-light-on-surface-variant max-w-2xl">
                    تحول چشمگیر از آشپزخانه کرم با دیوارپوش سنگی راه‌راه و باکس‌های پله‌ای قدیمی به طراحی مدرن دو‌رنگ با ستون‌های قدی مشکی مات، کابینت‌های سفید شیکر، هود با قاب چوب طبیعی و میز ناهارخوری هماهنگ.
                  </p>
                </div>
                <span className="px-gutter-md py-1.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant font-label text-label-sm text-light-primary self-start lg:self-auto">
                  تضاد کامل سنگی قدیمی تا تم مشکی و سفید مدرن
                </span>
              </div>

              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
                <figure className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden flex flex-col">
                  <div className="px-gutter-md py-gutter-sm border-b border-light-outline-variant flex items-center justify-between">
                    <span className="font-label text-label-lg text-light-on-surface-variant">پیش از بازسازی — دیوار اجاق و دیوارپوش سنگی</span>
                    <span className="px-gutter-sm py-1 rounded-full bg-light-surface-container-low border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant">قبل</span>
                  </div>
                  <img src={asset("/images/fereshteh-before-2.webp")} width={720} height={1280} alt="آشپزخانه خیابان فرشته پیش از بازسازی با کابینت کرم و دیوارپوش سنگی" className="w-full h-80 sm:h-96 object-cover object-center" />
                </figure>

                <figure className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden flex flex-col">
                  <div className="px-gutter-md py-gutter-sm border-b border-light-outline-variant flex items-center justify-between">
                    <span className="font-label text-label-lg text-light-primary">پس از بازسازی — تم مشکی مات، سفید و چوب طبیعی</span>
                    <span className="px-gutter-sm py-1 rounded-full bg-light-primary font-label text-label-sm text-light-on-primary">بعد</span>
                  </div>
                  <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="آشپزخانه خیابان فرشته پس از بازسازی با ستون فر مشکی مات و کابینت سفید" className="w-full h-80 sm:h-96 object-cover object-center" />
                </figure>
              </div>

              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
                <figure className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden flex flex-col">
                  <div className="px-gutter-md py-gutter-sm border-b border-light-outline-variant flex items-center justify-between">
                    <span className="font-label text-label-lg text-light-on-surface-variant">پیش از بازسازی — ستون یخچال و فر قدیمی</span>
                    <span className="px-gutter-sm py-1 rounded-full bg-light-surface-container-low border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant">قبل</span>
                  </div>
                  <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="ستون یخچال و فر قدیمی آشپزخانه خیابان فرشته پیش از بازسازی" className="w-full h-80 sm:h-96 object-cover object-center" />
                </figure>

                <figure className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden flex flex-col">
                  <div className="px-gutter-md py-gutter-sm border-b border-light-outline-variant flex items-center justify-between">
                    <span className="font-label text-label-lg text-light-primary">پس از بازسازی — باکس یکپارچه مشکی مات و میز چوبی</span>
                    <span className="px-gutter-sm py-1 rounded-full bg-light-primary font-label text-label-sm text-light-on-primary">بعد</span>
                  </div>
                  <img src={asset("/images/home-renovation-after.webp")} width={942} height={1239} alt="ستون یخچال و فر یکپارچه مشکی مات آشپزخانه خیابان فرشته پس از بازسازی" className="w-full h-80 sm:h-96 object-cover object-center" />
                </figure>
              </div>
            </article>

            
            <article data-category="commercial" className="portfolio-item md:col-span-2 lg:col-span-3 bg-light-surface-container-low border border-light-outline-variant rounded-xl p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-md">
                <div className="flex flex-col gap-gutter-xs">
                  <div className="inline-flex items-center gap-gutter-xs self-start px-gutter-sm py-1 rounded-full bg-light-surface-container-lowest border border-light-outline-variant">
                    <Icon name="storefront" className="text-light-secondary text-title-md" />
                    <span className="font-label text-label-sm text-light-secondary">پروژه تجاری شاخص • نیاوران</span>
                  </div>
                  <h2 className="font-headline text-headline-md text-light-on-surface">
                    شعبه ایران گالری — مرکز خرید اطلس مال نیاوران
                  </h2>
                  <p className="font-body text-body-md text-light-on-surface-variant max-w-2xl">
                    اجرای دکوراسیون کامل فروشگاه، ویترین‌های نمایش ساعت با نورپردازی مخفی خطی، پیشخوان پذیرش و پنل‌های چوبی دیوارکوب با دقت میلی‌متری مطابق استاندارد مراکز خرید لوکس.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-gutter-xs shrink-0">
                  <span className="px-gutter-sm py-1 rounded-sm bg-light-surface-container-lowest border border-light-outline-variant font-label text-label-sm text-light-on-surface">ویترین نورپردازی‌شده</span>
                  <span className="px-gutter-sm py-1 rounded-sm bg-light-surface-container-lowest border border-light-outline-variant font-label text-label-sm text-light-on-surface">چوب و فلز</span>
                </div>
              </div>

              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
                <figure className="flex flex-col gap-gutter-xs">
                  <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="نمای کلی دکوراسیون شعبه ایران گالری در اطلس مال نیاوران" className="w-full h-60 object-cover rounded-lg border border-light-outline-variant" />
                  <figcaption className="font-label text-label-sm text-light-on-surface-variant">نمای اصلی ورودی و ویترین‌ها</figcaption>
                </figure>
                <figure className="flex flex-col gap-gutter-xs">
                  <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="جزئیات باکس‌های نورپردازی‌شده نمایش ساعت در ایران گالری" className="w-full h-60 object-cover rounded-lg border border-light-outline-variant" />
                  <figcaption className="font-label text-label-sm text-light-on-surface-variant">باکس‌های نمایش با نورپردازی خطی</figcaption>
                </figure>
                <figure className="flex flex-col gap-gutter-xs">
                  <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="کانتر و دیوارکوب چوبی شعبه ایران گالری اطلس مال" className="w-full h-60 object-cover rounded-lg border border-light-outline-variant" />
                  <figcaption className="font-label text-label-sm text-light-on-surface-variant">کانتر فروش و پنل‌های چوبی</figcaption>
                </figure>
              </div>

              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md pt-gutter-xs">
                <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-sm flex flex-col gap-gutter-xs">
                  <div className="w-full h-56 rounded-md bg-light-inverse-surface flex flex-col items-center justify-center gap-gutter-sm text-light-on-primary relative overflow-hidden"><img src={asset("/images/video-poster-1.webp")} width={563} height={1000} alt="" className="absolute inset-0 w-full h-full object-cover opacity-60" /><Icon name="tv" className="text-headline-lg relative" /><span className="font-label text-label-sm opacity-90 relative">ویدئو در مخزن ذخیره نشده است</span></div>
                  <div className="flex items-center justify-between px-gutter-xs py-1">
                    <span className="font-label text-label-sm text-light-on-surface">ویدئو ۱: تور فضای تکمیل‌شده ایران گالری</span>
                    <span className="font-label text-label-sm text-light-secondary">اجرای نهایی</span>
                  </div>
                </div>

                <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-sm flex flex-col gap-gutter-xs">
                  <div className="w-full h-56 rounded-md bg-light-inverse-surface flex flex-col items-center justify-center gap-gutter-sm text-light-on-primary relative overflow-hidden"><img src={asset("/images/video-poster-2.webp")} width={563} height={1000} alt="" className="absolute inset-0 w-full h-full object-cover opacity-60" /><Icon name="tv" className="text-headline-lg relative" /><span className="font-label text-label-sm opacity-90 relative">ویدئو در مخزن ذخیره نشده است</span></div>
                  <div className="flex items-center justify-between px-gutter-xs py-1">
                    <span className="font-label text-label-sm text-light-on-surface">ویدئو ۲: بررسی جزئیات نصب و نورپردازی ویترین</span>
                    <span className="font-label text-label-sm text-light-secondary">دیتیل کارگاهی</span>
                  </div>
                </div>
              </div>
            </article>

            
            <article data-category="commercial" className="portfolio-item md:col-span-2 lg:col-span-3 bg-light-surface-container-low border border-light-outline-variant rounded-xl p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-md">
                <div className="flex flex-col gap-gutter-xs">
                  <div className="inline-flex items-center gap-gutter-xs self-start px-gutter-sm py-1 rounded-full bg-light-surface-container-lowest border border-light-outline-variant">
                    <Icon name="medical_services" className="text-light-secondary text-title-md" />
                    <span className="font-label text-label-sm text-light-secondary">پروژه درمانی • اجرای صفر تا صد</span>
                  </div>
                  <h2 className="font-headline text-headline-md text-light-on-surface">
                    کلینیک زیبایی طاها — از فضای خام تا تحویل نهایی
                  </h2>
                  <p className="font-body text-body-md text-light-on-surface-variant max-w-2xl">
                    مدیریت کامل نازک‌کاری، زیرسازی تأسیسات، اجرای کانتر پذیرش، کابینت‌های تخصصی اتاق‌های درمان و پارتیشن‌بندی با متریال آنتی‌باکتریال و نظافت‌پذیر.
                  </p>
                </div>
                <span className="px-gutter-md py-1.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant font-label text-label-sm text-light-primary self-start lg:self-auto">
                  تحویل در زمان‌بندی توافق‌شده
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
                <figure className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-xs flex flex-col gap-gutter-xs">
                  <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="مرحله ۱ کلینیک طاها: وضعیت اولیه قبل از اجرا" className="w-full h-48 object-cover rounded-md" />
                  <figcaption className="px-gutter-xs py-1 flex items-center justify-between">
                    <span className="font-label text-label-sm text-light-on-surface">۱. وضعیت اولیه سفت‌کاری</span>
                  </figcaption>
                </figure>

                <figure className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-xs flex flex-col gap-gutter-xs">
                  <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="مرحله ۲ کلینیک طاها: زیرسازی و اجرای بدنه" className="w-full h-48 object-cover rounded-md" />
                  <figcaption className="px-gutter-xs py-1 flex items-center justify-between">
                    <span className="font-label text-label-sm text-light-on-surface">۲. زیرسازی و نصب بدنه</span>
                  </figcaption>
                </figure>

                <figure className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-xs flex flex-col gap-gutter-xs">
                  <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="مرحله ۳ کلینیک طاها: نصب کابینت‌ها و نورپردازی" className="w-full h-48 object-cover rounded-md" />
                  <figcaption className="px-gutter-xs py-1 flex items-center justify-between">
                    <span className="font-label text-label-sm text-light-on-surface">۳. تکمیل رویه و نورپردازی</span>
                  </figcaption>
                </figure>

                <figure className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-xs flex flex-col gap-gutter-xs">
                  <img src={asset("/images/taha-stage-4.webp")} width={547} height={435} alt="مرحله ۴ کلینیک طاها: نمای نهایی تحویل‌شده" className="w-full h-48 object-cover rounded-md" />
                  <figcaption className="px-gutter-xs py-1 flex items-center justify-between">
                    <span className="font-label text-label-sm text-light-primary font-semibold">۴. تحویل نهایی کلینیک</span>
                  </figcaption>
                </figure>
              </div>
            </article>

            
            <article data-category="residential" className="portfolio-item bg-light-surface-container-low border border-light-outline-variant rounded-lg overflow-hidden flex flex-col">
              <img src={asset("/images/home-kitchen-neoclassic.webp")} width={1000} height={563} alt="کابینت آشپزخانه پروژه آقای عزیزی در یوسف‌آباد" className="w-full h-60 object-cover border-b border-light-outline-variant" />
              <div className="p-gutter-lg flex flex-col gap-gutter-sm flex-1">
                <span className="font-label text-label-sm text-light-secondary">کابینت و مسکونی • یوسف‌آباد</span>
                <h3 className="font-title text-title-lg text-light-on-surface">پروژه آقای عزیزی</h3>
                <p className="font-body text-body-md text-light-on-surface-variant flex-1">
                  طراحی و اجرای کابینت آشپزخانه مدرن با ترکیب رنگ گرم و خنثی، جزیره کاربردی، یراق‌آلات آرام‌بند و خطوط برش تمیز.
                </p>
                <div className="pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between font-label text-label-sm text-light-on-surface-variant">
                  <span>آشپزخانه مدرن</span>
                  <span className="text-light-primary">ضمانت ۱ ساله یراق</span>
                </div>
              </div>
            </article>

            
            <article data-category="residential" className="portfolio-item bg-light-surface-container-low border border-light-outline-variant rounded-lg overflow-hidden flex flex-col">
              <div className="grid grid-cols-2 gap-0.5 bg-light-outline-variant border-b border-light-outline-variant">
                <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="تخت تاشو و کمد دیواری پروژه آقای راد در حالت بسته" className="w-full h-60 object-cover" />
                <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="تخت تاشو پروژه آقای راد در حالت باز" className="w-full h-60 object-cover" />
              </div>
              <div className="p-gutter-lg flex flex-col gap-gutter-sm flex-1">
                <span className="font-label text-label-sm text-light-secondary">کمد دیواری و تخت تاشو</span>
                <h3 className="font-title text-title-lg text-light-on-surface">پروژه آقای راد</h3>
                <p className="font-body text-body-md text-light-on-surface-variant flex-1">
                  اجرای تخت تاشو کم‌جا با جک‌های مهندسی‌شده و کمد دیواری یکپارچه جهت حداکثر بهره‌وری از فضای اتاق خواب.
                </p>
                <div className="pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between font-label text-label-sm text-light-on-surface-variant">
                  <span>تخت تاشو + کمد</span>
                  <span className="text-light-primary">بهینه‌سازی فضا</span>
                </div>
              </div>
            </article>

            
            <article data-category="residential" className="portfolio-item bg-light-surface-container-low border border-light-outline-variant rounded-lg overflow-hidden flex flex-col">
              <div className="grid grid-cols-2 gap-0.5 bg-light-outline-variant border-b border-light-outline-variant">
                <img src={asset("/images/about-workshop.webp")} width={1000} height={563} alt="کابینت و دکوراسیون پروژه آقای کریمی" className="w-full h-60 object-cover" />
                <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="نمای جزئیات کمد و کابینت پروژه آقای کریمی" className="w-full h-60 object-cover" />
              </div>
              <div className="p-gutter-lg flex flex-col gap-gutter-sm flex-1">
                <span className="font-label text-label-sm text-light-secondary">کابینت و دکوراسیون مسکونی</span>
                <h3 className="font-title text-title-lg text-light-on-surface">پروژه آقای کریمی</h3>
                <p className="font-body text-body-md text-light-on-surface-variant flex-1">
                  طراحی و ساخت کابینت و یونیت‌های ذخیره‌سازی تمام‌قد با دستگیره مخفی و هم‌ترازی دقیق درزهای درب.
                </p>
                <div className="pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between font-label text-label-sm text-light-on-surface-variant">
                  <span>یونیت تمام‌قد</span>
                  <span className="text-light-primary">ساخت کارگاه کن</span>
                </div>
              </div>
            </article>

            
            <article data-category="residential" className="portfolio-item md:col-span-2 lg:col-span-3 bg-light-surface-container-low border border-light-outline-variant rounded-xl p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-md">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-light-secondary">مسکونی و آشپزخانه • مهرشهر کرج</span>
                  <h2 className="font-headline text-headline-md text-light-on-surface">
                    آشپزخانه کلاسیک تمام‌چوب — مهرشهر کرج
                  </h2>
                  <p className="font-body text-body-md text-light-on-surface-variant max-w-2xl">
                    اجرای کامل کابینت کلاسیک تمام‌چوب با رنگ کرم پتینه‌شده، ستون‌ها و سرستون‌های منبت‌کاری، هود قاب‌دار، قوس چوبی ورودی، جزیره با سنگ طبیعی تیره و برج تجهیزات توکار.
                  </p>
                </div>
                <span className="px-gutter-md py-1.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant font-label text-label-sm text-light-on-surface self-start lg:self-auto">
                  تمام‌چوب کلاسیک • پتینه دست‌ساز
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
                <div className="rounded-lg overflow-hidden border border-light-outline-variant bg-light-surface-container-lowest">
                  <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="نمای کامل آشپزخانه تمام‌چوب مهرشهر کرج با جزیره و قوس چوبی" className="w-full h-56 object-cover object-center" />
                </div>
                <div className="rounded-lg overflow-hidden border border-light-outline-variant bg-light-surface-container-lowest">
                  <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="دیوار اجاق و هود منبت‌کاری‌شده همراه با ویترین شیشه‌ای" className="w-full h-56 object-cover object-center" />
                </div>
                <div className="rounded-lg overflow-hidden border border-light-outline-variant bg-light-surface-container-lowest">
                  <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="ستون فر و قهوه‌ساز توکار و کمد قدی تمام‌چوب" className="w-full h-56 object-cover object-center" />
                </div>
                <div className="rounded-lg overflow-hidden border border-light-outline-variant bg-light-surface-container-lowest">
                  <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="قوس چوبی ورودی و سینک زیر پنجره در آشپزخانه مهرشهر" className="w-full h-56 object-cover object-center" />
                </div>
              </div>
            </article>

            
            <article data-category="villa" className="portfolio-item md:col-span-2 lg:col-span-3 bg-light-surface-container-low border border-light-outline-variant rounded-xl p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-md">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-light-secondary">بازسازی کامل و ویلایی • دماوند</span>
                  <h2 className="font-headline text-headline-md text-light-on-surface">
                    بازسازی خانه سنتی دماوند
                  </h2>
                  <p className="font-body text-body-md text-light-on-surface-variant max-w-2xl">
                    احیای یک خانه قدیمی در دماوند با حفظ روح معماری بومی؛ اجرای نازک‌کاری، سقف‌های چوبی، درب‌ها و کابینت‌های متناسب با بافت سنتی و استانداردهای امروز.
                  </p>
                </div>
                <span className="px-gutter-md py-1.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant font-label text-label-sm text-light-on-surface self-start lg:self-auto">
                  بازسازی از وضعیت فرسوده تا سکونت
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
                <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="وضعیت پیش از بازسازی خانه سنتی دماوند" className="w-full h-56 object-cover rounded-lg border border-light-outline-variant" />
                <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="مراحل اجرای چوب و بازسازی خانه دماوند" className="w-full h-56 object-cover rounded-lg border border-light-outline-variant" />
                <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="نمای نهایی بازسازی خانه سنتی دماوند" className="w-full h-56 object-cover rounded-lg border border-light-outline-variant" />
              </div>
            </article>

            
            <article data-category="villa" className="portfolio-item md:col-span-2 lg:col-span-3 bg-light-surface-container-low border border-light-outline-variant rounded-xl p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-md">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-light-secondary">بازسازی کامل و دکوراسیون • پاسداران تهران</span>
                  <h2 className="font-headline text-headline-md text-light-on-surface">
                    بازسازی پروژه پاسداران — قبل و بعد از اجرا
                  </h2>
                  <p className="font-body text-body-md text-light-on-surface-variant max-w-2xl">
                    تحول کامل فضای آشپزخانه و نشیمن از وضعیت فرسوده و تیره با قوس‌های قدیمی به فضایی روشن و یکپارچه؛ شامل تخریب، زیرسازی، اجرای کابینت‌های قدی رنگ روشن، نورپردازی خطی، بین‌کابینتی سنگی و سینک زیر پنجره.
                  </p>
                </div>
                <span className="px-gutter-md py-1.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant font-label text-label-sm text-light-on-surface self-start lg:self-auto">
                  مقایسه قبل و بعد • بازسازی صفر تا صد
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
                <figure className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden flex flex-col">
                  <div className="px-gutter-md py-gutter-sm border-b border-light-outline-variant flex items-center justify-between">
                    <span className="font-label text-label-lg text-light-on-surface-variant">وضعیت پیش از بازسازی</span>
                    <span className="px-gutter-sm py-1 rounded-full bg-light-surface-container-low border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant">قبل</span>
                  </div>
                  <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="تصاویر وضعیت پیش از بازسازی پروژه پاسداران" className="w-full h-72 sm:h-80 object-cover object-center" />
                </figure>

                <figure className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden flex flex-col">
                  <div className="px-gutter-md py-gutter-sm border-b border-light-outline-variant flex items-center justify-between">
                    <span className="font-label text-label-lg text-light-primary">وضعیت پس از بازسازی و اجرا</span>
                    <span className="px-gutter-sm py-1 rounded-full bg-light-primary font-label text-label-sm text-light-on-primary">بعد</span>
                  </div>
                  <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="تصاویر وضعیت پس از بازسازی و اجرای کابینت پروژه پاسداران" className="w-full h-72 sm:h-80 object-cover object-center" />
                </figure>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
                <figure className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden flex flex-col">
                  <div className="px-gutter-md py-gutter-sm border-b border-light-outline-variant flex items-center justify-between">
                    <span className="font-label text-label-lg text-light-on-surface-variant">پیش از بازسازی — دهانه و اپن قدیمی آشپزخانه</span>
                    <span className="px-gutter-sm py-1 rounded-full bg-light-surface-container-low border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant">قبل</span>
                  </div>
                  <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="نمای پیش از بازسازی اپن و دهانه آشپزخانه قدیمی پروژه پاسداران" className="w-full h-72 sm:h-80 object-cover object-center" />
                </figure>

                <figure className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden flex flex-col">
                  <div className="px-gutter-md py-gutter-sm border-b border-light-outline-variant flex items-center justify-between">
                    <span className="font-label text-label-lg text-light-primary">پس از بازسازی — تبدیل به آرک و شلف چوبی</span>
                    <span className="px-gutter-sm py-1 rounded-full bg-light-primary font-label text-label-sm text-light-on-primary">بعد</span>
                  </div>
                  <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="نمای پس از بازسازی و اجرای آرک دکوراتیو با شلف چوبی و کمد پایین در پروژه پاسداران" className="w-full h-72 sm:h-80 object-cover object-center" />
                </figure>
              </div>
            </article>

            
            <article data-category="villa" className="portfolio-item bg-light-surface-container-low border border-light-outline-variant rounded-lg overflow-hidden flex flex-col">
              <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="پروژه اجرای دکوراسیون ویلای رضا صادقی" className="w-full h-60 object-cover border-b border-light-outline-variant" />
              <div className="p-gutter-lg flex flex-col gap-gutter-sm flex-1">
                <span className="font-label text-label-sm text-light-secondary">پروژه ویلایی شاخص</span>
                <h3 className="font-title text-title-lg text-light-on-surface">ویلای رضا صادقی</h3>
                <p className="font-body text-body-md text-light-on-surface-variant flex-1">
                  اجرای دکوراسیون داخلی، کابینت و المان‌های چوبی سفارشی با نظارت مستقیم در تمام مراحل ساخت و نصب.
                </p>
                <div className="pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between font-label text-label-sm text-light-on-surface-variant">
                  <span>طراحی و اجرای سفارشی</span>
                  <span className="text-light-primary">پروژه اختصاصی</span>
                </div>
              </div>
            </article>

            
            <article data-category="engineering" className="portfolio-item bg-light-surface-container-low border border-light-outline-variant rounded-lg overflow-hidden flex flex-col">
              <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="نصب آرک چوبی در ارتفاع ۵ متر" className="w-full h-60 object-cover border-b border-light-outline-variant" />
              <div className="p-gutter-lg flex flex-col gap-gutter-sm flex-1">
                <span className="font-label text-label-sm text-light-secondary">دیتیل و ارتفاع خاص</span>
                <h3 className="font-title text-title-lg text-light-on-surface">نصب آرک در ارتفاع ۵ متر</h3>
                <p className="font-body text-body-md text-light-on-surface-variant flex-1">
                  مهندسی شاسی‌کشی فلزی مخفی و نصب دقیق آرک چوبی یکپارچه در ارتفاع ۵ متری بدون درز مشهود و لرزش سازه‌ای.
                </p>
                <div className="pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between font-label text-label-sm text-light-on-surface-variant">
                  <span>ارتفاع ۵ متر</span>
                  <span className="text-light-primary">شاسی‌کشی مهندسی</span>
                </div>
              </div>
            </article>

            
            <article data-category="engineering" className="portfolio-item bg-light-surface-container-low border border-light-outline-variant rounded-lg overflow-hidden flex flex-col">
              <div className="grid grid-cols-2 gap-0.5 bg-light-outline-variant border-b border-light-outline-variant">
                <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="دقت برش و مونتاژ اتصالات چوبی در کارگاه کن" className="w-full h-60 object-cover" />
                <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="کنترل کیفیت درزها و یراق‌آلات" className="w-full h-60 object-cover" />
              </div>
              <div className="p-gutter-lg flex flex-col gap-gutter-sm flex-1">
                <span className="font-label text-label-sm text-light-secondary">کنترل کیفیت کارگاه کن</span>
                <h3 className="font-title text-title-lg text-light-on-surface">توجه به جزئیات و اتصالات</h3>
                <p className="font-body text-body-md text-light-on-surface-variant flex-1">
                  پیش‌مونتاژ، فارسی‌برهای دقیق، نوار PVC درجه یک و رگلاژ نهایی در کارگاه پیش از ارسال قطعات به محل پروژه.
                </p>
                <div className="pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between font-label text-label-sm text-light-on-surface-variant">
                  <span>دقت میلی‌متری</span>
                  <span className="text-light-primary">کارگاه کن تهران</span>
                </div>
              </div>
            </article>

          </div>
        </div>
      </section>

      
      <section className="py-12 md:py-section border-b border-light-outline-variant bg-light-surface-container-low">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-lg text-light-secondary">پیشینه اعتماد سازمانی و هنری</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
              برخی دیگر از پروژه‌های شاخص دنج نو
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden flex flex-col">
              <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="شهر کتاب مرکزی" className="w-full h-40 object-cover border-b border-light-outline-variant" />
              <div className="p-gutter-md flex flex-col gap-gutter-xs">
                <h3 className="font-title text-title-md text-light-on-surface">شهر کتاب مرکزی</h3>
                <p className="font-body text-body-md text-light-on-surface-variant">اجرای قفسه‌بندی و سازه‌های چوبی فرهنگی</p>
              </div>
            </div>

            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden flex flex-col">
              <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="مجتمع تفریحی وزارت نفت محمودآباد" className="w-full h-40 object-cover border-b border-light-outline-variant" />
              <div className="p-gutter-md flex flex-col gap-gutter-xs">
                <h3 className="font-title text-title-md text-light-on-surface">مجتمع وزارت نفت محمودآباد</h3>
                <p className="font-body text-body-md text-light-on-surface-variant">تجهیز و اجرای دکوراسیون واحدهای اقامتی</p>
              </div>
            </div>

            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden flex flex-col">
              <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="ویلای احسان خواجه‌امیری" className="w-full h-40 object-cover border-b border-light-outline-variant" />
              <div className="p-gutter-md flex flex-col gap-gutter-xs">
                <h3 className="font-title text-title-md text-light-on-surface">ویلای احسان خواجه‌امیری</h3>
                <p className="font-body text-body-md text-light-on-surface-variant">اجرای کابینت و کمدهای سفارشی ویلا</p>
              </div>
            </div>

            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden flex flex-col">
              <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="نخستین پروژه هشت‌واحدی سال ۱۳۸۷" className="w-full h-40 object-cover border-b border-light-outline-variant" />
              <div className="p-gutter-md flex flex-col gap-gutter-xs">
                <h3 className="font-title text-title-md text-light-on-surface">پروژه هشت‌واحدی ۱۳۸۷</h3>
                <p className="font-body text-body-md text-light-on-surface-variant">نقطه آغاز دنج نو با اجرای هم‌زمان ۸ واحد</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      
      <section className="py-12 md:py-section bg-light-surface">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin">
          <div className="bg-light-surface-container-low border border-light-outline-variant rounded-xl p-gutter-xl flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-xl">
            <div className="flex flex-col gap-gutter-sm max-w-2xl">
              <span className="font-label text-label-lg text-light-secondary">آماده اجرای پروژه بعدی شما هستیم</span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
                نقشه معماری دارید یا برای طراحی اولیه نیاز به بازدید دارید؟
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                همکاران ما در دنج نو پس از دریافت پلان یا بازدید حضوری در تهران و کرج، پیش‌فاکتور شفاف، زمان‌بندی دقیق تولید در کارگاه کن و نمونه متریال را در اختیار شما می‌گذارند.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-gutter-md shrink-0">
              <SiteLink href="/#contact" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-light-secondary text-light-on-secondary hover:bg-light-secondary-container transition-colors duration-state-change">
                <Icon name="edit_document" className="text-title-md" />
                <span className="font-label text-label-lg">ثبت درخواست مشاوره</span>
              </SiteLink>

              <a href="tel:+982147006700" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full border border-light-outline text-light-on-surface hover:bg-light-surface-container-lowest transition-colors duration-state-change">
                <Icon name="call" className="text-title-md text-light-primary" />
                <span className="font-mono text-mono-md tabular-nums" dir="ltr">02147006700</span>
              </a>
            </div>
          </div>
        </div>
      </section>

    
      <PortfolioTabs />
    </div>
  )
}
