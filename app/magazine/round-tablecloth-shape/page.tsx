import type { Metadata } from 'next'
import Icon from '@/components/icons'
import SiteLink from '@/components/site-link'
import { asset } from '@/lib/asset'
import { CONTACT, SITE_URL } from '@/lib/site'
import { CopyLinkButton } from '@/components/copy-link-button'

export const metadata: Metadata = {
  title: { absolute: 'برای میز ناهارخوری گرد، رومیزی گرد بهتر است یا مربع؟ — مجله دنجِ نو' },
  description: 'راهنمای انتخاب رومیزی مناسب میز ناهارخوری گرد؛ مقایسه رومیزی گرد و مربع، فرمول آویز استاندارد (۱۵ تا ۳۰ سانتی‌متر)، جای گوشه‌ها کنار صندلی و هماهنگی با کابینت آشپزخانه.',
  alternates: { canonical: `${SITE_URL}/magazine/round-tablecloth-shape/` },
  openGraph: {
    title: 'برای میز ناهارخوری گرد، رومیزی گرد بهتر است یا مربع؟ — مجله دنجِ نو',
    description: 'راهنمای انتخاب رومیزی مناسب میز ناهارخوری گرد؛ مقایسه رومیزی گرد و مربع، فرمول آویز استاندارد (۱۵ تا ۳۰ سانتی‌متر)، جای گوشه‌ها کنار صندلی و هماهنگی با کابینت آشپزخانه.',
    url: `${SITE_URL}/magazine/round-tablecloth-shape/`,
  },
}

