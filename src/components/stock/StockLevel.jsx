import { LOW_STOCK } from '../../lib/stock.js'

export default function StockLevel({ qty }) {
  if (qty <= 0) return <span className="text-[15px] font-bold text-rx">Out of stock</span>
  if (qty < LOW_STOCK) return <span className="text-[15px] font-bold text-low">Only {qty} left</span>
  return <span className="text-[15px] font-bold text-brand">{qty} in stock</span>
}
