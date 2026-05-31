import { motion } from 'framer-motion'
import {
  BadgeCheck,
  Building2,
  Calculator,
  Crosshair,
  FileSpreadsheet,
  Map,
  Mountain,
  Ruler,
  Satellite,
} from 'lucide-react'
import { SectionHeading } from './SectionHeading'
import { services } from '../data/content'

const icons = {
  BadgeCheck,
  Building2,
  Calculator,
  Crosshair,
  FileSpreadsheet,
  Map,
  Mountain,
  Ruler,
  Satellite,
}

export function Services() {
  return (
    <section id="servicios" className="section-shell">
      <SectionHeading
        eyebrow="Servicios"
        title="Cobertura técnica para relevamientos, obras y gestión territorial"
        description="Una propuesta pensada para clientes que necesitan precisión, lectura profesional del terreno y entregables útiles para avanzar."
      />

      <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {services.map((service, index) => {
          const Icon = icons[service.icon]

          return (
            <motion.article
              key={service.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: index * 0.05, ease: 'easeOut' }}
              className="group glass-panel relative overflow-hidden rounded-[1.8rem] p-6"
            >
              <div className="absolute inset-x-0 top-0 h-1 bg-[linear-gradient(90deg,rgba(79,209,143,0),rgba(79,209,143,0.95),rgba(29,122,197,0.9),rgba(29,122,197,0))] opacity-60 transition duration-500 group-hover:opacity-100" />
              <div className="flex items-start justify-between gap-5">
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-white/12 bg-white/[0.08] text-brand-green shadow-[0_18px_50px_rgba(79,209,143,0.15)]">
                  <Icon size={26} />
                </div>
                <span className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-xs uppercase tracking-[0.22em] text-slate-400">
                  {service.metric}
                </span>
              </div>
              <h3 className="mt-6 text-xl font-semibold text-white">{service.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-300">{service.description}</p>
            </motion.article>
          )
        })}
      </div>
    </section>
  )
}
