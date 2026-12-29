import { Link } from 'react-router-dom'

const base =
  'inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border-2 border-brand px-5 text-center font-bold transition-colors'
const variants = {
  solid: 'bg-brand text-white hover:border-brand-dark hover:bg-brand-dark',
  outline: 'bg-white text-brand hover:bg-mint',
}

// to = page inside the site, href = phone, WhatsApp or another site
export default function Button({ to, href, variant = 'solid', className = '', ...rest }) {
  const classes = `${base} ${variants[variant]} ${className}`
  if (to) return <Link to={to} className={classes} {...rest} />
  if (href) return <a href={href} className={classes} {...rest} />
  return <button className={classes} {...rest} />
}
