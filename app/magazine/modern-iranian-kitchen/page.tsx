import type { Metadata } from 'next'
import Icon from '@/components/icons'
import SiteLink from '@/components/site-link'
import { asset } from '@/lib/asset'
import { CONTACT, SITE_URL } from '@/lib/site'
import { CopyLinkButton } from '@/components/copy-link-button'

export const metadata: Metadata = {
  title: { absolute: 'خانه ایرانی، آشپزخانه مدرن؛ چطور گرما و مدرنیته را کنار هم بچینیم؟ — مجله دنجِ نو' },
  description: 'راهنمای تخصصی طراحی آشپزخانه مدرن هماهنگ با فرهنگ خانه ایرانی و پخت‌وپز روزمره؛ انتخاب متریال مقاوم، نورپردازی لایه‌ای، ابعاد استاندارد و جزئیات صمیمی از کارگاه دنج نو.',
  alternates: { canonical: `${SITE_URL}/magazine/modern-iranian-kitchen/` },
  openGraph: {
    title: 'خانه ایرانی، آشپزخانه مدرن؛ چطور گرما و مدرنیته را کنار هم بچینیم؟ — مجله دنجِ نو',
    description: 'راهنمای تخصصی طراحی آشپزخانه مدرن هماهنگ با فرهنگ خانه ایرانی و پخت‌وپز روزمره؛ انتخاب متریال مقاوم، نورپردازی لایه‌ای، ابعاد استاندارد و جزئیات صمیمی از کارگاه دنج نو.',
    url: `${SITE_URL}/magazine/modern-iranian-kitchen/`,
  },
}

