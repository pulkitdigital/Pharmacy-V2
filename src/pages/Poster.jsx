import { Printer } from 'lucide-react'
import site from '../data/site.json'
import { usePageMeta } from '../hooks/usePageMeta.js'
import Container from '../components/ui/Container.jsx'
import Button from '../components/ui/Button.jsx'
import QrCode from '../components/QrCode.jsx'

export default function Poster() {
  usePageMeta('Counter QR poster', `Printable counter poster with the QR code of ${site.name}.`)
  return (
    <Container className="py-10">
      <div className="mb-8 print:hidden">
        <h1 className="text-4xl md:text-5xl">Counter QR poster</h1>
        <p className="mt-2 mb-5 text-lg text-soft">Print this page on A4 and place it at the billing counter. Only the poster prints.</p>
        <Button onClick={() => window.print()}><Printer className="size-5" aria-hidden="true" /> Print poster</Button>
      </div>
      <article className="mx-auto max-w-[720px] border-2 border-brand text-center [print-color-adjust:exact]">
        <header className="bg-brand px-6 py-7 text-white">
          <h2 className="text-4xl">{site.name}</h2>
          <p className="mt-2 text-xl">Form 20: {site.form20}<br />Form 21: {site.form21}</p>
        </header>
        <div className="px-6 py-7 text-xl">
          <QrCode className="mx-auto w-4/5 max-w-[340px]" />
          <p className="mt-2 font-display text-3xl font-bold wrap-anywhere">{site.url.replace(/^https?:\/\//, '')}</p>
          <p lang="hi" className="mt-3 font-bold">दवा का स्टॉक, कीमत, लाइसेंस और फार्मासिस्ट की जानकारी देखने के लिए स्कैन करें</p>
          <p className="mt-2">Scan to see medicine stock, prices, our licence and pharmacists</p>
        </div>
        <p className="bg-mint px-6 py-4 text-lg"><span lang="hi">शिकायत के लिए</span> / Complaints: UP FSDA <b className="whitespace-nowrap">1800 180 5533</b></p>
      </article>
    </Container>
  )
}
