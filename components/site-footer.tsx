import Icon from '@/components/icons'
import SiteLink from '@/components/site-link'
import { asset } from '@/lib/asset'
import { CONTACT } from '@/lib/site'

export function SiteFooter() {
  return (
<footer className="bg-light-primary text-light-on-primary pt-14 pb-8">
      <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-gutter-xl pb-10 border-b border-light-on-primary/15">
          {/*Brand & Social*/}
          <div className="lg:col-span-4 flex flex-col gap-gutter-md">
            <SiteLink href="/" className="inline-flex items-center gap-gutter-sm w-fit">
              <img src={asset("/images/denjeno-logo.webp")} width={64} height={64} alt="لوگوی دنج نو" className="w-10 h-10 rounded-md object-contain bg-light-surface-container-lowest p-1 shrink-0" />
              <div className="flex flex-col">
                <span className="font-display text-headline-md text-light-on-primary leading-none">دنج نو</span>
                <span className="font-label text-label-sm text-light-on-primary/75 mt-1">از ۱۳۸۷ • تهران و کرج</span>
              </div>
            </SiteLink>
            <p className="font-body text-body-md text-light-on-primary/80 leading-relaxed max-w-sm text-balance">
              طراحی، ساخت و اجرای تخصصی کابینت آشپزخانه، کمد دیواری، کلوزت روم و بازسازی با کارگاه اختصاصی در کن و یراق‌آلات استاندارد بلوم.
            </p>
            <div className="flex items-center gap-gutter-sm pt-1">
              <a href={CONTACT.whatsapp.url} target="_blank" rel="noopener noreferrer" aria-label="واتساپ دنج نو" className="w-9 h-9 rounded-full bg-light-on-primary/10 hover:bg-light-on-primary/20 flex items-center justify-center transition-colors">
                <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#25D366" /><path fill="#ffffff" d="M16.95 14.37c-.27-.14-1.6-.79-1.85-.88-.25-.09-.43-.14-.61.14-.18.27-.7.88-.86 1.06-.16.18-.32.2-.59.07-.27-.14-1.14-.42-2.18-1.35-.81-.72-1.35-1.61-1.51-1.88-.16-.27-.02-.42.12-.55.12-.12.27-.32.41-.48.14-.16.18-.27.27-.45.09-.18.05-.34-.02-.48-.07-.14-.61-1.47-.84-2.01-.22-.53-.45-.46-.61-.47h-.52c-.18 0-.48.07-.73.34-.25.27-.95.93-.95 2.27s.98 2.63 1.11 2.81c.14.18 1.92 2.93 4.65 4.11.65.28 1.16.45 1.55.57.65.21 1.24.18 1.71.11.52-.08 1.6-.65 1.82-1.29.23-.63.23-1.18.16-1.29-.07-.11-.25-.18-.52-.32z" /></svg>
              </a>
              <a href={CONTACT.telegram.url} target="_blank" rel="noopener noreferrer" aria-label="تلگرام دنج نو" className="w-9 h-9 rounded-full bg-light-on-primary/10 hover:bg-light-on-primary/20 flex items-center justify-center transition-colors">
                <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#229ED9" /><path fill="#ffffff" d="M17.2 7.6 15.1 17.5c-.16.7-.57.87-1.16.54l-3.2-2.36-1.54 1.48c-.17.17-.31.31-.64.31l.23-3.26 5.93-5.36c.26-.23-.06-.36-.4-.13L6.99 13.3l-3.16-.99c-.69-.21-.7-.69.14-1.02l12.35-4.76c.57-.21 1.07.14.88 1.07z" /></svg>
              </a>
              <a href={CONTACT.bale.url} target="_blank" rel="noopener noreferrer" aria-label="پیام‌رسان بله دنج نو" className="w-9 h-9 rounded-full bg-light-on-primary/10 hover:bg-light-on-primary/20 flex items-center justify-center transition-colors">
                <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true"><path fill="#13B5A2" d="M12 2C6.48 2 2 6.03 2 11c0 2.53 1.15 4.82 3 6.46V21l3.64-1.82c1.05.33 2.18.51 3.36.51 5.52 0 10-4.03 10-9S17.52 2 12 2z" /><path fill="none" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" d="M8.2 11.4 10.8 14l5.2-5.2" /></svg>
              </a>
              <a href={CONTACT.email.url} aria-label="ایمیل دنج نو" className="w-9 h-9 rounded-full bg-light-on-primary/10 hover:bg-light-on-primary/20 text-light-on-primary flex items-center justify-center transition-colors">
                <Icon name="mail" />
              </a>
            </div>
          </div>

          {/*Services*/}
          <div className="lg:col-span-2 flex flex-col gap-gutter-sm">
            <h3 className="font-title text-title-md text-light-on-primary">خدمات تخصصی</h3>
            <ul className="flex flex-col gap-2 font-body text-body-md text-light-on-primary/80">
              <li><SiteLink href="/services/kitchen" className="hover:text-light-on-primary transition-colors">کابینت آشپزخانه</SiteLink></li>
              <li><SiteLink href="/services/kitchen" className="hover:text-light-on-primary transition-colors">کمد دیواری و کلوزت</SiteLink></li>
              <li><SiteLink href="/services/kitchen" className="hover:text-light-on-primary transition-colors">تی‌وی وال و پارتیشن</SiteLink></li>
              <li><SiteLink href="/services/kitchen" className="hover:text-light-on-primary transition-colors">بازسازی و نوسازی</SiteLink></li>
            </ul>
          </div>

          {/*Quick Links*/}
          <div className="lg:col-span-3 flex flex-col gap-gutter-sm">
            <h3 className="font-title text-title-md text-light-on-primary">دسترسی سریع</h3>
            <ul className="flex flex-col gap-2 font-body text-body-md text-light-on-primary/80">
              <li><SiteLink href="/" className="hover:text-light-on-primary transition-colors">صفحه اصلی</SiteLink></li>
              <li><SiteLink href="/project-brief" className="hover:text-light-on-primary transition-colors">نمونه‌کارهای اجراشده</SiteLink></li>
              <li><SiteLink href="/guides" className="hover:text-light-on-primary transition-colors">مجله تخصصی دنج نو</SiteLink></li>
              <li><SiteLink href="/about" className="hover:text-light-on-primary transition-colors">درباره ما و کارگاه کن</SiteLink></li>
              <li><SiteLink href="/guides/review-quote" className="hover:text-light-on-primary transition-colors">۷ نکته قرارداد کابینت</SiteLink></li>
            </ul>
          </div>

          {/*Contact & Hours*/}
          <div className="lg:col-span-3 flex flex-col gap-gutter-sm">
            <h3 className="font-title text-title-md text-light-on-primary">ارتباط و مشاوره</h3>
            <div className="flex flex-col gap-2 font-body text-body-md text-light-on-primary/80">
              <a href={CONTACT.phone.tel} className="inline-flex items-center gap-2 text-light-on-primary hover:text-light-secondary-container transition-colors w-fit">
                <Icon name="call" />
                <span className="font-mono text-mono-md tabular-nums" dir="ltr">{CONTACT.phone.display}</span>
              </a>
              <p>دفتر: شهرک شهید خرازی، لابی برج شهید شوشتری</p>
              <p>کارگاه اختصاصی: تهران، محدوده کن</p>
              <p className="text-light-on-primary/75">شنبه تا پنجشنبه • ۱۰:۰۰ تا ۱۹:۰۰</p>
            </div>
            <div className="pt-1">
              <SiteLink href="/#contact" className="inline-flex items-center gap-2 px-gutter-md py-2 rounded-full bg-light-secondary-container text-light-on-secondary-container hover:opacity-95 font-label text-label-lg transition-opacity">
                <span>درخواست مشاوره رایگان</span>
                <Icon name="arrow_back" />
              </SiteLink>
            </div>
          </div>
        </div>

        {/*Bottom Bar*/}
        <div className="pt-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-gutter-md font-label text-label-sm text-light-on-primary/75">
          <p>© ۱۴۰۴ دنج نو — ۱۸ سال تجربه طراحی و اجرا با ضمانت یک‌ساله و پیش‌فاکتور شفاف</p>
          <div className="flex items-center gap-gutter-md">
            <span>تهران و کرج</span>
            <span>•</span>
            <a href={CONTACT.email.url} className="font-mono hover:text-light-on-primary transition-colors" dir="ltr">dengno@gmail.com</a>
            <span>•</span>
            <a href="#" className="inline-flex items-center gap-1 hover:text-light-on-primary transition-colors">
              <span>بازگشت به بالا</span>
              <Icon name="arrow_upward" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
