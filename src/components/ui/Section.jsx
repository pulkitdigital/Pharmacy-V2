import Container from './Container.jsx'

export default function Section({ tone = 'white', className = '', children, ...rest }) {
  return (
    <section className={`py-10 md:py-16 ${tone === 'mint' ? 'bg-mint' : ''}`} {...rest}>
      <Container className={className}>{children}</Container>
    </section>
  )
}
