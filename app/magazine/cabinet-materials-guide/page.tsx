import type { Metadata } from 'next'
import Icon from '@/components/icons'
import SiteLink from '@/components/site-link'
import { asset } from '@/lib/asset'
import { CONTACT, SITE_URL } from '@/lib/site'
import { CopyLinkButton } from '@/components/copy-link-button'

export const metadata: Metadata = {
  title: { absolute: 'راهنمای انتخاب متریال کابینت؛ زیبایی که ماندگار بماند — مجله دنجِ نو' },
  description: 'راهنمای جامع شناخت متریال کابینت آشپزخانه؛ مقایسه MDF، سوپرمات، هایگلاس، پلی‌اورتان، روکش چوب، یونیت ضدآب PVC زیر سینک و یراق بلوم از کارگاه دنج نو.',
  alternates: { canonical: `${SITE_URL}/magazine/cabinet-materials-guide/` },
  openGraph: {
    title: 'راهنمای انتخاب متریال کابینت؛ زیبایی که ماندگار بماند — مجله دنجِ نو',
    description: 'راهنمای جامع شناخت متریال کابینت آشپزخانه؛ مقایسه MDF، سوپرمات، هایگلاس، پلی‌اورتان، روکش چوب، یونیت ضدآب PVC زیر سینک و یراق بلوم از کارگاه دنج نو.',
    url: `${SITE_URL}/magazine/cabinet-materials-guide/`,
  },
}

