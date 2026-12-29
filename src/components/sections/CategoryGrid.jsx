import { Link } from 'react-router-dom'
import { CATEGORIES, image } from '../../lib/stock.js'
import Section from '../ui/Section.jsx'
import Heading from '../ui/Heading.jsx'

export default function CategoryGrid() {
  return (
    <Section>
      <Heading>Browse by category</Heading>
      <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-4 lg:grid-cols-8">
        {CATEGORIES.map(({ name, image: file }) => (
          <Link key={name} to={`/medicines?category=${encodeURIComponent(name)}`} className="flex flex-col overflow-hidden rounded-xl border border-line text-center text-base leading-tight font-bold hover:border-brand hover:text-brand">
            <img src={image(file)} alt="" loading="lazy" width="640" height="480" className="aspect-[1.15] w-full object-cover" />
            <span className="my-auto px-1.5 py-3">{name}</span>
          </Link>
        ))}
      </div>
    </Section>
  )
}
