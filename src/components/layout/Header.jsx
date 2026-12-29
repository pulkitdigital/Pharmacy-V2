import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { mainNav } from '../../data/navigation.js'
import { telHref } from '../../lib/links.js'
import Container from '../ui/Container.jsx'
import Button from '../ui/Button.jsx'
import Logo from './Logo.jsx'
import SearchBar from './SearchBar.jsx'

export default function Header() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const onStockPage = pathname.startsWith('/medicines')

  useEffect(() => setOpen(false), [pathname])

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-white print:hidden">
      <Container className="flex flex-wrap items-center gap-2.5 py-3.5 lg:flex-nowrap lg:gap-5">
        <Logo />
        {!onStockPage && <SearchBar className="order-last flex w-full lg:order-none lg:max-w-[560px]" />}
        <Button href={telHref} variant="outline" className="max-sm:hidden">Call</Button>
        <button
          type="button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}
          className="grid size-12 place-items-center rounded-lg border-2 border-line hover:border-brand lg:hidden"
        >
          {open ? <X /> : <Menu />}
        </button>
      </Container>

      <nav aria-label="Main" className="hidden border-t border-line lg:block">
        <Container className="flex gap-7">
          {mainNav.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `border-b-3 py-2.5 ${isActive ? 'border-brand font-bold text-brand' : 'border-transparent font-medium hover:text-brand'}`
              }
            >
              {label}
            </NavLink>
          ))}
        </Container>
      </nav>

      {open && (
        <nav id="mobile-menu" aria-label="Menu" className="absolute inset-x-0 top-full border-y border-line bg-white shadow-xl lg:hidden">
          <Container className="grid divide-y divide-line pb-3">
            {mainNav.map(({ to, label }) => (
              <NavLink key={to} to={to} end={to === '/'} onClick={() => setOpen(false)} className={({ isActive }) => `py-3.5 ${isActive ? 'font-bold text-brand' : 'font-medium'}`}>
                {label}
              </NavLink>
            ))}
          </Container>
        </nav>
      )}
    </header>
  )
}
