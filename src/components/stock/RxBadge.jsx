export default function RxBadge({ className = '' }) {
  return (
    <span title="Needs a valid prescription" className={`inline-block rounded bg-rx px-1.5 py-0.5 text-[13px] leading-tight font-bold text-white ${className}`}>
      Rx
    </span>
  )
}
