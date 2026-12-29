import { waLink } from '../../lib/links.js'
import { money } from '../../lib/stock.js'
import Button from '../ui/Button.jsx'
import RxBadge from './RxBadge.jsx'
import StockLevel from './StockLevel.jsx'

export default function MedicineCard({ item }) {
  return (
    <article className="flex flex-col rounded-xl border border-line bg-white p-3">
      <div className="relative mb-3.5 overflow-hidden rounded-lg border border-line">
        <img src={item.photo} alt="" loading="lazy" width="640" height="480" className="aspect-4/3 w-full object-cover" />
        {item.rx && <RxBadge className="absolute top-2 left-2" />}
      </div>
      <h3 className="text-[19px] font-semibold">{item.brand}</h3>
      <p className="mt-1 text-[15.5px] leading-snug">{item.generic}</p>
      <p className="mt-1 mb-2 text-[14.5px] text-soft">{item.maker}</p>
      <StockLevel qty={item.qty} />
      <p className="mt-auto flex flex-wrap items-baseline gap-x-2.5 pt-2.5 pb-3">
        <b className="font-display text-[25px]">{money(item.ptc)}</b>
        <span className="text-[14.5px] text-soft">PTR {money(item.ptr)}</span>
      </p>
      <Button href={waLink(`Hello, is this available: ${item.brand}?`)} variant="outline" className="min-h-11 px-1! text-base">
        Ask on WhatsApp
      </Button>
    </article>
  )
}
