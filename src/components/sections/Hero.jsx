import site from '../../data/site.json'
import { waLink } from '../../lib/links.js'
import { image } from '../../lib/stock.js'
import Button from '../ui/Button.jsx'

export default function Hero() {
  return (
    <section className="grid bg-mint md:grid-cols-2 lg:grid-cols-[1fr_1.1fr]">
      <div className="self-center px-4 py-9 sm:px-6 md:py-16 min-[78.75rem]:pl-[calc((100vw-1212px)/2)]">
        <h1 className="text-4xl md:text-[52px] md:leading-[1.05]">Your hospital pharmacy, open day and night</h1>
        <p className="mt-3 text-lg text-soft">
          Medicines, surgical items and advice from registered pharmacists at {site.hospital}. Check stock and price here before you come.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button to="/medicines">See medicines and prices</Button>
          <Button href={waLink()} variant="outline">Ask on WhatsApp</Button>
        </div>
      </div>
      <img
        src={image('hero')}
        alt="Pharmacist checking medicine stock"
        width="1300"
        height="948"
        fetchPriority="high"
        className="aspect-4/3 h-full max-h-[520px] w-full object-cover object-[60%_30%]"
      />
    </section>
  )
}
