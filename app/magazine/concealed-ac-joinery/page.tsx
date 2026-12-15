import type { Metadata } from 'next'
import Icon from '@/components/icons'
import SiteLink from '@/components/site-link'
import { asset } from '@/lib/asset'
import { CONTACT, SITE_URL } from '@/lib/site'
import { CopyLinkButton } from '@/components/copy-link-button'

export const metadata: Metadata = {
  title: { absolute: 'چطور اسپلیت و فن‌کوئل را داخل کمد یا دکور چوبی پنهان کنیم؟ — مجله دنجِ نو' },
  description: 'راهنمای تخصصی پنهان کردن کولر گازی، اسپلیت و فن‌کوئل سقفی داخل کمد دیواری و دکور چوبی؛ ابعاد باکس بالایی (۲۶ سانتی‌متر)، دریچه خطی مخفی، عایق رطوبتی، تخلیه درین و دسترسی فیلتر.',
  alternates: { canonical: `${SITE_URL}/magazine/concealed-ac-joinery/` },
  openGraph: {
    title: 'چطور اسپلیت و فن‌کوئل را داخل کمد یا دکور چوبی پنهان کنیم؟ — مجله دنجِ نو',
    description: 'راهنمای تخصصی پنهان کردن کولر گازی، اسپلیت و فن‌کوئل سقفی داخل کمد دیواری و دکور چوبی؛ ابعاد باکس بالایی (۲۶ سانتی‌متر)، دریچه خطی مخفی، عایق رطوبتی، تخلیه درین و دسترسی فیلتر.',
    url: `${SITE_URL}/magazine/concealed-ac-joinery/`,
  },
}

