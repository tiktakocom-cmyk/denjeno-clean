import { ProjectBrief } from '@/components/project'

export const metadata = { title: 'تعریف پروژه' }

export default async function Project({ searchParams }: { searchParams: Promise<{ service?: string; audience?: string }> }) {
  const { service, audience } = await searchParams
  const professional = audience === 'professional'
  return <section className="section narrow"><h1>{professional ? 'پروندهٔ همکاری حرفه‌ای' : 'پروژهٔ خانه‌تان را تعریف کنید.'}</h1><ProjectBrief service={typeof service === 'string' ? service : ''} professional={professional}/></section>
}
