import { MessageCircleMore } from 'lucide-react'
import { whatsappHref } from '../data/content'

export function WhatsAppFloat() {
  return (
    <a
      href={whatsappHref}
      target="_blank"
      rel="noreferrer"
      aria-label="Abrir WhatsApp"
      className="fixed bottom-5 right-5 z-50 inline-flex h-16 w-16 items-center justify-center rounded-full border border-brand-green/[0.35] bg-brand-green text-slate-950 shadow-[0_20px_55px_rgba(79,209,143,0.42)] transition hover:scale-105"
    >
      <MessageCircleMore size={28} />
    </a>
  )
}
