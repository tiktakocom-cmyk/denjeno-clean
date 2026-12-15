import type { Metadata } from 'next'
import Icon from '@/components/icons'
import SiteLink from '@/components/site-link'
import { asset } from '@/lib/asset'
import { CONTACT, SITE_URL } from '@/lib/site'
import { CopyLinkButton } from '@/components/copy-link-button'

export const metadata: Metadata = {
  title: { absolute: 'جای هواپز در کابینت آشپزخانه کجاست؟ پنهان‌سازی اصولی بدون آسیب به کابینت — مجله دنجِ نو' },
  description: 'راهنمای تخصصی جانمایی و پنهان کردن هواپز (سرخ‌کن بدون روغن) و لوازم برقی در کابینت آشپزخانه؛ تفکیک فضای پخت باز از باکس نگهداری، جلوگیری از آسیب بخار و حرارت به MDF و ممبران.',
  alternates: { canonical: `${SITE_URL}/magazine/air-fryer-cabinetry/` },
  openGraph: {
    title: 'جای هواپز در کابینت آشپزخانه کجاست؟ پنهان‌سازی اصولی بدون آسیب به کابینت — مجله دنجِ نو',
    description: 'راهنمای تخصصی جانمایی و پنهان کردن هواپز (سرخ‌کن بدون روغن) و لوازم برقی در کابینت آشپزخانه؛ تفکیک فضای پخت باز از باکس نگهداری، جلوگیری از آسیب بخار و حرارت به MDF و ممبران.',
    url: `${SITE_URL}/magazine/air-fryer-cabinetry/`,
  },
}