export default function ArticleConcealedAcJoinery() {
  return (
<div id="top" className="flex-1">
      
      <section className="pt-8 pb-10 md:pt-12 md:pb-12 border-b border-light-outline-variant bg-light-surface">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-lg">
          <nav aria-label="مسیر راهنما" className="flex flex-wrap items-center gap-gutter-xs font-label text-label-sm text-light-on-surface-variant">
            <SiteLink href="/" className="hover:text-light-primary transition-colors">خانه</SiteLink>
            <Icon name="chevron_left" className="text-body-md" />
            <SiteLink href="/magazine/" className="hover:text-light-primary transition-colors">مجله</SiteLink>
            <Icon name="chevron_left" className="text-body-md" />
            <span className="text-light-on-surface font-semibold">پنهان کردن فن‌کوئل و اسپلیت در دکور</span>
          </nav>

          <div className="flex flex-wrap items-center gap-gutter-sm">
            <span className="inline-flex items-center gap-1.5 px-gutter-md py-1 rounded-full bg-light-secondary-container/20 border border-light-secondary/30 font-label text-label-sm text-light-secondary">
              <Icon name="architecture" className="text-body-md" />
              <span>اجرای دکور و کمد</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-gutter-md py-1 rounded-full bg-light-surface-container-low border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant">
              <Icon name="schedule" className="text-body-md text-light-primary" />
              <span>۷ دقیقه مطالعه</span>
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
              چطور اسپلیت و فن‌کوئل را داخل کمد یا دکور چوبی پنهان کنیم؟
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-3xl">
              پنل‌های پلاستیکی سفید اسپلیت روی دیوار نشیمن یا اتاق خواب، نظم دکور چوبی و گچ‌بری سقف را بر هم می‌زنند. با جانمایی فن‌کوئل باریک در باکس بالایی کمد دیواری یا کتابخانه، بدون تخریب سقف، هوای خنک از یک درز خطی ۳.۵ سانتی‌متری و بی‌صدا در فضا پخش می‌شود.
            </p>
          </div>

          <div className="flex flex-col gap-gutter-md pt-gutter-md border-t border-light-outline-variant">
            <div className="flex flex-wrap items-center justify-between gap-gutter-md">
              <div className="flex items-center gap-gutter-md">
                <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="مهندس علی بغیری" className="w-12 h-12 rounded-xl object-cover object-[center_20%] border border-light-outline-variant shrink-0" />
                <div className="flex flex-col gap-0.5">
                  <span className="font-title text-title-md text-light-on-surface">مهندس علی بغیری — هم‌بنیان‌گذار و سرپرست اجرا و کارگاه</span>
                  <div className="flex flex-wrap items-center gap-gutter-sm font-label text-label-sm text-light-on-surface-variant">
                    <span>۱۸ سال تجربه طراحی و اجرا در تهران و کرج</span>
                    <span className="text-light-secondary" aria-hidden="true">•</span>
                    <span>بازبینی فنی بر اساس پروژه‌های اجراشده دنجِ نو</span>
                  </div>
                </div>
              </div>
              <SiteLink href="/services/" className="inline-flex items-center gap-1.5 px-gutter-md py-2 rounded-full bg-light-surface-container-low border border-light-outline-variant hover:border-light-primary font-label text-label-lg text-light-primary transition-colors">
                <Icon name="handyman" className="text-title-md" />
                <span>خدمات کمد و دکور</span>
              </SiteLink>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant/60">
              <div className="flex flex-wrap items-center gap-gutter-sm">
                <span className="font-label text-label-sm text-light-on-surface-variant">اشتراک‌گذاری:</span>
                <a href="https://wa.me/?text=پنهان%20کردن%20فن%20کوئل%20در%20کمد%20—%20مجله%20دنج%20نو" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-gutter-md py-1.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary font-label text-label-sm text-light-on-surface transition-colors">
                  <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#25D366"></circle><path fill="#ffffff" d="M16.95 14.37c-.27-.14-1.6-.79-1.85-.88-.25-.09-.43-.14-.61.14-.18.27-.7.88-.86 1.06-.16.18-.32.2-.59.07-.27-.14-1.14-.42-2.18-1.35-.81-.72-1.35-1.61-1.51-1.88-.16-.27-.02-.42.12-.55.12-.12.27-.32.41-.48.14-.16.18-.27.27-.45.09-.18.05-.34-.02-.48-.07-.14-.61-1.47-.84-2.01-.22-.53-.45-.46-.61-.47h-.52c-.18 0-.48.07-.73.34-.25.27-.95.93-.95 2.27s.98 2.63 1.11 2.81c.14.18 1.92 2.93 4.65 4.11.65.28 1.16.45 1.55.57.65.21 1.24.18 1.71.11.52-.08 1.6-.65 1.82-1.29.23-.63.23-1.18.16-1.29-.07-.11-.25-.18-.52-.32z"></path></svg>
                  <span>واتساپ</span>
                </a>
                <a href="https://t.me/share/url?url=https://www.denjeno.com/magazine/concealed-ac-joinery/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-gutter-md py-1.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary font-label text-label-sm text-light-on-surface transition-colors">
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
              <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="کمد دیواری تمام‌قد با اجرای یکپارچه و پنهان‌سازی تاسیسات در کارگاه دنج نو" className="w-full h-[320px] sm:h-[420px] md:h-[480px] object-cover" />
            </div>
            <figcaption className="mt-gutter-xs font-label text-label-sm text-light-on-surface-variant">
              اجرای کمد دیواری تمام‌قد با امکان تعبیه باکس تاسیسات و دریچه خطی مخفی بدون افت ارتفاع فضا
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
                  <h2 className="font-title text-title-lg text-light-on-surface">اصول استاندارد پنهان‌سازی تهویه در کمد و دکور چوبی</h2>
                </div>
              </div>
              <p className="font-body text-body-lg text-light-on-surface text-pretty">
                برای پنهان کردن کولر یا فن‌کوئل بدون کاهش راندمان و آسیب به MDF، دستگاه را درون یک باکس بالایی به ارتفاع ۲۶ سانتی‌متر و عمق حداقل ۶۰ سانتی‌متر در تاج کمد دیواری یا کتابخانه قرار دهید؛ هوا از دریچه خطی مخفی ۳.۵ تا ۴ سانتی‌متری در تاج خارج و از پاخور عقب‌رفته پایین کمد مکش می‌شود. بدنه باکس نیز باید با ورق مقاوم به رطوبت و عایق بخاربند پوشانده شود تا عرق نکند.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm pt-gutter-xs">
                <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-md flex flex-col gap-1">
                  <span className="font-label text-label-sm text-light-on-surface-variant">ارتفاع باکس بالایی</span>
                  <span className="font-title text-title-md text-light-primary">۲۶ سانتی‌متر مفید</span>
                </div>
                <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-md flex flex-col gap-1">
                  <span className="font-label text-label-sm text-light-on-surface-variant">حداقل عمق کمد</span>
                  <span className="font-title text-title-md text-light-primary">۶۰ سانتی‌متر استاندارد</span>
                </div>
                <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-md flex flex-col gap-1">
                  <span className="font-label text-label-sm text-light-on-surface-variant">صدای خروجی در اتاق</span>
                  <span className="font-title text-title-md text-light-primary">زیر ۲۲ دسی‌بل (بی‌صدا)</span>
                </div>
              </div>
            </div>

            
            <section id="sec-1" className="scroll-mt-24 flex flex-col gap-gutter-md">
              <div className="flex items-center gap-gutter-sm">
                <span className="w-9 h-9 rounded-full bg-light-primary text-light-on-primary font-mono text-mono-md inline-flex items-center justify-center shrink-0">۱</span>
                <h2 className="font-headline text-headline-md text-light-on-surface">ابعاد دقیق باکس فن‌کوئل در تاج کمد دیواری</h2>
              </div>
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                اگر به جای اسپلیت دیواری بزرگ از فن‌کوئل سقفی باریک (با ارتفاع حدود ۲۰ سانتی‌متر) استفاده کنید، نیازی به پایین آوردن کل سقف کاذب و خراب کردن گچ‌بری‌ها نیست. در کارگاه دنج نو، یک باکس ۲۶ سانتی‌متری در بالای کمد دیواری طراحی می‌شود: ۲۰ سانتی‌متر برای دستگاه، ۳ سانتی‌متر برای لرزه‌گیرهای فنری و ۳ سانتی‌متر برای عایق صوتی و حرارتی. عمق داخلی ۵۸ تا ۶۰ سانتی‌متری کمد فضای کافی برای پلنوم برگشت هوا و اتصال کانال را فراهم می‌کند تا ارتفاع رگال لباس هم فدا نشود.
              </p>
            </section>

            
            <section id="sec-2" className="scroll-mt-24 pt-gutter-lg border-t border-light-outline-variant flex flex-col gap-gutter-md">
              <div className="flex items-center gap-gutter-sm">
                <span className="w-9 h-9 rounded-full bg-light-primary text-light-on-primary font-mono text-mono-md inline-flex items-center justify-center shrink-0">۲</span>
                <h2 className="font-headline text-headline-md text-light-on-surface">دریچه خطی مخفی (Shadow Gap) و مکش از پاخور</h2>
              </div>
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                قرار دادن دریچه آلومینیومی سفید بازاری روی دکور چوبی تمام زیبایی کار را از بین می‌برد. راه‌حل معماری، ایجاد یک شیار خطی ۳.۵ تا ۴ سانتی‌متری زیر تاج کمد با تیغه‌های چوبی زاویه‌دار ۱۵ درجه به سمت اتاق است. برای مکش هوای برگشت، از آنجایی که سطح مکش باید ۱.۵ برابر سطح دهش باشد، پاخور ۱۰ سانتی‌متری پایین کمد را ۴ سانتی‌متر به عقب می‌بریم تا هوا به‌صورت نامرئی از کف وارد مجرای پشت کمد شده و به فن‌کوئل برسد.
              </p>
            </section>

            
            <section id="sec-3" className="scroll-mt-24 pt-gutter-lg border-t border-light-outline-variant flex flex-col gap-gutter-md">
              <div className="flex items-center gap-gutter-sm">
                <span className="w-9 h-9 rounded-full bg-light-primary text-light-on-primary font-mono text-mono-md inline-flex items-center justify-center shrink-0">۳</span>
                <h2 className="font-headline text-headline-md text-light-on-surface">مقایسه اسپلیت دیواری، سقف کاذب و سیستم مخفی در کمد</h2>
              </div>

              <div className="overflow-x-auto rounded-xl border border-light-outline-variant">
                <table className="w-full text-right border-collapse">
                  <thead className="bg-light-surface-container-low border-b border-light-outline-variant font-title text-title-md text-light-on-surface">
                    <tr>
                      <th className="p-gutter-md">شاخص مقایسه</th>
                      <th className="p-gutter-md">اسپلیت دیواری معمولی</th>
                      <th className="p-gutter-md">سقف کاذب و کناف</th>
                      <th className="p-gutter-md">پنهان‌سازی داخل کمد چوبی</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-light-outline-variant font-body text-body-md text-light-on-surface-variant bg-light-surface-container-lowest">
                    <tr>
                      <td className="p-gutter-md font-semibold text-light-on-surface">زیبایی و یکپارچگی</td>
                      <td className="p-gutter-md">پنل پلاستیکی بزرگ روی دیوار</td>
                      <td className="p-gutter-md">دریچه آلومینیومی روی سقف</td>
                      <td className="p-gutter-md">شیار خطی ۴ سانتی‌متری نامرئی</td>
                    </tr>
                    <tr>
                      <td className="p-gutter-md font-semibold text-light-on-surface">صدا در اتاق خواب</td>
                      <td className="p-gutter-md">۲۸ تا ۳۵ دسی‌بل + صدای پمپ</td>
                      <td className="p-gutter-md">۲۴ تا ۲۸ دسی‌بل</td>
                      <td className="p-gutter-md">زیر ۲۲ دسی‌بل با صداخفه‌کن</td>
                    </tr>
                    <tr>
                      <td className="p-gutter-md font-semibold text-light-on-surface">تخریب سقف و گچ‌بری</td>
                      <td className="p-gutter-md">نیازمند لوله‌کشی روی دیوار</td>
                      <td className="p-gutter-md">کاهش ارتفاع کل سقف</td>
                      <td className="p-gutter-md">بدون تغییر در سقف اصلی</td>
                    </tr>
                    <tr>
                      <td className="p-gutter-md font-semibold text-light-on-surface">دسترسی و سرویس فیلتر</td>
                      <td className="p-gutter-md">باز کردن قاب پلاستیکی رویی</td>
                      <td className="p-gutter-md">دریچه بازدید فلزی در سقف</td>
                      <td className="p-gutter-md">دریچه مگنتی مخفی داخل کمد</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            
            <section id="sec-4" className="scroll-mt-24 pt-gutter-lg border-t border-light-outline-variant flex flex-col gap-gutter-md">
              <div className="flex items-center gap-gutter-sm">
                <span className="w-9 h-9 rounded-full bg-light-primary text-light-on-primary font-mono text-mono-md inline-flex items-center justify-center shrink-0">۴</span>
                <h2 className="font-headline text-headline-md text-light-on-surface">جلوگیری از عرق کردن چوب، تخلیه درین و دسترسی فیلتر</h2>
              </div>
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                عبور هوای سرد ۱۲ درجه‌ای از کنار چوب و MDF گرم اتاق، اگر عایق‌بندی نشود، باعث شبنم‌زدگی، باد کردن ورق و کپک زدن کمد می‌شود. برای جلوگیری از این مشکل، محفظه داخلی باکس دستگاه با ورق مقاوم به رطوبت (مثل PVC یا MDF سبز ضدآب) ساخته شده و تمام سطوح سرد با عایق الاستومری بخاربند (آرمافلکس) پوشانده می‌شوند.
              </p>
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                برای تخلیه آب تقطیر (درین)، تا جای ممکن مسیر ثقلی با شیب استاندارد پیش‌بینی می‌شود تا نیازی به مینی‌پمپ‌های پرسروصدا نباشد. همچنین در سقف داخلی کمد، یک دریچه سرویس ۴۵×۶۰ سانتی‌متری با قفل مگنتی فشاری تعبیه می‌شود تا فیلترهای هوا هر ۶ ماه بدون نیاز به ابزار و نردبان به‌راحتی خارج و شسته شوند.
              </p>
            </section>

            
            <section id="faq" className="scroll-mt-24 pt-gutter-lg border-t border-light-outline-variant flex flex-col gap-gutter-md">
              <h2 className="font-headline text-headline-md text-light-on-surface">سوالات متداول</h2>
              <div className="flex flex-col gap-gutter-sm">
                <details className="group bg-light-surface-container-low border border-light-outline-variant rounded-xl overflow-hidden" open>
                  <summary className="flex items-center justify-between gap-gutter-md p-gutter-lg cursor-pointer list-none font-title text-title-md text-light-on-surface hover:text-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary">
                    <span>حداقل عمق کمد دیواری برای پنهان کردن فن‌کوئل چقدر است؟</span>
                    <Icon name="expand_more" className="faq-chevron transition-transform duration-150 shrink-0" />
                  </summary>
                  <div className="px-gutter-lg pb-gutter-lg font-body text-body-md text-light-on-surface-variant border-t border-light-outline-variant pt-gutter-md">
                    حداقل عمق داخلی ۵۸ سانتی‌متر (معادل ۶۰ سانتی‌متر عمق استاندارد کمد) لازم است تا دستگاه باریک ۲۰ سانتی‌متری، مجرای برگشت هوا و اتصال دریچه خطی جلویی بدون فشار جا بگیرند.
                  </div>
                </details>
                <details className="group bg-light-surface-container-low border border-light-outline-variant rounded-xl overflow-hidden">
                  <summary className="flex items-center justify-between gap-gutter-md p-gutter-lg cursor-pointer list-none font-title text-title-md text-light-on-surface hover:text-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary">
                    <span>چطور جلوی باد کردن MDF بر اثر سرمای کولر یا فن‌کوئل را می‌گیرید؟</span>
                    <Icon name="expand_more" className="faq-chevron transition-transform duration-150 shrink-0" />
                  </summary>
                  <div className="px-gutter-lg pb-gutter-lg font-body text-body-md text-light-on-surface-variant border-t border-light-outline-variant pt-gutter-md">
                    با اجرای باکس داخلی با متریال مقاوم به رطوبت، عایق‌کاری یکپارچه بخاربند الاستومری روی سطوح سرد و هماهنگی مسیر تخلیه درین قبل از ساخت کمد.
                  </div>
                </details>
                <details className="group bg-light-surface-container-low border border-light-outline-variant rounded-xl overflow-hidden">
                  <summary className="flex items-center justify-between gap-gutter-md p-gutter-lg cursor-pointer list-none font-title text-title-md text-light-on-surface hover:text-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary">
                    <span>آیا سرویس و شست‌وشوی فیلتر داخل کمد سخت نیست؟</span>
                    <Icon name="expand_more" className="faq-chevron transition-transform duration-150 shrink-0" />
                  </summary>
                  <div className="px-gutter-lg pb-gutter-lg font-body text-body-md text-light-on-surface-variant border-t border-light-outline-variant pt-gutter-md">
                    خیر؛ با یک فشار دست روی دریچه مگنتی سقف داخلی کمد، فیلتر به‌صورت افقی بیرون می‌آید و بدون ابزار یا برهم زدن ظاهر بیرونی کمد قابل شست‌وشو است.
                  </div>
                </details>
              </div>
            </section>

            
            <section className="bg-light-primary text-light-on-primary rounded-xl p-gutter-xl flex flex-col gap-gutter-lg">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-light-on-primary-container">بازدید و مشاوره اجرایی در تهران و کرج</span>
                <h2 className="font-headline text-headline-md text-light-on-primary">نقشه تاسیسات و ابعاد کمدتان را هماهنگ طراحی کنیم</h2>
              </div>
              <div className="flex flex-wrap items-center gap-gutter-sm">
                <a href="https://wa.me/989224011362" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-light-secondary-container text-light-on-secondary-container hover:opacity-95 font-label text-label-lg transition-opacity">
                  <Icon name="chat" className="text-title-md" />
                  <span>مشاوره اجرایی در واتساپ</span>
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
                <a href="#sec-1" className="px-gutter-sm py-2 rounded-lg hover:bg-light-surface-container text-light-on-surface hover:text-light-primary font-body text-body-md transition-colors">۱. ابعاد باکس فن‌کوئل در تاج کمد</a>
                <a href="#sec-2" className="px-gutter-sm py-2 rounded-lg hover:bg-light-surface-container text-light-on-surface hover:text-light-primary font-body text-body-md transition-colors">۲. دریچه خطی مخفی و مکش پاخور</a>
                <a href="#sec-3" className="px-gutter-sm py-2 rounded-lg hover:bg-light-surface-container text-light-on-surface hover:text-light-primary font-body text-body-md transition-colors">۳. مقایسه ۳ روش اجرا</a>
                <a href="#sec-4" className="px-gutter-sm py-2 rounded-lg hover:bg-light-surface-container text-light-on-surface hover:text-light-primary font-body text-body-md transition-colors">۴. عایق رطوبتی، درین و سرویس</a>
                <a href="#faq" className="px-gutter-sm py-2 rounded-lg hover:bg-light-surface-container text-light-on-surface-variant hover:text-light-primary font-body text-body-md transition-colors">سوالات متداول</a>
              </nav>
            </div>
            <div className="bg-light-surface-container-lowest border border-light-outline rounded-xl p-gutter-xl flex flex-col gap-gutter-md">
              <span className="font-label text-label-sm text-light-secondary">مشاوره اختصاصی</span>
              <h3 className="font-title text-title-lg text-light-on-surface">می‌خواهید تاسیسات را در دکور چوبی مخفی کنید؟</h3>
              <a href="https://wa.me/989224011362" target="_blank" rel="noopener noreferrer" className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-light-secondary text-light-on-secondary hover:bg-light-secondary-container font-label text-label-lg transition-colors">رزرو بازدید کارشناسی</a>
              <SiteLink href="/services/" className="w-full inline-flex items-center justify-center gap-gutter-xs py-2 font-label text-label-lg text-light-secondary hover:underline">مشاهده خدمات کمد و دکور</SiteLink>
            </div>
          </aside>
        </div>
      </section>

      
      <section className="py-12 md:py-section border-t border-light-outline-variant bg-light-surface-container-low">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
          <h2 className="font-headline text-headline-md text-light-on-surface">ادامه مسیر انتخاب آگاهانه</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
            <SiteLink href="/magazine/closet-room-vs-wardrobe/" className="bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary rounded-xl p-gutter-lg flex flex-col justify-between gap-gutter-md transition-colors">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-light-secondary">کمد و کلوزت</span>
                <h3 className="font-title text-title-lg text-light-on-surface">کمد دیواری تمام‌قد یا کلوزت روم؟ کدام برای خانه شما بهتر است؟</h3>
              </div>
              <span className="font-label text-label-lg text-light-primary">خواندن مقاله ←</span>
            </SiteLink>
            <SiteLink href="/magazine/air-fryer-cabinetry/" className="bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary rounded-xl p-gutter-lg flex flex-col justify-between gap-gutter-md transition-colors">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-light-secondary">طراحی آشپزخانه</span>
                <h3 className="font-title text-title-lg text-light-on-surface">جای هواپز در کابینت آشپزخانه کجاست؟ پنهان‌سازی اصولی بدون آسیب</h3>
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
