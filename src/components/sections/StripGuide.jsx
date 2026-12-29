import site from '../../data/site.json'
import { stripPoints } from '../../data/guides.js'
import MedicineStrip from '../MedicineStrip.jsx'
import Section from '../ui/Section.jsx'
import Heading from '../ui/Heading.jsx'

export default function StripGuide() {
  return (
    <Section>
      <Heading lead="Check these six things before you leave the counter.">How to read your medicine strip</Heading>
      <div className="grid items-center gap-6 md:grid-cols-2 md:gap-14">
        <MedicineStrip />
        <ol className="grid gap-3.5">
          {stripPoints.map(({ title, text }, i) => (
            <li key={title} className="flex gap-3.5 leading-snug">
              <span className="grid size-8.5 flex-none place-items-center rounded-full bg-brand font-bold text-white">{i + 1}</span>
              <p><b className="block">{title}</b><span className="text-soft">{text}</span></p>
            </li>
          ))}
        </ol>
      </div>
      {site.sampleNote && <p className="mt-4 text-[14.5px] text-soft">Sample strip. Brand, batch and price are made up.</p>}
    </Section>
  )
}
