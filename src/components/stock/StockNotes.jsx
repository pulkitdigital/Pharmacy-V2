import site from '../../data/site.json'
import RxBadge from './RxBadge.jsx'

export default function StockNotes() {
  return (
    <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-1.5 text-[14.5px] text-soft">
      <li><RxBadge /> Needs a valid prescription</li>
      <li>PTC is what the patient pays, PTR is what the pharmacy paid</li>
      <li>Prices per pack or unit shown</li>
      <li>Photos are for reference; the actual pack may look different</li>
      {site.sampleNote && <li>Sample stock: brands, makers, prices and quantities are made up</li>}
    </ul>
  )
}
