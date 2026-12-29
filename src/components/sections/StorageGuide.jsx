import { storageZones } from '../../data/guides.js'
import Section from '../ui/Section.jsx'
import Heading from '../ui/Heading.jsx'

// Width of each band is its share of a 0 to 40 °C scale.
const bands = [
  { size: 2, color: '#8fb8d8' },
  { size: 6, color: storageZones[0].color },
  { size: 17, color: storageZones[1].color },
  { size: 5, color: '#a9cf74' },
  { size: 10, color: storageZones[2].color },
]

export default function StorageGuide() {
  return (
    <Section tone="mint">
      <Heading>Where to keep your medicines at home</Heading>
      <div className="rounded-xl bg-white p-5 md:p-8">
        <div role="img" aria-label="Temperature scale from 0 to 40 degrees Celsius">
          <div className="flex h-8.5 overflow-hidden rounded-full">
            {bands.map(({ size, color }) => <span key={color} style={{ flex: size, background: color }} />)}
          </div>
          <div className="relative h-9 font-bold">
            {[2, 8, 25, 30].map((t) => <span key={t} className="absolute top-1 -translate-x-1/2" style={{ left: `${(t / 40) * 100}%` }}>{t}°</span>)}
            <span className="absolute top-1 right-0">40°</span>
          </div>
        </div>
        <div className="mt-2 grid gap-5 md:grid-cols-3">
          {storageZones.map(({ range, place, color, text }) => (
            <div key={place} className="border-t-4 pt-3" style={{ borderColor: color }}>
              <h3 className="text-xl font-semibold">{range}</h3>
              <p className="font-bold">{place}</p>
              <p className="text-soft">{text}</p>
            </div>
          ))}
        </div>
      </div>
      <p className="mt-4 text-[14.5px] text-soft">Always follow the storage line printed on your own pack.</p>
    </Section>
  )
}
