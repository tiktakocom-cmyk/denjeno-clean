import Icon from '@/components/icons'
import SiteLink from '@/components/site-link'
import { asset } from '@/lib/asset'
import { CONTACT } from '@/lib/site'

export function SiteHeader() {
  return (
<header className="sticky top-0 z-30 bg-light-surface border-b border-light-outline-variant">
      <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin h-20 flex items-center justify-between gap-gutter-lg">
        <SiteLink href="/" className="flex items-center gap-gutter-sm shrink-0">
          <img src={asset("/images/denjeno-logo.webp")} width={64} height={64} alt="لوگوی دنج نو" className="w-10 h-10 rounded-md object-contain border border-light-outline-variant" />
          <div className="flex flex-col">
            <span className="font-display text-title-lg text-light-on-surface leading-none">دنج نو</span>
            <span className="font-label text-label-sm text-light-on-surface-variant">از ۱۳۸۷ • تهران و کرج</span>
          </div>
        </SiteLink>

        <nav aria-label="ناوبری اصلی" className="hidden md:flex items-center gap-gutter-xl">
          <SiteLink href="/" aria-current="page" className="font-label text-label-lg text-light-primary font-semibold transition-colors duration-state-change">صفحه اصلی</SiteLink>
          <SiteLink href="/services/kitchen" className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change">خدمات ما</SiteLink>
          <SiteLink href="/guides" className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change">مجله</SiteLink>
          <SiteLink href="/project-brief" className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change">نمونه کارها</SiteLink>
          <SiteLink href="/about" className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change">درباره ما</SiteLink>
        </nav>

        <div className="flex items-center gap-gutter-md shrink-0">
          <a href={CONTACT.phone.tel} className="hidden sm:inline-flex items-center gap-gutter-xs text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded-md px-1.5 py-1">
            <Icon name="call" />
            <span className="font-mono text-mono-md tabular-nums" dir="ltr">{CONTACT.phone.display}</span>
          </a>

          <details className="relative" id="consult-dropdown">
            <summary className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md sm:px-gutter-lg py-2.5 rounded-xl bg-light-secondary text-light-on-secondary hover:bg-light-secondary-container cursor-pointer list-none" aria-label="راه‌های ارتباط و مشاوره فوری">
              <span className="font-label text-label-lg">مشاوره رایگان</span>
              <Icon name="arrow_back" />
            </summary>

            <div id="consult-dropdown-menu" className="absolute left-0 top-full mt-2 w-64 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant shadow-lg p-gutter-sm z-40 flex flex-col gap-1">
              <span className="px-gutter-sm py-1 font-label text-label-sm text-light-on-surface-variant">راه‌های ارتباط و مشاوره فوری</span>

              <a href={CONTACT.phone.tel} className="flex items-center justify-between gap-gutter-sm px-gutter-sm py-2 rounded-lg hover:bg-light-surface-container-low text-light-on-surface hover:text-light-primary transition-colors">
                <span className="flex items-center gap-gutter-sm">
                  <Icon name="call" />
                  <span className="font-label text-label-lg">تماس تلفنی</span>
                </span>
                <span className="font-mono text-label-sm text-light-on-surface-variant tabular-nums" dir="ltr">{CONTACT.phone.display}</span>
              </a>

              <a href={CONTACT.whatsapp.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-gutter-sm px-gutter-sm py-2 rounded-lg hover:bg-light-surface-container-low text-light-on-surface hover:text-light-primary transition-colors">
                <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="12" cy="12" r="11" fill="#25D366" />
                  <path fill="#ffffff" d="M16.95 14.37c-.27-.14-1.6-.79-1.85-.88-.25-.09-.43-.14-.61.14-.18.27-.7.88-.86 1.06-.16.18-.32.2-.59.07-.27-.14-1.14-.42-2.18-1.35-.81-.72-1.35-1.61-1.51-1.88-.16-.27-.02-.42.12-.55.12-.12.27-.32.41-.48.14-.16.18-.27.27-.45.09-.18.05-.34-.02-.48-.07-.14-.61-1.47-.84-2.01-.22-.53-.45-.46-.61-.47h-.52c-.18 0-.48.07-.73.34-.25.27-.95.93-.95 2.27s.98 2.63 1.11 2.81c.14.18 1.92 2.93 4.65 4.11.65.28 1.16.45 1.55.57.65.21 1.24.18 1.71.11.52-.08 1.6-.65 1.82-1.29.23-.63.23-1.18.16-1.29-.07-.11-.25-.18-.52-.32z" />
                </svg>
                <span className="font-label text-label-lg">واتساپ</span>
              </a>

              <a href={CONTACT.telegram.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-gutter-sm px-gutter-sm py-2 rounded-lg hover:bg-light-surface-container-low text-light-on-surface hover:text-light-primary transition-colors">
                <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="12" cy="12" r="11" fill="#229ED9" />
                  <path fill="#ffffff" d="M17.2 7.6 15.1 17.5c-.16.7-.57.87-1.16.54l-3.2-2.36-1.54 1.48c-.17.17-.31.31-.64.31l.23-3.26 5.93-5.36c.26-.23-.06-.36-.4-.13L6.99 13.3l-3.16-.99c-.69-.21-.7-.69.14-1.02l12.35-4.76c.57-.21 1.07.14.88 1.07z" />
                </svg>
                <span className="font-label text-label-lg">تلگرام</span>
              </a>

              <a href={CONTACT.bale.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-gutter-sm px-gutter-sm py-2 rounded-lg hover:bg-light-surface-container-low text-light-on-surface hover:text-light-primary transition-colors">
                <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                  <path fill="#13B5A2" d="M12 2C6.48 2 2 6.03 2 11c0 2.53 1.15 4.82 3 6.46V21l3.64-1.82c1.05.33 2.18.51 3.36.51 5.52 0 10-4.03 10-9S17.52 2 12 2z" />
                  <path fill="none" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" d="M8.2 11.4 10.8 14l5.2-5.2" />
                </svg>
                <span className="font-label text-label-lg">پیام‌رسان بله</span>
              </a>

              <a href={CONTACT.email.url} className="flex items-center gap-gutter-sm px-gutter-sm py-2 rounded-lg hover:bg-light-surface-container-low text-light-on-surface hover:text-light-primary transition-colors">
                <svg className="w-5 h-5 shrink-0 text-light-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="3" y="5" width="18" height="14" rx="2.5" />
                  <path d="m4 7 8 6 8-6" />
                </svg>
                <span className="font-label text-label-lg">ایمیل</span>
              </a>
            </div>
          </details>
        </div>
        <details className="relative md:hidden group">
          <summary className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2.5 rounded-xl bg-light-secondary text-light-on-secondary cursor-pointer list-none" aria-label="منوی موبایل">
            <Icon name="expand_more" />
          </summary>
          <nav aria-label="منوی موبایل" className="absolute left-0 top-full mt-2 w-64 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant shadow-lg p-gutter-sm z-40 flex flex-col gap-1">
            <SiteLink href="/" aria-current="page" className="font-label text-label-lg text-light-primary font-semibold px-gutter-sm py-2 rounded-lg hover:bg-light-surface-container-low">صفحه اصلی</SiteLink>
            <SiteLink href="/services/kitchen" className="font-label text-label-lg text-light-on-surface-variant px-gutter-sm py-2 rounded-lg hover:bg-light-surface-container-low">خدمات ما</SiteLink>
            <SiteLink href="/guides" className="font-label text-label-lg text-light-on-surface-variant px-gutter-sm py-2 rounded-lg hover:bg-light-surface-container-low">مجله</SiteLink>
            <SiteLink href="/project-brief" className="font-label text-label-lg text-light-on-surface-variant px-gutter-sm py-2 rounded-lg hover:bg-light-surface-container-low">نمونه کارها</SiteLink>
            <SiteLink href="/about" className="font-label text-label-lg text-light-on-surface-variant px-gutter-sm py-2 rounded-lg hover:bg-light-surface-container-low">درباره ما</SiteLink>
            <a href={CONTACT.phone.tel} className="font-label text-label-lg text-light-primary px-gutter-sm py-2 rounded-lg hover:bg-light-surface-container-low">تماس: {CONTACT.phone.display}</a>
          </nav>
        </details>
      </div>
    </header>
  )
}
