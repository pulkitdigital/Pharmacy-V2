import site from '../data/site.json'
import { address } from '../lib/links.js'
import { usePageMeta } from '../hooks/usePageMeta.js'
import PageHeader from '../components/ui/PageHeader.jsx'
import Section from '../components/ui/Section.jsx'
import Heading from '../components/ui/Heading.jsx'
import DetailList from '../components/ui/DetailList.jsx'
import QrCard from '../components/sections/QrCard.jsx'
import PharmacistGrid from '../components/sections/PharmacistGrid.jsx'
import Helplines from '../components/sections/Helplines.jsx'

export default function Licence() {
  usePageMeta('Drug licence and pharmacists', `Drug licence numbers, licence holder, premises and registered pharmacists of ${site.name}, ${site.city}.`)
  return (
    <>
      <PageHeader title="Drug licence and pharmacists">Check these details against the licence displayed at the counter.</PageHeader>
      <Section className="grid items-start gap-8 md:grid-cols-[1.35fr_1fr] md:gap-16">
        <DetailList
          items={[
            { label: 'Pharmacy name', value: site.name },
            { label: 'Form 20 licence', value: site.form20 },
            { label: 'Form 21 licence', value: site.form21 },
            { label: 'Valid up to', value: site.valid },
            { label: 'Licence holder', value: site.holder },
            { label: 'Licensed premises', value: address },
          ]}
        />
        <QrCard>{site.url}</QrCard>
      </Section>
      <Section tone="mint">
        <Heading>Registered pharmacists</Heading>
        <PharmacistGrid />
        {site.sampleNote && <p className="mt-5 text-[14.5px] text-soft">{site.sampleNote}</p>}
      </Section>
      <Helplines />
    </>
  )
}
