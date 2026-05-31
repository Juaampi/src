import { motion } from 'framer-motion'
import { processSteps } from '../data/content'
import { SectionHeading } from './SectionHeading'

export function Process() {
  return (
    <section className="section-shell">
      <SectionHeading
        eyebrow="Proceso"
        title="Una metodología clara para avanzar con orden y seguridad"
        description="Desde la primera consulta hasta la entrega técnica, la experiencia está pensada para dar visibilidad, control y confianza."
      />

      <div className="relative mt-12">
        <div className="absolute left-5 top-0 hidden h-full w-px bg-[linear-gradient(180deg,rgba(79,209,143,0.1),rgba(29,122,197,0.7),rgba(79,209,143,0.1))] md:block" />
        <div className="grid gap-5">
          {processSteps.map((item, index) => (
            <motion.article
              key={item.step}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: index * 0.08, ease: 'easeOut' }}
              className="glass-panel relative rounded-[1.8rem] p-6 md:ml-12"
            >
              <div className="absolute -left-[3.3rem] top-8 hidden h-7 w-7 rounded-full border border-brand-green/[0.40] bg-brand-green/[0.20] shadow-[0_0_28px_rgba(79,209,143,0.38)] md:block" />
              <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                <div>
                  <span className="text-sm uppercase tracking-[0.35em] text-brand-green">{item.step}</span>
                  <h3 className="mt-3 text-2xl font-semibold text-white">{item.title}</h3>
                </div>
                <p className="max-w-2xl text-sm leading-7 text-slate-300">{item.description}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
