import type { Metadata } from 'next'
import Link from '@/components/site-link'
import { notFound } from 'next/navigation'
import { Advisor } from '@/components/advisor'
import { guides } from '@/lib/guides'
import { SITE_URL } from '@/lib/site'

type Props = { params: Promise<{ slug?: string[] }> }
const findGuide = (slug?: string[]) => slug?.length === 1 ? guides.find(guide => guide.slug === slug[0]) : undefined

export function generateStaticParams() {
  return [{ slug: [] }, ...guides.map(guide => ({ slug: [guide.slug] }))]
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resolvedParams = await params; const guide = findGuide(resolvedParams.slug); const slug = resolvedParams.slug
    const path = slug?.length ? '/guides/' + slug[0] + '/' : '/guides/'
  const canonicalUrl = SITE_URL + path
  return {
    title: guide ? { absolute: guide.title } : 'ایده‌ها و راهنماها',
    ...(guide ? { description: guide.answer } : {}),
    alternates: { canonical: canonicalUrl },
    openGraph: { url: canonicalUrl },
  }
}

export default async function GuidePage({ params }: Props) {
  const { slug } = await params
  const guide = findGuide(slug)
  if (slug?.length && !guide) notFound()
  if (!guide) return <section className="section"><h1>ایده‌ها و راهنماها</h1><Advisor/><div className="grid">{guides.map(item => <article key={item.slug} className="tool"><h2><Link href={'/guides/' + item.slug}>{item.title}</Link></h2><p>{item.answer}</p></article>)}</div></section>
  return <article className="section narrow"><Link href="/guides">همهٔ راهنماها</Link><h1>{guide.title}</h1><p className="lead">{guide.answer}</p><h2>پیش از تصمیم چه چیزی را بررسی کنیم؟</h2><p>{guide.detail}</p><div className="actions"><Link className="button" href={'/tools/' + guide.tool}>ابزار و راهنمای مرتبط</Link><Link className="button outline" href="/project-brief">تعریف پروژه</Link></div></article>
}


