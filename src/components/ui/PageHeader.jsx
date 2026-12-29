import { Link } from 'react-router-dom'
import Container from './Container.jsx'

export default function PageHeader({ title, children }) {
  return (
    <div className="bg-mint py-7 md:py-11">
      <Container>
        <p className="mb-2 text-[15px] text-soft">
          <Link to="/" className="underline">Home</Link> / {title}
        </p>
        <h1 className="text-4xl md:text-5xl">{title}</h1>
        <p className="mt-2 max-w-[66ch] text-lg text-soft">{children}</p>
      </Container>
    </div>
  )
}
