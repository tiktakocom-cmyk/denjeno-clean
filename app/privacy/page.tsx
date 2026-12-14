import { SITE_URL } from '@/lib/site'
export const metadata = {
  title: 'حریم خصوصی پیش‌نمایش',
  alternates: { canonical: `${SITE_URL}/privacy/` },
}

export default function Privacy() {
  return <article className="section narrow"><h1>حریم خصوصی پیش‌نمایش</h1><p>رنگ، متریال و اطلاعات اولیهٔ پروژه با انتخاب شما در مرورگر همین دستگاه ذخیره می‌شود. برای حذف آن‌ها، داده‌های این سایت را از تنظیمات مرورگر پاک کنید.</p><p>فرم نام، شماره تماس، ایمیل یا فایل دریافت نمی‌کند. ابزارهای تحلیل رفتار و ارسال فرم به سامانهٔ فروش فعال نیستند.</p></article>
}
