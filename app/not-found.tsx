import Link from 'next/link'

export default function NotFound() {
  return <section className="section"><h1>این صفحه پیدا نشد.</h1><Link className="button" href="/">بازگشت به خانه</Link></section>
}
