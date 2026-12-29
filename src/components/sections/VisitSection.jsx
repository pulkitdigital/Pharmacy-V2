import site from '../../data/site.json'
import { address, telHref, waLink } from '../../lib/links.js'
import Section from '../ui/Section.jsx'
import Button from '../ui/Button.jsx'
import DetailList from '../ui/DetailList.jsx'

export default function VisitSection({ tone = 'mint' }) {
  return (
    <Section tone={tone} className="grid items-start gap-8 md:grid-cols-[1.35fr_1fr] md:gap-16">
      <div>
        <h2 className="text-3xl md:text-[38px]">Visit or call</h2>
        <p className="mt-3 mb-1 font-display text-4xl font-bold text-brand">{site.phone}</p>
        <p>{address}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button href={telHref}>Call pharmacy</Button>
          <Button href={waLink()} variant="outline">Ask on WhatsApp</Button>
        </div>
      </div>
      <DetailList
        items={[
          { label: 'Counter hours', value: site.hours },
          { label: 'Where to find us', value: site.where },
          { label: 'Payment', value: site.payment },
        ]}
      />
    </Section>
  )
}
