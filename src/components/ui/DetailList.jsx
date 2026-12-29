export default function DetailList({ items }) {
  return (
    <dl className="divide-y divide-line rounded-xl border border-line bg-white px-5 py-1">
      {items.map(({ label, value }) => (
        <div key={label} className="grid gap-x-4 py-3 sm:grid-cols-[9.5em_1fr]">
          <dt className="text-soft">{label}</dt>
          <dd className="font-bold wrap-anywhere">{value}</dd>
        </div>
      ))}
    </dl>
  )
}
