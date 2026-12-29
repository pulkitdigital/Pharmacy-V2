import { UserRound } from 'lucide-react'
import site from '../../data/site.json'
import { asset } from '../../lib/links.js'

// Add "photo": "photos/name.jpg" in site.json to show the real photo.
export default function PharmacistGrid() {
  return (
    <div className="grid gap-4.5 sm:grid-cols-2 lg:grid-cols-3">
      {site.pharmacists.map(({ name, reg, role, shift, photo }) => (
        <article key={reg} className="flex items-center gap-4 rounded-xl border border-line bg-white p-3.5">
          {photo ? (
            <img src={asset(photo)} alt={name} className="h-29 w-24 flex-none rounded-lg object-cover" />
          ) : (
            <span className="grid h-29 w-24 flex-none place-items-center rounded-lg bg-[#d8f0e5] text-brand"><UserRound className="size-12" aria-label="Photo to be added" /></span>
          )}
          <div>
            <h3 className="text-[21px] font-semibold">{name}</h3>
            <p>{role}</p>
            <p>Reg. no. <b>{reg}</b></p>
            <p>On duty {shift}</p>
          </div>
        </article>
      ))}
    </div>
  )
}
