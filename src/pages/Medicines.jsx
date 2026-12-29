import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import site from '../data/site.json'
import { useStock } from '../context/StockContext.jsx'
import { usePageMeta } from '../hooks/usePageMeta.js'
import { matches, sortItems } from '../lib/stock.js'
import PageHeader from '../components/ui/PageHeader.jsx'
import Section from '../components/ui/Section.jsx'
import { control } from '../components/ui/Field.jsx'
import CategoryFilter from '../components/stock/CategoryFilter.jsx'
import MedicineTable from '../components/stock/MedicineTable.jsx'
import StockNotes from '../components/stock/StockNotes.jsx'
import StockStatus from '../components/stock/StockStatus.jsx'
import VisitSection from '../components/sections/VisitSection.jsx'

export default function Medicines() {
  usePageMeta('Medicines and prices', `Weekly medicine stock at ${site.name} with manufacturer, brand, generic name, PTR and PTC for every item.`)
  const { items, updated } = useStock()
  const [params, setParams] = useSearchParams()
  const [order, setOrder] = useState('')
  const query = params.get('q') ?? ''
  const category = params.get('category') ?? ''

  // Search and category live in the URL, so a filtered list can be shared.
  function update(key, value) {
    setParams((prev) => {
      const next = new URLSearchParams(prev)
      if (value) next.set(key, value)
      else next.delete(key)
      return next
    }, { replace: true })
  }

  const categories = useMemo(() => [...new Set(items.map((i) => i.category))], [items])
  const shown = useMemo(
    () => sortItems(items.filter((i) => (!category || i.category === category) && matches(i, query)), order),
    [items, category, query, order],
  )

  return (
    <>
      <PageHeader title="Medicines and prices">{updated && `Stock updated ${updated}. `}The list is refreshed every week.</PageHeader>
      <Section className="grid items-start gap-5 lg:grid-cols-[230px_1fr] lg:gap-8">
        <CategoryFilter categories={categories} value={category} onChange={(name) => update('category', name)} />
        <div className="min-w-0">
          <div className="mb-2 flex flex-wrap gap-2.5">
            <input type="search" value={query} onChange={(e) => update('q', e.target.value)} aria-label="Search stock" placeholder="Search brand, generic or maker" className={`${control} flex-[1_1_240px]`} />
            <select value={order} onChange={(e) => setOrder(e.target.value)} aria-label="Sort" className={`${control} flex-[1_1_200px] sm:max-w-[230px]`}>
              <option value="">Pharmacy order</option>
              <option value="name">Brand, A to Z</option>
              <option value="price">Lowest patient price</option>
            </select>
          </div>
          <StockStatus>
            <p aria-live="polite" className="mb-1.5 text-[14.5px] text-soft">Showing {shown.length} of {items.length} items</p>
            {shown.length > 0 ? (
              <MedicineTable items={shown} />
            ) : (
              <p className="py-6 text-lg">Not in this week's list. Call {site.phone} and the pharmacist will check for you.</p>
            )}
            <StockNotes />
          </StockStatus>
        </div>
      </Section>
      <VisitSection />
    </>
  )
}
