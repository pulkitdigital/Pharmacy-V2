import site from '../data/site.json'
import { image } from '../lib/stock.js'
import { usePageMeta } from '../hooks/usePageMeta.js'
import PageHeader from '../components/ui/PageHeader.jsx'
import Section from '../components/ui/Section.jsx'
import Heading from '../components/ui/Heading.jsx'
import Button from '../components/ui/Button.jsx'
import Card from '../components/ui/Card.jsx'
import DetailList from '../components/ui/DetailList.jsx'
import VisitSection from '../components/sections/VisitSection.jsx'

export default function About() {
  usePageMeta('About', `About ${site.name}, the in-house pharmacy of ${site.hospital}, ${site.city}.`)
  const [intro, ...more] = site.about
  return (
    <>
      <PageHeader title="About the pharmacy">{intro}</PageHeader>
      <Section>
        <div className="grid items-start gap-8 md:grid-cols-[1.35fr_1fr] md:gap-16">
          <div>
            <h2 className="text-3xl md:text-[38px]">Licensed, staffed and open about prices</h2>
            {more.map((text) => <p key={text} className="mt-3 text-lg text-soft">{text}</p>)}
            <div className="mt-6 flex flex-wrap gap-3">
              <Button to="/licence">Licence and pharmacists</Button>
              <Button to="/medicines" variant="outline">Stock and prices</Button>
            </div>
          </div>
          <DetailList
            items={[
              { label: 'Hospital', value: site.hospital },
              { label: 'Licence holder', value: site.holder },
              { label: 'Counter hours', value: site.hours },
              { label: 'Pharmacists', value: site.pharmacists.length },
            ]}
          />
        </div>
        <img src={image('counter')} alt="Pharmacists at work behind the counter" className="mt-9 h-56 w-full rounded-xl object-cover object-[50%_30%] md:h-[440px]" />
      </Section>
      <Section tone="mint">
        <Heading>How we work</Heading>
        <div className="grid gap-4.5 sm:grid-cols-2">
          {site.practices.map(({ title, text }) => (
            <Card key={title}>
              <h3 className="text-[21px] font-semibold">{title}</h3>
              <p className="mt-1.5 text-soft">{text}</p>
            </Card>
          ))}
        </div>
      </Section>
      <VisitSection tone="white" />
    </>
  )
}