export default function ArticleAirFryerCabinetry() {
  return (
<div id="top" className="flex-1">
      
      <section className="pt-8 pb-10 md:pt-12 md:pb-12 border-b border-light-outline-variant bg-light-surface">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-lg">
          <nav aria-label="مسیر راهنما" className="flex flex-wrap items-center gap-gutter-xs font-label text-label-sm text-light-on-surface-variant">
            <SiteLink href="/" className="hover:text-light-primary transition-colors">خانه</SiteLink>
            <Icon name="chevron_left" className="text-body-md" />
            <SiteLink href="/magazine/" className="hover:text-light-primary transition-colors">مجله</SiteLink>
            <Icon name="chevron_left" className="text-body-md" />
            <span className="text-light-on-surface font-semibold">جای هواپز در کابینت آشپزخانه</span>
          </nav>

          <div className="flex flex-wrap items-center gap-gutter-sm">
            <span className="inline-flex items-center gap-1.5 px-gutter-md py-1 rounded-full bg-light-secondary-container/20 border border-light-secondary/30 font-label text-label-sm text-light-secondary">
              <Icon name="kitchen" className="text-body-md" />
              <span>طراحی آشپزخانه</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-gutter-md py-1 rounded-full bg-light-surface-container-low border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant">
              <Icon name="schedule" className="text-body-md text-light-primary" />
              <span>۶ دقیقه مطالعه</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-gutter-md py-1 rounded-full bg-light-surface-container-low border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant">
              <Icon name="calendar_today" className="text-body-md text-light-primary" />
              <span>به‌روزرسانی: ۲۴ اسفند ۱۴۰۴</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-gutter-md py-1 rounded-full bg-light-surface-container-low border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant">
              <Icon name="location_on" className="text-body-md text-light-primary" />
              <span>تهران و کرج</span>
            </span>
          </div>

          <div className="flex flex-col gap-gutter-md max-w-4xl">
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
              جای هواپز در کابینت آشپزخانه کجاست؟ پنهان‌سازی اصولی بدون آسیب به کابینت
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-3xl">
              پنهان کردن هواپز و لوازم برقی، کانتر آشپزخانه را خلوت و منظم نگه می‌دارد؛ اما روشن کردن سرخ‌کن بدون روغن داخل کابینت یا روی ریل کشویی، به روکش و بدنه MDF آسیب می‌زند و ایمنی را به خطر می‌اندازد. راه‌حل درست، تفکیک «فضای پخت باز» از «باکس نگهداری پس از خنک شدن» است.
            </p>
          </div>

          <div className="flex flex-col gap-gutter-md pt-gutter-md border-t border-light-outline-variant">
            <div className="flex flex-wrap items-center justify-between gap-gutter-md">
              <div className="flex items-center gap-gutter-md">
                <img src={asset("/images/author-hamed.webp")} width={1600} height={739} alt="مهندس حامد بغیری" className="w-12 h-12 rounded-xl object-cover object-[center_25%] border border-light-outline-variant shrink-0" />
                <div className="flex flex-col gap-0.5">
                  <span className="font-title text-title-md text-light-on-surface">مهندس حامد بغیری — معمار و سرپرست طراحی و نقشه‌ها</span>
                  <div className="flex flex-wrap items-center gap-gutter-sm font-label text-label-sm text-light-on-surface-variant">
                    <span>۱۸ سال تجربه طراحی و اجرا در تهران و کرج</span>
                    <span className="text-light-secondary" aria-hidden="true">•</span>
                    <span>بازبینی فنی بر اساس پروژه‌های اجراشده دنجِ نو</span>
                  </div>
                </div>
              </div>
              <SiteLink href="/#contact" className="inline-flex items-center gap-1.5 px-gutter-md py-2 rounded-full bg-light-surface-container-low border border-light-outline-variant hover:border-light-primary font-label text-label-lg text-light-primary transition-colors">
                <Icon name="calculate" className="text-title-md" />
                <span>برآورد هزینه کابینت</span>
              </SiteLink>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant/60">
              <div className="flex flex-wrap items-center gap-gutter-sm">
                <span className="font-label text-label-sm text-light-on-surface-variant">اشتراک‌گذاری:</span>
                <a href="https://wa.me/?text=جای%20هواپز%20در%20کابینت%20آشپزخانه%20—%20مجله%20دنج%20نو" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-gutter-md py-1.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary font-label text-label-sm text-light-on-surface transition-colors">
                  <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#25D366"></circle><path fill="#ffffff" d="M16.95 14.37c-.27-.14-1.6-.79-1.85-.88-.25-.09-.43-.14-.61.14-.18.27-.7.88-.86 1.06-.16.18-.32.2-.59.07-.27-.14-1.14-.42-2.18-1.35-.81-.72-1.35-1.61-1.51-1.88-.16-.27-.02-.42.12-.55.12-.12.27-.32.41-.48.14-.16.18-.27.27-.45.09-.18.05-.34-.02-.48-.07-.14-.61-1.47-.84-2.01-.22-.53-.45-.46-.61-.47h-.52c-.18 0-.48.07-.73.34-.25.27-.95.93-.95 2.27s.98 2.63 1.11 2.81c.14.18 1.92 2.93 4.65 4.11.65.28 1.16.45 1.55.57.65.21 1.24.18 1.71.11.52-.08 1.6-.65 1.82-1.29.23-.63.23-1.18.16-1.29-.07-.11-.25-.18-.52-.32z"></path></svg>
                  <span>واتساپ</span>
                </a>
                <a href="https://t.me/share/url?url=https://www.denjeno.com/magazine/air-fryer-cabinetry/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-gutter-md py-1.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary font-label text-label-sm text-light-on-surface transition-colors">
                  <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#229ED9"></circle><path fill="#ffffff" d="M17.2 7.6 15.1 17.5c-.16.7-.57.87-1.16.54l-3.2-2.36-1.54 1.48c-.17.17-.31.31-.64.31l.23-3.26 5.93-5.36c.26-.23-.06-.36-.4-.13L6.99 13.3l-3.16-.99c-.69-.21-.7-.69.14-1.02l12.35-4.76c.57-.21 1.07.14.88 1.07z"></path></svg>
                  <span>تلگرام</span>
                </a>
                <CopyLinkButton />
              </div>
              <div className="inline-flex items-center gap-gutter-sm px-gutter-md py-1.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant">
                <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.8z"></path><path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-3l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.1 0-5.8-2.1-6.7-5H1.3v3.1C3.3 21.3 7.3 24 12 24z"></path><path fill="#FBBC05" d="M5.3 14.2c-.2-.7-.4-1.4-.4-2.2s.1-1.5.4-2.2V6.7H1.3C.5 8.3 0 10.1 0 12s.5 3.7 1.3 5.3l4-3.1z"></path><path fill="#EA4335" d="M12 4.8c1.8 0 3.4.6 4.6 1.8l3.4-3.4C18 1.2 15.2 0 12 0 7.3 0 3.3 2.7 1.3 6.7l4 3.1c.9-2.9 3.6-5 6.7-5z"></path></svg>
                <span className="font-label text-label-sm text-light-on-surface">منبع برگزیده در گوگل</span>
                <span className="px-2 py-0.5 rounded-full bg-light-surface-container-low font-mono text-label-sm text-light-primary" dir="ltr">Google Discover</span>
              </div>
            </div>
          </div>

          <figure className="mt-gutter-xs">
            <div className="overflow-hidden rounded-xl border border-light-outline-variant bg-light-surface-container-low">
              <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="صفحه کار یکدست و کابینت‌سازی دقیق آشپزخانه با فضای باز برای کار با لوازم برقی" className="w-full h-[320px] sm:h-[420px] md:h-[480px] object-cover" />
            </div>
            <figcaption className="mt-gutter-xs font-label text-label-sm text-light-on-surface-variant">
              نمونه صفحه کار باز و ثابت در کنار باکس‌های بسته برای تفکیک محل پخت از محل نگهداری لوازم برقی
            </figcaption>
          </figure>
        </div>
      </section>

      
      <section className="py-12 md:py-section bg-light-surface">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">

          <article className="lg:col-span-8 flex flex-col gap-10">

            
            <div className="bg-light-surface-container-low border border-light-outline-variant rounded-xl p-gutter-xl flex flex-col gap-gutter-md">
              <div className="flex items-center gap-gutter-sm">
                <span className="w-9 h-9 rounded-lg bg-light-primary text-light-on-primary inline-flex items-center justify-center shrink-0">
                  <Icon name="bolt" className="text-title-md" />
                </span>
                <div className="flex flex-col">
                  <span className="font-label text-label-sm text-light-secondary">پاسخ سریع دنج نو</span>
                  <h2 className="font-title text-title-lg text-light-on-surface">۲ قانون اصلی برای جایگذاری هواپز و لوازم برقی</h2>
                </div>
              </div>
              <p className="font-body text-body-lg text-light-on-surface text-pretty">
                فضای پخت و فضای نگهداری را از هم جدا کنید. هواپز (سرخ‌کن بدون روغن) را هرگز داخل کابینت—حتی با درب باز—یا روی قفسه ریلی روشن نکنید. هنگام پخت آن را روی یک صفحه کار باز، تراز و مقاوم به حرارت بگذارید و تنها پس از کشیدن دو شاخه و خنک شدن کامل به داخل باکس یا کابینت کافی‌بار منتقل کنید.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm pt-gutter-xs">
                <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-md flex flex-col gap-1">
                  <span className="font-label text-label-sm text-light-on-surface-variant">محل روشن کردن</span>
                  <span className="font-title text-title-md text-light-primary">صفحه کار باز و ثابت</span>
                </div>
                <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-md flex flex-col gap-1">
                  <span className="font-label text-label-sm text-light-on-surface-variant">فاصله تهویه پشت</span>
                  <span className="font-title text-title-md text-light-primary">۱۰ تا ۱۵ سانتی‌متر آزاد</span>
                </div>
                <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-md flex flex-col gap-1">
                  <span className="font-label text-label-sm text-light-on-surface-variant">زمان انتقال به کابینت</span>
                  <span className="font-title text-title-md text-light-primary">پس از خنک شدن کامل</span>
                </div>
              </div>
            </div>

            
            <section id="sec-1" className="scroll-mt-24 flex flex-col gap-gutter-md">
              <div className="flex items-center gap-gutter-sm">
                <span className="w-9 h-9 rounded-full bg-light-primary text-light-on-primary font-mono text-mono-md inline-flex items-center justify-center shrink-0">۱</span>
                <h2 className="font-headline text-headline-md text-light-on-surface">چرا هواپز را نباید داخل کابینت یا روی ریل کشویی روشن کرد؟</h2>
              </div>
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                کابینت کافی‌بار یا باکس مخفی لوازم برقی (Appliance Garage) برای پنهان کردن دستگاه‌ها در زمان استراحت عالی است؛ اما هواپز رومیزی هنگام کار به جریان هوای آزاد نیاز دارد. روشن کردن هواپز داخل باکس—حتی زمانی که درب‌های کابینت کاملاً باز هستند—دیواره‌های چوبی و قفسه بالایی را از مسیر حرارت و بخار دور نمی‌کند.
              </p>
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                در آشپزخانه‌های اجراشده با متریال رایج در ایران، خروجی هوای داغ و چربِ پشت هواپز در فضای بسته به سرعت باعث دو آسیب جدی می‌شود: اول بلند شدن روکش PVC در کابینت‌های ممبران و زردشدگی درهای هایگلاس بالایی، و دوم افزایش ریسک داغ شدن بیش‌ازحد برد دستگاه و آتش‌سوزی. حتی قفل‌کننده ریل کشویی، آستر سنگ داخل باکس یا کلید قطع‌کن برق هم فضای بسته را به محل ایمن پخت‌وپز تبدیل نمی‌کند؛ قفسه ریلی فقط برای جابه‌جایی دستگاهِ خاموش است، نه تحمل پختِ پُرحرارت.
              </p>
            </section>

            
            <section id="sec-2" className="scroll-mt-24 pt-gutter-lg border-t border-light-outline-variant flex flex-col gap-gutter-md">
              <div className="flex items-center gap-gutter-sm">
                <span className="w-9 h-9 rounded-full bg-light-primary text-light-on-primary font-mono text-mono-md inline-flex items-center justify-center shrink-0">۲</span>
                <h2 className="font-headline text-headline-md text-light-on-surface">تفکیک فضای پخت و فضای نگهداری (اصل دو نقطه)</h2>
              </div>
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                در نقشه آشپزخانه پیش از ساخت، دو نقطه مجزا تعریف کنید: یک بخش از صفحه کار باز (مثلاً کانتر سنگ کوارتز یا پرسلان در کنار جزیره یا دور از کابینت دیواری کوتاه) برای زمانی که هواپز روشن است، و یک باکس یا قفسه ثابت در همان نزدیکی برای نگهداری دستگاه پس از خاموش شدن. این دو نقطه می‌توانند کنار هم باشند، اما سطح پخت و باکس نگهداری نباید یکی باشند.
              </p>
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                برای پنهان‌سازی تمیز، می‌توانید از کابینت با درب‌های مخفی‌شونده (Pocket Door) یا کابینت کرکره‌ای (شاتر) به عنوان «پارکینگ دستگاه سرد» استفاده کنید. هنگام اندازه‌گیری، ابعاد واقعی هواپز را همراه با دسته و پایه‌ها در نظر بگیرید و پس از نصب لولاها یا ریل درب مخفی، عرض دهانه مفید را دوباره چک کنید؛ بسیاری از باکس‌ها روی کاغذ جا دارند اما پس از نصب یراق‌آلات تنگ می‌شوند. پس از پایان پخت، دستگاه را خاموش کنید، دو شاخه را بکشید و فقط وقتی کاملاً خنک شد آن را داخل کابینت بگذارید (سیم برق هم بین درب و ریل گیر نکند).
              </p>
            </section>

            
            <section id="sec-3" className="scroll-mt-24 pt-gutter-lg border-t border-light-outline-variant flex flex-col gap-gutter-md">
              <div className="flex items-center gap-gutter-sm">
                <span className="w-9 h-9 rounded-full bg-light-primary text-light-on-primary font-mono text-mono-md inline-flex items-center justify-center shrink-0">۳</span>
                <h2 className="font-headline text-headline-md text-light-on-surface">جانمایی پریز و صفحه کار پیش از طراحی کابینت</h2>
              </div>
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                پیش از نهایی شدن نقشه کابینت‌های دیواری و برق‌کشی، محل کارکرد هواپز را روی صفحه کار مشخص کنید. یک بخش باز از کانتر، فضای کافی برای باز کردن سبد هواپز و گذاشتن سینی داغ در کنار آن دارد. دستگاه را از لبه صفحه و مسیر رفت‌وآمد اصلی آشپزخانه دور نگه دارید تا سیم برق در مسیر عبور کسی قرار نگیرد و دریچه‌های ورودی و خروجی هوا کاملاً آزاد باشند.
              </p>
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                دفترچه راهنمای مدل انتخابی‌تان را پیش از اتمام برق‌کشی در اختیار برق‌کار و طراح کابینت بگذارید تا پریز استاندارد دقیقاً در مجاورت صفحه کار باز نصب شود، نه داخل باکس بسته. اگر جای فعلی با فاصله توصیه‌شده در دفترچه دستگاه (معمولاً ۱۰ تا ۱۵ سانتی‌متر از دیوار یا کابینت) هماهنگ نیست، جای دستگاه را تغییر دهید؛ باز گذاشتن درب یا چسباندن ورق استیل/سنگ جایگزین فاصله استاندارد نمی‌شود.
              </p>
            </section>

            
            <section id="sec-4" className="scroll-mt-24 pt-gutter-lg border-t border-light-outline-variant flex flex-col gap-gutter-md">
              <div className="flex items-center gap-gutter-sm">
                <span className="w-9 h-9 rounded-full bg-light-primary text-light-on-primary font-mono text-mono-md inline-flex items-center justify-center shrink-0">۴</span>
                <h2 className="font-headline text-headline-md text-light-on-surface">راهنمای کاربری و نگهداری لوازم برقی روی کابینت</h2>
              </div>
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                در بسیاری از خانه‌ها چند وسیله برقی پشت یک درب کافی‌بار کنار هم قرار می‌گیرند، در حالی که نیاز حرارتی، بخار و سرویس آن‌ها یکسان نیست. جدول زیر این تصمیم‌ها را از هم جدا می‌کند:
              </p>

              <div className="overflow-x-auto rounded-xl border border-light-outline-variant">
                <table className="w-full text-right border-collapse">
                  <thead className="bg-light-surface-container-low border-b border-light-outline-variant font-title text-title-md text-light-on-surface">
                    <tr>
                      <th className="p-gutter-md">وسیله برقی</th>
                      <th className="p-gutter-md">محل روشن کردن استاندارد</th>
                      <th className="p-gutter-md">نکات نگهداری و ساخت در کارگاه</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-light-outline-variant font-body text-body-md text-light-on-surface-variant bg-light-surface-container-lowest">
                    <tr>
                      <td className="p-gutter-md font-semibold text-light-on-surface">هواپز (سرخ‌کن بدون روغن)</td>
                      <td className="p-gutter-md">روی صفحه کار باز، تراز و دور از باکس‌های چوبی؛ مطابق دفترچه مدل</td>
                      <td className="p-gutter-md">قطع برق و صبر تا خنک شدن کامل، سپس قرار دادن روی قفسه ثابت متناسب با وزن</td>
                    </tr>
                    <tr>
                      <td className="p-gutter-md font-semibold text-light-on-surface">کتری برقی و توستر</td>
                      <td className="p-gutter-md">دور از زیرِ مستقیم کابینت دیواری برای جلوگیری از آسیب بخار به نوار و روکش</td>
                      <td className="p-gutter-md">خنک شدن پیش از بستن درب باکس؛ مراقبت از گیر نکردن سیم در لولا یا درب ریلی</td>
                    </tr>
                    <tr>
                      <td className="p-gutter-md font-semibold text-light-on-surface">اسپرسوساز رومیزی</td>
                      <td className="p-gutter-md">سطح ثابت با دسترسی راحت به مخزن آب، سینی چکه و فضای بالای دستگاه</td>
                      <td className="p-gutter-md">مدل‌های متصل به آب شهری نیاز به شیر قطع‌کن و مسیر مجزا در نقشه دارند</td>
                    </tr>
                    <tr>
                      <td className="p-gutter-md font-semibold text-light-on-surface">همزن ایستاده و غذاساز</td>
                      <td className="p-gutter-md">صفحه کار پایدار بدون لرزش هنگام کار با خمیر سنگین</td>
                      <td className="p-gutter-md">توجه به وزن دستگاه در انتخاب ارتفاع قفسه و فضای کافی برای کاسه و سری‌ها</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            
            <section id="sec-5" className="scroll-mt-24 pt-gutter-lg border-t border-light-outline-variant flex flex-col gap-gutter-md">
              <div className="flex items-center gap-gutter-sm">
                <span className="w-9 h-9 rounded-full bg-light-primary text-light-on-primary font-mono text-mono-md inline-flex items-center justify-center shrink-0">۵</span>
                <h2 className="font-headline text-headline-md text-light-on-surface">۲ لایه اجرایی در کارگاه دنج نو (سخت‌افزار و برق‌کشی)</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
                <div className="bg-light-surface-container-low border border-light-outline-variant rounded-xl p-gutter-lg flex flex-col gap-gutter-xs">
                  <span className="font-title text-title-md text-light-primary">لایه ۱: قفسه ثابت، درب و دهانه مفید</span>
                  <ul className="list-disc pr-gutter-md flex flex-col gap-1.5 font-body text-body-md text-light-on-surface-variant">
                    <li><strong className="text-light-on-surface">دهانه مفید:</strong> بررسی عرض واقعی ورودی باکس پس از کسر ضخامت لولاها، درب مخفی و ضربه‌گیرها.</li>
                    <li><strong className="text-light-on-surface">تحمل وزن قفسه:</strong> انتخاب ضخامت ورق و زیرطبقه‌ای استاندارد متناسب با وزن هواپز و سبد پر.</li>
                    <li><strong className="text-light-on-surface">مسیر جابه‌جایی:</strong> طراحی مسیر کوتاه و ایمن از قفسه نگهداری تا صفحه کار باز بدون برخورد دست با درب باز.</li>
                  </ul>
                </div>
                <div className="bg-light-surface-container-low border border-light-outline-variant rounded-xl p-gutter-lg flex flex-col gap-gutter-xs">
                  <span className="font-title text-title-md text-light-primary">لایه ۲: صفحه کار و هماهنگی برق</span>
                  <ul className="list-disc pr-gutter-md flex flex-col gap-1.5 font-body text-body-md text-light-on-surface-variant">
                    <li><strong className="text-light-on-surface">تفکیک روی نقشه:</strong> علامت‌گذاری جداگانه «محل کارکرد روی صفحه کار» و «باکس نگهداری سرد» در نقشه سه‌بعدی.</li>
                    <li><strong className="text-light-on-surface">محل دقیق پریز:</strong> هماهنگی مدل دستگاه و آمپراژ با برق‌کار پیش از تولید بدنه کابینت.</li>
                    <li><strong className="text-light-on-surface">تغییر مدل دستگاه:</strong> در صورت تغییر مدل هواپز پیش از اجرا، ابعاد و فواصل ایمنی مجدداً بازبینی شود.</li>
                  </ul>
                </div>
              </div>
            </section>

            
            <section id="summary" className="scroll-mt-24 pt-gutter-lg border-t border-light-outline-variant">
              <div className="bg-light-surface-container-low border border-light-outline-variant rounded-xl p-gutter-xl flex flex-col gap-gutter-md">
                <h2 className="font-headline text-headline-md text-light-on-surface">چک‌لیست سریع قبل از طراحی باکس لوازم برقی</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm font-body text-body-md text-light-on-surface">
                  <div className="flex items-start gap-2"><Icon name="check_circle" className="text-light-secondary text-title-md shrink-0" /><span>تعیین یک بخش باز از صفحه کار برای روشن کردن هواپز</span></div>
                  <div className="flex items-start gap-2"><Icon name="check_circle" className="text-light-secondary text-title-md shrink-0" /><span>نصب پریز برق کنار صفحه کار باز، نه داخل کمد بسته</span></div>
                  <div className="flex items-start gap-2"><Icon name="check_circle" className="text-light-secondary text-title-md shrink-0" /><span>اندازه‌گیری عرض و عمق هواپز با دسته و کسر فضای لولا</span></div>
                  <div className="flex items-start gap-2"><Icon name="check_circle" className="text-light-secondary text-title-md shrink-0" /><span>نگهداری دستگاه در کابینت فقط پس از خنک شدن کامل</span></div>
                </div>
              </div>
            </section>

            
            <section id="faq" className="scroll-mt-24 pt-gutter-lg border-t border-light-outline-variant flex flex-col gap-gutter-md">
              <h2 className="font-headline text-headline-md text-light-on-surface">سوالات متداول</h2>
              <div className="flex flex-col gap-gutter-sm">
                <details className="group bg-light-surface-container-low border border-light-outline-variant rounded-xl overflow-hidden" open>
                  <summary className="flex items-center justify-between gap-gutter-md p-gutter-lg cursor-pointer list-none font-title text-title-md text-light-on-surface hover:text-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary">
                    <span>آیا می‌توانیم هواپز را با درب باز داخل کابینت روشن کنیم؟</span>
                    <Icon name="expand_more" className="faq-chevron transition-transform duration-150 shrink-0" />
                  </summary>
                  <div className="px-gutter-lg pb-gutter-lg font-body text-body-md text-light-on-surface-variant border-t border-light-outline-variant pt-gutter-md">
                    خیر. باز گذاشتن درب، دیواره‌های کناری و سقف باکس را از حرارت و بخار دور نمی‌کند و باعث آسیب به روکش کابینت و ریسک حرارتی می‌شود. هواپز را همیشه روی صفحه کار باز و مطابق دفترچه راهنمای همان مدل روشن کنید.
                  </div>
                </details>
                <details className="group bg-light-surface-container-low border border-light-outline-variant rounded-xl overflow-hidden">
                  <summary className="flex items-center justify-between gap-gutter-md p-gutter-lg cursor-pointer list-none font-title text-title-md text-light-on-surface hover:text-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary">
                    <span>آیا استفاده از ریل کشویی قفل‌دار برای روشن کردن هواپز ایمن است؟</span>
                    <Icon name="expand_more" className="faq-chevron transition-transform duration-150 shrink-0" />
                  </summary>
                  <div className="px-gutter-lg pb-gutter-lg font-body text-body-md text-light-on-surface-variant border-t border-light-outline-variant pt-gutter-md">
                    خیر. قفل ریل فقط مانع حرکت قفسه می‌شود اما صفحه بالایی و فضای پشت دستگاه همچنان در مجاورت کابینت است و سیم برق در حرکت کشو آسیب می‌بیند. برای پخت، یک صفحه کار ثابت و مقاوم به حرارت در نظر بگیرید.
                  </div>
                </details>
                <details className="group bg-light-surface-container-low border border-light-outline-variant rounded-xl overflow-hidden">
                  <summary className="flex items-center justify-between gap-gutter-md p-gutter-lg cursor-pointer list-none font-title text-title-md text-light-on-surface hover:text-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary">
                    <span>آیا آستر سنگ داخل باکس یا کلید قطع‌کن برق، کابینت را برای پخت ایمن می‌کند؟</span>
                    <Icon name="expand_more" className="faq-chevron transition-transform duration-150 shrink-0" />
                  </summary>
                  <div className="px-gutter-lg pb-gutter-lg font-body text-body-md text-light-on-surface-variant border-t border-light-outline-variant pt-gutter-md">
                    خیر. اجرای سنگ داخل کابینت فقط به زیبایی و تمیزکاری آسان‌تر کمک می‌کند و جایگزین تهویه آزاد و دستورالعمل ایمنی سازنده دستگاه نمی‌شود.
                  </div>
                </details>
                <details className="group bg-light-surface-container-low border border-light-outline-variant rounded-xl overflow-hidden">
                  <summary className="flex items-center justify-between gap-gutter-md p-gutter-lg cursor-pointer list-none font-title text-title-md text-light-on-surface hover:text-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary">
                    <span>چه زمانی می‌توانیم هواپز را به داخل کابینت برگردانیم؟</span>
                    <Icon name="expand_more" className="faq-chevron transition-transform duration-150 shrink-0" />
                  </summary>
                  <div className="px-gutter-lg pb-gutter-lg font-body text-body-md text-light-on-surface-variant border-t border-light-outline-variant pt-gutter-md">
                    دستگاه را خاموش کنید، دو شاخه را از پریز بکشید و صبر کنید تا بدنه و سبد آن کاملاً خنک شوند؛ سپس آن را به قفسه نگهداری منتقل کنید.
                  </div>
                </details>
                <details className="group bg-light-surface-container-low border border-light-outline-variant rounded-xl overflow-hidden">
                  <summary className="flex items-center justify-between gap-gutter-md p-gutter-lg cursor-pointer list-none font-title text-title-md text-light-on-surface hover:text-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary">
                    <span>برای باکس نگهداری هواپز چه ابعادی را باید اندازه بگیریم؟</span>
                    <Icon name="expand_more" className="faq-chevron transition-transform duration-150 shrink-0" />
                  </summary>
                  <div className="px-gutter-lg pb-gutter-lg font-body text-body-md text-light-on-surface-variant border-t border-light-outline-variant pt-gutter-md">
                    عرض، عمق و ارتفاع دستگاه را همراه با دسته و پایه‌ها اندازه بگیرید، فضای دست برای گرفتن بدنه را اضافه کنید و مطمئن شوید پس از نصب لولاها یا درب مخفی، دهانه ورودی همچنان به اندازه کافی باز است.
                  </div>
                </details>
              </div>
            </section>

            
            <section className="bg-light-primary text-light-on-primary rounded-xl p-gutter-xl flex flex-col gap-gutter-lg">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-light-on-primary-container">مشاوره رایگان طراحی در تهران و کرج</span>
                <h2 className="font-headline text-headline-md text-light-on-primary">لیست لوازم برقی و ابعاد آشپزخانه‌تان را بفرستید</h2>
              </div>
              <div className="flex flex-wrap items-center gap-gutter-sm">
                <a href="https://wa.me/989224011362" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-light-secondary-container text-light-on-secondary-container hover:opacity-95 font-label text-label-lg transition-opacity">
                  <Icon name="chat" className="text-title-md" />
                  <span>مشاوره در واتساپ</span>
                </a>
                <a href="tel:+982147006700" className="inline-flex items-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-light-on-primary/10 border border-light-on-primary/30 text-light-on-primary hover:bg-light-on-primary/20 font-mono text-mono-md tabular-nums transition-colors" dir="ltr">021-47006700</a>
                <SiteLink href="/#contact" className="inline-flex items-center gap-1.5 px-gutter-md py-3 rounded-full text-light-on-primary underline underline-offset-4 font-label text-label-lg">برآوردگر آنلاین هزینه</SiteLink>
              </div>
            </section>
          </article>

          
          <aside className="lg:col-span-4 lg:sticky lg:top-24 flex flex-col gap-gutter-lg">
            <div className="hidden lg:flex bg-light-surface-container-low border border-light-outline-variant rounded-xl p-gutter-xl flex-col gap-gutter-md">
              <div className="flex items-center gap-gutter-xs pb-gutter-sm border-b border-light-outline-variant">
                <Icon name="format_list_numbered" className="text-light-primary text-title-md" />
                <h2 className="font-title text-title-lg text-light-on-surface">در این مطلب</h2>
              </div>
              <nav aria-label="فهرست مطالب مقاله" className="flex flex-col gap-gutter-xs">
                <a href="#sec-1" className="px-gutter-sm py-2 rounded-lg hover:bg-light-surface-container text-light-on-surface hover:text-light-primary font-body text-body-md transition-colors">۱. چرا داخل کابینت روشن نکنیم؟</a>
                <a href="#sec-2" className="px-gutter-sm py-2 rounded-lg hover:bg-light-surface-container text-light-on-surface hover:text-light-primary font-body text-body-md transition-colors">۲. تفکیک فضای پخت و نگهداری</a>
                <a href="#sec-3" className="px-gutter-sm py-2 rounded-lg hover:bg-light-surface-container text-light-on-surface hover:text-light-primary font-body text-body-md transition-colors">۳. جانمایی پریز و صفحه کار</a>
                <a href="#sec-4" className="px-gutter-sm py-2 rounded-lg hover:bg-light-surface-container text-light-on-surface hover:text-light-primary font-body text-body-md transition-colors">۴. جدول لوازم برقی آشپزخانه</a>
                <a href="#sec-5" className="px-gutter-sm py-2 rounded-lg hover:bg-light-surface-container text-light-on-surface hover:text-light-primary font-body text-body-md transition-colors">۵. ۲ لایه اجرایی کارگاه دنج نو</a>
                <a href="#summary" className="px-gutter-sm py-2 rounded-lg hover:bg-light-surface-container text-light-on-surface-variant hover:text-light-primary font-body text-body-md transition-colors">چک‌لیست قبل از طراحی</a>
                <a href="#faq" className="px-gutter-sm py-2 rounded-lg hover:bg-light-surface-container text-light-on-surface-variant hover:text-light-primary font-body text-body-md transition-colors">سوالات متداول</a>
              </nav>
            </div>
            <div className="bg-light-surface-container-lowest border border-light-outline rounded-xl p-gutter-xl flex flex-col gap-gutter-md">
              <span className="font-label text-label-sm text-light-secondary">مشاوره اختصاصی</span>
              <h3 className="font-title text-title-lg text-light-on-surface">کافی‌بار و جای لوازم برقی را اصولی طراحی کنیم؟</h3>
              <a href="https://wa.me/989224011362" target="_blank" rel="noopener noreferrer" className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-light-secondary text-light-on-secondary hover:bg-light-secondary-container font-label text-label-lg transition-colors">رزرو مشاوره رایگان</a>
              <SiteLink href="/#contact" className="w-full inline-flex items-center justify-center gap-gutter-xs py-2 font-label text-label-lg text-light-secondary hover:underline">محاسبه آنلاین قیمت کابینت</SiteLink>
            </div>
          </aside>
        </div>
      </section>

      
      <section className="py-12 md:py-section border-t border-light-outline-variant bg-light-surface-container-low">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
          <h2 className="font-headline text-headline-md text-light-on-surface">ادامه مسیر انتخاب آگاهانه</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
            <SiteLink href="/magazine/small-kitchen-design/" className="bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary rounded-xl p-gutter-lg flex flex-col justify-between gap-gutter-md transition-colors">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-light-secondary">طراحی آشپزخانه</span>
                <h3 className="font-title text-title-lg text-light-on-surface">چطور آشپزخانه کوچک را بزرگ‌تر و دلبازتر نشان دهیم؟</h3>
              </div>
              <span className="font-label text-label-lg text-light-primary">خواندن مقاله ←</span>
            </SiteLink>
            <SiteLink href="/magazine/cabinet-materials-guide/" className="bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary rounded-xl p-gutter-lg flex flex-col justify-between gap-gutter-md transition-colors">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-light-secondary">متریال و قیمت</span>
                <h3 className="font-title text-title-lg text-light-on-surface">راهنمای انتخاب متریال کابینت و صفحه روی کابینت</h3>
              </div>
              <span className="font-label text-label-lg text-light-primary">خواندن مقاله ←</span>
            </SiteLink>
            <SiteLink href="/magazine/cabinet-contract-tips/" className="bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary rounded-xl p-gutter-lg flex flex-col justify-between gap-gutter-md transition-colors">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-light-secondary">قرارداد و اجرا</span>
                <h3 className="font-title text-title-lg text-light-on-surface">۷ نکته طلایی قبل از بستن قرارداد کابینت</h3>
              </div>
              <span className="font-label text-label-lg text-light-primary">خواندن مقاله ←</span>
            </SiteLink>
          </div>
        </div>
      </section>
    
</div>
  )
}
