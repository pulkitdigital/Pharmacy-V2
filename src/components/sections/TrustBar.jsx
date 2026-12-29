import { Clock, ReceiptText, Snowflake, UserRound } from 'lucide-react'
import site from '../../data/site.json'
import Container from '../ui/Container.jsx'

const points = [
  { Icon: Clock, title: `Open ${site.hours}`, text: site.where },
  { Icon: UserRound, title: 'Registered pharmacists', text: 'One on every shift' },
  { Icon: ReceiptText, title: 'Clear prices', text: 'Purchase and patient price shown' },
  { Icon: Snowflake, title: 'Cold storage', text: 'For insulin and vaccines' },
]

export default function TrustBar() {
  return (
    <div className="border-b border-line py-6">
      <Container className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {points.map(({ Icon, title, text }) => (
          <div key={title} className="flex items-center gap-3 leading-snug">
            <span className="grid size-11 flex-none place-items-center rounded-full bg-[#d8f0e5] text-brand"><Icon aria-hidden="true" /></span>
            <p><b className="block">{title}</b><span className="text-[15px] text-soft">{text}</span></p>
          </div>
        ))}
      </Container>
    </div>
  )
}
