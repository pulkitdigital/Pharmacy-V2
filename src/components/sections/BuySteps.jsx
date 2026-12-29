import { FileText, Package, ReceiptText, UserRound } from 'lucide-react'
import { buySteps } from '../../data/guides.js'
import Section from '../ui/Section.jsx'
import Heading from '../ui/Heading.jsx'

const icons = { prescription: FileText, pharmacist: UserRound, pack: Package, bill: ReceiptText }

export default function BuySteps({ tone = 'white' }) {
  return (
    <Section tone={tone}>
      <Heading>How to buy a prescription medicine</Heading>
      <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {buySteps.map(({ icon, title, text }, i) => {
          const Icon = icons[icon]
          return (
            <li key={title} className="relative">
              {i < buySteps.length - 1 && <span aria-hidden="true" className="absolute top-10 -right-3 left-24 hidden border-t-3 border-dashed border-[#7cc7a6] lg:block" />}
              <span className={`mb-3.5 grid size-20 place-items-center rounded-full text-brand ${tone === 'mint' ? 'bg-white' : 'bg-[#d8f0e5]'}`}>
                <Icon className="size-9" aria-hidden="true" />
              </span>
              <h3 className="text-[21px] font-semibold">{title}</h3>
              <p className="mt-1 text-soft">{text}</p>
            </li>
          )
        })}
      </ol>
      <p className="mt-6 max-w-[66ch] text-[14.5px] text-soft">
        This website shows information only. Medicines are not sold online; a registered pharmacist dispenses them at the counter.
      </p>
    </Section>
  )
}
