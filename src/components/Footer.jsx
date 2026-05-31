import { MapPinned, MessageCircleMore } from 'lucide-react'
import { mapLink, quickLinks, socialLinks, whatsappHref } from '../data/content'

export function Footer() {
  return (
    <footer className="section-shell pb-10 pt-14">
      <div className="grid gap-8 rounded-[2.2rem] border border-white/10 bg-[#08111f]/86 p-6 md:grid-cols-[1.2fr_0.8fr_0.8fr] md:p-8">
        <div>
          <div className="flex items-center gap-4">
            <img
              src="/brand/src-survey-pro-logo.jpg"
              alt="SRC Survey Pro"
              className="h-16 w-16 rounded-2xl border border-white/10 object-cover object-left"
            />
            <div>
              <p className="font-display text-sm uppercase tracking-[0.28em] text-slate-400">SRC</p>
              <p className="font-display text-2xl font-semibold text-white">Survey Pro</p>
            </div>
          </div>
          <p className="mt-5 max-w-md text-sm leading-7 text-slate-300">
            Servicios profesionales de topografia para obras, arquitectura, agrimensura, loteos y desarrollos inmobiliarios.
          </p>
        </div>

        <div>
          <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Contacto</p>
          <div className="mt-5 grid gap-4 text-sm text-slate-300">
            <a href={whatsappHref} target="_blank" rel="noreferrer" className="flex items-center gap-3 transition hover:text-white">
              <MessageCircleMore size={18} className="text-brand-green" />
              WhatsApp: 3875 100885
            </a>
            <a href={mapLink} target="_blank" rel="noreferrer" className="flex items-start gap-3 transition hover:text-white">
              <MapPinned size={18} className="mt-1 text-brand-blue-light" />
              Ver ubicacion en Google Maps
            </a>
          </div>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-1">
          <div>
            <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Links rapidos</p>
            <div className="mt-5 grid gap-3">
              {quickLinks.map((link) => (
                <a key={link.href} href={link.href} className="text-sm text-slate-300 transition hover:text-white">
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Redes</p>
            <div className="mt-5 grid gap-3">
              {socialLinks.map((link) => (
                <a key={link.label} href={link.href} className="text-sm text-slate-300 transition hover:text-white">
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-2 px-2 text-xs uppercase tracking-[0.2em] text-slate-500 md:flex-row md:items-center md:justify-between">
        <p>© 2026 SRC Survey Pro. Todos los derechos reservados.</p>
        <p>Landing optimizada para Netlify, mobile y desktop.</p>
      </div>
    </footer>
  )
}
