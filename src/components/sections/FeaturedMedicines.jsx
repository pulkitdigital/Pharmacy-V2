import { useStock } from '../../context/StockContext.jsx'
import Section from '../ui/Section.jsx'
import Heading from '../ui/Heading.jsx'
import Button from '../ui/Button.jsx'
import MedicineCard from '../stock/MedicineCard.jsx'
import StockNotes from '../stock/StockNotes.jsx'
import StockStatus from '../stock/StockStatus.jsx'

export default function FeaturedMedicines({ count = 8 }) {
  const { items, updated } = useStock()
  return (
    <Section tone="mint">
      <Heading lead={updated && `Stock updated ${updated}`} action={<Button to="/medicines">See all {items.length || ''} items</Button>}>
        In the pharmacy this week
      </Heading>
      <StockStatus>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4.5 lg:grid-cols-4">
          {items.slice(0, count).map((item) => <MedicineCard key={item.slug} item={item} />)}
        </div>
        <StockNotes />
      </StockStatus>
    </Section>
  )
}
