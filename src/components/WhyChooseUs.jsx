import { motion } from 'framer-motion'
import { BadgeCheck, Compass, Cpu, MessagesSquare, Radar, TimerReset } from 'lucide-react'
import { benefits } from '../data/content'
import { SectionHeading } from './SectionHeading'

const icons = { BadgeCheck, Compass, Cpu, MessagesSquare, Radar, TimerReset }

export function WhyChooseUs() {
  return (
    <section id="nosotros" className="section-shell">
      <div className="grid gap-12 lg:grid-cols-[0.92fr_1.08fr]">
        <div>
          <SectionHeading
            eyebrow="Por que elegirnos"
            title="Tecnica, criterio de campo y una presencia profesional que transmite confianza"
            description="La landing comunica un servicio orientado a decisiones serias de obra: datos claros, ejecucion ordenada y acompanamiento cercano."
          />

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="glass-panel rounded-[1.6rem] p-5">
              <p className="font-display text-4xl font-semibold text-white">+98%</p>
              <p className="mt-2 text-sm leading-6 text-slate-300">entregas alineadas a plazos acordados</p>
            </div>
            <div className="glass-panel rounded-[1.6rem] p-5">
              <p className="font-display text-4xl font-semibold text-white">GPS</p>
              <p className="mt-2 text-sm leading-6 text-slate-300">lectura territorial con enfoque tecnico</p>
            </div>
            <div className="glass-panel rounded-[1.6rem] p-5">
              <p className="font-display text-4xl font-semibold text-white">24h</p>
              <p className="mt-2 text-sm leading-6 text-slate-300">para responder consultas iniciales</p>
            </div>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {benefits.map((benefit, index) => {
            const Icon = icons[benefit.icon]

            return (
              <motion.article
                key={benefit.title}
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: index * 0.05, ease: 'easeOut' }}
                className="glass-panel rounded-[1.8rem] p-6"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-brand-blue-light/[0.20] bg-brand-blue-light/[0.10] text-brand-blue-light">
                  <Icon size={22} />
                </div>
                <h3 className="mt-5 text-xl font-semibold text-white">{benefit.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">{benefit.description}</p>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
