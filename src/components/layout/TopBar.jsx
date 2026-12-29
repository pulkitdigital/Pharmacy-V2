import site from '../../data/site.json'
import { telHref } from '../../lib/links.js'
import Container from '../ui/Container.jsx'

export default function TopBar() {
  return (
    <div className="bg-brand py-1.5 text-[15px] text-white print:hidden">
      <Container className="flex flex-wrap gap-x-7">
        <span>Open {site.hours}</span>
        <span className="hidden lg:inline">Drug licence: {site.form20}, {site.form21}</span>
        <span className="lg:ml-auto">
          Call <a href={telHref} className="underline">{site.phone}</a>
        </span>
      </Container>
    </div>
  )
}
