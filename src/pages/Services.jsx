import site from '../data/site.json'
import { image } from '../lib/stock.js'
import { usePageMeta } from '../hooks/usePageMeta.js'
import PageHeader from '../components/ui/PageHeader.jsx'
import Section from '../components/ui/Section.jsx'
import Card from '../components/ui/Card.jsx'
import StorageGuide from '../components/sections/StorageGuide.jsx'
import BuySteps from '../components/sections/BuySteps.jsx'
import VisitSection from '../components/sections/VisitSection.jsx'

const photo = 'h-40 w-full rounded-xl object-cover object-[50%_25%] sm:h-60 lg:h-72'

export default function Services() {
  usePageMeta('Services', `Ward supply, OPD counter, emergency medicines, cold storage and discharge medicines at ${site.name}.`)
  return (
    <>
      <PageHeader title="Services">For patients of {site.hospital} and anyone with a valid prescription.</PageHeader>
      <Section>
        <div className="mb-7 grid grid-cols-2 gap-3.5 md:grid-cols-[1.5fr_1fr_1.5fr]">
          <img src={image('counter')} alt="Pharmacist at the counter" className={`${photo} col-span-2 md:col-span-1`} />
          <img src={image('advice')} alt="Pharmacist giving advice" className={photo} />
          <img src={image('checking')} alt="Pharmacist picking medicine from the shelf" className={photo} />
        </div>
        <div className="grid gap-4.5 md:grid-cols-2">
          {site.services.map(({ title, short, points }) => (
            <Card key={title}>
              <h2 className="text-[27px]">{title}</h2>
              <p className="mt-1.5 text-soft">{short}</p>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 marker:text-brand">
                {points.map((point) => <li key={point}>{point}</li>)}
              </ul>
            </Card>
          ))}
        </div>
      </Section>
      <StorageGuide />
      <BuySteps />
      <VisitSection />
    </>
  )
}
