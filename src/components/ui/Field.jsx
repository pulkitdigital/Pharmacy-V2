export const control =
  'min-h-12 w-full rounded-lg border-[1.5px] border-[#9dbdb0] bg-white px-3.5 py-2 text-ink placeholder:text-[#5e776f]'

export function Field({ label, as: Tag = 'input', ...rest }) {
  return (
    <label className="grid gap-1.5 font-medium">
      {label}
      <Tag className={control} {...rest} />
    </label>
  )
}