export default function ArticleModernIranianKitchen() {
  return (
<div id="top" className="flex-1">
      
      <section className="pt-8 pb-10 md:pt-12 md:pb-12 border-b border-light-outline-variant bg-light-surface">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-lg">

          
          <nav aria-label="مسیر راهنما" className="flex flex-wrap items-center gap-gutter-xs font-label text-label-sm text-light-on-surface-variant">
            <SiteLink href="/" className="hover:text-light-primary transition-colors">خانه</SiteLink>
            <Icon name="chevron_left" className="text-body-md" />
            <SiteLink href="/magazine/" className="hover:text-light-primary transition-colors">مجله</SiteLink>
            <Icon name="chevron_left" className="text-body-md" />
            <span className="text-light-on-surface font-semibold">خانه ایرانی، آشپزخانه مدرن</span>
          </nav>

          
          <div className="flex flex-wrap items-center gap-gutter-sm">
            <span className="inline-flex items-center gap-1.5 px-gutter-md py-1 rounded-full bg-light-secondary-container/20 border border-light-secondary/30 font-label text-label-sm text-light-secondary">
              <Icon name="architecture" className="text-body-md" />
              <span>طراحی و سبک زندگی</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-gutter-md py-1 rounded-full bg-light-surface-container-low border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant">
              <Icon name="schedule" className="text-body-md text-light-primary" />
              <span>۸ دقیقه مطالعه</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-gutter-md py-1 rounded-full bg-light-surface-container-low border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant">
              <Icon name="calendar_today" className="text-body-md text-light-primary" />
              <span>به‌روزرسانی: ۲۵ اسفند ۱۴۰۴</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-gutter-md py-1 rounded-full bg-light-surface-container-low border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant">
              <Icon name="location_on" className="text-body-md text-light-primary" />
              <span>تهران و کرج</span>
            </span>
          </div>

          
          <div className="flex flex-col gap-gutter-md max-w-4xl">
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
              خانه ایرانی، آشپزخانه مدرن؛ چطور گرما و مدرنیته را کنار هم بچینیم؟
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-3xl">
              آشپزخانه مدرن قرار نیست شبیه کاتالوگ‌های سرد و بی‌روح باشد؛ با انتخاب هوشمندانه بافت چوب، نورپردازی لایه‌ای و چیدمان مهمان‌پذیر، می‌توانیم نظم مینیمال امروز را در کنار صمیمیت خانه ایرانی زنده نگه داریم.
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
                <a href="https://wa.me/?text=خانه%20ایرانی،%20آشپزخانه%20مدرن%20—%20مجله%20دنج%20نو" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-gutter-md py-1.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary font-label text-label-sm text-light-on-surface transition-colors">
                  <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#25D366"></circle><path fill="#ffffff" d="M16.95 14.37c-.27-.14-1.6-.79-1.85-.88-.25-.09-.43-.14-.61.14-.18.27-.7.88-.86 1.06-.16.18-.32.2-.59.07-.27-.14-1.14-.42-2.18-1.35-.81-.72-1.35-1.61-1.51-1.88-.16-.27-.02-.42.12-.55.12-.12.27-.32.41-.48.14-.16.18-.27.27-.45.09-.18.05-.34-.02-.48-.07-.14-.61-1.47-.84-2.01-.22-.53-.45-.46-.61-.47h-.52c-.18 0-.48.07-.73.34-.25.27-.95.93-.95 2.27s.98 2.63 1.11 2.81c.14.18 1.92 2.93 4.65 4.11.65.28 1.16.45 1.55.57.65.21 1.24.18 1.71.11.52-.08 1.6-.65 1.82-1.29.23-.63.23-1.18.16-1.29-.07-.11-.25-.18-.52-.32z"></path></svg>
                  <span>واتساپ</span>
                </a>
                <a href="https://t.me/share/url?url=https://www.denjeno.com/magazine/modern-iranian-kitchen/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-gutter-md py-1.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary font-label text-label-sm text-light-on-surface transition-colors">
                  <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#229ED9"></circle><path fill="#ffffff" d="M17.2 7.6 15.1 17.5c-.16.7-.57.87-1.16.54l-3.2-2.36-1.54 1.48c-.17.17-.31.31-.64.31l.23-3.26 5.93-5.36c.26-.23-.06-.36-.4-.13L6.99 13.3l-3.16-.99c-.69-.21-.7-.69.14-1.02l12.35-4.76c.57-.21 1.07.14.88 1.07z"></path></svg>
                  <span>تلگرام</span>
                </a>
                <CopyLinkButton />
              </div>

              <div className="inline-flex items-center gap-gutter-sm px-gutter-md py-1.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant">
                <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                  <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.8z"></path>
                  <path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-3l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.1 0-5.8-2.1-6.7-5H1.3v3.1C3.3 21.3 7.3 24 12 24z"></path>
                  <path fill="#FBBC05" d="M5.3 14.2c-.2-.7-.4-1.4-.4-2.2s.1-1.5.4-2.2V6.7H1.3C.5 8.3 0 10.1 0 12s.5 3.7 1.3 5.3l4-3.1z"></path>
                  <path fill="#EA4335" d="M12 4.8c1.8 0 3.4.6 4.6 1.8l3.4-3.4C18 1.2 15.2 0 12 0 7.3 0 3.3 2.7 1.3 6.7l4 3.1c.9-2.9 3.6-5 6.7-5z"></path>
                </svg>
                <span className="font-label text-label-sm text-light-on-surface">منبع برگزیده در گوگل</span>
                <span className="px-2 py-0.5 rounded-full bg-light-surface-container-low font-mono text-label-sm text-light-primary" dir="ltr">Google Discover</span>
              </div>
            </div>
          </div>

          
          <figure className="mt-gutter-sm">
            <div className="overflow-hidden rounded-xl border border-light-outline-variant bg-light-surface-container-low">
              <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="آشپزخانه مدرن ایرانی با ترکیب کابینت مات و بافت چوب طبیعی اجراشده توسط دنج نو" className="w-full h-[320px] sm:h-[420px] md:h-[500px] object-cover" />
            </div>
            <figcaption className="mt-gutter-sm flex items-center justify-between gap-gutter-md font-label text-label-sm text-light-on-surface-variant">
              <span>نمونه اجرای واقعی دنج نو؛ هم‌نشینی خطوط مدرن، صفحات روشن و گرمای چوب در فضای نشیمن</span>
              <span>عکاسی از پروژه اجراشده</span>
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
                  <h2 className="font-title text-title-lg text-light-on-surface">
                    چطور آشپزخانه مدرن با فرهنگ خانه ایرانی هماهنگ می‌شود؟
                  </h2>
                </div>
              </div>

              <p className="font-body text-body-lg text-light-on-surface text-pretty">
                راز هماهنگی آشپزخانه مدرن با زندگی روزمره خانواده‌ها در یک تعادل دقیق است: حفظ سادگی خطوط و دستگیره‌های مخفی در کنار متریال‌هایی با بافت گرم (مثل روکش چوب طبیعی و رنگ‌های خنثی گرم)، نورپردازی ۳۰۰۰ کلوین و پیش‌بینی نیازهای واقعی پخت‌وپز ایرانی مثل هود پرقدرت، جای مشخص سماور و فضای رفت‌وآمد راحت هنگام مهمانی.
              </p>

              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm pt-gutter-xs">
                <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-md flex flex-col gap-1">
                  <span className="font-label text-label-sm text-light-on-surface-variant">ترکیب متریال</span>
                  <span className="font-title text-title-md text-light-primary">سوپرمات + چوب طبیعی</span>
                </div>
                <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-md flex flex-col gap-1">
                  <span className="font-label text-label-sm text-light-on-surface-variant">مقاومت و یراق</span>
                  <span className="font-title text-title-md text-light-primary">بلوم + یونیت ضدآب سینک</span>
                </div>
                <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-md flex flex-col gap-1">
                  <span className="font-label text-label-sm text-light-on-surface-variant">دمای نور پیشنهادی</span>
                  <span className="font-title text-title-md text-light-primary">خطی ۳۰۰۰ کلوین (گرم)</span>
                </div>
              </div>
            </div>

            
            <div id="toc-mobile" className="lg:hidden bg-light-surface-container-low border border-light-outline-variant rounded-xl p-gutter-lg flex flex-col gap-gutter-sm">
              <span className="font-title text-title-md text-light-on-surface">در این مطلب می‌خوانید:</span>
              <ul className="flex flex-col gap-gutter-xs font-body text-body-md text-light-primary">
                <li><a href="#sec-1" className="hover:underline">۱. مدرن اما سرد نه؛ انتخاب متریال مقاوم</a></li>
                <li><a href="#sec-2" className="hover:underline">۲. نورپردازی لایه‌ای و پالت رنگی متعادل</a></li>
                <li><a href="#sec-3" className="hover:underline">۳. چیدمان مهمان‌پذیر با ابعاد استاندارد</a></li>
                <li><a href="#sec-4" className="hover:underline">۴. پاسخ به پخت‌وپز ایرانی؛ هود، مطبخ و سماور</a></li>
                <li><a href="#sec-5" className="hover:underline">۵. جزئیات ایرانی در زبان امروز</a></li>
                <li><a href="#summary" className="hover:underline">جمع‌بندی و چک‌لیست قبل از تصمیم</a></li>
                <li><a href="#faq" className="hover:underline">سوالات متداول</a></li>
              </ul>
            </div>

            
            <section id="sec-1" className="scroll-mt-24 flex flex-col gap-gutter-md">
              <div className="flex items-center gap-gutter-sm">
                <span className="w-9 h-9 rounded-full bg-light-primary text-light-on-primary font-mono text-mono-md inline-flex items-center justify-center shrink-0">۱</span>
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  مدرن اما سرد نه؛ انتخاب متریال مقاوم
                </h2>
              </div>

              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                بسیاری از صاحبان خانه نگران‌اند که اجرای کابینت مدرن با درب‌های صاف و بدون ابزار، آشپزخانه را شبیه یک محیط اداری یا آزمایشگاهی سرد کند. این اتفاق معمولاً زمانی می‌افتد که کل فضا با یک رنگ سفید براق یا طوسی یخی پوشانده شود. برای جلوگیری از این حس، به جای حذف مدرنیته، باید بافت را به آن اضافه کنید.
              </p>

              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                در کارگاه دنج نو، بهترین نتیجه را از ترکیب رنگ‌های گرم مات (مانند کرم استخوانی، خاکی روشن یا سبز مریم‌گلی سوپرمات) با یک المان چوب طبیعی مثل روکش بلوط یا گردو گرفته‌ایم. این تضاد ملایم باعث می‌شود خطوط ساده و مدرن حفظ شوند، اما فضا بلافاصله حس گرما و خانه بودن بگیرد.
              </p>

              <div className="bg-light-surface-container-low border-r-4 border-light-secondary rounded-lg p-gutter-lg flex flex-col gap-gutter-xs">
                <span className="font-title text-title-md text-light-on-surface">استاندارد فنی دنج نو برای دوام طولانی:</span>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  در تمام پروژه‌ها، یونیت زیر سینک با ورق تمام‌ضدآب PVC اجرا می‌شود تا رطوبت و شست‌وشوی مداوم به بدنه آسیب نزند. همچنین استفاده از یراق‌آلات استاندارد بلوم (Blum) برای لولاها و ریل‌های کشو باعث می‌شود درب‌های مدرن پس از سال‌ها باز و بسته شدن، تراز و بی‌صدا باقی بمانند.
                </p>
              </div>

              <figure className="mt-gutter-xs">
                <div className="overflow-hidden rounded-xl border border-light-outline-variant bg-light-surface-container-low">
                  <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="ترکیب رنگ‌های گرم و متریال مقاوم در آشپزخانه اجراشده" className="w-full h-72 sm:h-80 object-cover" />
                </div>
                <figcaption className="mt-gutter-xs font-label text-label-sm text-light-on-surface-variant">
                  هم‌نشینی سطوح مات با صفحه مقاوم و جزئیات گرم در پروژه‌های مسکونی تهران
                </figcaption>
              </figure>
            </section>

            
            <section id="sec-2" className="scroll-mt-24 pt-gutter-lg border-t border-light-outline-variant flex flex-col gap-gutter-md">
              <div className="flex items-center gap-gutter-sm">
                <span className="w-9 h-9 rounded-full bg-light-primary text-light-on-primary font-mono text-mono-md inline-flex items-center justify-center shrink-0">۲</span>
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  نورپردازی لایه‌ای و پالت رنگی متعادل
                </h2>
              </div>

              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                نیمی از گرمای بصری آشپزخانه نه از رنگ چوب، بلکه از دمای نور می‌آید. استفاده از نورهای مهتابی تند (۶۰۰۰ کلوین) حتی زیباترین کابینت چوبی را بی‌روح نشان می‌دهد. راه‌حل حرفه‌ای، طراحی نورپردازی در سه لایه مجزا است:
              </p>

              <ul className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
                <li className="bg-light-surface-container-low border border-light-outline-variant rounded-xl p-gutter-lg flex flex-col gap-gutter-xs">
                  <Icon name="wb_incandescent" className="text-light-secondary text-headline-md" />
                  <h3 className="font-title text-title-md text-light-on-surface">۱. نور خطی زیرکابینتی</h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    پروفیل آلومینیومی مخفی زیر کابینت دیواری با نور آفتابی ملایم (۳۰۰۰ کلوین) برای روشنایی دقیق روی صفحه کار و ایجاد عمق در شب.
                  </p>
                </li>
                <li className="bg-light-surface-container-low border border-light-outline-variant rounded-xl p-gutter-lg flex flex-col gap-gutter-xs">
                  <Icon name="light_mode" className="text-light-secondary text-headline-md" />
                  <h3 className="font-title text-title-md text-light-on-surface">۲. نور عمومی متعادل</h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    چراغ‌های سقفی توکار با پخش نور یکنواخت (طبیعی ۴۰۰۰ کلوین) برای دید کامل هنگام آشپزی و نظافت.
                  </p>
                </li>
                <li className="bg-light-surface-container-low border border-light-outline-variant rounded-xl p-gutter-lg flex flex-col gap-gutter-xs">
                  <Icon name="palette" className="text-light-secondary text-headline-md" />
                  <h3 className="font-title text-title-md text-light-on-surface">۳. پالت کرم، سبز و چوب</h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    ترکیب رنگ‌های خاکی و کرم با رگه‌های چوب و سبز ملایم، آرامش طبیعت را به فضای مدرن می‌آورد و خستگی چشم را کم می‌کند.
                  </p>
                </li>
              </ul>

              <div className="bg-light-surface-container-low border border-light-outline-variant rounded-xl p-gutter-lg flex flex-col gap-gutter-sm">
                <span className="font-title text-title-md text-light-on-surface">فرمول رنگ ۶۰-۳۰-۱۰ برای آشپزخانه ایرانی مدرن</span>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  در طراحی‌های حرفه‌ای، ۶۰٪ سطح به رنگ غالب (مثلاً کرم یا سفید گرم سوپرمات)، ۳۰٪ به رنگ مکمل گرم (جزیره یا باکس‌های روکش چوب بلوط) و ۱۰٪ باقی‌مانده به جزئیات شاخص مثل شیرآلات، دستگیره خطی شامپاینی یا نور خطی اختصاص می‌یابد تا فضا هم‌زمان دلباز و صمیمی بماند.
                </p>
              </div>
            </section>

            
            <section id="sec-3" className="scroll-mt-24 pt-gutter-lg border-t border-light-outline-variant flex flex-col gap-gutter-md">
              <div className="flex items-center gap-gutter-sm">
                <span className="w-9 h-9 rounded-full bg-light-primary text-light-on-primary font-mono text-mono-md inline-flex items-center justify-center shrink-0">۳</span>
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  چیدمان مهمان‌پذیر با ابعاد استاندارد
                </h2>
              </div>

              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                در فرهنگ خانه‌های ایرانی، آشپزخانه فقط محل پخت‌وپز نیست؛ بخشی از گفت‌وگوهای خانوادگی و پذیرایی صمیمی کنار جزیره یا اپن شکل می‌گیرد. وقتی خانواده‌ها میزبان مهمان هستند، معمولاً دو یا سه نفر هم‌زمان در آشپزخانه رفت‌وآمد دارند. اگر فاصله بین جزیره و ردیف اصلی کابینت کمتر از ۱۱۰ سانتی‌متر باشد، باز کردن درب ماشین ظرفشویی یا فر، مسیر حرکت را می‌بندد.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <div className="bg-light-surface-container-low border border-light-outline-variant rounded-xl p-gutter-lg flex flex-col gap-gutter-xs">
                  <span className="font-mono text-mono-md text-light-primary font-semibold">۱۱۰ تا ۱۲۰ سانتی‌متر</span>
                  <span className="font-title text-title-md text-light-on-surface">عرض استاندارد راهرو و فضای رفت‌وآمد</span>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    اجازه می‌دهد دو نفر به‌راحتی کنار هم کار کنند و درب یخچال یا ظرفشویی بدون برخورد با جزیره باز شود.
                  </p>
                </div>
                <div className="bg-light-surface-container-low border border-light-outline-variant rounded-xl p-gutter-lg flex flex-col gap-gutter-xs">
                  <span className="font-mono text-mono-md text-light-primary font-semibold">۹۰ سانتی‌متر عمق جزیره</span>
                  <span className="font-title text-title-md text-light-on-surface">نشیمن راحت با پیش‌آمدگی ۳۰ سانتی‌متری</span>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    فضای کافی برای چیدن صندلی‌های اپن، سرو عصرانه و گفت‌وگو با مهمان‌ها بدون تداخل با فضای شست‌وشو.
                  </p>
                </div>
              </div>

              <figure className="mt-gutter-xs">
                <div className="overflow-hidden rounded-xl border border-light-outline-variant bg-light-surface-container-low">
                  <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="چیدمان آشپزخانه روشن با جزیره مهمان‌پذیر و فضای رفت‌وآمد استاندارد" className="w-full h-72 sm:h-80 object-cover" />
                </div>
                <figcaption className="mt-gutter-xs font-label text-label-sm text-light-on-surface-variant">
                  طراحی جزیره کاربردی با دسترسی مستقیم به نشیمن و رعایت فاصله استاندارد حرکتی
                </figcaption>
              </figure>
            </section>

            
            <section id="sec-4" className="scroll-mt-24 pt-gutter-lg border-t border-light-outline-variant flex flex-col gap-gutter-md">
              <div className="flex items-center gap-gutter-sm">
                <span className="w-9 h-9 rounded-full bg-light-primary text-light-on-primary font-mono text-mono-md inline-flex items-center justify-center shrink-0">۴</span>
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  پاسخ به پخت‌وپز ایرانی؛ هود، مطبخ و سماور
                </h2>
              </div>

              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                آشپزی ایرانی با تفت دادن، سرخ‌کردنی‌های معطر و دم کشیدن طولانی همراه است. اگر یک آشپزخانه مدرن صرفاً بر اساس پلان‌های اروپایی طراحی شود، خیلی زود بوی غذا به مبل و پرده‌های پذیرایی نفوذ می‌کند یا بخار سماور به درب کابینت دیواری آسیب می‌زند.
              </p>

              <div className="flex flex-col gap-gutter-sm">
                <div className="bg-light-surface-container-low border border-light-outline-variant rounded-xl p-gutter-lg flex items-start gap-gutter-md">
                  <Icon name="air" className="text-light-primary text-headline-md shrink-0" />
                  <div className="flex flex-col gap-1">
                    <h3 className="font-title text-title-md text-light-on-surface">جانمایی دقیق هود مخفی با مکش واقعی</h3>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      برای حفظ نمای یکدست مدرن، هود مخفی داخل باکس بالای گاز نصب می‌شود؛ اما نکته کلیدی انتخاب مکش بین ۷۰۰ تا ۹۰۰ مترمکعب بر ساعت و خروجی استاندارد ۱۵ سانتی‌متری با کمترین زانویی است.
                    </p>
                  </div>
                </div>

                <div className="bg-light-surface-container-low border border-light-outline-variant rounded-xl p-gutter-lg flex items-start gap-gutter-md">
                  <Icon name="coffee" className="text-light-primary text-headline-md shrink-0" />
                  <div className="flex flex-col gap-1">
                    <h3 className="font-title text-title-md text-light-on-surface">ایستگاه مشخص سماور، چای‌ساز و قهوه‌ساز</h3>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      در بسیاری از خانه‌ها سماور یا چای‌ساز به‌صورت مداوم روشن است. قرار دادن آن زیر کابینت دیواری چوبی باعث بادکردگی لبه درب می‌شود. در طراحی دنج نو، یک بخش بدون کابینت دیواری یا باکس کشویی مقاوم در برابر بخار و دارای پریز اختصاصی برای چای و قهوه پیش‌بینی می‌شود.
                    </p>
                  </div>
                </div>

                <div className="bg-light-surface-container-low border border-light-outline-variant rounded-xl p-gutter-lg flex items-start gap-gutter-md">
                  <Icon name="kitchen" className="text-light-primary text-headline-md shrink-0" />
                  <div className="flex flex-col gap-1">
                    <h3 className="font-title text-title-md text-light-on-surface">تفکیک مطبخ (آشپزخانه دوم) در متراژهای مناسب</h3>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      اگر متراژ واحد اجازه دهد، انتقال اجاق اصلی و شست‌وشوی سنگین به مطبخ با یک درب شیشه‌ای فریم‌باریک، اجازه می‌دهد آشپزخانه اصلی همیشه مرتب، تمیز و آماده پذیرایی باقی بماند.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            
            <section id="sec-5" className="scroll-mt-24 pt-gutter-lg border-t border-light-outline-variant flex flex-col gap-gutter-md">
              <div className="flex items-center gap-gutter-sm">
                <span className="w-9 h-9 rounded-full bg-light-primary text-light-on-primary font-mono text-mono-md inline-flex items-center justify-center shrink-0">۵</span>
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  جزئیات ایرانی در زبان امروز
                </h2>
              </div>

              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                برای آوردن اصالت ایرانی به آشپزخانه مدرن، نیازی به منبت‌کاری‌های سنگین یا تاج و ستون‌های شلوغ نیست. ما در دنج نو از المان‌های نرم و هندسی الهام‌گرفته از معماری ایرانی استفاده می‌کنیم که هم‌زمان کاملاً امروزی به نظر می‌رسند:
              </p>

              <ul className="list-disc pr-gutter-lg flex flex-col gap-gutter-xs font-body text-body-lg text-light-on-surface-variant">
                <li><strong>آرک و قوس‌های نرم چوبی:</strong> استفاده از قوس ملایم در انتهای جزیره یا قاب‌سازی طاقچه‌مانند کنار ویترین ظروف برای شکستن تیزی گوشه‌ها.</li>
                <li><strong>شلف‌های باز و نورپردازی ویترینی:</strong> یک یا دو ردیف شلف چوبی برای نمایش ظروف سفالی، سماور دکوراتیو یا گلدان‌های سبز، بدون ایجاد شلوغی روی صفحه کابینت.</li>
                <li><strong>ترکیب یراق‌های گرم:</strong> دستگیره‌های مخفی آلومینیومی با رنگ شامپاینی یا برنز مات که با رنگ گرم چوب و کرم هماهنگ می‌شوند.</li>
              </ul>

              <figure className="mt-gutter-xs">
                <div className="overflow-hidden rounded-xl border border-light-outline-variant bg-light-surface-container-low">
                  <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="ساخت دقیق قطعات چوبی و قوس‌های سفارشی در کارگاه اختصاصی دنج نو" className="w-full h-72 sm:h-80 object-cover" />
                </div>
                <figcaption className="mt-gutter-xs font-label text-label-sm text-light-on-surface-variant">
                  ساخت سفارشی قطعات چوبی، آرک‌ها و مونتاژ دقیق در کارگاه اختصاصی دنج نو (منطقه کَن تهران)
                </figcaption>
              </figure>
            </section>

            
            <section id="summary" className="scroll-mt-24 pt-gutter-lg border-t border-light-outline-variant flex flex-col gap-gutter-lg">
              <div className="bg-light-surface-container-low border border-light-outline-variant rounded-xl p-gutter-xl flex flex-col gap-gutter-md">
                <div className="flex items-center gap-gutter-sm">
                  <Icon name="task_alt" className="text-light-primary text-headline-md" />
                  <h2 className="font-headline text-headline-md text-light-on-surface">
                    جمع‌بندی دنجِ نو
                  </h2>
                </div>
                <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                  آشپزخانه مدرن ایرانی زمانی موفق است که در عین سادگی و نظم، برای سبک زندگی واقعی خانواده‌ها ساخته شده باشد. ترکیب رنگ‌های مات گرم با چوب طبیعی، نور ۳۰۰۰ کلوین، یونیت ضدآب زیر سینک و پیش‌بینی جای سماور و هود پرقدرت، آشپزخانه‌ای می‌سازد که هم در عکس زیباست و هم در روزمرگی سال‌ها بدون دردسر کار می‌کند.
                </p>

                <div className="pt-gutter-sm border-t border-light-outline-variant flex flex-col gap-gutter-sm">
                  <h3 className="font-title text-title-lg text-light-on-surface">نکته‌های سریع قبل از تصمیم</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm font-body text-body-md text-light-on-surface">
                    <div className="flex items-start gap-2">
                      <Icon name="check_circle" className="text-light-secondary text-title-md shrink-0" />
                      <span>حداقل ۳۰٪ از نمای آشپزخانه را به بافت گرم چوب یا رنگ کرم/خاکی اختصاص دهید.</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Icon name="check_circle" className="text-light-secondary text-title-md shrink-0" />
                      <span>یونیت زیر سینک را حتماً با ورق ضدآب PVC و نوار لبه مقاوم سفارش دهید.</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Icon name="check_circle" className="text-light-secondary text-title-md shrink-0" />
                      <span>برای چای‌ساز و سماور فضای آزاد زیر سقف یا باکس مقاوم در برابر بخار بگذارید.</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Icon name="check_circle" className="text-light-secondary text-title-md shrink-0" />
                      <span>پیش از ساخت، نقشه سه‌بعدی را با نورپردازی گرم و فاصله استاندارد راهرو بررسی کنید.</span>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            
            <section id="faq" className="scroll-mt-24 pt-gutter-lg border-t border-light-outline-variant flex flex-col gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-light-secondary">پاسخ به پرسش‌های رایج</span>
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  سوالات متداول درباره آشپزخانه مدرن ایرانی
                </h2>
              </div>

              <div className="flex flex-col gap-gutter-sm">
                <details className="group bg-light-surface-container-low border border-light-outline-variant rounded-xl overflow-hidden" open>
                  <summary className="flex items-center justify-between gap-gutter-md p-gutter-lg cursor-pointer list-none font-title text-title-md text-light-on-surface hover:text-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary">
                    <span>آیا کابینت چوبی یا روکش چوب در برابر بخار پخت‌وپز ایرانی دوام می‌آورد؟</span>
                    <Icon name="expand_more" className="faq-chevron transition-transform duration-150 shrink-0" />
                  </summary>
                  <div className="px-gutter-lg pb-gutter-lg font-body text-body-md text-light-on-surface-variant border-t border-light-outline-variant pt-gutter-md">
                    بله، به شرطی که روکش چوب طبیعی با پوشش محافظ پلی‌اورتان مات (ضدآب و ضدلک) اجرا شود و بالای اجاق گاز از هود مخفی با مکش استاندارد استفاده گردد. همچنین برای یونیت‌های در معرض رطوبت مستقیم مثل زیر سینک، استفاده از PVC ضروری است.
                  </div>
                </details>

                <details className="group bg-light-surface-container-low border border-light-outline-variant rounded-xl overflow-hidden">
                  <summary className="flex items-center justify-between gap-gutter-md p-gutter-lg cursor-pointer list-none font-title text-title-md text-light-on-surface hover:text-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary">
                    <span>برای آشپزخانه با نور کم، چه ترکیبی هم گرم است و هم فضا را بزرگ‌تر نشان می‌دهد؟</span>
                    <Icon name="expand_more" className="faq-chevron transition-transform duration-150 shrink-0" />
                  </summary>
                  <div className="px-gutter-lg pb-gutter-lg font-body text-body-md text-light-on-surface-variant border-t border-light-outline-variant pt-gutter-md">
                    ترکیب رنگ کرم روشن یا سفید گرم مات برای کابینت‌های دیواری، همراه با روکش چوب بلوط روشن برای کابینت‌های زمینی یا جزیره و نور خطی زیرکابینتی ۳۰۰۰ کلوین، هم فضا را دلبازتر نشان می‌دهد و هم گرمای خانه را حفظ می‌کند.
                  </div>
                </details>

                <details className="group bg-light-surface-container-low border border-light-outline-variant rounded-xl overflow-hidden">
                  <summary className="flex items-center justify-between gap-gutter-md p-gutter-lg cursor-pointer list-none font-title text-title-md text-light-on-surface hover:text-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary">
                    <span>آیا در آپارتمان‌های زیر ۱۰۰ متر هم می‌توان چیدمان مدرن و مهمان‌پذیر داشت؟</span>
                    <Icon name="expand_more" className="faq-chevron transition-transform duration-150 shrink-0" />
                  </summary>
                  <div className="px-gutter-lg pb-gutter-lg font-body text-body-md text-light-on-surface-variant border-t border-light-outline-variant pt-gutter-md">
                    بله. در متراژهای کوچک‌تر به جای جزیره بزرگ که راهرو را تنگ می‌کند، از شبه‌جزیره (اپن متصل به دیوار) با عرض باریک‌تر و کشوهای نظم‌دهنده تمام‌قد استفاده می‌کنیم تا هم فضای کار اضافه شود و هم رفت‌وآمد برای خانواده‌ها راحت بماند.
                  </div>
                </details>
              </div>
            </section>

            
            <section className="bg-light-primary text-light-on-primary rounded-xl p-gutter-xl flex flex-col gap-gutter-lg">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-light-on-primary-container">مشاوره و بازدید کارشناسی در تهران و کرج</span>
                <h2 className="font-headline text-headline-md text-light-on-primary">
                  آماده‌اید آشپزخانه خانه‌تان را دقیق بررسی کنیم؟
                </h2>
                <p className="font-body text-body-md text-light-on-primary/90 max-w-2xl">
                  عکس یا ابعاد فضای فعلی را در واتساپ بفرستید تا متریال، چیدمان و هزینه تقریبی را رایگان برآورد کنیم.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-gutter-sm">
                <a href="https://wa.me/989224011362" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-light-secondary-container text-light-on-secondary-container hover:opacity-95 font-label text-label-lg transition-opacity">
                  <Icon name="chat" className="text-title-md" />
                  <span>بررسی فضای شما در واتساپ</span>
                </a>
                <a href="tel:+982147006700" className="inline-flex items-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-light-on-primary/10 border border-light-on-primary/30 text-light-on-primary hover:bg-light-on-primary/20 font-mono text-mono-md tabular-nums transition-colors" dir="ltr">
                  021-47006700
                </a>
                <SiteLink href="/#contact" className="inline-flex items-center gap-1.5 px-gutter-md py-3 rounded-full text-light-on-primary underline underline-offset-4 font-label text-label-lg">
                  <span>برآوردگر آنلاین هزینه</span>
                </SiteLink>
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
                <a href="#sec-1" className="toc-link px-gutter-sm py-2 rounded-lg hover:bg-light-surface-container text-light-on-surface hover:text-light-primary font-body text-body-md transition-colors">
                  ۱. مدرن اما سرد نه؛ انتخاب متریال مقاوم
                </a>
                <a href="#sec-2" className="toc-link px-gutter-sm py-2 rounded-lg hover:bg-light-surface-container text-light-on-surface hover:text-light-primary font-body text-body-md transition-colors">
                  ۲. نورپردازی لایه‌ای و پالت رنگی متعادل
                </a>
                <a href="#sec-3" className="toc-link px-gutter-sm py-2 rounded-lg hover:bg-light-surface-container text-light-on-surface hover:text-light-primary font-body text-body-md transition-colors">
                  ۳. چیدمان مهمان‌پذیر با ابعاد استاندارد
                </a>
                <a href="#sec-4" className="toc-link px-gutter-sm py-2 rounded-lg hover:bg-light-surface-container text-light-on-surface hover:text-light-primary font-body text-body-md transition-colors">
                  ۴. پاسخ به پخت‌وپز ایرانی؛ هود، مطبخ و سماور
                </a>
                <a href="#sec-5" className="toc-link px-gutter-sm py-2 rounded-lg hover:bg-light-surface-container text-light-on-surface hover:text-light-primary font-body text-body-md transition-colors">
                  ۵. جزئیات ایرانی در زبان امروز
                </a>
                <a href="#summary" className="toc-link px-gutter-sm py-2 rounded-lg hover:bg-light-surface-container text-light-on-surface-variant hover:text-light-primary font-body text-body-md transition-colors">
                  جمع‌بندی و چک‌لیست قبل از تصمیم
                </a>
                <a href="#faq" className="toc-link px-gutter-sm py-2 rounded-lg hover:bg-light-surface-container text-light-on-surface-variant hover:text-light-primary font-body text-body-md transition-colors">
                  سوالات متداول
                </a>
              </nav>
            </div>

            
            <div className="bg-light-surface-container-lowest border border-light-outline rounded-xl p-gutter-xl flex flex-col gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-light-secondary">مشاوره اختصاصی</span>
                <h3 className="font-title text-title-lg text-light-on-surface">
                  برای خانه شما مناسب‌تر چیست؟
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  متراژ آشپزخانه و عکس فضا را برای کارشناسان دنج نو ارسال کنید تا ترکیب رنگ، نوع متریال و طراحی اولیه را پیشنهاد دهیم.
                </p>
              </div>

              <div className="flex flex-col gap-gutter-sm">
                <a href="https://wa.me/989224011362" target="_blank" rel="noopener noreferrer" className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-light-secondary text-light-on-secondary hover:bg-light-secondary-container font-label text-label-lg transition-colors">
                  <Icon name="chat" className="text-title-md" />
                  <span>رزرو مشاوره رایگان</span>
                </a>
                <a href="tel:+982147006700" className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-2.5 rounded-full bg-light-surface-container-low border border-light-outline-variant hover:border-light-primary text-light-primary font-mono text-mono-md tabular-nums transition-colors" dir="ltr">
                  <Icon name="call" className="text-title-md" />
                  <span>021-47006700</span>
                </a>
                <SiteLink href="/#contact" className="w-full inline-flex items-center justify-center gap-gutter-xs py-2 font-label text-label-lg text-light-secondary hover:underline">
                  <span>محاسبه آنلاین قیمت کابینت</span>
                  <Icon name="arrow_back" className="text-title-md" />
                </SiteLink>
              </div>
            </div>

          </aside>

        </div>
      </section>

      
      <section className="py-12 md:py-section border-t border-light-outline-variant bg-light-surface-container-low">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-light-secondary">مطالب مرتبط</span>
              <h2 className="font-headline text-headline-md md:text-headline-lg text-light-on-surface">
                ادامه مسیر انتخاب آگاهانه
              </h2>
            </div>
            <SiteLink href="/magazine/" className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-primary hover:underline">
              <span>مشاهده همه مقالات مجله</span>
              <Icon name="arrow_back" className="text-title-md" />
            </SiteLink>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">

            
            <SiteLink href="/magazine/membrane-vs-highgloss-cabinet/" className="group bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary rounded-xl overflow-hidden flex flex-col h-full transition-colors">
              <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="مقایسه کابینت ممبران و هایگلاس" className="w-full h-48 object-cover border-b border-light-outline-variant" />
              <div className="p-gutter-lg flex flex-col justify-between gap-gutter-md flex-1">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-light-secondary">راهنمای انتخاب • ۵ دقیقه مطالعه</span>
                  <h3 className="font-title text-title-lg text-light-on-surface group-hover:text-light-primary transition-colors">
                    کابینت ممبران یا هایگلاس؟ کدام برای خانه شما مناسب‌تر است؟
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    مقایسه دوام، نگهداری و تناسب هر متریال با نور و سبک دکوراسیون خانه.
                  </p>
                </div>
                <span className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-primary">
                  <span>خواندن مقاله</span>
                  <Icon name="arrow_back" className="text-title-md" />
                </span>
              </div>
            </SiteLink>

            
            <SiteLink href="/magazine/small-kitchen-design/" className="group bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary rounded-xl overflow-hidden flex flex-col h-full transition-colors">
              <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="طراحی آشپزخانه کوچک دلباز" className="w-full h-48 object-cover border-b border-light-outline-variant" />
              <div className="p-gutter-lg flex flex-col justify-between gap-gutter-md flex-1">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-light-secondary">طراحی آشپزخانه • ۴ دقیقه مطالعه</span>
                  <h3 className="font-title text-title-lg text-light-on-surface group-hover:text-light-primary transition-colors">
                    چطور آشپزخانه کوچک را بزرگ‌تر و دلبازتر نشان دهیم؟
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    اصول چیدمان هوشمند، دستگیره مخفی و انتخاب رنگ روشن برای متراژهای جمع‌وجور.
                  </p>
                </div>
                <span className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-primary">
                  <span>خواندن مقاله</span>
                  <Icon name="arrow_back" className="text-title-md" />
                </span>
              </div>
            </SiteLink>

            
            <SiteLink href="/magazine/closet-room-vs-wardrobe/" className="group bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary rounded-xl overflow-hidden flex flex-col h-full transition-colors">
              <img src={asset("/images/image-placeholder.webp")} width={1200} height={800} alt="کلوزت روم یا کمد دیواری تمام‌قد" className="w-full h-48 object-cover border-b border-light-outline-variant" />
              <div className="p-gutter-lg flex flex-col justify-between gap-gutter-md flex-1">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-light-secondary">کمد و کلوزت • ۵ دقیقه مطالعه</span>
                  <h3 className="font-title text-title-lg text-light-on-surface group-hover:text-light-primary transition-colors">
                    کمد دیواری تمام‌قد یا کلوزت روم؟ انتخاب متناسب با سبک زندگی
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    بررسی ابعاد مورد نیاز، تقسیم‌بندی کشوهای شیشه‌ای و نورپردازی داخلی اتاق خواب.
                  </p>
                </div>
                <span className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-primary">
                  <span>خواندن مقاله</span>
                  <Icon name="arrow_back" className="text-title-md" />
                </span>
              </div>
            </SiteLink>

          </div>

        </div>
      </section>

    
</div>
  )
}
