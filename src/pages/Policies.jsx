import site from '../data/site.json'
import { policies, privacy } from '../data/policies.js'
import { usePageMeta } from '../hooks/usePageMeta.js'
import PageHeader from '../components/ui/PageHeader.jsx'
import Section from '../components/ui/Section.jsx'
import Heading from '../components/ui/Heading.jsx'
import Card from '../components/ui/Card.jsx'

function Group({ id, title, items, tone }) {
  return (
    <Section id={id} tone={tone}>
      <Heading>{title}</Heading>
      <div className="grid gap-4.5 sm:grid-cols-2">
        {items.map((item) => (
          <Card key={item.title}>
            <h3 className="text-[21px] font-semibold">{item.title}</h3>
            <p className="mt-1.5 text-soft">{item.text}</p>
          </Card>
        ))}
      </div>
    </Section>
  )
}

export default function Policies() {
  usePageMeta('Returns and policies', `Returns, prescription, price and privacy policies of ${site.name}.`)
  return (
    <>
      <PageHeader title="Returns and policies">How returns, prescriptions, prices and your information are handled.</PageHeader>
      <Section id="returns">
        <Heading>Returns</Heading>
        <ul className="list-disc space-y-2 pl-5 text-lg marker:text-brand">
          {site.returns.map((rule) => <li key={rule}>{rule}</li>)}
        </ul>
      </Section>
      <Group id="policies" title="Prescriptions, prices and stock" items={policies} tone="mint" />
      <Group id="privacy" title="Privacy" items={privacy} />
    </>
  )
}
