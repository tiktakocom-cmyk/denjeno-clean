# دنجِ نو · DENJENO

شوروم فارسی و راست‌به‌چپ برای مطالعهٔ راهنماها، انتخاب متریال و آماده‌سازی پروژهٔ خانه.

## اجرای محلی

Node.js 24 و npm را نصب کنید و سپس در پوشهٔ پروژه اجرا کنید.

```sh
npm ci
npm run dev
```

نشانی توسعه `http://localhost:3000` است.

```sh
npm run lint
npm run build
npm run typecheck
npx playwright install chromium
npm test
```

## وضعیت پیش‌نمایش

جست‌وجوی راهنماها، مقایسه و انتخاب متریال، و پیش‌نویس محلی پروژه فعال‌اند. ثبت درخواست، قیمت‌گذاری، تحلیل رفتار و خدمات هوش مصنوعی به داده و زیرساخت تأییدشده نیاز دارند. تصاویر مفهومی‌اند.

مدل داده، محدودیت‌ها و نقاط اتصال آتی در [معماری شوروم](docs/architecture.md) آمده‌اند.

## استقرار

- مخزن پروژه `tiktakocom-cmyk/denjeno-clean` است. سایت روی **GitHub Pages** و با workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) منتشر میشود؛ این workflow با push به `main` و همچنین `workflow_dispatch` اجرا میشود.
- دامنهٔ تنظیمشده `www.denjeno.com` است (فایل `public/CNAME`).
- خروجی یک static export است که با `NEXT_PUBLIC_PAGES_EXPORT=1 npm run build` ساخته میشود و پوشهٔ `out/` همراه `CNAME` و `.nojekyll` منتشر میگردد. برای ساخت همان خروجی بهصورت محلی، همان دستور را اجرا کنید.
- متغیر `NEXT_PUBLIC_PAGES_BASE_PATH` در استقرار فعلی ([www.denjeno.com](http://www.denjeno.com) در ریشهٔ دامنه) استفاده نمیشود؛ `next.config.ts` هنوز آن را برای مسیر پایه (basePath) میخواند.

## سیاست noindex

سایت در حال حاضر noindex است. این سیاست با ثابت `SITE_INDEXABLE` در `lib/site.ts` کنترل میشود (`process.env.NEXT_PUBLIC_SITE_INDEXABLE === '1'`) و مقدار پیشفرض آن `false` است؛ بنابراین متادیتای robots صفحهها `noindex, nofollow` و `robots.txt` شامل `Disallow: /` است. `lib/site.ts` همچنین منبع واحد آدرس سایت (`SITE_URL`) و تاریخ آخرین تغییر (`SITE_LAST_MODIFIED`) برای canonical، `og:url` و `sitemap.xml` است. هیچ workflowای `NEXT_PUBLIC_SITE_INDEXABLE` را تنظیم نمیکند.

## بررسی خودکار (CI)

workflow **Showroom checks** در [`.github/workflows/ci.yml`](.github/workflows/ci.yml) روی هر Pull Request و هر push به `main` اجرا میشود و شامل `npm ci` و `npm run lint` و `npm run typecheck` و `NEXT_PUBLIC_PAGES_EXPORT=1 npm run build` و بررسی وجود `out/index.html` است.

## اطلاعات تماس رسمی

هر دو شمارهٔ زیر رسمیاند:

- تلفن ثابت: `021-47006700` (`tel:+982147006700`)
- واتساپ: `09224011362` (`https://wa.me/989224011362`)
- ایمیل: `dengno@gmail.com`
- تلگرام: `https://t.me/dengno`

ایمیل و تلگرام هنوز در کد سایت نیامدهاند و در مرحلهٔ بعدی به `lib/site.ts` اضافه میشوند.

## قانون ادغام Pull Request

ادغام PR فقط با گزینهٔ `Create a merge commit` انجام شود؛ از `Squash and merge` و `Rebase and merge` استفاده نشود و شاخهٔ کاری پس از ادغام حذف نشود.
