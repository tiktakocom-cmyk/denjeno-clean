import type { Metadata } from 'next'
import Icon from '@/components/icons'
import SiteLink from '@/components/site-link'
import { asset } from '@/lib/asset'
import { CONTACT, SITE_URL } from '@/lib/site'

export const metadata: Metadata = {
  title: { absolute: 'دنجِ نو — خدمات ما | طراحی و اجرای کابینت، کمد دیواری، کلوزت روم و بازسازی در تهران و کرج' },
  description: 'خدمات کامل دنج نو در تهران و کرج: کابینت آشپزخانه مدرن و نئوکلاسیک، کمد دیواری و کلوزت روم، TV Wall و آرک، بازسازی یکپارچه و اجرای طرح معماران (B2B) در کارگاه کن.',
  alternates: { canonical: `${SITE_URL}/services/` },
  openGraph: {
    title: 'دنجِ نو — خدمات ما | طراحی و اجرای کابینت، کمد دیواری، کلوزت روم و بازسازی در تهران و کرج',
    description: 'خدمات کامل دنج نو در تهران و کرج: کابینت آشپزخانه مدرن و نئوکلاسیک، کمد دیواری و کلوزت روم، TV Wall و آرک، بازسازی یکپارچه و اجرای طرح معماران (B2B) در کارگاه کن.',
    url: `${SITE_URL}/services/`,
  },
}

