import { MessageCircle } from 'lucide-react'
import { waLink } from '../../lib/links.js'

export default function WhatsAppButton() {
  return (
    <a
      href={waLink()}
      aria-label="Ask on WhatsApp"
      className="fixed right-4 bottom-4 z-10 flex h-13 min-w-13 items-center justify-center gap-2 rounded-full bg-brand font-bold text-white shadow-lg hover:bg-brand-dark sm:px-5 print:hidden"
    >
      <MessageCircle aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  )
}
