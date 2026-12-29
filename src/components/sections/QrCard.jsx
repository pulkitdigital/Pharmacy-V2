import Card from '../ui/Card.jsx'
import QrCode from '../QrCode.jsx'

export default function QrCard({ children }) {
  return (
    <Card className="text-center">
      <QrCode className="mx-auto w-full max-w-[220px]" />
      <h3 className="mt-2 text-[21px] font-semibold">Scan at the counter</h3>
      <p className="mt-1 wrap-anywhere">{children}</p>
    </Card>
  )
}
