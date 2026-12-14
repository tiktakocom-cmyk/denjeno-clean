import { SITE_URL } from '@/lib/site'

export const metadata = {
  title: { absolute: 'درباره دنجِ نو' },
  alternates: { canonical: `${SITE_URL}/about/` },
}

export default function About() {
  return <article className="section narrow"><h1>درباره دنجِ نو</h1><p className="lead">همان خانه، حسی تازه.</p><p>دنجِ نو یک شوروم فارسی برای شناخت نیاز، مقایسهٔ گزینه‌ها و آماده‌سازی پروژهٔ طراحی و بازسازی خانه است.</p><p>راهنماها، نمونه‌های مفهومی و ابزارهای تصمیم‌گیری کمک می‌کنند پیش از سفارش، خواسته‌های خود را مشخص کنید.</p></article>
}
