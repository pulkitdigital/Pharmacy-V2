import site from '../../data/site.json'
import { address } from '../../lib/links.js'
import Section from '../ui/Section.jsx'
import Button from '../ui/Button.jsx'
import DetailList from '../ui/DetailList.jsx'
import QrCard from './QrCard.jsx'

export default function LicenceSummary() {
  return (
    <Section tone="mint" className="grid items-start gap-8 md:grid-cols-[1.35fr_1fr] md:gap-16">
      <div>
        <h2 className="mb-5 text-3xl md:text-[38px]">Licensed pharmacy</h2>
        <DetailList
          items={[
            { label: 'Form 20 licence', value: site.form20 },
            { label: 'Form 21 licence', value: site.form21 },
            { label: 'Licence holder', value: site.holder },
            { label: 'Licensed premises', value: address },
          ]}
        />
        <Button to="/licence" className="mt-6">Full licence details</Button>
        {site.sampleNote && <p className="mt-4 text-[14.5px] text-soft">{site.sampleNote}</p>}
      </div>
      <QrCard>Opens this website on your phone</QrCard>
    </Section>
  )
}