export default function ArticleCabinetMaterialsGuide() {
  return (
<div id="top" className="flex-1">
      <section className="pt-8 pb-10 md:pt-12 md:pb-12 border-b border-light-outline-variant bg-light-surface">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-lg">
          <nav aria-label="مسیر راهنما" className="flex flex-wrap items-center gap-gutter-xs font-label text-label-sm text-light-on-surface-variant">
            <SiteLink href="/" className="hover:text-light-primary transition-colors">خانه</SiteLink>
            <Icon name="chevron_left" className="text-body-md" />
            <SiteLink href="/magazine/" className="hover:text-light-primary transition-colors">مجله</SiteLink>
            <Icon name="chevron_left" className="text-body-md" />
            <span className="text-light-on-surface font-semibold">راهنمای انتخاب متریال کابینت</span>
          </nav>

          <div className="flex flex-wrap items-center gap-gutter-sm">
            <span className="inline-flex items-center gap-1.5 px-gutter-md py-1 rounded-full bg-light-secondary-container/20 border border-light-secondary/30 font-label text-label-sm text-light-secondary">
              <Icon name="layers" className="text-body-md" />
              <span>متریال و قیمت</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-gutter-md py-1 rounded-full bg-light-surface-container-low border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant">
              <Icon name="schedule" className="text-body-md text-light-primary" />
              <span>۶ دقیقه مطالعه</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-gutter-md py-1 rounded-full bg-light-surface-container-low border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant">
              <Icon name="calendar_today" className="text-body-md text-light-primary" />
              <span>به‌روزرسانی: ۱۰ اسفند ۱۴۰۴</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-gutter-md py-1 rounded-full bg-light-surface-container-low border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant">
              <Icon name="location_on" className="text-body-md text-light-primary" />
              <span>تهران و کرج</span>
            </span>
          </div>

          <div className="flex flex-col gap-gutter-md max-w-4xl">
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
              راهنمای انتخاب متریال کابینت؛ زیبایی که ماندگار بماند
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-3xl">
              کیفیت یک کابینت فقط به نمای درب آن نیست؛ مغزی ورق، نوع نوار لبه PVC، بدنه ضدآب زیر سینک و اصالت یراق‌آلات تعیین می‌کنند که آشپزخانه شما ۲ سال یا ۱۵ سال بدون افتادگی کار کند.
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
              <SiteLink href="/#contact" className="inline-flex items-center gap-1.5 px-gutter-md py-2 rounded-full bg-light-surface-container-low border border-light-outline-variant hover:border-light-primary font-label text-label-lg text-light-primary transition-colors">
                <Icon name="calculate" className="text-title-md" />
                <span>برآورد هزینه کابینت</span>
              </SiteLink>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant/60">
              <div className="flex flex-wrap items-center gap-gutter-sm">
                <span className="font-label text-label-sm text-light-on-surface-variant">اشتراک‌گذاری:</span>
                <a href="https://wa.me/?text=راهنمای%20انتخاب%20متریال%20کابینت%20—%20مجله%20دنج%20نو" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-gutter-md py-1.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary font-label text-label-sm text-light-on-surface transition-colors">
                  <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#25D366"></circle><path fill="#ffffff" d="M16.95 14.37c-.27-.14-1.6-.79-1.85-.88-.25-.09-.43-.14-.61.14-.18.27-.7.88-.86 1.06-.16.18-.32.2-.59.07-.27-.14-1.14-.42-2.18-1.35-.81-.72-1.35-1.61-1.51-1.88-.16-.27-.02-.42.12-.55.12-.12.27-.32.41-.48.14-.16.18-.27.27-.45.09-.18.05-.34-.02-.48-.07-.14-.61-1.47-.84-2.01-.22-.53-.45-.46-.61-.47h-.52c-.18 0-.48.07-.73.34-.25.27-.95.93-.95 2.27s.98 2.63 1.11 2.81c.14.18 1.92 2.93 4.65 4.11.65.28 1.16.45 1.55.57.65.21 1.24.18 1.71.11.52-.08 1.6-.65 1.82-1.29.23-.63.23-1.18.16-1.29-.07-.11-.25-.18-.52-.32z"></path></svg>
                  <span>واتساپ</span>
                </a>
                <a href="https://t.me/share/url?url=https://www.denjeno.com/magazine/cabinet-materials-guide/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-gutter-md py-1.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary font-label text-label-sm text-light-on-surface transition-colors">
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
              <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="جزئیات متریال چوب و یراق‌آلات دقیق در کارگاه دنج نو" className="w-full h-[320px] sm:h-[420px] md:h-[480px] object-cover" />
            </div>
            <figcaption className="mt-gutter-xs font-label text-label-sm text-light-on-surface-variant">
              اتصالات دقیق، نوار لبه مقاوم و یراق‌آلات استاندارد بلوم در تولیدات کارگاه کَن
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
                <div>
                  <span className="font-label text-label-sm text-light-secondary">پاسخ سریع دنج نو</span>
                  <h2 className="font-title text-title-lg text-light-on-surface">۳ لایه پنهان که عمر کابینت را تضمین می‌کنند</h2>
                </div>
              </div>
              <p className="font-body text-body-lg text-light-on-surface text-pretty">
                پیش از انتخاب رنگ، از سازنده سه مورد را بخواهید: ۱) مغزی MDF با دانسیته بالا برای بدنه + ورق تمام‌ضدآب PVC برای یونیت زیر سینک، ۲) لبه‌چسبانی صنعتی با نوار ۲ میلی‌متری، و ۳) لولا و ریل استاندارد بلوم (Blum) با ضمانت کتبی یک‌ساله دنج نو.
              </p>
            </div>

            <section id="sec-1" className="scroll-mt-24 flex flex-col gap-gutter-md">
              <h2 className="font-headline text-headline-md text-light-on-surface">مقایسه محبوب‌ترین متریال‌های درب کابینت</h2>
              <div className="overflow-x-auto rounded-xl border border-light-outline-variant">
                <table className="w-full text-right border-collapse">
                  <thead className="bg-light-surface-container-low border-b border-light-outline-variant font-title text-title-md text-light-on-surface">
                    <tr>
                      <th className="p-gutter-md">متریال</th>
                      <th className="p-gutter-md">مقاومت به رطوبت و خط</th>
                      <th className="p-gutter-md">رده قیمتی</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-light-outline-variant font-body text-body-md text-light-on-surface-variant bg-light-surface-container-lowest">
                    <tr>
                      <td className="p-gutter-md font-semibold text-light-on-surface">سوپرمات (نانو / AGT)</td>
                      <td className="p-gutter-md">بسیار بالا • ضدلک و اثر انگشت</td>
                      <td className="p-gutter-md">متوسط رو به بالا</td>
                    </tr>
                    <tr>
                      <td className="p-gutter-md font-semibold text-light-on-surface">هایگلاس ترک</td>
                      <td className="p-gutter-md">مقاوم در برابر رطوبت؛ حساس‌تر به خط عمیق</td>
                      <td className="p-gutter-md">متوسط</td>
                    </tr>
                    <tr>
                      <td className="p-gutter-md font-semibold text-light-on-surface">نئوکلاسیک پلی‌اورتان</td>
                      <td className="p-gutter-md">بسیار مقاوم • بدون درز و قابل ترمیم</td>
                      <td className="p-gutter-md">لوکس</td>
                    </tr>
                    <tr>
                      <td className="p-gutter-md font-semibold text-light-on-surface">روکش چوب طبیعی</td>
                      <td className="p-gutter-md">با پوشش پلی‌اورتان مقاوم در برابر بخار</td>
                      <td className="p-gutter-md">لوکس</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section id="sec-2" className="scroll-mt-24 pt-gutter-lg border-t border-light-outline-variant flex flex-col gap-gutter-md">
              <h2 className="font-headline text-headline-md text-light-on-surface">چرا مغزی بدنه، یونیت ضدآب زیر سینک و یراق بلوم مهم است؟</h2>
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                بیشترین خرابی کابینت در خانه‌ها از زیر سینک ظرفشویی شروع می‌شود؛ جایی که رطوبت شست‌وشو و نشتی احتمالی سیفون به بدنه MDF آسیب می‌زند. به همین دلیل در دنج نو، بدنه با ورق MDF سفید صابونی ۱۶ میل دانسیته بالا و یونیت زیر سینک به‌صورت پیش‌فرض با ورق تمام‌ضدآب PVC ساخته می‌شود. تمام لبه‌ها با نوار PVC دو میلی‌متری در دستگاه ۱۶ ایستگاه آب‌بندی می‌شوند و لولاها، ریل‌ها و پایه‌ها تحت پوشش ضمانت شفاف یک‌ساله قرار می‌گیرند.
              </p>

              <h3 className="font-title text-title-lg text-light-on-surface pt-gutter-xs">مقایسه صفحه روی کابینت (کانترتاپ)</h3>
              <div className="overflow-x-auto rounded-xl border border-light-outline-variant">
                <table className="w-full text-right border-collapse">
                  <thead className="bg-light-surface-container-low border-b border-light-outline-variant font-title text-title-md text-light-on-surface">
                    <tr>
                      <th className="p-gutter-md">نوع صفحه</th>
                      <th className="p-gutter-md">مقاومت به حرارت و خط</th>
                      <th className="p-gutter-md">ویژگی اجرایی</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-light-outline-variant font-body text-body-md text-light-on-surface-variant bg-light-surface-container-lowest">
                    <tr>
                      <td className="p-gutter-md font-semibold text-light-on-surface">صفحه HPL شرکتی</td>
                      <td className="p-gutter-md">متوسط؛ نیازمند آب‌بندی دقیق دور سینک</td>
                      <td className="p-gutter-md">اقتصادی‌ترین گزینه با تنوع طرح بالا</td>
                    </tr>
                    <tr>
                      <td className="p-gutter-md font-semibold text-light-on-surface">سنگ مصنوعی کورین</td>
                      <td className="p-gutter-md">مقاوم به رطوبت؛ قابل پولیش مجدد</td>
                      <td className="p-gutter-md">اجرای کاملاً بی‌درز حتی در سینک یکپارچه</td>
                    </tr>
                    <tr>
                      <td className="p-gutter-md font-semibold text-light-on-surface">کوارتز و اسلب پرسلان</td>
                      <td className="p-gutter-md">بسیار بالا در برابر خط چاقو و حرارت</td>
                      <td className="p-gutter-md">ماندگارترین گزینه برای آشپزخانه‌های پرکار</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section id="faq" className="scroll-mt-24 pt-gutter-lg border-t border-light-outline-variant flex flex-col gap-gutter-md">
              <h2 className="font-headline text-headline-md text-light-on-surface">سوالات متداول</h2>
              <div className="flex flex-col gap-gutter-sm">
                <details className="group bg-light-surface-container-low border border-light-outline-variant rounded-xl overflow-hidden" open>
                  <summary className="flex items-center justify-between gap-gutter-md p-gutter-lg cursor-pointer list-none font-title text-title-md text-light-on-surface hover:text-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary">
                    <span>برای صفحه روی کابینت، کورین بهتر است یا کوارتز یا HPL؟</span>
                    <Icon name="expand_more" className="faq-chevron transition-transform duration-150 shrink-0" />
                  </summary>
                  <div className="px-gutter-lg pb-gutter-lg font-body text-body-md text-light-on-surface-variant border-t border-light-outline-variant pt-gutter-md">
                    صفحه HPL شرکتی اقتصادی و مقاوم است اما در درز سینک نیاز به آب‌بندی دقیق دارد. صفحه سنگ مصنوعی کوارتز بالاترین مقاومت را در برابر خط‌وخش چاقو و حرارت قابلمه دارد و کورین امکان اجرای بدون درز و ترمیم‌پذیری دارد.
                  </div>
                </details>
                <details className="group bg-light-surface-container-low border border-light-outline-variant rounded-xl overflow-hidden">
                  <summary className="flex items-center justify-between gap-gutter-md p-gutter-lg cursor-pointer list-none font-title text-title-md text-light-on-surface hover:text-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary">
                    <span>آیا لازم است بدنه کل کابینت‌ها از PVC ساخته شود؟</span>
                    <Icon name="expand_more" className="faq-chevron transition-transform duration-150 shrink-0" />
                  </summary>
                  <div className="px-gutter-lg pb-gutter-lg font-body text-body-md text-light-on-surface-variant border-t border-light-outline-variant pt-gutter-md">
                    خیر؛ ورق PVC برای مقاومت در برابر آب مستقیم در یونیت زیر سینک ضروری است، اما در سایر بخش‌های بدنه، MDF دانسیته بالا پیچ‌خوری قوی‌تر و استحکام سازه‌ای بهتری برای تحمل وزن ظروف سنگین دارد.
                  </div>
                </details>
                <details className="group bg-light-surface-container-low border border-light-outline-variant rounded-xl overflow-hidden">
                  <summary className="flex items-center justify-between gap-gutter-md p-gutter-lg cursor-pointer list-none font-title text-title-md text-light-on-surface hover:text-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary">
                    <span>چطور اصالت یراق‌آلات بلوم (Blum) را تشخیص دهیم؟</span>
                    <Icon name="expand_more" className="faq-chevron transition-transform duration-150 shrink-0" />
                  </summary>
                  <div className="px-gutter-lg pb-gutter-lg font-body text-body-md text-light-on-surface-variant border-t border-light-outline-variant pt-gutter-md">
                    روی بدنه فلزی لولا و ریل بلوم اصلی، حکاکی دقیق برند و کد فنی اتریش وجود دارد و حرکت آرام‌بند آن در تمام زاویه‌ها کاملاً یکنواخت و بی‌صدا است. در قرارداد دنج نو برند دقیق یراق با ضمانت کتبی ثبت می‌شود.
                  </div>
                </details>
              </div>
            </section>

            <section className="bg-light-primary text-light-on-primary rounded-xl p-gutter-xl flex flex-col gap-gutter-lg">
              <h2 className="font-headline text-headline-md text-light-on-primary">محاسبه دقیق هزینه بر اساس متریال دلخواه شما</h2>
              <div className="flex flex-wrap items-center gap-gutter-sm">
                <SiteLink href="/#contact" className="inline-flex items-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-lg">ورود به برآوردگر هزینه</SiteLink>
                <a href="https://wa.me/989224011362" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-gutter-md py-3 rounded-full bg-light-on-primary/10 border border-light-on-primary/30 text-light-on-primary font-label text-label-lg">مشاوره متریال در واتساپ</a>
              </div>
            </section>
          </article>

          <aside className="lg:col-span-4 lg:sticky lg:top-24 flex flex-col gap-gutter-lg">
            <div className="hidden lg:flex bg-light-surface-container-low border border-light-outline-variant rounded-xl p-gutter-xl flex-col gap-gutter-md">
              <h2 className="font-title text-title-lg text-light-on-surface pb-gutter-sm border-b border-light-outline-variant">در این مطلب</h2>
              <nav aria-label="فهرست مطالب مقاله" className="flex flex-col gap-gutter-xs font-body text-body-md">
                <a href="#sec-1" className="px-gutter-sm py-2 rounded-lg hover:bg-light-surface-container text-light-on-surface hover:text-light-primary">مقایسه متریال‌های درب</a>
                <a href="#sec-2" className="px-gutter-sm py-2 rounded-lg hover:bg-light-surface-container text-light-on-surface hover:text-light-primary">یونیت ضدآب و یراق بلوم</a>
                <a href="#faq" className="px-gutter-sm py-2 rounded-lg hover:bg-light-surface-container text-light-on-surface-variant hover:text-light-primary">سوالات متداول</a>
              </nav>
            </div>
            <div className="bg-light-surface-container-lowest border border-light-outline rounded-xl p-gutter-xl flex flex-col gap-gutter-md">
              <span className="font-label text-label-sm text-light-secondary">پیش‌فاکتور شفاف</span>
              <h3 className="font-title text-title-lg text-light-on-surface">استعلام قیمت به‌روز متریال</h3>
              <a href="tel:+982147006700" className="w-full inline-flex items-center justify-center px-gutter-lg py-3 rounded-full bg-light-secondary text-light-on-secondary font-mono text-mono-md tabular-nums" dir="ltr">021-47006700</a>
            </div>
          </aside>
        </div>
      </section>

      <section className="py-12 md:py-section border-t border-light-outline-variant bg-light-surface-container-low">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
          <h2 className="font-headline text-headline-md text-light-on-surface">ادامه مسیر انتخاب آگاهانه</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
            <SiteLink href="/magazine/membrane-vs-highgloss-cabinet/" className="bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary rounded-xl p-gutter-lg flex flex-col justify-between gap-gutter-md transition-colors">
              <div><span className="font-label text-label-sm text-light-secondary">راهنمای انتخاب</span><h3 className="font-title text-title-lg text-light-on-surface mt-1">کابینت ممبران یا هایگلاس؟</h3></div>
              <span className="font-label text-label-lg text-light-primary">خواندن مقاله ←</span>
            </SiteLink>
            <SiteLink href="/magazine/cabinet-contract-tips/" className="bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary rounded-xl p-gutter-lg flex flex-col justify-between gap-gutter-md transition-colors">
              <div><span className="font-label text-label-sm text-light-secondary">قرارداد و اجرا</span><h3 className="font-title text-title-lg text-light-on-surface mt-1">۷ نکته طلایی قبل از بستن قرارداد کابینت</h3></div>
              <span className="font-label text-label-lg text-light-primary">خواندن مقاله ←</span>
            </SiteLink>
            <SiteLink href="/magazine/modern-iranian-kitchen/" className="bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary rounded-xl p-gutter-lg flex flex-col justify-between gap-gutter-md transition-colors">
              <div><span className="font-label text-label-sm text-light-secondary">سبک زندگی</span><h3 className="font-title text-title-lg text-light-on-surface mt-1">خانه ایرانی، آشپزخانه مدرن</h3></div>
              <span className="font-label text-label-lg text-light-primary">خواندن مقاله ←</span>
            </SiteLink>
          </div>
        </div>
      </section>
    
</div>
  )
}
