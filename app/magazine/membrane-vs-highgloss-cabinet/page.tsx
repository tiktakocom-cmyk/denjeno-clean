import type { Metadata } from 'next'
import Icon from '@/components/icons'
import SiteLink from '@/components/site-link'
import { asset } from '@/lib/asset'
import { CONTACT, SITE_URL } from '@/lib/site'
import { CopyLinkButton } from '@/components/copy-link-button'

export const metadata: Metadata = {
  title: { absolute: 'کابینت ممبران یا هایگلاس؟ کدام برای خانه شما مناسب‌تر است؟ — مجله دنجِ نو' },
  description: 'مقایسه تخصصی کابینت ممبران و هایگلاس بر اساس تجربه کارگاه دنج نو؛ تفاوت دوام در برابر حرارت و بخار، نگهداری روزمره، سبک دکوراسیون و جدول مقایسه کامل.',
  alternates: { canonical: `${SITE_URL}/magazine/membrane-vs-highgloss-cabinet/` },
  openGraph: {
    title: 'کابینت ممبران یا هایگلاس؟ کدام برای خانه شما مناسب‌تر است؟ — مجله دنجِ نو',
    description: 'مقایسه تخصصی کابینت ممبران و هایگلاس بر اساس تجربه کارگاه دنج نو؛ تفاوت دوام در برابر حرارت و بخار، نگهداری روزمره، سبک دکوراسیون و جدول مقایسه کامل.',
    url: `${SITE_URL}/magazine/membrane-vs-highgloss-cabinet/`,
  },
}