export default function ArticleRoundTableclothShape() {
  return (
<div id="top" className="flex-1">
      
      <section className="pt-8 pb-10 md:pt-12 md:pb-12 border-b border-light-outline-variant bg-light-surface">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-lg">
          <nav aria-label="مسیر راهنما" className="flex flex-wrap items-center gap-gutter-xs font-label text-label-sm text-light-on-surface-variant">
            <SiteLink href="/" className="hover:text-light-primary transition-colors">خانه</SiteLink>
            <Icon name="chevron_left" className="text-body-md" />
            <SiteLink href="/magazine/" className="hover:text-light-primary transition-colors">مجله</SiteLink>
            <Icon name="chevron_left" className="text-body-md" />
            <span className="text-light-on-surface font-semibold">رومیزی مناسب میز ناهارخوری گرد</span>
          </nav>

          <div className="flex flex-wrap items-center gap-gutter-sm">
            <span className="inline-flex items-center gap-1.5 px-gutter-md py-1 rounded-full bg-light-secondary-container/20 border border-light-secondary/30 font-label text-label-sm text-light-secondary">
              <Icon name="chair" className="text-body-md" />
              <span>سبک زندگی و چیدمان</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-gutter-md py-1 rounded-full bg-light-surface-container-low border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant">
              <Icon name="schedule" className="text-body-md text-light-primary" />
              <span>۴ دقیقه مطالعه</span>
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
              برای میز ناهارخوری گرد، رومیزی گرد بهتر است یا مربع؟
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-3xl">
              انتخاب رومیزی روی میز ناهارخوری گرد فقط به پوشاندن صفحه چوبی خلاصه نمی‌شود؛ فرم آویز رومیزی، محل قرارگیری چهار گوشه پارچه نسبت به صندلی‌ها و دیده شدن لبه چوب میز، ظاهر کل فضای غذاخوری و آشپزخانه را تغییر می‌دهد.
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
              <SiteLink href="/portfolio/" className="inline-flex items-center gap-1.5 px-gutter-md py-2 rounded-full bg-light-surface-container-low border border-light-outline-variant hover:border-light-primary font-label text-label-lg text-light-primary transition-colors">
                <Icon name="photo_library" className="text-title-md" />
                <span>نمونه چیدمان‌ها</span>
              </SiteLink>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant/60">
              <div className="flex flex-wrap items-center gap-gutter-sm">
                <span className="font-label text-label-sm text-light-on-surface-variant">اشتراک‌گذاری:</span>
                <a href="https://wa.me/?text=رومیزی%20مناسب%20میز%20گرد%20—%20مجله%20دنج%20نو" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-gutter-md py-1.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary font-label text-label-sm text-light-on-surface transition-colors">
                  <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#25D366"></circle><path fill="#ffffff" d="M16.95 14.37c-.27-.14-1.6-.79-1.85-.88-.25-.09-.43-.14-.61.14-.18.27-.7.88-.86 1.06-.16.18-.32.2-.59.07-.27-.14-1.14-.42-2.18-1.35-.81-.72-1.35-1.61-1.51-1.88-.16-.27-.02-.42.12-.55.12-.12.27-.32.41-.48.14-.16.18-.27.27-.45.09-.18.05-.34-.02-.48-.07-.14-.61-1.47-.84-2.01-.22-.53-.45-.46-.61-.47h-.52c-.18 0-.48.07-.73.34-.25.27-.95.93-.95 2.27s.98 2.63 1.11 2.81c.14.18 1.92 2.93 4.65 4.11.65.28 1.16.45 1.55.57.65.21 1.24.18 1.71.11.52-.08 1.6-.65 1.82-1.29.23-.63.23-1.18.16-1.29-.07-.11-.25-.18-.52-.32z"></path></svg>
                  <span>واتساپ</span>
                </a>
                <a href="https://t.me/share/url?url=https://www.denjeno.com/magazine/round-tablecloth-shape/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-gutter-md py-1.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary font-label text-label-sm text-light-on-surface transition-colors">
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
              <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="فضای غذاخوری و آشپزخانه مدرن با چوب گرم و نورپردازی متعادل" className="w-full h-[320px] sm:h-[420px] md:h-[480px] object-cover" />
            </div>
            <figcaption className="mt-gutter-xs font-label text-label-sm text-light-on-surface-variant">
              هماهنگی بافت میز ناهارخوری و رومیزی با چوب و متریال کابینت‌های اطراف در خانه‌های ایرانی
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
                  <h2 className="font-title text-title-lg text-light-on-surface">رومیزی گرد یا مربع برای میز ناهارخوری گرد؟</h2>
                </div>
              </div>
              <p className="font-body text-body-lg text-light-on-surface text-pretty">
                هر دو انتخاب کاملاً درست هستند؛ تفاوت اصلی در خط لبه آویز و نمایش چوب میز است. اگر می‌خواهید دور تا دور میز یک ریزش یکنواخت و کلاسیک داشته باشید، رومیزی گرد با آویز ۱۵ تا ۲۰ سانتی‌متر (برای استفاده روزمره) یا ۲۵ تا ۳۰ سانتی‌متر (برای مهمانی) انتخاب کنید. اگر میز چوبی زیبایی دارید و دوست دارید منحنی چوب لبه میز دیده شود، یک رومیزی مربع کوچک‌تر بیندازید و چهار گوشه آن را بین صندلی‌ها تنظیم کنید.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm pt-gutter-xs">
                <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-md flex flex-col gap-1">
                  <span className="font-label text-label-sm text-light-on-surface-variant">آویز روزمره (کوتاه)</span>
                  <span className="font-title text-title-md text-light-primary">۱۵ تا ۲۰ سانتی‌متر</span>
                </div>
                <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-md flex flex-col gap-1">
                  <span className="font-label text-label-sm text-light-on-surface-variant">آویز رسمی و مهمانی</span>
                  <span className="font-title text-title-md text-light-primary">۲۵ تا ۳۰ سانتی‌متر</span>
                </div>
                <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-md flex flex-col gap-1">
                  <span className="font-label text-label-sm text-light-on-surface-variant">رومیزی مربع روی گرد</span>
                  <span className="font-title text-title-md text-light-primary">نمایش لبه چوبی میز</span>
                </div>
              </div>
            </div>

            
            <section id="sec-1" className="scroll-mt-24 flex flex-col gap-gutter-md">
              <div className="flex items-center gap-gutter-sm">
                <span className="w-9 h-9 rounded-full bg-light-primary text-light-on-primary font-mono text-mono-md inline-flex items-center justify-center shrink-0">۱</span>
                <h2 className="font-headline text-headline-md text-light-on-surface">رومیزی را با اندازه واقعی مقایسه کنید، نه فقط با نام شکل</h2>
              </div>
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                یک اشتباه رایج این است که فکر کنیم رومیزی مربع فقط برای میز مربع است. در بسیاری از خانه‌های ایرانی، رومیزی‌های مربع (مثل ترمه، کتان یا رومیزی‌های دست‌دوز ۱۰۰×۱۰۰ یا ۱۲۰×۱۲۰ سانتی‌متر) روی میز گرد ۴ یا ۶ نفره پهن می‌شوند و جلوه‌ای بسیار چشم‌نواز می‌سازند. نکته مهم این است که دو رومیزیِ گرد و مربع با عرضِ عددیِ یکسان (مثلاً هر دو ۱۴۰ سانتی‌متر)، ریزش و آویز یکسانی روی میز گرد ایجاد نمی‌کنند؛ چون قطر مورب رومیزی مربع بزرگ‌تر از ضلع آن است.
              </p>
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                قبل از خرید، قطر دقیق میزتان را بگیرید (مثلاً ۱۰۰ یا ۱۲۰ سانتی‌متر) و برای رومیزی گرد، حدود ۳۰ تا ۴۰ سانتی‌متر به قطر اضافه کنید تا در هر طرف ۱۵ تا ۲۰ سانتی‌متر آویز تمیز داشته باشید که به زانوی مهمان‌ها گیر نکند.
              </p>
            </section>

            
            <section id="sec-2" className="scroll-mt-24 pt-gutter-lg border-t border-light-outline-variant flex flex-col gap-gutter-md">
              <div className="flex items-center gap-gutter-sm">
                <span className="w-9 h-9 rounded-full bg-light-primary text-light-on-primary font-mono text-mono-md inline-flex items-center justify-center shrink-0">۲</span>
                <h2 className="font-headline text-headline-md text-light-on-surface">جای چهار گوشه رومیزی مربع را کنار صندلی‌ها بسنجید</h2>
              </div>
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                فرض کنید یک میز گرد چوب بلوط یا گردو در آشپزخانه یا غذاخوری دارید. اگر رومیزی مربع را طوری روی میز بیندازید که گوشه‌هایش دقیقاً روبه‌روی صندلی‌ها بیفتد، هنگام نشستن ممکن است گوشه پارچه روی پای افراد قرار بگیرد؛ اما اگر رومیزی را ۴۵ درجه بچرخانید تا چهار گوشه در فضای خالی بین صندلی‌ها آویزان شوند، هم حرکت راحت‌تر است و هم قوس چوب میز کنار بشقاب‌ها دیده می‌شود.
              </p>

              <div className="overflow-x-auto rounded-xl border border-light-outline-variant">
                <table className="w-full text-right border-collapse">
                  <thead className="bg-light-surface-container-low border-b border-light-outline-variant font-title text-title-md text-light-on-surface">
                    <tr>
                      <th className="p-gutter-md">معیار بررسی</th>
                      <th className="p-gutter-md">سوال کلیدی قبل از خرید</th>
                      <th className="p-gutter-md">نتیجه در چیدمان</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-light-outline-variant font-body text-body-md text-light-on-surface-variant bg-light-surface-container-lowest">
                    <tr>
                      <td className="p-gutter-md font-semibold text-light-on-surface">خط لبه آویز</td>
                      <td className="p-gutter-md">آیا ریزش گرد و یکنواخت می‌خواهم یا آویز گوشه‌دار؟</td>
                      <td className="p-gutter-md">انتخاب فرم گرد (کلاسیک) یا مربع (چهارگوشه روی میز)</td>
                    </tr>
                    <tr>
                      <td className="p-gutter-md font-semibold text-light-on-surface">گوشه‌ها و صندلی‌ها</td>
                      <td className="p-gutter-md">چهار گوشه پارچه دقیقاً کجای جای نشستن روزمره قرار می‌گیرند؟</td>
                      <td className="p-gutter-md">قرار دادن گوشه‌ها بین صندلی‌ها برای راحتی و زیبایی</td>
                    </tr>
                    <tr>
                      <td className="p-gutter-md font-semibold text-light-on-surface">هماهنگی با کابینت</td>
                      <td className="p-gutter-md">میز ناهارخوری کنار کابینت‌های آشپزخانه چطور دیده می‌شود؟</td>
                      <td className="p-gutter-md">تعیین اینکه لبه چوب میز دیده شود یا کاملاً پوشیده باشد</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            
            <section id="sec-3" className="scroll-mt-24 pt-gutter-lg border-t border-light-outline-variant flex flex-col gap-gutter-md">
              <div className="flex items-center gap-gutter-sm">
                <span className="w-9 h-9 rounded-full bg-light-primary text-light-on-primary font-mono text-mono-md inline-flex items-center justify-center shrink-0">۳</span>
                <h2 className="font-headline text-headline-md text-light-on-surface">فرم رومیزی را از رنگ و جنس آن جدا بررسی کنید</h2>
              </div>
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                بسیاری از افراد هنگام مقایسه دو عکس، زیبایی رنگ یا بافت پارچه (مثلاً کتان نخی ضدلک در برابر ترمه یا تور) را به پای گرد یا مربع بودن آن می‌گذارند. برای انتخاب دقیق، هر دو گزینه را با رنگ نزدیک به پالت کابینت‌ها و دیوار آشپزخانه مقایسه کنید. در آشپزخانه‌هایی که کابینت‌های مدرن سوپرمات و چوب طبیعی دارند، رومیزی‌های نخی و کتان با بافت مات، گرمای چوب میز را با کابینت‌ها هم‌راستا می‌کنند و از عرق کردن زیر ظروف هم جلوگیری می‌کنند.
              </p>
            </section>

            
            <section id="faq" className="scroll-mt-24 pt-gutter-lg border-t border-light-outline-variant flex flex-col gap-gutter-md">
              <h2 className="font-headline text-headline-md text-light-on-surface">سوالات متداول</h2>
              <div className="flex flex-col gap-gutter-sm">
                <details className="group bg-light-surface-container-low border border-light-outline-variant rounded-xl overflow-hidden" open>
                  <summary className="flex items-center justify-between gap-gutter-md p-gutter-lg cursor-pointer list-none font-title text-title-md text-light-on-surface hover:text-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary">
                    <span>برای میز گرد با قطر ۱۲۰ سانتی‌متر چه سایز رومیزی بگیریم؟</span>
                    <Icon name="expand_more" className="faq-chevron transition-transform duration-150 shrink-0" />
                  </summary>
                  <div className="px-gutter-lg pb-gutter-lg font-body text-body-md text-light-on-surface-variant border-t border-light-outline-variant pt-gutter-md">
                    برای استفاده روزمره با آویز ۱۵ تا ۲۰ سانتی‌متر، رومیزی گرد به قطر ۱۵۰ تا ۱۶۰ سانتی‌متر مناسب است. برای مهمانی رسمی با آویز بلندتر، قطر ۱۷۰ تا ۱۸۰ سانتی‌متر انتخاب بهتری است.
                  </div>
                </details>
                <details className="group bg-light-surface-container-low border border-light-outline-variant rounded-xl overflow-hidden">
                  <summary className="flex items-center justify-between gap-gutter-md p-gutter-lg cursor-pointer list-none font-title text-title-md text-light-on-surface hover:text-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary">
                    <span>رومیزی مربع کوچک روی میز گرد برای چه مواقعی مناسب است؟</span>
                    <Icon name="expand_more" className="faq-chevron transition-transform duration-150 shrink-0" />
                  </summary>
                  <div className="px-gutter-lg pb-gutter-lg font-body text-body-md text-light-on-surface-variant border-t border-light-outline-variant pt-gutter-md">
                    وقتی صفحه میز چوبی زیبایی دارید و نمی‌خواهید تمام میز زیر پارچه پنهان شود، یک رومیزی مربع کوچک‌تر که وسط میز بنشیند و قوس لبه چوبی را آزاد بگذارد بهترین گزینه است.
                  </div>
                </details>
                <details className="group bg-light-surface-container-low border border-light-outline-variant rounded-xl overflow-hidden">
                  <summary className="flex items-center justify-between gap-gutter-md p-gutter-lg cursor-pointer list-none font-title text-title-md text-light-on-surface hover:text-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary">
                    <span>بهترین جنس رومیزی برای استفاده روزمره کنار آشپزخانه چیست؟</span>
                    <Icon name="expand_more" className="faq-chevron transition-transform duration-150 shrink-0" />
                  </summary>
                  <div className="px-gutter-lg pb-gutter-lg font-body text-body-md text-light-on-surface-variant border-t border-light-outline-variant pt-gutter-md">
                    پارچه‌های کتان نخی یا پارچه‌های نخی ضدلک برای خانواده‌ها بهترین انتخاب‌اند؛ چون هوا از آن‌ها عبور می‌کند، شست‌وشوی آسانی دارند و با کابینت‌های مدرن و نئوکلاسیک به‌خوبی هماهنگ می‌شوند.
                  </div>
                </details>
              </div>
            </section>

            
            <section className="bg-light-primary text-light-on-primary rounded-xl p-gutter-xl flex flex-col gap-gutter-lg">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-light-on-primary-container">مشاوره طراحی فضا در تهران و کرج</span>
                <h2 className="font-headline text-headline-md text-light-on-primary">می‌خواهید رنگ کابینت و میز ناهارخوری را با هم ست کنید؟</h2>
              </div>
              <div className="flex flex-wrap items-center gap-gutter-sm">
                <a href="https://wa.me/989224011362" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-light-secondary-container text-light-on-secondary-container hover:opacity-95 font-label text-label-lg transition-opacity">
                  <Icon name="chat" className="text-title-md" />
                  <span>ارسال عکس فضا در واتساپ</span>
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
                <a href="#sec-1" className="px-gutter-sm py-2 rounded-lg hover:bg-light-surface-container text-light-on-surface hover:text-light-primary font-body text-body-md transition-colors">۱. مقایسه اندازه واقعی رومیزی</a>
                <a href="#sec-2" className="px-gutter-sm py-2 rounded-lg hover:bg-light-surface-container text-light-on-surface hover:text-light-primary font-body text-body-md transition-colors">۲. جای گوشه‌ها کنار صندلی‌ها</a>
                <a href="#sec-3" className="px-gutter-sm py-2 rounded-lg hover:bg-light-surface-container text-light-on-surface hover:text-light-primary font-body text-body-md transition-colors">۳. تفکیک فرم از رنگ و جنس</a>
                <a href="#faq" className="px-gutter-sm py-2 rounded-lg hover:bg-light-surface-container text-light-on-surface-variant hover:text-light-primary font-body text-body-md transition-colors">سوالات متداول</a>
              </nav>
            </div>
            <div className="bg-light-surface-container-lowest border border-light-outline rounded-xl p-gutter-xl flex flex-col gap-gutter-md">
              <span className="font-label text-label-sm text-light-secondary">مشاوره اختصاصی</span>
              <h3 className="font-title text-title-lg text-light-on-surface">چیدمان غذاخوری و کابینت را هماهنگ طراحی کنیم؟</h3>
              <a href="https://wa.me/989224011362" target="_blank" rel="noopener noreferrer" className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-light-secondary text-light-on-secondary hover:bg-light-secondary-container font-label text-label-lg transition-colors">رزرو مشاوره رایگان</a>
              <SiteLink href="/portfolio/" className="w-full inline-flex items-center justify-center gap-gutter-xs py-2 font-label text-label-lg text-light-secondary hover:underline">مشاهده پروژه‌های اجراشده</SiteLink>
            </div>
          </aside>
        </div>
      </section>

      
      <section className="py-12 md:py-section border-t border-light-outline-variant bg-light-surface-container-low">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
          <h2 className="font-headline text-headline-md text-light-on-surface">ادامه مسیر انتخاب آگاهانه</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
            <SiteLink href="/magazine/modern-iranian-kitchen/" className="bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary rounded-xl p-gutter-lg flex flex-col justify-between gap-gutter-md transition-colors">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-light-secondary">سبک زندگی</span>
                <h3 className="font-title text-title-lg text-light-on-surface">خانه ایرانی، آشپزخانه مدرن؛ چطور گرما و مدرنیته را کنار هم بچینیم؟</h3>
              </div>
              <span className="font-label text-label-lg text-light-primary">خواندن مقاله ←</span>
            </SiteLink>
            <SiteLink href="/magazine/kitchen-colour-trends/" className="bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary rounded-xl p-gutter-lg flex flex-col justify-between gap-gutter-md transition-colors">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-light-secondary">ترند رنگ</span>
                <h3 className="font-title text-title-lg text-light-on-surface">جدیدترین رنگ کابینت ۱۴۰۵ و ۱۴۰۶؛ ۷ پالت جایگزین طوسی سرد</h3>
              </div>
              <span className="font-label text-label-lg text-light-primary">خواندن مقاله ←</span>
            </SiteLink>
            <SiteLink href="/magazine/small-kitchen-design/" className="bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary rounded-xl p-gutter-lg flex flex-col justify-between gap-gutter-md transition-colors">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-light-secondary">طراحی آشپزخانه</span>
                <h3 className="font-title text-title-lg text-light-on-surface">چطور آشپزخانه کوچک را بزرگ‌تر و دلبازتر نشان دهیم؟</h3>
              </div>
              <span className="font-label text-label-lg text-light-primary">خواندن مقاله ←</span>
            </SiteLink>
          </div>
        </div>
      </section>
    
</div>
  )
}
