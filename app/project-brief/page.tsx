import { SITE_URL } from '@/lib/site'
import { ProjectBrief } from '@/components/project'

export const metadata = {
  title: 'تعریف پروژه',
  alternates: { canonical: `${SITE_URL}/project-brief/` },
}

export default function Project() {
  return <section className="section narrow"><ProjectBrief/></section>
}
