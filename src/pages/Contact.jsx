import site from '../data/site.json'
import { address, mapsLink, telHref } from '../lib/links.js'
import { usePageMeta } from '../hooks/usePageMeta.js'
import PageHeader from '../components/ui/PageHeader.jsx'
import Section from '../components/ui/Section.jsx'
import Button from '../components/ui/Button.jsx'
import DetailList from '../components/ui/DetailList.jsx'
import EnquiryForm from '../components/EnquiryForm.jsx'

export default function Contact() {
  usePageMeta('Contact', `Phone, WhatsApp, address and counter hours of ${site.name}, ${site.city}.`)
  return (
    <>
      <PageHeader title="Contact the pharmacy">Call for anything urgent. Use WhatsApp to check if a medicine is available.</PageHeader>
      <Section className="grid items-start gap-10 md:grid-cols-2 md:gap-16">
        <div>
          <h2 className="mb-5 text-3xl">Ask about a medicine</h2>
          <EnquiryForm />
        </div>
        <div>
          <p className="font-display text-4xl font-bold text-brand">{site.phone}</p>
          <p className="mt-1 mb-5">{site.email}</p>
          <DetailList
            items={[
              { label: 'Address', value: address },
              { label: 'Where to find us', value: site.where },
              { label: 'Counter hours', value: site.hours },
              { label: 'Payment', value: site.payment },
            ]}
          />
          <div className="mt-6 flex flex-wrap gap-3">
            <Button href={telHref}>Call pharmacy</Button>
            <Button href={mapsLink} variant="outline">Open in Google Maps</Button>
          </div>
        </div>
      </Section>
    </>
  )
}
