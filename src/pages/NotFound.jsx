import { usePageMeta } from '../hooks/usePageMeta.js'
import PageHeader from '../components/ui/PageHeader.jsx'
import Section from '../components/ui/Section.jsx'
import Button from '../components/ui/Button.jsx'

export default function NotFound() {
  usePageMeta('Page not found', 'This page does not exist.')
  return (
    <>
      <PageHeader title="This page does not exist">Go to the medicine list or call the pharmacy.</PageHeader>
      <Section><Button to="/medicines">Medicines and prices</Button></Section>
    </>
  )
}
