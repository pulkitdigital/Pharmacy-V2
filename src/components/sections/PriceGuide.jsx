import { useStock } from '../../context/StockContext.jsx'
import { image, money } from '../../lib/stock.js'
import Section from '../ui/Section.jsx'

function Bar({ code, meaning, value, width, className }) {
  return (
    <div className="mt-4">
      <p className="mb-1"><b>{code}</b> {meaning}</p>
      <div className="flex items-center gap-3 pr-24">
        <div className={`h-11 rounded-md ${className}`} style={{ width: `${width}%` }} />
        <b className="-mr-24 font-display text-2xl">{money(value)}</b>
      </div>
    </div>
  )
}

export default function PriceGuide() {
  const example = useStock().items[0]
  return (
    <Section className="grid items-start gap-8 md:grid-cols-[1.35fr_1fr] md:gap-16">
      <div>
        <h2 className="text-3xl md:text-[38px]">What PTR and PTC mean</h2>
        <p className="mt-2 text-lg text-soft">Both prices are shown for every item, so you can see what the pharmacy paid and what you pay.</p>
        {example && (
          <>
            <Bar code="PTR" meaning="what the pharmacy paid" value={example.ptr} width={(example.ptr / example.ptc) * 100} className="bg-[#8ccbb0]" />
            <Bar code="PTC" meaning="what the patient pays" value={example.ptc} width={100} className="bg-brand" />
            <p className="mt-3.5 text-[14.5px] text-soft">Example: {example.brand}. PTC can never be more than the MRP on the pack.</p>
          </>
        )}
      </div>
      <img src={image('checking')} alt="Pharmacist taking medicine from the shelf" loading="lazy" width="900" height="660" className="w-full rounded-xl" />
    </Section>
  )
}
