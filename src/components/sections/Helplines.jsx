import { helplines } from '../../data/guides.js'
import Section from '../ui/Section.jsx'
import Heading from '../ui/Heading.jsx'
import Card from '../ui/Card.jsx'

export default function Helplines() {
  return (
    <Section>
      <Heading>Complaints and side effects</Heading>
      <div className="grid gap-4.5 md:grid-cols-3">
        {helplines.map(({ title, number, text }) => (
          <Card key={number}>
            <h3 className="text-[21px] font-semibold">{title}</h3>
            <p className="my-2 font-display text-[28px] font-bold whitespace-nowrap text-brand">{number}</p>
            <p className="text-soft">{text}</p>
          </Card>
        ))}
      </div>
    </Section>
  )
}
