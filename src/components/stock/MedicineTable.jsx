import { money } from '../../lib/stock.js'
import RxBadge from './RxBadge.jsx'
import StockLevel from './StockLevel.jsx'

function Thumb({ src }) {
  return <img src={src} alt="" loading="lazy" width="54" height="42" className="h-10.5 w-13.5 flex-none rounded-md border border-line object-cover" />
}

function Row({ item }) {
  return (
    <tr className="border-b border-line">
      <td className="px-3 py-2.5 font-bold">
        <div className="flex items-center gap-3">
          <Thumb src={item.photo} />
          <span>{item.brand} {item.rx && <RxBadge />}</span>
        </div>
      </td>
      <td className="px-3">{item.generic}</td>
      <td className="px-3">{item.maker}</td>
      <td className="px-3 text-right tabular-nums">{money(item.ptr)}</td>
      <td className="px-3 text-right text-lg font-bold tabular-nums">{money(item.ptc)}</td>
      <td className="px-3 text-right whitespace-nowrap"><StockLevel qty={item.qty} /></td>
    </tr>
  )
}

function MobileRow({ item }) {
  const details = [
    ['Generic', item.generic],
    ['Maker', item.maker],
    ['PTR', money(item.ptr)],
    ['PTC', <b key="ptc" className="text-lg">{money(item.ptc)}</b>],
    ['Stock', <StockLevel key="stock" qty={item.qty} />],
  ]
  return (
    <li className="border-b border-line py-3.5">
      <p className="mb-1.5 flex items-center gap-3 text-[19px] leading-tight font-bold">
        <Thumb src={item.photo} />
        <span>{item.brand} {item.rx && <RxBadge />}</span>
      </p>
      <dl>
        {details.map(([label, value]) => (
          <div key={label} className="flex justify-between gap-4 py-0.5">
            <dt className="text-soft">{label}</dt>
            <dd className="text-right">{value}</dd>
          </div>
        ))}
      </dl>
    </li>
  )
}

export default function MedicineTable({ items }) {
  return (
    <>
      <table className="hidden w-full text-left md:table">
        <thead className="bg-mint text-[15px]">
          <tr>
            <th className="w-[30%] px-3 py-2.5">Brand</th>
            <th className="px-3">Generic name</th>
            <th className="px-3">Manufacturer</th>
            <th className="px-3 text-right">PTR</th>
            <th className="px-3 text-right">PTC</th>
            <th className="px-3 text-right">Stock</th>
          </tr>
        </thead>
        <tbody>{items.map((item) => <Row key={item.slug} item={item} />)}</tbody>
      </table>
      <ul className="md:hidden">{items.map((item) => <MobileRow key={item.slug} item={item} />)}</ul>
    </>
  )
}
