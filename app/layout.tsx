import type { Metadata } from 'next'
import Link from '@/components/site-link'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import '@fontsource-variable/vazirmatn'
import '@fontsource/lalezar/400.css'
import '@fontsource/vazirmatn/400.css'
import '@fontsource/vazirmatn/500.css'
import '@fontsource/vazirmatn/600.css'
import '@fontsource/vazirmatn/700.css'
import '@fontsource/jetbrains-mono/500.css'
import { CONTACT, SITE_INDEXABLE, SITE_URL } from '@/lib/site'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: 'طراحی و اجرای کابینت آشپزخانه و بازسازی خانه در تهران و کرج | دنجِ نو', template: '%s | دنجِ نو' },
  description: 'طراحی اختصاصی کابینت آشپزخانه، کمد دیواری و بازسازی خانه در تهران و کرج. پیش‌فاکتور شفاف، متریال درجه یک و مشاوره تخصصی. تماس: 02147006700',
  robots: SITE_INDEXABLE ? { index: true, follow: true } : { index: false, follow: false },
  icons: {
    icon: '/favicon.ico?v=2',
    shortcut: '/favicon.ico?v=2',
    apple: '/favicon.ico?v=2',
  },
  openGraph: {
    title: 'طراحی و اجرای کابینت آشپزخانه و بازسازی خانه در تهران و کرج | دنجِ نو',
    description: 'طراحی اختصاصی کابینت آشپزخانه، کمد دیواری و بازسازی خانه در تهران و کرج. پیش‌فاکتور شفاف و ضمانت کتبی کیفیت.',
    url: `${SITE_URL}/`,
    siteName: 'دنجِ نو | Denjeno',
    locale: 'fa_IR',
    type: 'website',
  },
}


export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="fa" dir="rtl"><body>
    <a className="skip" href="#main">رفتن به محتوای اصلی</a>
    <SiteHeader />
    <main id="main">{children}</main>
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'HomeAndConstructionBusiness',
          name: 'دنجِ نو | Denjeno',
          url: `${SITE_URL}/`,
          telephone: CONTACT.phone.tel,
          areaServed: ['Tehran', 'Karaj'],
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Tehran',
            addressCountry: 'IR'
          },
          priceRange: '$$$',
          description: 'طراحی اختصاصی کابینت آشپزخانه، کمد دیواری و بازسازی خانه در تهران و کرج.'
        })
      }}
    />
    <SiteFooter />
  </body></html>
}