export default function ArticleMembraneVsHighgloss() {
  return (
<div id="top" className="flex-1">
      <section className="pt-8 pb-10 md:pt-12 md:pb-12 border-b border-light-outline-variant bg-light-surface">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-lg">
          <nav aria-label="مسیر راهنما" className="flex flex-wrap items-center gap-gutter-xs font-label text-label-sm text-light-on-surface-variant">
            <SiteLink href="/" className="hover:text-light-primary transition-colors">خانه</SiteLink>
            <Icon name="chevron_left" className="text-body-md" />
            <SiteLink href="/magazine/" className="hover:text-light-primary transition-colors">مجله</SiteLink>
            <Icon name="chevron_left" className="text-body-md" />
            <span className="text-light-on-surface font-semibold">کابینت ممبران یا هایگلاس؟</span>
          </nav>

          <div className="flex flex-wrap items-center gap-gutter-sm">
            <span className="inline-flex items-center gap-1.5 px-gutter-md py-1 rounded-full bg-light-secondary-container/20 border border-light-secondary/30 font-label text-label-sm text-light-secondary">
              <Icon name="compare" className="text-body-md" />
              <span>راهنمای انتخاب</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-gutter-md py-1 rounded-full bg-light-surface-container-low border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant">
              <Icon name="schedule" className="text-body-md text-light-primary" />
              <span>۶ دقیقه مطالعه</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-gutter-md py-1 rounded-full bg-light-surface-container-low border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant">
              <Icon name="calendar_today" className="text-body-md text-light-primary" />
              <span>به‌روزرسانی: ۱۸ اسفند ۱۴۰۴</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-gutter-md py-1 rounded-full bg-light-surface-container-low border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant">
              <Icon name="location_on" className="text-body-md text-light-primary" />
              <span>تهران و کرج</span>
            </span>
          </div>

          <div className="flex flex-col gap-gutter-md max-w-4xl">
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
              کابینت ممبران یا هایگلاس؟ کدام برای خانه شما مناسب‌تر است؟
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-3xl">
              یکی از پرتکرارترین دوراهی‌های صاحبان خانه هنگام سفارش کابینت، انتخاب میان ظرافت کلاسیک ممبران و درخشش مدرن هایگلاس است. این مقایسه بر اساس تجربه واقعی اجرا و نگهداری در پروژه‌های تهران و کرج نوشته شده است.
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
                <a href="https://wa.me/?text=کابینت%20ممبران%20یا%20هایگلاس%20—%20مجله%20دنج%20نو" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-gutter-md py-1.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary font-label text-label-sm text-light-on-surface transition-colors">
                  <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#25D366"></circle><path fill="#ffffff" d="M16.95 14.37c-.27-.14-1.6-.79-1.85-.88-.25-.09-.43-.14-.61.14-.18.27-.7.88-.86 1.06-.16.18-.32.2-.59.07-.27-.14-1.14-.42-2.18-1.35-.81-.72-1.35-1.61-1.51-1.88-.16-.27-.02-.42.12-.55.12-.12.27-.32.41-.48.14-.16.18-.27.27-.45.09-.18.05-.34-.02-.48-.07-.14-.61-1.47-.84-2.01-.22-.53-.45-.46-.61-.47h-.52c-.18 0-.48.07-.73.34-.25.27-.95.93-.95 2.27s.98 2.63 1.11 2.81c.14.18 1.92 2.93 4.65 4.11.65.28 1.16.45 1.55.57.65.21 1.24.18 1.71.11.52-.08 1.6-.65 1.82-1.29.23-.63.23-1.18.16-1.29-.07-.11-.25-.18-.52-.32z"></path></svg>
                  <span>واتساپ</span>
                </a>
                <a href="https://t.me/share/url?url=https://www.denjeno.com/magazine/membrane-vs-highgloss-cabinet/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-gutter-md py-1.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary font-label text-label-sm text-light-on-surface transition-colors">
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
              <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="نمونه کابینت نئوکلاسیک و ممبران اجراشده در پروژه یوسف‌آباد" className="w-full h-[320px] sm:h-[420px] md:h-[480px] object-cover" />
            </div>
            <figcaption className="mt-gutter-xs font-label text-label-sm text-light-on-surface-variant">
              اجرای قاب‌سازی دقیق و رنگ‌پذیری یکدست در پروژه مسکونی یوسف‌آباد (کارگاه دنج نو)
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
                  <h2 className="font-title text-title-lg text-light-on-surface">کدام را انتخاب کنیم؟</h2>
                </div>
              </div>
              <p className="font-body text-body-lg text-light-on-surface text-pretty">
                اگر سبک نئوکلاسیک، قاب‌سازی روی درب و حس گرم خانه برایتان اولویت دارد و بودجه‌تان به پلی‌اورتان نمی‌رسد، <strong>ممبران با روکش کره‌ای و چسب آلمانی</strong> انتخاب خوبی است. اما اگر آشپزخانه کم‌نور و کوچک دارید، سبک مدرن می‌پسندید و تمیزکاری سریع برایتان مهم است، <strong>هایگلاس ترک یا سوپرمات</strong> انتخاب کم‌ریسک‌تری است.
              </p>
            </div>

            
            <section id="sec-compare" className="scroll-mt-24 flex flex-col gap-gutter-md">
              <h2 className="font-headline text-headline-md text-light-on-surface">جدول مقایسه فنی ممبران و هایگلاس</h2>
              <div className="overflow-x-auto rounded-xl border border-light-outline-variant">
                <table className="w-full text-right border-collapse">
                  <thead className="bg-light-surface-container-low border-b border-light-outline-variant font-title text-title-md text-light-on-surface">
                    <tr>
                      <th className="p-gutter-md">معیار بررسی</th>
                      <th className="p-gutter-md">کابینت ممبران (وکیوم)</th>
                      <th className="p-gutter-md">کابینت هایگلاس</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-light-outline-variant font-body text-body-md text-light-on-surface-variant bg-light-surface-container-lowest">
                    <tr>
                      <td className="p-gutter-md font-semibold text-light-on-surface">سبک طراحی</td>
                      <td className="p-gutter-md">نئوکلاسیک و کلاسیک با ابزار CNC</td>
                      <td className="p-gutter-md">مدرن و مینیمال با سطح صاف</td>
                    </tr>
                    <tr>
                      <td className="p-gutter-md font-semibold text-light-on-surface">حساسیت به حرارت</td>
                      <td className="p-gutter-md">نیازمند فاصله ایمن از فر و گاز</td>
                      <td className="p-gutter-md">مقاومت بهتر در برابر حرارت محیطی</td>
                    </tr>
                    <tr>
                      <td className="p-gutter-md font-semibold text-light-on-surface">نظافت و اثر انگشت</td>
                      <td className="p-gutter-md">گردگیری شیارهای ابزار لازم است</td>
                      <td className="p-gutter-md">پاک‌شدن سریع با دستمال؛ نمایش لک در رنگ تیره</td>
                    </tr>
                    <tr>
                      <td className="p-gutter-md font-semibold text-light-on-surface">ترمیم در صورت آسیب</td>
                      <td className="p-gutter-md">سخت‌تر (وابسته به سری روکش)</td>
                      <td className="p-gutter-md">تعویض آسان یک لنگه درب</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            
            <section id="sec-1" className="scroll-mt-24 pt-gutter-lg border-t border-light-outline-variant flex flex-col gap-gutter-md">
              <h2 className="font-headline text-headline-md text-light-on-surface">۱. راز دوام ممبران و تست تشخیص کیفیت در بازار</h2>
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                بسیاری از خانواده‌ها از بلند شدن روکش ممبران بعد از دو سال نگران هستند. این مشکل تقریباً همیشه به‌خاطر چسب ارزان، پرس غیراستاندارد یا نصب نکردن ورق محافظ حرارتی کنار اجاق گاز و فر است. در کارگاه کَن، تمام درب‌های ممبران با مغزی MDF خام دانسیته بالا، روکش PVC ضخیم کره‌ای (۰.۳۵ تا ۰.۴ میلی‌متر) و چسب آلمانی وکیوم می‌شوند و یونیت زیر سینک هم با بدنه تمام‌ضدآب PVC ساخته می‌شود تا بخار و رطوبت آسیبی به کار نزند.
              </p>
              <div className="bg-light-surface-container-low border-r-4 border-light-secondary rounded-lg p-gutter-lg flex flex-col gap-gutter-xs">
                <span className="font-title text-title-md text-light-on-surface">چطور ممبران باکیفیت را در بازدید نمونه تشخیص دهیم؟</span>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  لبه پشتی درب و شیارهای ابزار CNC را لمس کنید: در کار درجه‌یک، روکش در گوشه‌های ابزار هیچ حباب، موج یا سفیدک‌زدگی ندارد، پشت درب ملامینه سفید یکدست است و کنار باکس فر و گاز حتماً فاصله ایمن یا محافظ حرارتی پیش‌بینی می‌شود.
                </p>
              </div>
            </section>

            
            <section id="sec-2" className="scroll-mt-24 pt-gutter-lg border-t border-light-outline-variant flex flex-col gap-gutter-md">
              <h2 className="font-headline text-headline-md text-light-on-surface">۲. هایگلاس ترک یا ایرانی؛ چه زمانی بهترین انتخاب است؟</h2>
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                هایگلاس به‌دلیل سطح شیشه‌ای و براق خود، نور را در آشپزخانه پخش می‌کند. اگر آشپزخانه آپارتمان شما کوچک یا کم‌نور است، هایگلاس سفید یا کرم روشن فضا را بزرگ‌تر نشان می‌دهد. تفاوت مهم ورق‌های هایگلاس ترک (مثل AGT) با نمونه‌های متفرقه، لایه ضدخش اکریلیک و ثبات رنگ در برابر نور آفتاب است تا سفید براق پس از چند سال زرد نشود. همچنین برش بدون لب‌پریدگی و لبه‌چسبانی با دستگاه صنعتی ۱۶ ایستگاه درز میان روکش و نوار PVC را به حداقل می‌رساند.
              </p>
            </section>

            
            <section id="sec-3" className="scroll-mt-24 pt-gutter-lg border-t border-light-outline-variant flex flex-col gap-gutter-md">
              <h2 className="font-headline text-headline-md text-light-on-surface">۳. گزینه سوم: نئوکلاسیک پلی‌اورتان یا مدرن سوپرمات</h2>
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                اگر عاشق سبک نئوکلاسیک هستید اما دوام رنگ یکپارچه برایتان مهم‌تر است، رنگ پلی‌اورتان (ضدآب و قابل ترمیم) جایگزین حرفه‌ای ممبران است. همچنین اگر درخشش هایگلاس را دوست ندارید و نگران خط‌وخش یا اثر انگشت هستید، ورق‌های مدرن سوپرمات ضدلک (نانو) بهترین جایگزین مدرن برای هایگلاس محسوب می‌شوند. برای نظافت هر دو متریال هم از دستمال میکروفایبر مرطوب بدون وایتکس یا اسکاچ زبر استفاده کنید.
              </p>
            </section>

            
            <section id="faq" className="scroll-mt-24 pt-gutter-lg border-t border-light-outline-variant flex flex-col gap-gutter-md">
              <h2 className="font-headline text-headline-md text-light-on-surface">سوالات متداول</h2>
              <div className="flex flex-col gap-gutter-sm">
                <details className="group bg-light-surface-container-low border border-light-outline-variant rounded-xl overflow-hidden" open>
                  <summary className="flex items-center justify-between gap-gutter-md p-gutter-lg cursor-pointer list-none font-title text-title-md text-light-on-surface hover:text-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary">
                    <span>اختلاف قیمت ممبران و هایگلاس چقدر است؟</span>
                    <Icon name="expand_more" className="faq-chevron transition-transform duration-150 shrink-0" />
                  </summary>
                  <div className="px-gutter-lg pb-gutter-lg font-body text-body-md text-light-on-surface-variant border-t border-light-outline-variant pt-gutter-md">
                    بسته به برند ورق، نوع تاج، پاخور، ستون منبت‌دار در ممبران و یراق‌آلات انتخابی، معمولاً ممبران باکیفیت و هایگلاس ترک در بازه قیمتی نزدیکی قرار دارند و هزینه نهایی را می‌توانید با برآوردگر آنلاین دنج نو بررسی کنید.
                  </div>
                </details>
                <details className="group bg-light-surface-container-low border border-light-outline-variant rounded-xl overflow-hidden">
                  <summary className="flex items-center justify-between gap-gutter-md p-gutter-lg cursor-pointer list-none font-title text-title-md text-light-on-surface hover:text-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary">
                    <span>اگر روکش یک درب ممبران آسیب ببیند یا باد کند قابل تعمیر است؟</span>
                    <Icon name="expand_more" className="faq-chevron transition-transform duration-150 shrink-0" />
                  </summary>
                  <div className="px-gutter-lg pb-gutter-lg font-body text-body-md text-light-on-surface-variant border-t border-light-outline-variant pt-gutter-md">
                    در موارد جزئی چسباندن مجدد با حرارت کنترل‌شده انجام می‌شود؛ اما اگر آسیب گسترده باشد باید همان لنگه درب با همان کد روکش مجدداً وکیوم شود. به همین دلیل نگهداری کد روکش در پرونده پروژه اهمیت دارد.
                  </div>
                </details>
                <details className="group bg-light-surface-container-low border border-light-outline-variant rounded-xl overflow-hidden">
                  <summary className="flex items-center justify-between gap-gutter-md p-gutter-lg cursor-pointer list-none font-title text-title-md text-light-on-surface hover:text-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary">
                    <span>آیا کابینت هایگلاس سفید بعد از چند سال زرد می‌شود؟</span>
                    <Icon name="expand_more" className="faq-chevron transition-transform duration-150 shrink-0" />
                  </summary>
                  <div className="px-gutter-lg pb-gutter-lg font-body text-body-md text-light-on-surface-variant border-t border-light-outline-variant pt-gutter-md">
                    در ورق‌های هایگلاس ترک اصلی که روکش مقاوم در برابر اشعه UV دارند، تغییر رنگ بسیار ناچیز است؛ زرد شدن معمولاً در ورق‌های متفرقه بدون لایه محافظ UV یا در معرض آفتاب مستقیم پنجره بدون پرده رخ می‌دهد.
                  </div>
                </details>
              </div>
            </section>

            
            <section className="bg-light-primary text-light-on-primary rounded-xl p-gutter-xl flex flex-col gap-gutter-lg">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-light-on-primary-container">انتخاب مطمئن با سمپل واقعی</span>
                <h2 className="font-headline text-headline-md text-light-on-primary">هنوز بین ممبران و هایگلاس مردد هستید؟</h2>
              </div>
              <div className="flex flex-wrap items-center gap-gutter-sm">
                <a href="https://wa.me/989224011362" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-light-secondary-container text-light-on-secondary-container hover:opacity-95 font-label text-label-lg transition-opacity">
                  <Icon name="chat" className="text-title-md" />
                  <span>ارسال عکس آشپزخانه در واتساپ</span>
                </a>
                <SiteLink href="/#contact" className="inline-flex items-center gap-1.5 px-gutter-md py-3 rounded-full bg-light-on-primary/10 border border-light-on-primary/30 text-light-on-primary font-label text-label-lg">مقایسه قیمت در برآوردگر</SiteLink>
              </div>
            </section>
          </article>

          <aside className="lg:col-span-4 lg:sticky lg:top-24 flex flex-col gap-gutter-lg">
            <div className="hidden lg:flex bg-light-surface-container-low border border-light-outline-variant rounded-xl p-gutter-xl flex-col gap-gutter-md">
              <h2 className="font-title text-title-lg text-light-on-surface pb-gutter-sm border-b border-light-outline-variant">در این مطلب</h2>
              <nav aria-label="فهرست مطالب مقاله" className="flex flex-col gap-gutter-xs font-body text-body-md">
                <a href="#sec-compare" className="px-gutter-sm py-2 rounded-lg hover:bg-light-surface-container text-light-on-surface hover:text-light-primary">جدول مقایسه فنی</a>
                <a href="#sec-1" className="px-gutter-sm py-2 rounded-lg hover:bg-light-surface-container text-light-on-surface hover:text-light-primary">۱. راز دوام ممبران</a>
                <a href="#sec-2" className="px-gutter-sm py-2 rounded-lg hover:bg-light-surface-container text-light-on-surface hover:text-light-primary">۲. زمان انتخاب هایگلاس</a>
                <a href="#sec-3" className="px-gutter-sm py-2 rounded-lg hover:bg-light-surface-container text-light-on-surface hover:text-light-primary">۳. جایگزین پلی‌اورتان و سوپرمات</a>
                <a href="#faq" className="px-gutter-sm py-2 rounded-lg hover:bg-light-surface-container text-light-on-surface-variant hover:text-light-primary">سوالات متداول</a>
              </nav>
            </div>
            <div className="bg-light-surface-container-lowest border border-light-outline rounded-xl p-gutter-xl flex flex-col gap-gutter-md">
              <span className="font-label text-label-sm text-light-secondary">مشاوره و بازدید</span>
              <h3 className="font-title text-title-lg text-light-on-surface">نمونه ورق‌ها را از نزدیک ببینید</h3>
              <a href="https://wa.me/989224011362" target="_blank" rel="noopener noreferrer" className="w-full inline-flex items-center justify-center px-gutter-lg py-3 rounded-full bg-light-secondary text-light-on-secondary font-label text-label-lg">هماهنگی بازدید کارشناس</a>
            </div>
          </aside>
        </div>
      </section>

      <section className="py-12 md:py-section border-t border-light-outline-variant bg-light-surface-container-low">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
          <h2 className="font-headline text-headline-md text-light-on-surface">ادامه مسیر انتخاب آگاهانه</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
            <SiteLink href="/magazine/cabinet-materials-guide/" className="bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary rounded-xl p-gutter-lg flex flex-col justify-between gap-gutter-md transition-colors">
              <div><span className="font-label text-label-sm text-light-secondary">متریال و قیمت</span><h3 className="font-title text-title-lg text-light-on-surface mt-1">راهنمای انتخاب متریال کابینت؛ زیبایی که ماندگار بماند</h3></div>
              <span className="font-label text-label-lg text-light-primary">خواندن مقاله ←</span>
            </SiteLink>
            <SiteLink href="/magazine/small-kitchen-design/" className="bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary rounded-xl p-gutter-lg flex flex-col justify-between gap-gutter-md transition-colors">
              <div><span className="font-label text-label-sm text-light-secondary">طراحی آشپزخانه</span><h3 className="font-title text-title-lg text-light-on-surface mt-1">چطور آشپزخانه کوچک را بزرگ‌تر و دلبازتر نشان دهیم؟</h3></div>
              <span className="font-label text-label-lg text-light-primary">خواندن مقاله ←</span>
            </SiteLink>
            <SiteLink href="/magazine/cabinet-contract-tips/" className="bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary rounded-xl p-gutter-lg flex flex-col justify-between gap-gutter-md transition-colors">
              <div><span className="font-label text-label-sm text-light-secondary">قرارداد و اجرا</span><h3 className="font-title text-title-lg text-light-on-surface mt-1">۷ نکته طلایی قبل از بستن قرارداد کابینت</h3></div>
              <span className="font-label text-label-lg text-light-primary">خواندن مقاله ←</span>
            </SiteLink>
          </div>
        </div>
      </section>
    
</div>
  )
}
