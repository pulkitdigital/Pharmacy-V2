import { Link } from 'react-router-dom'
import site from '../../data/site.json'
import { asset } from '../../lib/links.js'

export default function Logo() {
  return (
    <Link to="/" className="mr-auto flex min-w-0 flex-1 items-center gap-2.5 font-display text-lg leading-tight font-bold sm:text-[21px] lg:flex-none">
      <img src={asset('icon.svg')} alt="" className="size-10" />
      {site.name}
    </Link>
  )
}
