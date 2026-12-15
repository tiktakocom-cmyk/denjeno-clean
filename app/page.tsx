import type { Metadata } from 'next'
import Icon from '@/components/icons'
import SiteLink from '@/components/site-link'
import { asset } from '@/lib/asset'
import { CONTACT, SITE_URL } from '@/lib/site'

export const metadata: Metadata = {
  title: 'طراحی و اجرای کابینت آشپزخانه و بازسازی خانه در تهران و کرج | دنجِ نو',
  description: 'از طراحی اختصاصی کابینت آشپزخانه، کمد دیواری و بازسازی کامل خانه در تهران و کرج، با پیش‌فاکتور شفاف، متریال درجه یک و ضمانت کتبی کیفیت. تماس: ' + CONTACT.phone.display,
  alternates: { canonical: `${SITE_URL}/` },
  openGraph: {
    title: 'طراحی و اجرای کابینت آشپزخانه و بازسازی خانه در تهران و کرج | دنجِ نو',
    description: 'طراحی اختصاصی کابینت آشپزخانه، کمد دیواری و بازسازی خانه در تهران و کرج. پیش‌فاکتور شفاف و ضمانت کتبی کیفیت.',
    url: `${SITE_URL}/`,
  },
}

export default function Home() {
  return (
<div id="top" className="flex-1">

      {/*Hero Section (Magazine 1-large + 3-small Collage)*/}
      <section className="py-12 md:py-section border-b border-light-outline-variant bg-light-surface">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
            <div className="inline-flex items-center gap-gutter-sm self-start px-gutter-md py-1.5 rounded-full bg-light-surface-container-low border border-light-outline-variant">
              <Icon name="architecture" />
              <span className="font-label text-label-sm text-light-on-surface">تأسیس ۱۳۸۷ • کارگاه اختصاصی کن تهران</span>
            </div>

            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
              طراحی و اجرای تخصصی کابینت، کمد و معماری داخلی
            </h1>

            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              از برداشت دقیق ابعاد و طراحی سه‌بعدی تا تولید در کارگاه اختصاصی کن و نصب مهندسی‌شده در تهران و کرج؛ همراه با پیش‌فاکتور شفاف و ضمانت یک‌ساله ریل، لولا، پایه و نوار PVC.
            </p>

            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
              {/*COMPONENT: button-primary*/}
              <a href="#contact" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-light-secondary text-light-on-secondary hover:bg-light-secondary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change">
                <span className="font-label text-label-lg">درخواست مشاوره و بازدید</span>
              </a>

              <a href="#portfolio" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full border border-light-outline text-light-on-surface hover:bg-light-surface-container-low transition-colors duration-state-change">
                <span className="font-label text-label-lg">مشاهده نمونه کارها</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-xl overflow-hidden border border-light-outline-variant bg-light-surface-container-low p-gutter-sm flex flex-col gap-gutter-sm">
              <div className="relative rounded-lg overflow-hidden border border-light-outline-variant">
                <img src={asset("/images/home-kitchen-neoclassic.webp")} width={1000} height={563} alt="کابینت نئوکلاسیک آشپزخانه پروژه آقای عزیزی در یوسف‌آباد تهران" className="w-full aspect-[16/10] object-cover object-center" />
                <div className="px-gutter-md py-gutter-xs bg-light-surface-container-lowest border-t border-light-outline-variant flex items-center justify-between gap-gutter-sm">
                  <span className="font-label text-label-sm text-light-on-surface">پروژه آقای عزیزی — یوسف‌آباد</span>
                  <span className="font-label text-label-sm text-light-secondary">کابینت نئوکلاسیک</span>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-gutter-sm">
                <figure className="rounded-md overflow-hidden border border-light-outline-variant bg-light-surface-container-lowest flex flex-col">
                  <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="کابینت و جزیره مدرن آشپزخانه پروژه آقای کریمی" className="w-full h-28 object-cover object-center" />
                  <figcaption className="px-gutter-sm py-gutter-xs font-label text-label-sm text-light-on-surface-variant text-center">آشپزخانه مدرن</figcaption>
                </figure>
                <figure className="rounded-md overflow-hidden border border-light-outline-variant bg-light-surface-container-lowest flex flex-col">
                  <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="کمد دیواری و قفسه‌بندی چوبی با نورپردازی مخفی" className="w-full h-28 object-cover object-center" />
                  <figcaption className="px-gutter-sm py-gutter-xs font-label text-label-sm text-light-on-surface-variant text-center">کمد دیواری و قفسه</figcaption>
                </figure>
                <figure className="rounded-md overflow-hidden border border-light-outline-variant bg-light-surface-container-lowest flex flex-col">
                  <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="قفسه‌بندی و آرک دکوراتیو شعبه ایران گالری اطلس مال" className="w-full h-28 object-cover object-center" />
                  <figcaption className="px-gutter-sm py-gutter-xs font-label text-label-sm text-light-on-surface-variant text-center">دکوراسیون تجاری</figcaption>
                </figure>
              </div>
            </div>
          </div>
        </div>

        {/*4-Pillar Trust Strip*/}
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin pt-gutter-xl">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch">
            <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-xs h-full">
              <span className="font-display text-headline-lg text-light-primary tabular-nums">از ۱۳۸۷</span>
              <h2 className="font-title text-title-md text-light-on-surface">تجربه مستمر اجرا</h2>
              <p className="font-body text-body-md text-light-on-surface-variant">بیش از ۱۶ سال تجربه کارگاهی و پروژه‌های مسکونی و تجاری.</p>
            </article>

            <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-xs h-full">
              <span className="font-display text-headline-lg text-light-primary">کارگاه کن</span>
              <h2 className="font-title text-title-md text-light-on-surface">ساخت اختصاصی</h2>
              <p className="font-body text-body-md text-light-on-surface-variant">تولید کامل در کارگاه مجهز دنج نو بدون واسطه.</p>
            </article>

            <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-xs h-full">
              <span className="font-display text-headline-lg text-light-primary tabular-nums">۶۰ / ۳۰ / ۱۰٪</span>
              <h2 className="font-title text-title-md text-light-on-surface">شفافیت مالی</h2>
              <p className="font-body text-body-md text-light-on-surface-variant">پیش‌فاکتور دقیق و پرداخت مرحله‌ای تا تحویل نهایی.</p>
            </article>

            <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-xs h-full">
              <span className="font-display text-headline-lg text-light-primary">۱ سال ضمانت</span>
              <h2 className="font-title text-title-md text-light-on-surface">قطعات مشخص‌شده</h2>
              <p className="font-body text-body-md text-light-on-surface-variant">پوشش ضمانت برای ریل، لولا، پایه و نوار PVC.</p>
            </article>
          </div>
        </div>
      </section>

      {/*Services Section*/}
      <section id="services" className="py-12 md:py-section bg-light-surface-container-low border-b border-light-outline-variant">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs max-w-2xl">
              <span className="font-label text-label-lg text-light-secondary">حوزه‌های تخصصی دنج نو</span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                چه فضاهایی را طراحی و اجرا می‌کنیم؟
              </h2>
            </div>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
              از یک آشپزخانه مسکونی تا بازسازی کامل ویلا و اجرای صفر تا صد فضاهای تجاری و درمانی در تهران و کرج.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch">
            <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden flex flex-col h-full">
              <img src={asset("/images/home-kitchen-neoclassic.webp")} width={1000} height={563} alt="طراحی و اجرای کابینت آشپزخانه مدرن و نئوکلاسیک" className="w-full h-48 object-cover object-center" />
              <div className="p-gutter-lg flex flex-col gap-gutter-xs flex-1">
                <span className="font-label text-label-sm text-light-secondary">مدرن • نئوکلاسیک • کلاسیک</span>
                <h3 className="font-title text-title-md text-light-on-surface">کابینت آشپزخانه</h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  طراحی ارگونومیک، جزیره، متریال درجه‌یک و یراق‌آلات استاندارد با لبه‌چسبان ۱۶ ایستگاه.
                </p>
              </div>
            </article>

            <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden flex flex-col h-full">
              <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="اجرای کمد دیواری، کلوزت روم و تخت تاشو" className="w-full h-48 object-cover object-center" />
              <div className="p-gutter-lg flex flex-col gap-gutter-xs flex-1">
                <span className="font-label text-label-sm text-light-secondary">نظم‌دهی و بهینه‌سازی فضا</span>
                <h3 className="font-title text-title-md text-light-on-surface">کمد دیواری و کلوزت روم</h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  ساخت کمدهای ریلی و لولایی، کلوزت روم، تخت تاشو و شلف‌های نورپردازی‌شده متناسب با پلان.
                </p>
              </div>
            </article>

            <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden flex flex-col h-full">
              <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="اجرای دکوراسیون تجاری، فروشگاهی و کلینیک" className="w-full h-48 object-cover object-center" />
              <div className="p-gutter-lg flex flex-col gap-gutter-xs flex-1">
                <span className="font-label text-label-sm text-light-secondary">فروشگاه • کلینیک • دفتر کار</span>
                <h3 className="font-title text-title-md text-light-on-surface">دکوراسیون تجاری و اداری</h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  اجرای صفر تا صد پارتیشن، ویترین، آرک دکوراتیو، کانتر و لابی چوبی برای برندها و کلینیک‌ها.
                </p>
              </div>
            </article>

            <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden flex flex-col h-full">
              <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="بازسازی کامل ساختمان مسکونی و ویلایی" className="w-full h-48 object-cover object-center" />
              <div className="p-gutter-lg flex flex-col gap-gutter-xs flex-1">
                <span className="font-label text-label-sm text-light-secondary">مدیریت یکپارچه اجرا</span>
                <h3 className="font-title text-title-md text-light-on-surface">بازسازی کامل و ویلایی</h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  بازسازی اصولی واحدهای مسکونی و خانه‌های ویلایی از گچ‌کاری و نورپردازی تا نجاری نهایی.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/*Featured Portfolio with Category Filter*/}
      <section id="portfolio" className="py-12 md:py-section bg-light-surface border-b border-light-outline-variant">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-lg text-light-secondary">گزیده پروژه‌های واقعی دنج نو</span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
                نمونه کارهای اجراشده در تهران، کرج و کیش
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-gutter-xs" role="tablist" aria-label="فیلتر نمونه کارها">
              <button type="button" data-filter="all" className="portfolio-tab px-gutter-md py-2 rounded-full bg-light-secondary text-light-on-secondary font-label text-label-lg transition-colors duration-state-change cursor-pointer">
                همه پروژه‌ها
              </button>
              <button type="button" data-filter="residential" className="portfolio-tab px-gutter-md py-2 rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-on-surface-variant hover:border-light-primary font-label text-label-lg transition-colors duration-state-change cursor-pointer">
                مسکونی و آشپزخانه
              </button>
              <button type="button" data-filter="commercial" className="portfolio-tab px-gutter-md py-2 rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-on-surface-variant hover:border-light-primary font-label text-label-lg transition-colors duration-state-change cursor-pointer">
                تجاری و کلینیک
              </button>
              <button type="button" data-filter="renovation" className="portfolio-tab px-gutter-md py-2 rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-on-surface-variant hover:border-light-primary font-label text-label-lg transition-colors duration-state-change cursor-pointer">
                بازسازی و ویلا
              </button>
            </div>
          </div>

          <div id="portfolio-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-md items-stretch">
            <figure data-category="renovation" className="portfolio-item md:col-span-2 lg:col-span-3 bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-md">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-sm">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-light-secondary">بازسازی ویژه • خیابان فرشته تهران</span>
                  <h3 className="font-title text-title-lg text-light-on-surface">بازسازی آشپزخانه خیابان فرشته — قبل و بعد از اجرا</h3>
                </div>
                <p className="font-body text-body-md text-light-on-surface-variant max-w-xl">
                  تغییر کامل از کابینت‌های کرم و دیوارپوش سنگی قدیمی به ترکیب مدرن مشکی مات، سفید شیکر و چوب طبیعی همراه با باکس یکپارچه یخچال و فر.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
                <div className="rounded-md overflow-hidden border border-light-outline-variant bg-light-surface-container-low flex flex-col">
                  <div className="px-gutter-md py-gutter-xs border-b border-light-outline-variant flex items-center justify-between">
                    <span className="font-label text-label-sm text-light-on-surface-variant">پیش از بازسازی — دیوارپوش سنگی و کابینت کرم</span>
                    <span className="px-gutter-sm py-0.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant">قبل</span>
                  </div>
                  <img src={asset("/images/home-renovation-before.webp")} width={720} height={1280} alt="آشپزخانه خیابان فرشته پیش از بازسازی" className="w-full h-72 sm:h-80 object-cover object-center" />
                </div>
                <div className="rounded-md overflow-hidden border border-light-outline-variant bg-light-surface-container-low flex flex-col">
                  <div className="px-gutter-md py-gutter-xs border-b border-light-outline-variant flex items-center justify-between">
                    <span className="font-label text-label-sm text-light-primary">پس از بازسازی — تم مشکی مات، سفید و چوب</span>
                    <span className="px-gutter-sm py-0.5 rounded-full bg-light-primary font-label text-label-sm text-light-on-primary">بعد</span>
                  </div>
                  <img src={asset("/images/fereshteh-after-1.webp")} width={960} height={1280} alt="آشپزخانه خیابان فرشته پس از بازسازی با تم مشکی" className="w-full h-72 sm:h-80 object-cover object-center" />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
                <div className="rounded-md overflow-hidden border border-light-outline-variant bg-light-surface-container-low flex flex-col">
                  <div className="px-gutter-md py-gutter-xs border-b border-light-outline-variant flex items-center justify-between">
                    <span className="font-label text-label-sm text-light-on-surface-variant">پیش از بازسازی — ستون یخچال و فر قدیمی</span>
                    <span className="px-gutter-sm py-0.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant">قبل</span>
                  </div>
                  <img src={asset("/images/fereshteh-before-2.webp")} width={720} height={1280} alt="ستون یخچال و فر قدیمی خیابان فرشته پیش از بازسازی" className="w-full h-72 sm:h-80 object-cover object-center" />
                </div>
                <div className="rounded-md overflow-hidden border border-light-outline-variant bg-light-surface-container-low flex flex-col">
                  <div className="px-gutter-md py-gutter-xs border-b border-light-outline-variant flex items-center justify-between">
                    <span className="font-label text-label-sm text-light-primary">پس از بازسازی — باکس یکپارچه مشکی مات</span>
                    <span className="px-gutter-sm py-0.5 rounded-full bg-light-primary font-label text-label-sm text-light-on-primary">بعد</span>
                  </div>
                  <img src={asset("/images/home-renovation-after.webp")} width={942} height={1239} alt="ستون یخچال و فر مشکی مات خیابان فرشته پس از بازسازی" className="w-full h-72 sm:h-80 object-cover object-center" />
                </div>
              </div>
            </figure>

            <figure data-category="residential" className="portfolio-item bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden flex flex-col h-full">
              <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="کابینت نئوکلاسیک پروژه آقای عزیزی در یوسف‌آباد" className="w-full h-56 object-cover object-center" />
              <figcaption className="p-gutter-md flex flex-col gap-gutter-xs flex-1">
                <span className="font-label text-label-sm text-light-secondary">مسکونی • یوسف‌آباد تهران</span>
                <h3 className="font-title text-title-md text-light-on-surface">پروژه آقای عزیزی</h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  اجرای کامل کابینت نئوکلاسیک آشپزخانه با طراحی دقیق و جزییات قاب‌بندی تمیز.
                </p>
              </figcaption>
            </figure>

            <figure data-category="commercial" className="portfolio-item bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden flex flex-col h-full">
              <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="اجرای صفر تا صد کلینیک طاها" className="w-full h-56 object-cover object-center" />
              <figcaption className="p-gutter-md flex flex-col gap-gutter-xs flex-1">
                <span className="font-label text-label-sm text-light-secondary">درمانی و تجاری • صفر تا صد</span>
                <h3 className="font-title text-title-md text-light-on-surface">کلینیک طاها</h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  پارتیشن‌بندی شیشه‌ای، کابینت و میزهای تخصصی، دیوار چوبی لابی و تحویل کامل کلینیک.
                </p>
              </figcaption>
            </figure>

            <figure data-category="commercial" className="portfolio-item bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden flex flex-col h-full">
              <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="شعبه جدید ایران گالری در اطلس مال نیاوران" className="w-full h-56 object-cover object-center" />
              <figcaption className="p-gutter-md flex flex-col gap-gutter-xs flex-1">
                <span className="font-label text-label-sm text-light-secondary">تجاری • اطلس مال نیاوران</span>
                <h3 className="font-title text-title-md text-light-on-surface">شعبه ایران گالری</h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  قفسه‌های نورپردازی‌شده، آرک آبی دکوراتیو، آرک‌های حصیری و کانترهای چوبی فروشگاهی.
                </p>
              </figcaption>
            </figure>

            <figure data-category="renovation" className="portfolio-item bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden flex flex-col h-full">
              <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="پروژه بازسازی خانه سنتی دماوند" className="w-full h-56 object-cover object-center" />
              <figcaption className="p-gutter-md flex flex-col gap-gutter-xs flex-1">
                <span className="font-label text-label-sm text-light-secondary">بازسازی • دماوند</span>
                <h3 className="font-title text-title-md text-light-on-surface">بازسازی خانه سنتی دماوند</h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  بازسازی کامل فضاهای داخلی با حفظ اصالت طاق‌های آجری، نورپردازی و نجاری اختصاصی.
                </p>
              </figcaption>
            </figure>

            <figure data-category="renovation" className="portfolio-item bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden flex flex-col h-full">
              <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="نمای هوایی پروژه ویلای رضا صادقی" className="w-full h-56 object-cover object-center" />
              <figcaption className="p-gutter-md flex flex-col gap-gutter-xs flex-1">
                <span className="font-label text-label-sm text-light-secondary">ویلایی مسکونی • ثبت هوایی</span>
                <h3 className="font-title text-title-md text-light-on-surface">پروژه ویلای رضا صادقی</h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  اجرای دکوراسیون داخلی ویلا در کارنامه پروژه‌های شاخص مسکونی مجموعه دنج نو.
                </p>
              </figcaption>
            </figure>

            <figure data-category="residential" className="portfolio-item bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden flex flex-col h-full">
              <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="اجرای تخت تاشو و کمد دیواری پروژه آقای راد" className="w-full h-56 object-cover object-center" />
              <figcaption className="p-gutter-md flex flex-col gap-gutter-xs flex-1">
                <span className="font-label text-label-sm text-light-secondary">مسکونی • شهرک غرب</span>
                <h3 className="font-title text-title-md text-light-on-surface">تخت تاشو و کمد — پروژه آقای راد</h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  طراحی و اجرای سیستم تخت تاشو دو نفره همراه با کمدها و جک‌های استاندارد.
                </p>
              </figcaption>
            </figure>

            <figure data-category="residential" className="portfolio-item md:col-span-2 lg:col-span-3 bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-7 h-64 lg:h-72 overflow-hidden">
                <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="آشپزخانه کلاسیک تمام‌چوب در مهرشهر کرج با جزیره و ستون‌های منبت‌کاری‌شده" className="w-full h-full object-cover object-center" />
              </div>
              <figcaption className="lg:col-span-5 p-gutter-lg flex flex-col justify-center gap-gutter-sm">
                <span className="font-label text-label-sm text-light-secondary">مسکونی • مهرشهر کرج</span>
                <h3 className="font-title text-title-lg text-light-on-surface">آشپزخانه کلاسیک تمام‌چوب — مهرشهر کرج</h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  طراحی و اجرای آشپزخانه تمام‌چوب به سبک کلاسیک با رنگ کرم پتینه‌شده، ستون‌های منبت‌کاری، هود قاب‌دار، قوس چوبی ورودی، جزیره با صفحه سنگ طبیعی تیره و برج تجهیزات توکار.
                </p>
              </figcaption>
            </figure>

            <figure data-category="renovation" className="portfolio-item md:col-span-2 lg:col-span-3 bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-md">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-sm">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-light-secondary">بازسازی • پاسداران تهران</span>
                  <h3 className="font-title text-title-lg text-light-on-surface">بازسازی پروژه پاسداران — قبل و بعد از اجرا</h3>
                </div>
                <p className="font-body text-body-md text-light-on-surface-variant max-w-xl">
                  تحول کامل آشپزخانه و نشیمن از بافت قدیمی و تیره به فضایی روشن با کابینت‌های قدی کرم، نورپردازی خطی، بین‌کابینتی سنگی و سینک زیر پنجره.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
                <div className="rounded-md overflow-hidden border border-light-outline-variant bg-light-surface-container-low flex flex-col">
                  <div className="px-gutter-md py-gutter-xs border-b border-light-outline-variant flex items-center justify-between">
                    <span className="font-label text-label-sm text-light-on-surface-variant">وضعیت پیش از بازسازی</span>
                    <span className="px-gutter-sm py-0.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant">قبل</span>
                  </div>
                  <img src={asset("/images/pasdaran-collage-before.webp")} width={542} height={386} alt="وضعیت پیش از بازسازی پروژه پاسداران" className="w-full h-64 object-cover object-center" />
                </div>
                <div className="rounded-md overflow-hidden border border-light-outline-variant bg-light-surface-container-low flex flex-col">
                  <div className="px-gutter-md py-gutter-xs border-b border-light-outline-variant flex items-center justify-between">
                    <span className="font-label text-label-sm text-light-primary">وضعیت پس از بازسازی و اجرا</span>
                    <span className="px-gutter-sm py-0.5 rounded-full bg-light-primary font-label text-label-sm text-light-on-primary">بعد</span>
                  </div>
                  <img src={asset("/images/pasdaran-collage-after.webp")} width={542} height={354} alt="وضعیت پس از بازسازی پروژه پاسداران" className="w-full h-64 object-cover object-center" />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
                <div className="rounded-md overflow-hidden border border-light-outline-variant bg-light-surface-container-low flex flex-col">
                  <div className="px-gutter-md py-gutter-xs border-b border-light-outline-variant flex items-center justify-between">
                    <span className="font-label text-label-sm text-light-on-surface-variant">پیش از بازسازی — اپن و دهانه قدیمی</span>
                    <span className="px-gutter-sm py-0.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant">قبل</span>
                  </div>
                  <img src={asset("/images/pasdaran-open-before.webp")} width={1280} height={720} alt="پیش از بازسازی اپن و دهانه قدیمی پروژه پاسداران" className="w-full h-64 object-cover object-center" />
                </div>
                <div className="rounded-md overflow-hidden border border-light-outline-variant bg-light-surface-container-low flex flex-col">
                  <div className="px-gutter-md py-gutter-xs border-b border-light-outline-variant flex items-center justify-between">
                    <span className="font-label text-label-sm text-light-primary">پس از بازسازی — آرک و شلف چوبی</span>
                    <span className="px-gutter-sm py-0.5 rounded-full bg-light-primary font-label text-label-sm text-light-on-primary">بعد</span>
                  </div>
                  <img src={asset("/images/pasdaran-arch-shelf-after.webp")} width={868} height={1160} alt="پس از بازسازی آرک و شلف چوبی پروژه پاسداران" className="w-full h-64 object-cover object-center" />
                </div>
              </div>
            </figure>
          </div>

          <div className="flex justify-center pt-gutter-xs">
            <SiteLink href="/about" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3 rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-primary hover:border-light-primary transition-colors duration-state-change">
              <span className="font-label text-label-lg">مشاهده آرشیو کامل پروژه‌ها و ویدیوها در صفحه درباره ما</span>
              <Icon name="arrow_back" />
            </SiteLink>
          </div>
        </div>
      </section>

      {/*Workshop & Craftsmanship Section*/}
      <section id="workshop" className="py-12 md:py-section bg-light-surface-container-low border-b border-light-outline-variant">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 rounded-lg overflow-hidden border border-light-outline-variant bg-light-surface-container-lowest">
            <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="کارگاه اختصاصی دنج نو در محدوده کن تهران" className="w-full aspect-[16/10] object-cover object-center" />
          </div>

          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <span className="font-label text-label-lg text-light-secondary">کارگاه اختصاصی کن تهران</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
              توجه به جزئیات و حضور مستقیم بنیان‌گذاران در اجرا
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              تولید قطعات در کارگاه اختصاصی دنج نو با دستگاه برش دقیق و لبه‌چسبان ۱۶ ایستگاه انجام می‌شود. از نظارت مستقیم بنیان‌گذاران تا برش دقیق روی شیب لوله‌ها و درزهای ظریف، هیچ جزئیاتی به شانس واگذار نمی‌شود.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm pt-gutter-xs">
              <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md flex items-start gap-gutter-sm">
                <Icon name="verified_user" />
                <div className="flex flex-col gap-gutter-xs">
                  <h3 className="font-title text-title-md text-light-on-surface">کنترل کیفیت مستقیم</h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">نظارت بنیان‌گذاران از قرارداد تا روز تحویل.</p>
                </div>
              </div>

              <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md flex items-start gap-gutter-sm">
                <Icon name="precision_manufacturing" />
                <div className="flex flex-col gap-gutter-xs">
                  <h3 className="font-title text-title-md text-light-on-surface">لبه‌چسبان ۱۶ ایستگاه</h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">برش و پرداخت صنعتی با کمترین درز و خطا.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/*Collaboration with Architects*/}
      <section id="architects" className="py-12 md:py-section bg-light-surface border-b border-light-outline-variant">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 bg-light-primary text-light-on-primary rounded-xl p-gutter-xl flex flex-col gap-gutter-md">
            <span className="font-label text-label-lg text-light-on-primary-container">همکاری با معماران و طراحان داخلی</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-primary text-balance">
              اجرای دقیق طرح‌های آماده شما؛ از ریزترین تزیینات تا نصب سازه‌های ۵ متری
            </h2>
            <p className="font-body text-body-lg text-light-on-primary-container text-pretty">
              تیم مهندسی و کارگاه دنج نو آماده اجرای دقیق طرح‌های سه‌بعدی دفاتر معماری است؛ با طراحی دیتیل سازه، برش و مونتاژ آزمایشی در کارگاه و مهندسی نصب ایمن در ارتفاع‌های خاص.
            </p>
            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
              <a href="#contact" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-light-surface-container-lowest text-light-primary hover:bg-light-surface-container-low transition-colors duration-state-change">
                <Icon name="handshake" />
                <span className="font-label text-label-lg">ارسال طرح برای استعلام اجرا</span>
              </a>
            </div>
          </div>

          <figure className="lg:col-span-5 bg-light-surface-container-lowest border border-light-outline-variant rounded-xl overflow-hidden flex flex-col">
            <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="طراحی دیتیل، ساخت سازه و مهندسی نصب آرک‌های بزرگ در ارتفاع ۵ متر توسط دنج نو" className="w-full h-80 object-cover object-top" />
            <figcaption className="p-gutter-md border-t border-light-outline-variant font-label text-label-sm text-light-on-surface-variant">
              طراحی دیتیل اجرایی، ساخت و نصب سازه‌های حجیم در ارتفاع ۵ متر
            </figcaption>
          </figure>
        </div>
      </section>

      {/*Contact & Direct Channels*/}
      <section id="contact" className="py-12 md:py-section bg-light-surface">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin">
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            <div className="lg:col-span-5 flex flex-col gap-gutter-md">
              <span className="font-label text-label-lg text-light-secondary">شروع گفت‌وگو با دنج نو</span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
                مشاوره تلفنی، پیام‌رسان‌ها و ثبت درخواست
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                شنبه تا پنجشنبه از ساعت ۱۰ صبح تا ۱۹ پاسخگوی شما هستیم. همچنین می‌توانید از طریق فرم روبه‌رو یا پیام‌رسان‌ها مشخصات پروژه خود را ارسال کنید.
              </p>

              <div className="flex flex-col gap-gutter-sm">
                <a href={CONTACT.phone.tel} className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-light-secondary text-light-on-secondary hover:bg-light-secondary-container transition-colors duration-state-change">
                  <Icon name="call" />
                  <span className="font-label text-label-lg">تماس تلفنی مستقیم:</span>
                  <span className="font-mono text-mono-md tabular-nums" dir="ltr">02147006700</span>
                </a>

                <div className="grid grid-cols-2 gap-gutter-sm">
                  <a href={CONTACT.whatsapp.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-2.5 rounded-md bg-light-surface-container-low border border-light-outline-variant text-light-on-surface hover:border-light-primary hover:text-light-primary transition-colors duration-state-change">
                    <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                      <circle cx="12" cy="12" r="11" fill="#25D366" />
                      <path fill="#ffffff" d="M16.95 14.37c-.27-.14-1.6-.79-1.85-.88-.25-.09-.43-.14-.61.14-.18.27-.7.88-.86 1.06-.16.18-.32.2-.59.07-.27-.14-1.14-.42-2.18-1.35-.81-.72-1.35-1.61-1.51-1.88-.16-.27-.02-.42.12-.55.12-.12.27-.32.41-.48.14-.16.18-.27.27-.45.09-.18.05-.34-.02-.48-.07-.14-.61-1.47-.84-2.01-.22-.53-.45-.46-.61-.47h-.52c-.18 0-.48.07-.73.34-.25.27-.95.93-.95 2.27s.98 2.63 1.11 2.81c.14.18 1.92 2.93 4.65 4.11.65.28 1.16.45 1.55.57.65.21 1.24.18 1.71.11.52-.08 1.6-.65 1.82-1.29.23-.63.23-1.18.16-1.29-.07-.11-.25-.18-.52-.32z" />
                    </svg>
                    <span className="font-label text-label-lg">واتساپ</span>
                  </a>

                  <a href={CONTACT.telegram.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-2.5 rounded-md bg-light-surface-container-low border border-light-outline-variant text-light-on-surface hover:border-light-primary hover:text-light-primary transition-colors duration-state-change">
                    <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                      <circle cx="12" cy="12" r="11" fill="#229ED9" />
                      <path fill="#ffffff" d="M17.2 7.6 15.1 17.5c-.16.7-.57.87-1.16.54l-3.2-2.36-1.54 1.48c-.17.17-.31.31-.64.31l.23-3.26 5.93-5.36c.26-.23-.06-.36-.4-.13L6.99 13.3l-3.16-.99c-.69-.21-.7-.69.14-1.02l12.35-4.76c.57-.21 1.07.14.88 1.07z" />
                    </svg>
                    <span className="font-label text-label-lg">تلگرام</span>
                  </a>

                  <a href="https://ble.ir/denjeno" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-2.5 rounded-md bg-light-surface-container-low border border-light-outline-variant text-light-on-surface hover:border-light-primary hover:text-light-primary transition-colors duration-state-change">
                    <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                      <path fill="#13B5A2" d="M12 2C6.48 2 2 6.03 2 11c0 2.53 1.15 4.82 3 6.46V21l3.64-1.82c1.05.33 2.18.51 3.36.51 5.52 0 10-4.03 10-9S17.52 2 12 2z" />
                      <path fill="none" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" d="M8.2 11.4 10.8 14l5.2-5.2" />
                    </svg>
                    <span className="font-label text-label-lg">پیام‌رسان بله</span>
                  </a>

                  <a href={CONTACT.email.url} className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-2.5 rounded-md bg-light-surface-container-low border border-light-outline-variant text-light-on-surface hover:border-light-primary hover:text-light-primary transition-colors duration-state-change">
                    <svg className="w-5 h-5 shrink-0 text-light-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect x="3" y="5" width="18" height="14" rx="2.5" />
                      <path d="m4 7 8 6 8-6" />
                    </svg>
                    <span className="font-label text-label-lg">ایمیل</span>
                  </a>
                </div>
              </div>

              <div className="bg-light-surface-container-low border border-light-outline-variant rounded-lg p-gutter-md flex flex-col gap-gutter-xs">
                <div className="flex items-center gap-gutter-sm text-light-primary">
                  <Icon name="location_on" />
                  <h3 className="font-title text-title-md text-light-on-surface">آدرس دفتر و کارگاه</h3>
                </div>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  دفتر: تهران، شهرک شهید خرازی، لابی برج شهید شوشتری (با هماهنگی قبلی)
                </p>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  کارگاه: تهران، محدوده کن
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 bg-light-surface-container-low border border-light-outline-variant rounded-lg p-gutter-xl flex flex-col gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-lg text-light-secondary">فرم تماس با ما</span>
                <h3 className="font-headline text-headline-md text-light-on-surface">
                  ثبت درخواست مشاوره و استعلام پروژه
                </h3>
              </div>

              <form id="home-contact-form" className="flex flex-col gap-gutter-md">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <div className="flex flex-col gap-gutter-xs">
                    <label htmlFor="home-name" className="font-label text-label-lg text-light-on-surface">نام و نام خانوادگی</label>
                    <input id="home-name" name="name" type="text" required placeholder="مثلاً: علی محمدی" className="w-full px-gutter-md py-2.5 rounded-md bg-light-surface-container-lowest border border-light-outline text-light-on-surface font-body text-body-md focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus:border-light-primary" />
                  </div>

                  <div className="flex flex-col gap-gutter-xs">
                    <label htmlFor="home-phone" className="font-label text-label-lg text-light-on-surface">شماره تماس</label>
                    <input id="home-phone" name="phone" type="tel" dir="ltr" required placeholder="0912 000 0000" className="w-full px-gutter-md py-2.5 rounded-md bg-light-surface-container-lowest border border-light-outline text-light-on-surface font-mono text-mono-md text-right focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus:border-light-primary" />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <div className="flex flex-col gap-gutter-xs">
                    <label htmlFor="home-project" className="font-label text-label-lg text-light-on-surface">نوع پروژه</label>
                    <select id="home-project" name="projectType" className="w-full px-gutter-md py-2.5 rounded-md bg-light-surface-container-lowest border border-light-outline text-light-on-surface font-body text-body-md focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus:border-light-primary">
                      <option value="kitchen">کابینت آشپزخانه</option>
                      <option value="wardrobe">کمد دیواری و کلوزت روم</option>
                      <option value="renovation">بازسازی کامل مسکونی</option>
                      <option value="commercial">پروژه تجاری، فروشگاهی یا کلینیک</option>
                      <option value="architect">همکاری با معماران و سازندگان</option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-gutter-xs">
                    <label htmlFor="home-channel" className="font-label text-label-lg text-light-on-surface">روش ترجیحی پاسخگویی</label>
                    <select id="home-channel" name="preferredChannel" className="w-full px-gutter-md py-2.5 rounded-md bg-light-surface-container-lowest border border-light-outline text-light-on-surface font-body text-body-md focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus:border-light-primary">
                      <option value="تلفن">تماس تلفنی</option>
                      <option value="واتساپ">واتساپ</option>
                      <option value="تلگرام">تلگرام</option>
                      <option value="بله">پیام‌رسان بله</option>
                      <option value="ایمیل">ایمیل</option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-col gap-gutter-xs">
                  <label htmlFor="home-message" className="font-label text-label-lg text-light-on-surface">توضیحات پروژه (محدوده و متراژ تقریبی)</label>
                  <textarea id="home-message" name="message" rows={3} placeholder="مثلاً: کابینت آشپزخانه ۱۲ متری در محدوده غرب تهران..." className="w-full px-gutter-md py-2.5 rounded-md bg-light-surface-container-lowest border border-light-outline text-light-on-surface font-body text-body-md focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus:border-light-primary"></textarea>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md pt-gutter-xs">
                  <button type="submit" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3 rounded-full bg-light-secondary text-light-on-secondary hover:bg-light-secondary-container transition-colors duration-state-change cursor-pointer">
                    <Icon name="send" />
                    <span className="font-label text-label-lg">ارسال درخواست مشاوره</span>
                  </button>
                  <span className="font-body text-body-md text-light-on-surface-variant">پاسخگویی در ساعات کاری شنبه تا پنجشنبه</span>
                </div>

                <div id="home-contact-status" hidden role="status" className="rounded-md bg-light-surface-container-lowest border border-light-primary p-gutter-md flex items-center gap-gutter-sm text-light-primary">
                  <Icon name="check_circle" />
                  <p className="font-body text-body-md text-light-on-surface">
                    درخواست شما با موفقیت ثبت شد. تیم دنج نو از طریق روش انتخابی با شما تماس می‌گیرد.
                  </p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

    </div>
  )
}
