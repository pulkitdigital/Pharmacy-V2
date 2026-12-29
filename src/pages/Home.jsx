import site from '../data/site.json'
import { usePageMeta } from '../hooks/usePageMeta.js'
import Section from '../components/ui/Section.jsx'
import Heading from '../components/ui/Heading.jsx'
import Button from '../components/ui/Button.jsx'
import Card from '../components/ui/Card.jsx'
import Hero from '../components/sections/Hero.jsx'
import TrustBar from '../components/sections/TrustBar.jsx'
import CategoryGrid from '../components/sections/CategoryGrid.jsx'
import FeaturedMedicines from '../components/sections/FeaturedMedicines.jsx'
import PriceGuide from '../components/sections/PriceGuide.jsx'
import BuySteps from '../components/sections/BuySteps.jsx'
import StripGuide from '../components/sections/StripGuide.jsx'
import LicenceSummary from '../components/sections/LicenceSummary.jsx'
import PharmacistGrid from '../components/sections/PharmacistGrid.jsx'
import StorageGuide from '../components/sections/StorageGuide.jsx'
import VisitSection from '../components/sections/VisitSection.jsx'

export default function Home() {
  usePageMeta('', `Check medicine stock and prices, drug licence and registered pharmacists at ${site.name}, ${site.city}.`)
  return (
    <>
      <Hero />
      <TrustBar />
      <CategoryGrid />
      <FeaturedMedicines />
      <PriceGuide />
      <BuySteps tone="mint" />
      <StripGuide />
      <LicenceSummary />
      <Section>
        <Heading>Our pharmacists</Heading>
        <PharmacistGrid />
      </Section>
      <StorageGuide />
      <Section>
        <Heading action={<Button to="/services" variant="outline">Services in detail</Button>}>Services</Heading>
        <div className="grid gap-4.5 sm:grid-cols-2 lg:grid-cols-3">
          {site.services.map(({ title, short }) => (
            <Card key={title}>
              <h3 className="text-[21px] font-semibold">{title}</h3>
              <p className="mt-1.5 text-soft">{short}</p>
            </Card>
          ))}
        </div>
      </Section>
      <VisitSection />
    </>
  )
}
