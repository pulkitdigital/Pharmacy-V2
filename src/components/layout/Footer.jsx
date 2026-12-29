import { Link } from 'react-router-dom'
import site from '../../data/site.json'
import { footerNav } from '../../data/navigation.js'
import { useStock } from '../../context/StockContext.jsx'
import { address } from '../../lib/links.js'
import Container from '../ui/Container.jsx'

export default function Footer() {
  const { updated } = useStock()
  return (
    <footer className="border-t-4 border-brand bg-[#f3faf7] pt-9 pb-24 text-[15.5px] print:hidden">
      <Container className="grid grid-cols-2 gap-7 md:grid-cols-[1.7fr_1fr_1fr]">
        <div className="col-span-2 md:col-span-1">
          <b>{site.name}</b>
          <p>{address}</p>
          <p>Form 20: {site.form20}</p>
          <p>Form 21: {site.form21}</p>
        </div>
        {footerNav.map((links, i) => (
          <ul key={i}>
            {links.map(({ to, label }) => (
              <li key={to}>
                <Link to={to} className="block py-1.5 hover:text-brand">{label}</Link>
              </li>
            ))}
          </ul>
        ))}
        <p className="col-span-full border-t border-line pt-3.5 text-soft">
          {updated && `Stock updated ${updated}. `}Prices are for information and may change with new stock.
        </p>
      </Container>
    </footer>
  )
}
