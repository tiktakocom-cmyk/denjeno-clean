import Icon from '@/components/icons'
import SiteLink from '@/components/site-link'
import { asset } from '@/lib/asset'
import { CONTACT, SITE_URL } from '@/lib/site'

export const metadata = {
  title: { absolute: 'درباره دنجِ نو' },
  alternates: { canonical: `${SITE_URL}/about/` },
}

export default function About() {
  return (
<div id="top" className="flex-1">

      {/*Hero Section*/}
      <section className="py-12 md:py-section border-b border-light-outline-variant bg-light-surface">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
            <div className="inline-flex items-center gap-gutter-sm self-start px-gutter-md py-1.5 rounded-full bg-light-surface-container-low border border-light-outline-variant">
              <Icon name="architecture" />
              <span className="font-label text-label-sm text-light-on-surface">درباره دنج نو • طراحی و اجرای دکوراسیون داخلی</span>
            </div>

            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
              پیوند تجربه کارگاهی، دانش معماری و شفافیت در اجرا
            </h1>

            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              دنج نو یک مجموعه تخصصی در زمینه طراحی و اجرای کابینت آشپزخانه، کمد دیواری، کلوزت روم و بازسازی ساختمان در تهران و کرج است. ما کنار صاحبان خانه، سازندگان، طراحان داخلی و معماران هستیم تا هر فضا با دقت کارگاهی و فرآیندی شفاف اجرا شود.
            </p>

            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
              {/*COMPONENT: button-primary*/}
              <a href="#contact" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-light-secondary text-light-on-secondary hover:bg-light-secondary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change">
                <span className="font-label text-label-lg">هماهنگی مشاوره و بازدید</span>
              </a>

              {/*COMPONENT: button-secondary*/}
              <a href="#architects" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-light-surface-container-lowest text-light-primary border border-light-outline-variant hover:bg-light-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change">
                <span className="font-label text-label-lg">همکاری با معماران</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-gutter-sm">
            <figure className="rounded-lg overflow-hidden border border-light-outline-variant bg-light-surface-container-low shadow-sm">
              <img src={asset("/images/home-kitchen-neoclassic.webp")} width={1000} height={563} alt="کابینت آشپزخانه نئوکلاسیک طوسی اجراشده در پروژه آقای عزیزی — خیابان یوسف‌آباد توسط دنج نو" className="w-full aspect-[16/10] object-cover" />
              <figcaption className="px-gutter-md py-gutter-sm bg-light-surface-container-lowest border-t border-light-outline-variant flex items-center justify-between gap-gutter-sm">
                <span className="font-label text-label-lg text-light-on-surface">پروژه آقای عزیزی — خیابان یوسف‌آباد</span>
                <span className="font-label text-label-sm text-light-on-surface-variant">کابینت نئوکلاسیک</span>
              </figcaption>
            </figure>

            <div className="grid grid-cols-3 gap-gutter-sm">
              <figure className="rounded-md overflow-hidden border border-light-outline-variant bg-light-surface-container-lowest flex flex-col">
                <img src={asset("/images/about-workshop.webp")} width={1000} height={563} alt="کمد دیواری تمام‌قد نئوکلاسیک در پروژه آقای عزیزی — یوسف‌آباد" className="w-full aspect-[4/3] object-cover" />
                <figcaption className="px-gutter-sm py-gutter-xs border-t border-light-outline-variant font-label text-label-sm text-light-on-surface-variant text-center">
                  کمد دیواری یوسف‌آباد
                </figcaption>
              </figure>

              <figure className="rounded-md overflow-hidden border border-light-outline-variant bg-light-surface-container-lowest flex flex-col">
                <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="کابینت آشپزخانه نئوکلاسیک پروژه آقای تقی‌پور — دروس" className="w-full aspect-[4/3] object-cover" />
                <figcaption className="px-gutter-sm py-gutter-xs border-t border-light-outline-variant font-label text-label-sm text-light-on-surface-variant text-center">
                  آشپزخانه دروس
                </figcaption>
              </figure>

              <figure className="rounded-md overflow-hidden border border-light-outline-variant bg-light-surface-container-lowest flex flex-col">
                <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="تی‌وی وال و کمد دیواری در پروژه فاز چهار مهرشهر کرج" className="w-full aspect-[4/3] object-cover" />
                <figcaption className="px-gutter-sm py-gutter-xs border-t border-light-outline-variant font-label text-label-sm text-light-on-surface-variant text-center">
                  دکوراسیون مهرشهر
                </figcaption>
              </figure>
            </div>
          </div>
        </div>

        {/*Key Facts Strip*/}
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin mt-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch">
            <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-xs h-full">
              <span className="font-display text-headline-md text-light-primary tabular-nums">از ۱۳۸۷</span>
              <h2 className="font-title text-title-md text-light-on-surface">سابقه فعالیت مستمر</h2>
              <p className="font-body text-body-md text-light-on-surface-variant">شروع با دو پسرعمو از ریشه خانوادگی نجاری و منبت‌کاری.</p>
            </article>

            <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-xs h-full">
              <span className="font-display text-headline-md text-light-primary">کارگاه کن، تهران</span>
              <h2 className="font-title text-title-md text-light-on-surface">ساخت اختصاصی</h2>
              <p className="font-body text-body-md text-light-on-surface-variant">انجام بخش عمده مراحل ساخت در کارگاه اختصاصی مجموعه.</p>
            </article>

            <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-xs h-full">
              <span className="font-display text-headline-md text-light-primary tabular-nums">۱۶ ایستگاه</span>
              <h2 className="font-title text-title-md text-light-on-surface">تجهیزات دقیق کارگاهی</h2>
              <p className="font-body text-body-md text-light-on-surface-variant">مجهز به دستگاه برش و دستگاه لبه‌چسبان شانزده‌ایستگاه.</p>
            </article>

            <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-xs h-full">
              <span className="font-display text-headline-md text-light-primary">ضمانت یک‌ساله</span>
              <h2 className="font-title text-title-md text-light-on-surface">قطعات مشخص‌شده</h2>
              <p className="font-body text-body-md text-light-on-surface-variant">پوشش ضمانت برای ریل، لولا، پایه و نوار PVC.</p>
            </article>
          </div>
        </div>
      </section>

      {/*Story & Team Section*/}
      <section id="story" className="py-12 md:py-section bg-light-surface-container-low border-b border-light-outline-variant">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
          {/*Brand Story*/}
          <div className="flex flex-col gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs max-w-3xl">
              <span className="font-label text-label-lg text-light-secondary">داستان شکل‌گیری دنج نو</span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                از کارگاه چوب کودکی تا اجرای یکپارچه پروژه‌های مسکونی و اداری
              </h2>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg">
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                داستان دنج نو از سال ۱۳۸۷ با همکاری دو پسرعمو آغاز شد؛ بنیان‌گذارانی که پدرانشان در حوزه نجاری و منبت‌کاری فعالیت داشتند و خودشان از کودکی با کارگاه چوب و ظرافت‌های ساخت آشنا شدند. هر دو بنیان‌گذار برای تبدیل تجربه کارگاهی به کار مهندسی در دوره‌های نقشه‌کشی صنعتی شرکت کردند و با ورود حامد بغیری، فارغ‌التحصیل رشته معماری، پیوند مجموعه با دانش معماری عمیق‌تر شد.
              </p>
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                آغاز مسیر اجرایی ما با پیشنهاد اجرای آزمایشی یک واحد از یک ساختمان هشت‌واحدی رقم خورد؛ پس از رضایت کارفرما از دقت ساخت و نصب آن واحد، اجرای باقی واحدها نیز به دنج نو سپرده شد. در طول سال‌های فعالیت، تجربه اجرای پروژه‌های مسکونی، تجاری، کلینیک، مطب دندان‌پزشکی و طلافروشی در نقاط مختلف ایران (از گیلان تا کیش) را داشته‌ایم؛ از جمله همکاری در پروژه‌های شاخصی مانند میکامال کیش برای شرکت ایران گالری، شهر کتاب مهرشهر کرج، پروژه چهل‌واحدی نفت، ویلای رضا صادقی و ویلای احسان خواجه‌امیری. امروز تمرکز خدمات طراحی و اجرای ما بر تهران و کرج است.
              </p>
            </div>
          </div>

          {/*Team & Responsibilities*/}
          <div className="flex flex-col gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-lg text-light-secondary">تیم و تقسیم مسئولیت‌ها</span>
              <h3 className="font-headline text-headline-md text-light-on-surface">
                حضور مستقیم بنیان‌گذاران در اجرا و کنترل کیفیت
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md items-stretch">
              {/*COMPONENT: card-elevated*/}
              <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-md h-full">
                <div className="flex items-start gap-gutter-md">
                  <span className="w-10 h-10 rounded-md bg-light-surface-container-low text-light-primary flex items-center justify-center shrink-0">
                    <Icon name="verified_user" />
                  </span>
                  <div className="flex flex-col gap-gutter-xs">
                    <h4 className="font-title text-title-md text-light-on-surface">دو پسرعمو و هم‌بنیان‌گذار (علی بغیری)</h4>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      هر دو بنیان‌گذار همچنان به‌صورت مستقیم در مدیریت پروژه‌ها، تنظیم قراردادها، تحویل کار و کنترل کیفیت در تمامی مراحل حضور دارند.
                    </p>
                  </div>
                </div>
                <figure className="mt-auto rounded-md overflow-hidden border border-light-outline-variant bg-light-surface-container-low">
                  <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="علی بغیری هنگام نظارت و کنترل ساخت سازه‌های منحنی در کارگاه دنج نو" className="w-full h-48 object-cover object-[center_20%]" />
                </figure>
              </article>

              <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-md h-full">
                <div className="flex items-start gap-gutter-md">
                  <span className="w-10 h-10 rounded-md bg-light-surface-container-low text-light-primary flex items-center justify-center shrink-0">
                    <Icon name="design_services" />
                  </span>
                  <div className="flex flex-col gap-gutter-xs">
                    <h4 className="font-title text-title-md text-light-on-surface">حامد بغیری — بررسی و تأیید طراحی و نقشه‌ها</h4>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      فارغ‌التحصیل رشته معماری؛ مسئول بررسی فنی، تناسب معماری و تأیید نقشه‌ها پیش از ورود به مرحله ساخت کارگاهی.
                    </p>
                  </div>
                </div>
                <figure className="mt-auto rounded-md overflow-hidden border border-light-outline-variant bg-light-surface-container-low">
                  <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="حامد بغیری در کارگاه دنج نو هنگام بررسی و کنترل ساخت قطعات منحنی" className="w-full h-48 object-cover object-[center_25%]" />
                </figure>
              </article>

              <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-md h-full">
                <div className="flex items-start gap-gutter-md">
                  <span className="w-10 h-10 rounded-md bg-light-surface-container-low text-light-primary flex items-center justify-center shrink-0">
                    <Icon name="groups" />
                  </span>
                  <div className="flex flex-col gap-gutter-xs">
                    <h4 className="font-title text-title-md text-light-on-surface">تیم طراحی، نقشه‌کشی و تیم‌های نصب</h4>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      برداشت دقیق ابعاد توسط طراح و اجرای نصب نهایی توسط چند تیم نصب مجرب تحت نظارت مستمر مسئول پروژه تا روز تحویل.
                    </p>
                  </div>
                </div>
                <figure className="mt-auto rounded-md overflow-hidden border border-light-outline-variant bg-light-surface-container-low">
                  <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="علی بغیری (پسرعمو علی) در روز تحویل پروژه کلینیک طاها" className="w-full h-48 object-cover object-center" />
                  <figcaption className="px-gutter-md py-gutter-xs border-t border-light-outline-variant font-label text-label-sm text-light-on-surface-variant">
                    پسرعمو علی در روز تحویل کلینیک طاها
                  </figcaption>
                </figure>
              </article>
            </div>
          </div>

          {/*Prominent Projects & Track Record*/}
          <div className="flex flex-col gap-gutter-md pt-gutter-sm">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-lg text-light-secondary">کارنامه اجرایی</span>
              <h3 className="font-headline text-headline-md text-light-on-surface">
                پروژه‌های شاخص دنج نو
              </h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-md items-stretch">
              <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md flex items-center gap-gutter-md h-full">
                <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="پروژه میکامال کیش برای شرکت ایران گالری" className="w-16 h-16 rounded-md object-cover shrink-0 border border-light-outline-variant" />
                <div className="flex flex-col gap-gutter-xs min-w-0">
                  <span className="font-label text-label-sm text-light-secondary">تجاری • کیش</span>
                  <h4 className="font-title text-title-md text-light-on-surface">میکامال کیش</h4>
                  <p className="font-body text-body-md text-light-on-surface-variant">اجرا برای شرکت ایران گالری</p>
                </div>
              </article>

              <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md flex items-center gap-gutter-md h-full">
                <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="فضای داخلی شهر کتاب مهرشهر کرج" className="w-16 h-16 rounded-md object-cover shrink-0 border border-light-outline-variant" />
                <div className="flex flex-col gap-gutter-xs min-w-0">
                  <span className="font-label text-label-sm text-light-secondary">فرهنگی و تجاری • کرج</span>
                  <h4 className="font-title text-title-md text-light-on-surface">شهر کتاب مهرشهر</h4>
                  <p className="font-body text-body-md text-light-on-surface-variant">طراحی و اجرای فضای تجاری</p>
                </div>
              </article>

              <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md flex items-center gap-gutter-md h-full">
                <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="پروژه کلینیک طاها" className="w-16 h-16 rounded-md object-cover shrink-0 border border-light-outline-variant" />
                <div className="flex flex-col gap-gutter-xs min-w-0">
                  <span className="font-label text-label-sm text-light-secondary">درمانی و تجاری • صفر تا صد</span>
                  <h4 className="font-title text-title-md text-light-on-surface">کلینیک طاها</h4>
                  <p className="font-body text-body-md text-light-on-surface-variant">طراحی، پارتیشن‌بندی، کابینت و لابی چوبی</p>
                </div>
              </article>

              <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md flex items-center gap-gutter-md h-full">
                <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="پروژه چهل‌واحدی نفت" className="w-16 h-16 rounded-md object-cover shrink-0 border border-light-outline-variant" />
                <div className="flex flex-col gap-gutter-xs min-w-0">
                  <span className="font-label text-label-sm text-light-secondary">مجتمع مسکونی</span>
                  <h4 className="font-title text-title-md text-light-on-surface">پروژه چهل‌واحدی نفت</h4>
                  <p className="font-body text-body-md text-light-on-surface-variant">اجرای پروژه مسکونی چندواحدی</p>
                </div>
              </article>

              <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md flex items-center gap-gutter-md h-full">
                <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="پروژه ویلای رضا صادقی" className="w-16 h-16 rounded-md object-cover object-top shrink-0 border border-light-outline-variant" />
                <div className="flex flex-col gap-gutter-xs min-w-0">
                  <span className="font-label text-label-sm text-light-secondary">ویلایی مسکونی</span>
                  <h4 className="font-title text-title-md text-light-on-surface">ویلای رضا صادقی</h4>
                  <p className="font-body text-body-md text-light-on-surface-variant">اجرای دکوراسیون داخلی ویلا</p>
                </div>
              </article>

              <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md flex items-center gap-gutter-md h-full">
                <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="پروژه ویلای احسان خواجه‌امیری" className="w-16 h-16 rounded-md object-cover object-top shrink-0 border border-light-outline-variant" />
                <div className="flex flex-col gap-gutter-xs min-w-0">
                  <span className="font-label text-label-sm text-light-secondary">ویلایی مسکونی</span>
                  <h4 className="font-title text-title-md text-light-on-surface">ویلای احسان خواجه‌امیری</h4>
                  <p className="font-body text-body-md text-light-on-surface-variant">اجرای دکوراسیون داخلی ویلا</p>
                </div>
              </article>
            </div>
          </div>

          {/*Milestone & Link to Full Portfolio*/}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg pt-gutter-sm items-stretch">
            <figure className="lg:col-span-5 bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden flex flex-col">
              <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="نخستین پروژه اجرایی دنج نو در سال ۱۳۸۷ (۲۰۰۸/۰۷/۲۵) — واحد مسکونی از ساختمان هشت‌واحدی" className="w-full h-56 object-cover" />
              <figcaption className="p-gutter-lg flex flex-col gap-gutter-xs flex-1">
                <span className="font-mono text-mono-md text-light-secondary tabular-nums" dir="ltr">2008/07/25</span>
                <h4 className="font-title text-title-md text-light-on-surface">نخستین پروژه اجرایی — ساختمان هشت‌واحدی</h4>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  تصویر آرشیوی از اجرای نخستین واحد که رضایت کارفرما از آن، اجرای باقی واحدهای ساختمان را رقم زد.
                </p>
              </figcaption>
            </figure>

            <div className="lg:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-xl flex flex-col justify-between gap-gutter-lg">
              <div className="flex flex-col gap-gutter-sm">
                <div className="inline-flex items-center gap-gutter-xs self-start px-gutter-md py-1 rounded-full bg-light-surface-container-low border border-light-outline-variant">
                  <Icon name="photo_library" />
                  <span className="font-label text-label-sm text-light-on-surface">گالری کامل پروژه‌ها</span>
                </div>
                <h4 className="font-headline text-headline-md text-light-on-surface">
                  مشاهده تصاویر و ویدئوهای واقعی پروژه‌های دنج نو
                </h4>
                <p className="font-body text-body-lg text-light-on-surface-variant">
                  برای بررسی جزئیات اجرایی پروژه‌های مسکونی، تجاری و درمانی — از جمله گزارش چهارمرحله‌ای کلینیک طاها، ویدئوهای شعبه ایران گالری اطلس مال و بازسازی خانه سنتی دماوند — به صفحه نمونه‌کارها سر بزنید.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-gutter-md">
                <SiteLink href="/project-brief" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-light-secondary text-light-on-secondary hover:bg-light-secondary-container transition-colors duration-state-change">
                  <Icon name="arrow_back" />
                  <span className="font-label text-label-lg">مشاهده آرشیو کامل نمونه‌کارها</span>
                </SiteLink>
                <a href="#contact" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full border border-light-outline text-light-on-surface hover:bg-light-surface-container-low transition-colors duration-state-change">
                  <span className="font-label text-label-lg">درخواست مشاوره پروژه</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/*Workshop, Equipment & Materials Section*/}
      <section id="workshop" className="py-12 md:py-section bg-light-surface border-b border-light-outline-variant">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-sm max-w-3xl">
            <span className="font-label text-label-lg text-light-secondary">کارگاه اختصاصی کن تهران و استاندارد متریال</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
              تولید در کارگاه اختصاصی با دقت ماشین‌آلات و انتخاب هوشمندانه متریال
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-7 rounded-lg overflow-hidden border border-light-outline-variant bg-light-surface-container-low">
              <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="کارگاه اختصاصی دنج نو در محدوده کن تهران — تجهیزات دقیق ساخت و نجاری" className="w-full aspect-[16/9] object-cover object-center" />
            </div>
            <div className="lg:col-span-5 flex flex-col gap-gutter-md">
              <h3 className="font-title text-title-lg text-light-on-surface">تجهیزات کارگاهی، انبار مجهز و تعهد به خوش‌قولی</h3>
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                بیشتر مراحل ساخت پروژه‌ها در کارگاه اختصاصی دنج نو در محدوده کن تهران انجام می‌شود. استفاده از دستگاه برش دقیق، تجهیزات تخصصی کارگاه، دستگاه لبه‌چسبان ۱۶ ایستگاه و نگهداری موجودی کامل قطعات و یراق در انبار کارگاه باعث می‌شود حتی در اوج سفارشات، کیفیت اتصالات کنترل شود و پروژه‌ها با کمترین تأخیر و بیشترین خوش‌قولی در زمان تحویل اجرا شوند.
              </p>
              <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-md flex items-start gap-gutter-sm">
                <Icon name="info" />
                <p className="font-body text-body-md text-light-on-surface-variant">
                  مدل فعالیت دنج نو طراحی و اجرای کامل است و فروش مستقل متریال یا ورق انجام نمی‌شود.
                </p>
              </div>
            </div>
          </div>

          {/*Real Workshop & Warehouse Inventory*/}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md items-stretch">
            <figure className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden flex flex-col h-full">
              <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="فضای کارگاه دنج نو در اوج سفارشات و مونتاژ سازه‌های منحنی" className="w-full h-52 object-cover object-center" />
              <figcaption className="p-gutter-md flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-light-secondary">کارگاه کن • در اوج سفارشات</span>
                <h4 className="font-title text-title-md text-light-on-surface">خط تولید فعال و تحویل به‌موقع</h4>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  مدیریت هم‌زمان سفارشات در کارگاه با هدف حفظ دقت ساخت و خوش‌قولی در زمان تحویل.
                </p>
              </figcaption>
            </figure>

            <figure className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden flex flex-col h-full">
              <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="انبار پایه‌های خراطی و قطعات چوب طبیعی در کارگاه دنج نو" className="w-full h-52 object-cover object-center" />
              <figcaption className="p-gutter-md flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-light-secondary">انبار کارگاه • قطعات خراطی</span>
                <h4 className="font-title text-title-md text-light-on-surface">موجودی آماده پایه‌های چوبی</h4>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  تأمین و نگهداری متنوع پایه‌های خراطی چوب طبیعی برای جلوگیری از توقف در زمان اجرا.
                </p>
              </figcaption>
            </figure>

            <figure className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden flex flex-col h-full">
              <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="مجموعه کامل منبت‌کاری، تاج و سرستون‌های چوبی در انبار دنج نو" className="w-full h-52 object-cover object-center" />
              <figcaption className="p-gutter-md flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-light-secondary">انبار کارگاه • منبت و تاج</span>
                <h4 className="font-title text-title-md text-light-on-surface">آرشیو سرستون و ابزارهای کلاسیک</h4>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  انبار کامل تاج، سرستون و منبت‌های چوبی برای پروژه‌های نئوکلاسیک و کلاسیک.
                </p>
              </figcaption>
            </figure>
          </div>

          {/*Competitive Advantage: Attention to Detail*/}
          <div className="bg-light-surface-container-low border border-light-outline-variant rounded-xl p-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <figure className="lg:col-span-5 bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden">
              <div className="grid grid-cols-2 gap-gutter-xs p-gutter-xs bg-light-surface-container-low">
                <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="جزئیات اجرایی دنج نو شامل کشوهای شیشه‌ای نورپردازی‌شده کلوزت، پارتیشن چوبی و قوس‌های دقیق" className="w-full aspect-[4/3] object-cover object-center rounded-sm" />
                <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="جزئیات آشپزخانه نئوکلاسیک، ویترین شیشه‌ای نورپردازی‌شده، کمدهای طبقه‌بندی‌شده و روشویی سنگی" className="w-full aspect-[4/3] object-cover object-center rounded-sm" />
              </div>
              <figcaption className="p-gutter-md border-t border-light-outline-variant font-label text-label-sm text-light-on-surface-variant">
                ظرافت در کشوهای شیشه‌ای نورپردازی‌شده، ویترین‌ها، قوس‌ها و اتصالات چوبی
              </figcaption>
            </figure>
            <div className="lg:col-span-7 flex flex-col gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-lg text-light-secondary">مزیت رقابتی دنج نو</span>
                <h3 className="font-headline text-headline-md text-light-on-surface text-balance">
                  توجه به جزئیات، مزیت رقابتی ماست
                </h3>
              </div>
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                از نورپردازی خطی داخل کشوهای شیشه‌ای کلوزت‌روم و اکسسوری‌های نظم‌دهنده تا ظرافت اتصال قوس‌ها، پارتیشن‌های چوبی و تراز دقیق درب‌ها؛ در دنج نو کیفیت نهایی کار در جزئیاتی است که هر روز با آن سر و کار دارید.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm">
                <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-sm flex items-center gap-gutter-xs">
                  <Icon name="lightbulb" />
                  <span className="font-label text-label-sm text-light-on-surface">نورپردازی و اکسسوری کلوزت</span>
                </div>
                <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-sm flex items-center gap-gutter-xs">
                  <Icon name="carpenter" />
                  <span className="font-label text-label-sm text-light-on-surface">ظرافت قوس و پارتیشن چوبی</span>
                </div>
                <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-sm flex items-center gap-gutter-xs">
                  <Icon name="straighten" />
                  <span className="font-label text-label-sm text-light-on-surface">تراز دقیق درب‌ها و یراق‌آلات</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center pt-gutter-md">
            <div className="lg:col-span-6 flex flex-col gap-gutter-md order-2 lg:order-1">
              <h3 className="font-title text-title-lg text-light-on-surface">رویکرد متریال و یراق‌آلات</h3>
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                در دنج نو حداقل سطح کیفی لازم برای ماندگاری کار رعایت می‌شود و امکان ارتقای متریال متناسب با بودجه شما وجود دارد. ما ورق‌های بی‌کیفیت و طرح‌های قدیمی را توصیه نمی‌کنیم و هر متریال را بر اساس پنج معیار دوام، زیبایی، مقاومت در برابر رطوبت، قابلیت نظافت و تناسب قیمت انتخاب می‌کنیم.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-xs">
                  <span className="font-title text-title-md text-light-on-surface">متریال‌های اجرایی</span>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    هایگلاس، چوب طبیعی، روکش چوب، پلی‌اورتان و ممبران
                  </p>
                </div>
                <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-xs">
                  <span className="font-title text-title-md text-light-on-surface">یراق‌آلات استاندارد</span>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    یراق‌آلات بلوم (Blum) و یراق‌آلات باکیفیت متناسب با پروژه
                  </p>
                </div>
              </div>
            </div>
            <figure className="lg:col-span-6 order-1 lg:order-2 rounded-lg overflow-hidden border border-light-outline-variant bg-light-surface-container-low">
              <img src={asset("/images/about-workshop.webp")} width={1000} height={563} alt="کمد دیواری اجراشده در پروژه آقای عزیزی — خیابان یوسف‌آباد توسط دنج نو" className="w-full aspect-[4/3] object-cover" />
              <figcaption className="px-gutter-md py-gutter-sm bg-light-surface-container-lowest border-t border-light-outline-variant flex items-center justify-between gap-gutter-sm">
                <span className="font-label text-label-lg text-light-on-surface">پروژه آقای عزیزی — خیابان یوسف‌آباد</span>
                <span className="font-label text-label-sm text-light-on-surface-variant">کمد دیواری تمام‌قد</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/*Process, Transparency & Warranty Section*/}
      <section id="process" className="py-12 md:py-section bg-light-surface-container-low border-b border-light-outline-variant">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-sm max-w-3xl">
            <span className="font-label text-label-lg text-light-secondary">شفافیت، پیش‌فاکتور و ضمانت</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
              فرآیند شفاف از مشاوره تلفنی تا پیگیری پس از تحویل
            </h2>
          </div>

          {/*5-Step Process*/}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-gutter-md items-stretch">
            <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-sm h-full">
              <span className="font-mono text-mono-md text-light-secondary tabular-nums">۰۱</span>
              <h3 className="font-title text-title-md text-light-on-surface">مشاوره تلفنی</h3>
              <p className="font-body text-body-md text-light-on-surface-variant">بررسی نیاز فضا، موقعیت پروژه در تهران یا کرج و راهنمایی اولیه.</p>
            </article>

            <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-sm h-full">
              <span className="font-mono text-mono-md text-light-secondary tabular-nums">۰۲</span>
              <h3 className="font-title text-title-md text-light-on-surface">اندازه‌گیری فضا</h3>
              <p className="font-body text-body-md text-light-on-surface-variant">برداشت دقیق ابعاد و شرایط اجرایی محل پروژه توسط طراح مجموعه.</p>
            </article>

            <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-sm h-full">
              <span className="font-mono text-mono-md text-light-secondary tabular-nums">۰۳</span>
              <h3 className="font-title text-title-md text-light-on-surface">نهایی‌سازی طرح</h3>
              <p className="font-body text-body-md text-light-on-surface-variant">بررسی و تأیید نهایی طرح (در بسیاری از موارد با حضور مشتری در دفتر).</p>
            </article>

            <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-sm h-full">
              <span className="font-mono text-mono-md text-light-secondary tabular-nums">۰۴</span>
              <h3 className="font-title text-title-md text-light-on-surface">پیش‌فاکتور و قرارداد</h3>
              <p className="font-body text-body-md text-light-on-surface-variant">اعلام دقیق قیمت، متریال، یراق و متراژ و ثبت قرارداد رسمی پیش از ساخت.</p>
            </article>

            <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-sm h-full">
              <span className="font-mono text-mono-md text-light-secondary tabular-nums">۰۵</span>
              <h3 className="font-title text-title-md text-light-on-surface">ساخت، نصب و پیگیری</h3>
              <p className="font-body text-body-md text-light-on-surface-variant">ساخت در کارگاه کن، کنترل کیفیت مستمر، نصب و تماس پیگیری پس از تحویل.</p>
            </article>
          </div>

          {/*Financial & Warranty Cards*/}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg items-stretch">
            <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md h-full">
              <div className="flex items-center gap-gutter-sm">
                <Icon name="receipt_long" />
                <h3 className="font-title text-title-lg text-light-on-surface">جزئیات پیش‌فاکتور و شرایط پرداخت</h3>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant">
                پیش‌فاکتور پیش از شروع کار شامل جزئیات متریال، نوع یراق، متراژ کار و هزینه حمل و نصب ارائه می‌شود. در صورت تغییر طرح یا متریال در حین اجرا، هزینه تغییر جداگانه محاسبه شده و قطعات برش‌خورده لحاظ می‌شوند.
              </p>
              <div className="grid grid-cols-3 gap-gutter-sm pt-gutter-xs">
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

            <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md h-full">
              <div className="flex items-center gap-gutter-sm">
                <Icon name="shield" />
                <h3 className="font-title text-title-lg text-light-on-surface">ضمانت یک‌ساله و پشتیبانی پس از تحویل</h3>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant">
                پروژه‌های دنج نو با ضمانت یک‌ساله ارائه می‌شوند و پوشش ضمانت به‌طور دقیق و شفاف فقط شامل قطعات مشخص‌شده زیر است:
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-gutter-sm">
                <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md py-gutter-sm px-gutter-md text-center font-label text-label-lg text-light-on-surface">ریل</div>
                <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md py-gutter-sm px-gutter-md text-center font-label text-label-lg text-light-on-surface">لولا</div>
                <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md py-gutter-sm px-gutter-md text-center font-label text-label-lg text-light-on-surface">پایه</div>
                <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md py-gutter-sm px-gutter-md text-center font-label text-label-lg text-light-on-surface">نوار PVC</div>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant">
                پس از اتمام نصب، پیگیری وضعیت کار از طریق تماس تلفنی توسط مسئول همان پروژه انجام می‌شود.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/*Architects Partnership Callout*/}
      <section id="architects" className="py-12 md:py-section bg-light-surface border-b border-light-outline-variant">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="bg-light-primary text-light-on-primary rounded-xl p-gutter-xl md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-8 flex flex-col gap-gutter-md">
              <div className="inline-flex items-center gap-gutter-sm self-start px-gutter-md py-1 rounded-full bg-light-primary-container text-light-on-primary">
                <Icon name="square_foot" />
                <span className="font-label text-label-sm">ویژه طراحان داخلی و معماران</span>
              </div>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-primary text-balance">
                اجرای دقیق طرح‌های آماده معماران در کارگاه اختصاصی دنج نو
              </h2>
              <p className="font-body text-body-lg text-light-on-primary text-pretty max-w-prose">
                طراحان و معماران می‌توانند طرح‌های خود را برای اجرا به دنج نو بسپارند. خدمات ما شامل بررسی فنی و قابلیت ساخت نقشه‌ها، برآورد هزینه، اصلاح نقشه اجرایی، طراحی دیتیل از کوچک‌ترین جزئیات و تزیینات تا سازه زیرسازی آرک‌ها، مهندسی نصب احجام بزرگ در ارتفاع ۵ متر، ساخت در کارگاه کن و نصب است تا طراح و کارفرما با مدیریت چالش‌های اجرایی، کمتر درگیر تنش‌های کارگاهی و نصب شوند.
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-col items-start lg:items-end gap-gutter-md">
              <a href={CONTACT.phone.tel} className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3.5 rounded-full bg-light-surface-container-lowest text-light-primary hover:bg-light-surface-container-low transition-colors duration-state-change">
                <Icon name="call" />
                <span className="font-label text-label-lg">ارسال نقشه و برآورد هزینه</span>
              </a>
              <span className="font-body text-body-md text-light-on-primary">
                همراهی مستقیم با مسئول پروژه در تمام مراحل اجرا
              </span>
            </div>
          </div>

          {/*Detail Engineering & 5m Installation*/}
          <div className="bg-light-surface-container-low border border-light-outline-variant rounded-xl p-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <figure className="lg:col-span-5 bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="مستندات طراحی دیتیل اجرایی، سازه زیرسازی آرک‌ها، تزیینات و تجهیزات نصب احجام بزرگ در ارتفاع ۵ متر" className="w-full h-full object-cover object-top" />
              </div>
              <figcaption className="p-gutter-md border-t border-light-outline-variant font-label text-label-sm text-light-on-surface-variant">
                طراحی دیتیل، سازه زیرسازی آرک‌ها و تجهیزات نصب در ارتفاع ۵ متر
              </figcaption>
            </figure>
            <div className="lg:col-span-7 flex flex-col gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-lg text-light-secondary">طراحی دیتیل و مهندسی اجرا</span>
                <h3 className="font-headline text-headline-md text-light-on-surface text-balance">
                  از کوچک‌ترین جزئیات و تزیینات تا نصب احجام بزرگ در ارتفاع ۵ متر
                </h3>
              </div>
              <div className="grid grid-cols-1 gap-gutter-sm">
                <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md flex items-start gap-gutter-sm">
                  <Icon name="architecture" />
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-title text-title-md text-light-on-surface">طراحی دیتیل جزئیات و تزیینات</span>
                    <p className="font-body text-body-md text-light-on-surface-variant text-balance">مدل‌سازی و دیتیل‌زنی دقیق کوچک‌ترین اجزای تزیینی و انطباق کامل آن‌ها با نقشه اجرایی کارگاه.</p>
                  </div>
                </div>
                <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md flex items-start gap-gutter-sm">
                  <Icon name="construction" />
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-title text-title-md text-light-on-surface">سازه و زیرسازی نصب آرک‌ها</span>
                    <p className="font-body text-body-md text-light-on-surface-variant text-balance">طراحی سازه و استراکچر اختصاصی برای نگهداری، تراز دقیق و پایداری قوس‌ها و آرک‌های منحنی.</p>
                  </div>
                </div>
                <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md flex items-start gap-gutter-sm">
                  <Icon name="height" />
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-title text-title-md text-light-on-surface">مهندسی نصب احجام بزرگ در ارتفاع ۵ متر</span>
                    <p className="font-body text-body-md text-light-on-surface-variant text-balance">تدوین روش اجرایی بالابری، مهاربندی و نصب ایمن احجام بزرگ و مرتفع در محل پروژه.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/*SEO FAQ Section*/}
      <section id="faq" className="py-12 md:py-section bg-light-surface-container-low border-b border-light-outline-variant">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-4 flex flex-col gap-gutter-sm">
            <span className="font-label text-label-lg text-light-secondary">سوالات متداول</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
              پاسخ به پرسش‌های رایج کارفرمایان و معماران
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              جزئیات مربوط به محدوده خدمات، پیش‌فاکتور، شرایط پرداخت، ضمانت و مراجعه حضوری.
            </p>
          </div>

          <div className="lg:col-span-8">
            {/*COMPONENT: accordion-group*/}
            <div className="flex flex-col gap-gutter-md">
              <details className="group bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden" open>
                <summary className="flex items-center justify-between gap-gutter-md p-gutter-lg cursor-pointer list-none hover:bg-light-surface-container-low transition-colors duration-state-change">
                  <span className="font-title text-title-md text-light-on-surface">محدوده خدمات دنج نو کدام شهرهاست و چه خدماتی ارائه می‌شود؟</span>
                  <Icon name="expand_more" />
                </summary>
                <div className="px-gutter-lg pb-gutter-lg pt-gutter-xs border-t border-light-outline-variant">
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    تمرکز خدمات دنج نو در تهران و کرج است و شامل طراحی و اجرای کابینت آشپزخانه، کمد دیواری، کلوزت روم و بازسازی ساختمان برای صاحبان خانه، سازندگان، طراحان داخلی و معماران می‌شود.
                  </p>
                </div>
              </details>

              <details className="group bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden">
                <summary className="flex items-center justify-between gap-gutter-md p-gutter-lg cursor-pointer list-none hover:bg-light-surface-container-low transition-colors duration-state-change">
                  <span className="font-title text-title-md text-light-on-surface">آیا دنج نو فروش مستقل ورق یا متریال دارد؟</span>
                  <Icon name="expand_more" />
                </summary>
                <div className="px-gutter-lg pb-gutter-lg pt-gutter-xs border-t border-light-outline-variant">
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    خیر؛ مدل فعالیت دنج نو طراحی و اجرای کامل پروژه است و فروش مستقل متریال انجام نمی‌شود. ساخت قطعات در کارگاه اختصاصی ما در محدوده کن تهران انجام می‌گیرد.
                  </p>
                </div>
              </details>

              <details className="group bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden">
                <summary className="flex items-center justify-between gap-gutter-md p-gutter-lg cursor-pointer list-none hover:bg-light-surface-container-low transition-colors duration-state-change">
                  <span className="font-title text-title-md text-light-on-surface">پیش‌فاکتور شامل چه مواردی است و شرایط پرداخت چگونه است؟</span>
                  <Icon name="expand_more" />
                </summary>
                <div className="px-gutter-lg pb-gutter-lg pt-gutter-xs border-t border-light-outline-variant">
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    پیش‌فاکتور شامل جزئیات متریال، نوع یراق، متراژ کار و هزینه حمل و نصب است. شرایط پرداخت به‌صورت ۶۰ درصد هنگام عقد قرارداد، ۳۰ درصد هنگام ارسال کار و ۱۰ درصد هنگام تحویل نهایی انجام می‌شود.
                  </p>
                </div>
              </details>

              <details className="group bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden">
                <summary className="flex items-center justify-between gap-gutter-md p-gutter-lg cursor-pointer list-none hover:bg-light-surface-container-low transition-colors duration-state-change">
                  <span className="font-title text-title-md text-light-on-surface">ضمانت یک‌ساله دنج نو دقیقاً چه قطعاتی را پوشش می‌دهد؟</span>
                  <Icon name="expand_more" />
                </summary>
                <div className="px-gutter-lg pb-gutter-lg pt-gutter-xs border-t border-light-outline-variant">
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    ضمانت یک‌ساله فقط شامل قطعات مشخص‌شده یعنی ریل، لولا، پایه و نوار PVC است و پیگیری پس از تحویل از طریق تماس تلفنی توسط مسئول همان پروژه انجام می‌شود.
                  </p>
                </div>
              </details>

              <details className="group bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden">
                <summary className="flex items-center justify-between gap-gutter-md p-gutter-lg cursor-pointer list-none hover:bg-light-surface-container-low transition-colors duration-state-change">
                  <span className="font-title text-title-md text-light-on-surface">چگونه می‌توانم برای مشاوره یا مراجعه حضوری به دفتر هماهنگ کنم؟</span>
                  <Icon name="expand_more" />
                </summary>
                <div className="px-gutter-lg pb-gutter-lg pt-gutter-xs border-t border-light-outline-variant">
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    می‌توانید شنبه تا پنجشنبه از ساعت ۱۰ صبح تا ۱۹ با شماره 02147006700 تماس بگیرید. مراجعه حضوری به دفتر در تهران، شهرک شهید خرازی، لابی برج شهید شوشتری با هماهنگی قبلی امکان‌پذیر است.
                  </p>
                </div>
              </details>
            </div>
          </div>
        </div>
      </section>

      {/*Contact & Office Information*/}
      <section id="contact" className="py-12 md:py-section bg-light-surface">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin">
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            <div className="lg:col-span-5 flex flex-col gap-gutter-md">
              <span className="font-label text-label-lg text-light-secondary">راه‌های ارتباطی و مراجعه حضوری</span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
                گفت‌وگو با تیم دنج نو
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                از طریق فرم روبه‌رو یا هر یک از پیام‌رسان‌ها و راه‌های ارتباطی زیر می‌توانید برای مشاوره پروژه، استعلام اولیه یا هماهنگی جلسه حضوری با ما در ارتباط باشید.
              </p>

              {/*Direct Channels: Phone, WhatsApp, Telegram, Bale, Email*/}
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

              {/*Office & Workshop Info*/}
              <div className="flex flex-col gap-gutter-sm pt-gutter-xs">
                <div className="bg-light-surface-container-low border border-light-outline-variant rounded-lg p-gutter-md flex flex-col gap-gutter-xs">
                  <div className="flex items-center gap-gutter-sm text-light-primary">
                    <Icon name="schedule" />
                    <h3 className="font-title text-title-md text-light-on-surface">ساعات پاسخگویی و ایمیل</h3>
                  </div>
                  <p className="font-body text-body-md text-light-on-surface-variant">شنبه تا پنجشنبه، ۱۰ صبح تا ۱۹ • <span className="font-mono text-mono-md text-light-primary" dir="ltr">dengno@gmail.com</span></p>
                </div>

                <div className="bg-light-surface-container-low border border-light-outline-variant rounded-lg p-gutter-md flex flex-col gap-gutter-xs">
                  <div className="flex items-center gap-gutter-sm text-light-primary">
                    <Icon name="location_on" />
                    <h3 className="font-title text-title-md text-light-on-surface">آدرس دفتر (با هماهنگی قبلی)</h3>
                  </div>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    تهران، شهرک شهید خرازی، لابی برج شهید شوشتری
                  </p>
                </div>

                <div className="bg-light-surface-container-low border border-light-outline-variant rounded-lg p-gutter-md flex flex-col gap-gutter-xs">
                  <div className="flex items-center gap-gutter-sm text-light-primary">
                    <Icon name="precision_manufacturing" />
                    <h3 className="font-title text-title-md text-light-on-surface">کارگاه اختصاصی ساخت</h3>
                  </div>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    تهران، محدوده کن — مجهز به دستگاه برش و دستگاه لبه‌چسبان ۱۶ ایستگاه
                  </p>
                </div>
              </div>
            </div>

            {/*Contact Us Form*/}
            <div className="lg:col-span-7 bg-light-surface-container-low border border-light-outline-variant rounded-lg p-gutter-xl flex flex-col gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-lg text-light-secondary">فرم تماس با ما</span>
                <h3 className="font-headline text-headline-md text-light-on-surface">
                  ثبت درخواست مشاوره و استعلام پروژه
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  مشخصات پروژه خود را بنویسید و روش پاسخگویی دلخواهتان را انتخاب کنید تا کارشناسان دنج نو با شما تماس بگیرند.
                </p>
              </div>

              <form id="contact-form" className="flex flex-col gap-gutter-md">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <div className="flex flex-col gap-gutter-xs">
                    <label htmlFor="contact-name" className="font-label text-label-lg text-light-on-surface">نام و نام خانوادگی</label>
                    <input id="contact-name" name="name" type="text" required placeholder="مثلاً: علی محمدی" className="w-full px-gutter-md py-2.5 rounded-md bg-light-surface-container-lowest border border-light-outline text-light-on-surface font-body text-body-md focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus:border-light-primary" />
                  </div>

                  <div className="flex flex-col gap-gutter-xs">
                    <label htmlFor="contact-phone" className="font-label text-label-lg text-light-on-surface">شماره تماس</label>
                    <input id="contact-phone" name="phone" type="tel" dir="ltr" required placeholder="0912 000 0000" className="w-full px-gutter-md py-2.5 rounded-md bg-light-surface-container-lowest border border-light-outline text-light-on-surface font-mono text-mono-md text-right focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus:border-light-primary" />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <div className="flex flex-col gap-gutter-xs">
                    <label htmlFor="contact-email" className="font-label text-label-lg text-light-on-surface">ایمیل (اختیاری)</label>
                    <input id="contact-email" name="email" type="email" dir="ltr" placeholder="name@example.com" className="w-full px-gutter-md py-2.5 rounded-md bg-light-surface-container-lowest border border-light-outline text-light-on-surface font-mono text-mono-md text-right focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus:border-light-primary" />
                  </div>

                  <div className="flex flex-col gap-gutter-xs">
                    <label htmlFor="contact-project" className="font-label text-label-lg text-light-on-surface">نوع پروژه</label>
                    <select id="contact-project" name="projectType" className="w-full px-gutter-md py-2.5 rounded-md bg-light-surface-container-lowest border border-light-outline text-light-on-surface font-body text-body-md focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus:border-light-primary">
                      <option value="kitchen">کابینت آشپزخانه</option>
                      <option value="wardrobe">کمد دیواری و کلوزت روم</option>
                      <option value="renovation">بازسازی کامل مسکونی</option>
                      <option value="commercial">پروژه تجاری، فروشگاهی یا کلینیک</option>
                      <option value="architect">همکاری با معماران و سازندگان (اجرای طرح آماده)</option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-col gap-gutter-xs">
                  <label htmlFor="contact-channel" className="font-label text-label-lg text-light-on-surface">روش ترجیحی ارتباط با شما</label>
                  <select id="contact-channel" name="preferredChannel" className="w-full px-gutter-md py-2.5 rounded-md bg-light-surface-container-lowest border border-light-outline text-light-on-surface font-body text-body-md focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus:border-light-primary">
                    <option value="تلفن">تماس تلفنی</option>
                    <option value="واتساپ">واتساپ</option>
                    <option value="تلگرام">تلگرام</option>
                    <option value="بله">پیام‌رسان بله</option>
                    <option value="ایمیل">ایمیل</option>
                  </select>
                </div>

                <div className="flex flex-col gap-gutter-xs">
                  <label htmlFor="contact-message" className="font-label text-label-lg text-light-on-surface">توضیحات پروژه (محدوده، متراژ تقریبی یا درخواست)</label>
                  <textarea id="contact-message" name="message" rows={4} placeholder="مثلاً: بازسازی آشپزخانه ۱۲ متری در محدوده غرب تهران، نیازمند مشاوره و بازدید..." className="w-full px-gutter-md py-2.5 rounded-md bg-light-surface-container-lowest border border-light-outline text-light-on-surface font-body text-body-md focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus:border-light-primary"></textarea>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md pt-gutter-xs">
                  <button type="submit" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3 rounded-full bg-light-secondary text-light-on-secondary hover:bg-light-secondary-container transition-colors duration-state-change cursor-pointer">
                    <Icon name="send" />
                    <span className="font-label text-label-lg">ارسال درخواست مشاوره</span>
                  </button>
                  <span className="font-body text-body-md text-light-on-surface-variant">پاسخگویی در روزهای کاری شنبه تا پنجشنبه</span>
                </div>

                <div id="contact-form-status" hidden role="status" className="rounded-md bg-light-surface-container-lowest border border-light-primary p-gutter-md flex items-center gap-gutter-sm text-light-primary">
                  <Icon name="check_circle" />
                  <p className="font-body text-body-md text-light-on-surface">
                    درخواست شما با موفقیت ثبت شد. تیم دنج نو در اولین فرصت از طریق روش انتخابی با شما تماس می‌گیرد.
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
