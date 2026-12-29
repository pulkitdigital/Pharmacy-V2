export default function Heading({ children, lead, action, className = 'mb-7' }) {
  return (
    <div className={`flex flex-wrap items-end justify-between gap-4 ${className}`}>
      <div>
        <h2 className="text-3xl md:text-[38px]">{children}</h2>
        {lead && <p className="mt-2 max-w-[62ch] text-lg text-soft">{lead}</p>}
      </div>
      {action}
    </div>
  )
}