export default function Services() {
  return (
<div id="top" className="flex-1">
      
      <section className="py-12 md:py-section border-b border-light-outline-variant bg-light-surface">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
            <div className="inline-flex items-center gap-gutter-sm self-start px-gutter-md py-1.5 rounded-full bg-light-surface-container-low border border-light-outline-variant">
              <Icon name="handyman" className="text-light-secondary text-title-md" />
              <span className="font-label text-label-sm text-light-on-surface">خدمات تخصصی دنجِ نو • تهران و کرج</span>
            </div>

            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
              از طراحی سه‌بعدی تا ساخت در کارگاه کن و نصب مهندسی‌شده
            </h1>

            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              تمامی خدمات دنجِ نو برای صاحبان خانه، خانواده‌ها، سازندگان و معماران در تهران و کرج به‌صورت صفر تا صد اجرا می‌شود؛ با یراق‌آلات استاندارد بلوم، پیش‌فاکتور شفاف و ضمانت یک‌ساله مکتوب.
            </p>

            <div className="flex flex-wrap items-center gap-gutter-md">
              <a href="https://wa.me/989224011362" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-light-secondary text-light-on-secondary hover:bg-light-secondary-container transition-colors duration-state-change">
                <Icon name="chat" className="text-title-md" />
                <span className="font-label text-label-lg">مشاوره رایگان و ارسال پلان به واتساپ</span>
              </a>

              <SiteLink href="/#contact" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full border border-light-outline text-light-on-surface hover:bg-light-surface-container-low transition-colors duration-state-change">
                <Icon name="calculate" className="text-title-md text-light-primary" />
                <span className="font-label text-label-lg">برآوردگر آنلاین هزینه</span>
              </SiteLink>
            </div>
          </div>

          <div className="lg:col-span-5">
            <figure className="rounded-xl overflow-hidden border border-light-outline-variant bg-light-surface-container-low">
              <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="کابینت آشپزخانه مدرن و چوب طبیعی اجراشده توسط دنج نو" className="w-full aspect-[4/3] object-cover" />
              <figcaption className="px-gutter-md py-gutter-sm bg-light-surface-container-lowest border-t border-light-outline-variant flex items-center justify-between gap-gutter-sm">
                <span className="font-label text-label-lg text-light-on-surface">اجرای یکپارچه آشپزخانه و نشیمن</span>
                <span className="font-label text-label-sm text-light-secondary">تهران و کرج</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      
      <section id="services-list" className="py-12 md:py-section border-b border-light-outline-variant bg-light-surface-container-low">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-xs max-w-3xl">
            <span className="font-label text-label-lg text-light-secondary">۱. دسته‌بندی کامل خدمات</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
              پنج حوزه تخصصی طراحی و اجرا در دنجِ نو
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              هر خدمت متناسب با نیاز خانواده‌ها، صاحبان خانه یا پروژه‌های معماری با متریال استاندارد و یراق‌آلات دقیق اجرا می‌شود.
            </p>
          </div>

          
          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-gutter-lg md:p-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-6 grid grid-cols-2 gap-gutter-sm">
              <img src={asset("/images/home-kitchen-neoclassic.webp")} width={1000} height={563} alt="کابینت آشپزخانه نئوکلاسیک اجراشده در پروژه آقای عزیزی" className="w-full h-56 object-cover rounded-lg border border-light-outline-variant" />
              <img src={asset("/images/dorous-island.webp")} width={1080} height={1080} alt="کابینت آشپزخانه و جزیره صفحه مشکی در پروژه دروس" className="w-full h-56 object-cover rounded-lg border border-light-outline-variant" />
            </div>
            <div className="lg:col-span-6 flex flex-col gap-gutter-md">
              <div className="flex items-center gap-gutter-sm">
                <span className="w-10 h-10 rounded-md bg-light-surface-container-low text-light-primary flex items-center justify-center shrink-0">
                  <Icon name="countertops" className="text-title-lg" />
                </span>
                <div className="flex flex-col">
                  <span className="font-label text-label-sm text-light-secondary">طراحی و اجرای آشپزخانه</span>
                  <h3 className="font-headline text-headline-md text-light-on-surface">کابینت آشپزخانه</h3>
                </div>
              </div>
              <p className="font-body text-body-lg text-light-on-surface-variant">
                اجرای تخصصی سبک‌های مدرن سوپرمات، هایگلاس، نئوکلاسیک ممبران و پلی‌اورتان متناسب با ابعاد و نور آشپزخانه شما؛ همراه با یونیت ضدآب زیر سینک و یراق‌آلات استاندارد بلوم (Blum).
              </p>
              <div className="flex flex-wrap gap-gutter-xs">
                <span className="px-gutter-md py-1 rounded-full bg-light-surface-container-low border border-light-outline-variant font-label text-label-sm text-light-on-surface">سوپرمات و هایگلاس</span>
                <span className="px-gutter-md py-1 rounded-full bg-light-surface-container-low border border-light-outline-variant font-label text-label-sm text-light-on-surface">ممبران و پلی‌اورتان</span>
                <span className="px-gutter-md py-1 rounded-full bg-light-surface-container-low border border-light-outline-variant font-label text-label-sm text-light-on-surface">یونیت ضدآب زیر سینک</span>
                <span className="px-gutter-md py-1 rounded-full bg-light-surface-container-low border border-light-outline-variant font-label text-label-sm text-light-primary">یراق بلوم (Blum)</span>
              </div>
            </div>
          </article>

          
          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-gutter-lg md:p-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-6 flex flex-col gap-gutter-md order-2 lg:order-1">
              <div className="flex items-center gap-gutter-sm">
                <span className="w-10 h-10 rounded-md bg-light-surface-container-low text-light-primary flex items-center justify-center shrink-0">
                  <Icon name="door_sliding" className="text-title-lg" />
                </span>
                <div className="flex flex-col">
                  <span className="font-label text-label-sm text-light-secondary">نظم‌دهی و فضای ذخیره‌سازی</span>
                  <h3 className="font-headline text-headline-md text-light-on-surface">کمد دیواری و کلوزت روم</h3>
                </div>
              </div>
              <p className="font-body text-body-lg text-light-on-surface-variant">
                طراحی تمام‌قد متناسب با فضا و سبک زندگی خانواده‌ها؛ شامل کشوهای شیشه‌ای با نورپردازی خطی مخفی، اکسسوری‌های نظم‌دهنده لباس و جواهرات و درب‌های کاملاً تراز با ریل آرام‌بند.
              </p>
              <div className="flex flex-wrap gap-gutter-xs">
                <span className="px-gutter-md py-1 rounded-full bg-light-surface-container-low border border-light-outline-variant font-label text-label-sm text-light-on-surface">طراحی تمام‌قد</span>
                <span className="px-gutter-md py-1 rounded-full bg-light-surface-container-low border border-light-outline-variant font-label text-label-sm text-light-on-surface">کشوی شیشه‌ای نورپردازی‌شده</span>
                <span className="px-gutter-md py-1 rounded-full bg-light-surface-container-low border border-light-outline-variant font-label text-label-sm text-light-on-surface">اکسسوری نظم‌دهنده</span>
                <span className="px-gutter-md py-1 rounded-full bg-light-surface-container-low border border-light-outline-variant font-label text-label-sm text-light-primary">ریل آرام‌بند</span>
              </div>
            </div>
            <div className="lg:col-span-6 grid grid-cols-2 gap-gutter-sm order-1 lg:order-2">
              <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="کلوزت روم با نورپردازی خطی و اکسسوری نظم‌دهنده" className="w-full h-56 object-cover rounded-lg border border-light-outline-variant" />
              <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="کمد دیواری تمام‌قد با درب‌های تراز اجراشده توسط دنج نو" className="w-full h-56 object-cover rounded-lg border border-light-outline-variant" />
            </div>
          </article>

          
          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-gutter-lg md:p-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-6 grid grid-cols-2 gap-gutter-sm">
              <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="تی‌وی وال با ترمووال چوبی و کنسول شناور اجراشده توسط دنج نو" className="w-full h-56 object-cover rounded-lg border border-light-outline-variant" />
              <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="تی‌وی وال نئوکلاسیک و صفحه طرح سنگ" className="w-full h-56 object-cover rounded-lg border border-light-outline-variant" />
            </div>
            <div className="lg:col-span-6 flex flex-col gap-gutter-md">
              <div className="flex items-center gap-gutter-sm">
                <span className="w-10 h-10 rounded-md bg-light-surface-container-low text-light-primary flex items-center justify-center shrink-0">
                  <Icon name="tv" className="text-title-lg" />
                </span>
                <div className="flex flex-col">
                  <span className="font-label text-label-sm text-light-secondary">دکوراسیون نشیمن و تفکیک فضا</span>
                  <h3 className="font-headline text-headline-md text-light-on-surface">TV Wall، پارتیشن چوبی و قوس/آرک</h3>
                </div>
              </div>
              <p className="font-body text-body-lg text-light-on-surface-variant">
                طراحی و اجرای دیوار تلویزیون با ترمووال و سنگ، پارتیشن‌های چوبی تفکیک فضا و سازه زیرسازی آرک‌ها و قوس‌های دکوراتیو با اتصال ظریف، مخفی و تمیز بدون درز مشهود.
              </p>
              <div className="flex flex-wrap gap-gutter-xs">
                <span className="px-gutter-md py-1 rounded-full bg-light-surface-container-low border border-light-outline-variant font-label text-label-sm text-light-on-surface">دیوار تلویزیون (TV Wall)</span>
                <span className="px-gutter-md py-1 rounded-full bg-light-surface-container-low border border-light-outline-variant font-label text-label-sm text-light-on-surface">پارتیشن چوبی</span>
                <span className="px-gutter-md py-1 rounded-full bg-light-surface-container-low border border-light-outline-variant font-label text-label-sm text-light-primary">زیرسازی و اجرای آرک</span>
              </div>
            </div>
          </article>

          
          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-gutter-lg md:p-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-6 flex flex-col gap-gutter-md order-2 lg:order-1">
              <div className="flex items-center gap-gutter-sm">
                <span className="w-10 h-10 rounded-md bg-light-surface-container-low text-light-primary flex items-center justify-center shrink-0">
                  <Icon name="home_work" className="text-title-lg" />
                </span>
                <div className="flex flex-col">
                  <span className="font-label text-label-sm text-light-secondary">اجرای صفر تا صد فضا</span>
                  <h3 className="font-headline text-headline-md text-light-on-surface">بازسازی و دکوراسیون داخلی یکپارچه</h3>
                </div>
              </div>
              <p className="font-body text-body-lg text-light-on-surface-variant">
                نوسازی کامل فضای آشپزخانه و نشیمن برای واحدهای مسکونی، ویلایی و فضاهای تجاری و درمانی؛ از تخریب و زیرسازی تأسیسات تا نازک‌کاری، سقف، نورپردازی و نصب نهایی دکوراسیون چوبی.
              </p>
              <div className="flex flex-wrap gap-gutter-xs">
                <span className="px-gutter-md py-1 rounded-full bg-light-surface-container-low border border-light-outline-variant font-label text-label-sm text-light-on-surface">واحدهای مسکونی و ویلایی</span>
                <span className="px-gutter-md py-1 rounded-full bg-light-surface-container-low border border-light-outline-variant font-label text-label-sm text-light-on-surface">کلینیک و فضای تجاری</span>
                <span className="px-gutter-md py-1 rounded-full bg-light-surface-container-low border border-light-outline-variant font-label text-label-sm text-light-primary">مدیریت یکپارچه</span>
              </div>
            </div>
            <div className="lg:col-span-6 grid grid-cols-2 gap-gutter-sm order-1 lg:order-2">
              <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="بازسازی خانه سنتی دماوند با سقف چوبی و طاق آجری" className="w-full h-56 object-cover rounded-lg border border-light-outline-variant" />
              <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="اجرای دکوراسیون کامل کلینیک زیبایی طاها" className="w-full h-56 object-cover rounded-lg border border-light-outline-variant" />
            </div>
          </article>

          
          <article className="bg-light-primary text-light-on-primary rounded-xl p-gutter-lg md:p-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-5">
              <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="مهندسی نصب آرک و احجام بزرگ در ارتفاع ۵ متر ویژه معماران" className="w-full h-64 object-cover object-top rounded-lg border border-light-primary-container" />
            </div>
            <div className="lg:col-span-7 flex flex-col gap-gutter-md">
              <div className="inline-flex items-center gap-gutter-xs self-start px-gutter-md py-1 rounded-full bg-light-primary-container text-light-on-primary">
                <Icon name="square_foot" className="text-title-md" />
                <span className="font-label text-label-sm">خدمات ویژه B2B</span>
              </div>
              <h3 className="font-headline text-headline-md text-light-on-primary">
                خدمات ویژه معماران و طراحان داخلی
              </h3>
              <p className="font-body text-body-lg text-light-on-primary">
                همکاری تخصصی با دفاتر معماری برای تبدیل ایده‌های طراحی به اجرای بی‌نقص کارگاهی: بررسی فنی نقشه‌های فاز ۲ و فایل‌های DWG، دیتیل‌زنی تزیینات، مهندسی نصب احجام بزرگ تا ارتفاع ۵ متر و ارسال باکس سمپل متریال.
              </p>
              <div className="flex flex-wrap gap-gutter-xs">
                <span className="px-gutter-md py-1 rounded-full bg-light-primary-container font-label text-label-sm text-light-on-primary">بررسی نقشه‌های فاز ۲ و DWG</span>
                <span className="px-gutter-md py-1 rounded-full bg-light-primary-container font-label text-label-sm text-light-on-primary">دیتیل‌زنی تزیینات</span>
                <span className="px-gutter-md py-1 rounded-full bg-light-primary-container font-label text-label-sm text-light-on-primary">نصب در ارتفاع ۵ متر</span>
                <span className="px-gutter-md py-1 rounded-full bg-light-primary-container font-label text-label-sm text-light-on-primary">ارسال باکس سمپل متریال</span>
              </div>
            </div>
          </article>
        </div>
      </section>

      
      <section id="workshop-standard" className="py-12 md:py-section border-b border-light-outline-variant bg-light-surface">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-6 flex flex-col gap-gutter-md">
              <span className="font-label text-label-lg text-light-secondary">۲. استاندارد ساخت کارگاهی و متریال</span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
                تولید در کارگاه اختصاصی کن تهران با لبه‌چسبان ۱۶ ایستگاه
              </h2>
              <p className="font-body text-body-lg text-light-on-surface-variant">
                تمامی قطعات پیش از ارسال به محل پروژه، در کارگاه اختصاصی دنجِ نو در محدوده کن تهران با دستگاه برش دقیق و دستگاه لبه‌چسبان ۱۶ ایستگاه تولید و پیش‌مونتاژ می‌شوند تا اتصالات تمیز و عمر مفید کار تضمین شود.
              </p>

              <div className="bg-light-surface-container-low border border-light-outline-variant rounded-lg p-gutter-md flex items-start gap-gutter-sm">
                <Icon name="info" className="text-light-primary text-title-lg shrink-0" />
                <p className="font-body text-body-md text-light-on-surface">
                  <strong>شفافیت مدل فعالیت:</strong> تمرکز دنجِ نو بر طراحی و اجرای کامل پروژه است و فروش مستقل ورق یا متریال انجام نمی‌شود.
                </p>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-gutter-sm">
              <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="تجهیزات دقیق کارگاه اختصاصی دنج نو در کن تهران" className="w-full h-64 object-cover rounded-lg border border-light-outline-variant" />
              <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="خط تولید فعال کارگاه کن دنج نو" className="w-full h-64 object-cover rounded-lg border border-light-outline-variant" />
            </div>
          </div>

          
          <div className="flex flex-col gap-gutter-md">
            <h3 className="font-title text-title-lg text-light-on-surface">
              ۵ معیار انتخاب متریال در دنجِ نو
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-gutter-md items-stretch">
              <div className="bg-light-surface-container-low border border-light-outline-variant rounded-lg p-gutter-md flex flex-col gap-gutter-xs h-full">
                <Icon name="verified" className="text-light-primary text-title-lg" />
                <h4 className="font-title text-title-md text-light-on-surface">۱. دوام ساختاری</h4>
                <p className="font-body text-body-md text-light-on-surface-variant">مغز متراکم و پایداری در برابر وزن و استفاده روزمره.</p>
              </div>
              <div className="bg-light-surface-container-low border border-light-outline-variant rounded-lg p-gutter-md flex flex-col gap-gutter-xs h-full">
                <Icon name="palette" className="text-light-primary text-title-lg" />
                <h4 className="font-title text-title-md text-light-on-surface">۲. زیبایی و هماهنگی</h4>
                <p className="font-body text-body-md text-light-on-surface-variant">بافت طبیعی و رنگ‌بندی به‌روز متناسب با معماری خانه.</p>
              </div>
              <div className="bg-light-surface-container-low border border-light-outline-variant rounded-lg p-gutter-md flex flex-col gap-gutter-xs h-full">
                <Icon name="water_drop" className="text-light-primary text-title-lg" />
                <h4 className="font-title text-title-md text-light-on-surface">۳. مقاومت به رطوبت</h4>
                <p className="font-body text-body-md text-light-on-surface-variant">آبخوردگی نزدیک به صفر به‌ویژه در یونیت زیر سینک.</p>
              </div>
              <div className="bg-light-surface-container-low border border-light-outline-variant rounded-lg p-gutter-md flex flex-col gap-gutter-xs h-full">
                <Icon name="cleaning_services" className="text-light-primary text-title-lg" />
                <h4 className="font-title text-title-md text-light-on-surface">۴. قابلیت نظافت</h4>
                <p className="font-body text-body-md text-light-on-surface-variant">سطح ضدلک و آسان برای تمیزکاری روزمره خانواده‌ها.</p>
              </div>
              <div className="bg-light-surface-container-low border border-light-outline-variant rounded-lg p-gutter-md flex flex-col gap-gutter-xs h-full">
                <Icon name="balance" className="text-light-primary text-title-lg" />
                <h4 className="font-title text-title-md text-light-on-surface">۵. تناسب قیمت</h4>
                <p className="font-body text-body-md text-light-on-surface-variant">بهترین بازده کیفی و ماندگاری در ازای بودجه شما.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      
      <section id="comparison" className="py-12 md:py-section border-b border-light-outline-variant bg-light-surface-container-low">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-xs max-w-3xl">
            <span className="font-label text-label-lg text-light-secondary">۳. مقایسه سبک‌ها، شرایط پرداخت و ضمانت</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
              جدول مقایسه سریع سبک‌های کابینت
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              مقایسه اجمالی پرکاربردترین متریال‌های اجرایی از نظر ظاهر، مقاومت در برابر رطوبت و نگهداری روزمره.
            </p>
          </div>

          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl overflow-x-auto">
            <table className="w-full text-right border-collapse">
              <thead>
                <tr className="bg-light-surface-container border-b border-light-outline-variant">
                  <th className="py-gutter-md px-gutter-lg font-title text-title-md text-light-on-surface">سبک و متریال</th>
                  <th className="py-gutter-md px-gutter-lg font-title text-title-md text-light-on-surface">ظاهر و سبک معماری</th>
                  <th className="py-gutter-md px-gutter-lg font-title text-title-md text-light-on-surface">مقاومت به رطوبت</th>
                  <th className="py-gutter-md px-gutter-lg font-title text-title-md text-light-on-surface">نگهداری و نظافت</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant font-body text-body-md text-light-on-surface-variant">
                <tr>
                  <td className="py-gutter-md px-gutter-lg font-title text-title-md text-light-primary">هایگلاس</td>
                  <td className="py-gutter-md px-gutter-lg">براق، مدرن و منعکس‌کننده نور (مناسب فضاهای کوچک)</td>
                  <td className="py-gutter-md px-gutter-lg">خوب (با نوار PVC دقیق لبه‌چسبان ۱۶ ایستگاه)</td>
                  <td className="py-gutter-md px-gutter-lg">آسان؛ نیازمند دستمال نرم برای جلوگیری از خط‌وخش</td>
                </tr>
                <tr>
                  <td className="py-gutter-md px-gutter-lg font-title text-title-md text-light-primary">سوپرمات</td>
                  <td className="py-gutter-md px-gutter-lg">مات مخملی، مینیمال و یکدست بدون بازتاب نور</td>
                  <td className="py-gutter-md px-gutter-lg">بسیار خوب در برابر بخار و رطوبت آشپزخانه</td>
                  <td className="py-gutter-md px-gutter-lg">بسیار آسان؛ سطح ضد اثر انگشت و مقاوم در برابر لک</td>
                </tr>
                <tr>
                  <td className="py-gutter-md px-gutter-lg font-title text-title-md text-light-primary">ممبران (وکیوم)</td>
                  <td className="py-gutter-md px-gutter-lg">نئوکلاسیک و کلاسیک با ابزارخوری و قاب‌بندی ظریف</td>
                  <td className="py-gutter-md px-gutter-lg">خوب؛ حساس به حرارت مستقیم کنار فر یا اجاق</td>
                  <td className="py-gutter-md px-gutter-lg">مناسب؛ نظافت با دستمال مرطوب بدون مواد ساینده</td>
                </tr>
                <tr>
                  <td className="py-gutter-md px-gutter-lg font-title text-title-md text-light-primary">پلی‌اورتان (رنگ)</td>
                  <td className="py-gutter-md px-gutter-lg">نئوکلاسیک و مدرن لوکس با تنوع رنگی نامحدود و یکپارچه</td>
                  <td className="py-gutter-md px-gutter-lg">عالی؛ پوشش رنگ یکپارچه بدون درز روکش در لبه‌ها</td>
                  <td className="py-gutter-md px-gutter-lg">آسان و بادوام با قابلیت ترمیم‌پذیری در طول سال‌ها</td>
                </tr>
              </tbody>
            </table>
          </div>

          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg items-stretch">
            <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-gutter-lg flex flex-col gap-gutter-md h-full">
              <div className="flex items-center gap-gutter-sm">
                <Icon name="receipt_long" className="text-light-primary text-title-lg" />
                <h3 className="font-title text-title-lg text-light-on-surface">شرایط پرداخت شفاف</h3>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant">
                پس از تأیید طرح نهایی و پیش‌فاکتور دقیق، تسویه حساب در سه مرحله کاملاً مشخص انجام می‌شود:
              </p>
              <div className="grid grid-cols-3 gap-gutter-sm mt-auto">
                <div className="bg-light-surface-container-low rounded-md p-gutter-md text-center flex flex-col gap-gutter-xs">
                  <span className="font-display text-headline-md text-light-primary tabular-nums">۶۰٪</span>
                  <span className="font-label text-label-sm text-light-on-surface-variant">هنگام عقد قرارداد</span>
                </div>
                <div className="bg-light-surface-container-low rounded-md p-gutter-md text-center flex flex-col gap-gutter-xs">
                  <span className="font-display text-headline-md text-light-primary tabular-nums">۳۰٪</span>
                  <span className="font-label text-label-sm text-light-on-surface-variant">هنگام ارسال کار</span>
                </div>
                <div className="bg-light-surface-container-low rounded-md p-gutter-md text-center flex flex-col gap-gutter-xs">
                  <span className="font-display text-headline-md text-light-primary tabular-nums">۱۰٪</span>
                  <span className="font-label text-label-sm text-light-on-surface-variant">هنگام تحویل نهایی</span>
                </div>
              </div>
            </article>

            <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-gutter-lg flex flex-col gap-gutter-md h-full">
              <div className="flex items-center gap-gutter-sm">
                <Icon name="shield" className="text-light-primary text-title-lg" />
                <h3 className="font-title text-title-lg text-light-on-surface">ضمانت یک‌ساله مکتوب</h3>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant">
                کلیه پروژه‌های دنجِ نو دارای ضمانت یک‌ساله قطعات اصلی و پیگیری تلفنی پس از تحویل هستند:
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-gutter-sm mt-auto">
                <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md py-gutter-sm px-gutter-md text-center font-label text-label-lg text-light-on-surface">ریل</div>
                <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md py-gutter-sm px-gutter-md text-center font-label text-label-lg text-light-on-surface">لولا</div>
                <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md py-gutter-sm px-gutter-md text-center font-label text-label-lg text-light-on-surface">پایه</div>
                <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md py-gutter-sm px-gutter-md text-center font-label text-label-lg text-light-on-surface">نوار PVC</div>
              </div>
            </article>
          </div>
        </div>
      </section>

      
      <section className="py-12 md:py-section bg-light-surface">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin">
          <div className="bg-light-primary text-light-on-primary rounded-xl p-gutter-xl md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-7 flex flex-col gap-gutter-sm">
              <span className="font-label text-label-lg text-light-secondary-container">۴. شروع همکاری با دنجِ نو</span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-primary text-balance">
                برای مشاوره رایگان یا برآورد پروژه آماده هستید؟
              </h2>
              <p className="font-body text-body-lg text-light-on-primary max-w-prose">
                پلان یا عکس فضای خود را به واتساپ ارسال کنید یا از برآوردگر آنلاین هزینه استفاده نمایید. پاسخگویی تلفنی شنبه تا پنجشنبه از ساعت ۱۰ صبح تا ۱۹.
              </p>
              <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs font-mono text-mono-md text-light-on-primary">
                <a href="tel:+982147006700" className="inline-flex items-center gap-gutter-xs hover:underline" dir="ltr">
                  <Icon name="call" className="text-title-md" />
                  <span className="tabular-nums">021-47006700</span>
                </a>
                <span>•</span>
                <span className="font-body text-body-md">شنبه تا پنجشنبه، ۱۰ صبح تا ۱۹</span>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col items-start lg:items-end gap-gutter-md">
              <a href="https://wa.me/989224011362" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3 rounded-full bg-light-surface-container-lowest text-light-primary hover:bg-light-surface-container-low transition-colors duration-state-change">
                <Icon name="chat" className="text-title-md" />
                <span className="font-label text-label-lg">مشاوره رایگان و ارسال پلان به واتساپ</span>
              </a>

              <div className="flex flex-wrap items-center gap-gutter-sm">
                <SiteLink href="/portfolio/" className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-2.5 rounded-full border border-light-on-primary text-light-on-secondary hover:bg-light-secondary-container transition-colors duration-state-change">
                  <span className="font-label text-label-lg">گالری نمونه‌کارها</span>
                </SiteLink>
                <SiteLink href="/#contact" className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-2.5 rounded-full border border-light-on-primary text-light-on-secondary hover:bg-light-secondary-container transition-colors duration-state-change">
                  <span className="font-label text-label-lg">برآوردگر هزینه</span>
                </SiteLink>
              </div>
            </div>
          </div>
        </div>
      </section>

    
</div>
  )
}
