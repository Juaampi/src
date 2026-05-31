import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { whatsappHref } from '../data/content'

export function FinalCta() {
  return (
    <section id="contacto" className="section-shell pt-8">
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="relative overflow-hidden rounded-[2.4rem] border border-white/10 bg-[linear-gradient(135deg,#0c1c31_0%,#0f4c81_52%,#11324e_100%)] px-6 py-10 shadow-[0_30px_120px_rgba(15,76,129,0.28)] md:px-10 md:py-14"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(79,209,143,0.26),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.08),transparent_22%)]" />
        <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-3xl">
            <p className="text-sm uppercase tracking-[0.35em] text-brand-green">Contacto directo</p>
            <h2 className="mt-4 text-balance font-display text-4xl font-semibold text-white md:text-5xl">
              ¿Necesitás un servicio topográfico profesional?
            </h2>
            <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-100/85">
              Contáctanos y recibí asesoramiento personalizado para tu proyecto, obra o relevamiento.
            </p>
          </div>

          <a href={whatsappHref} target="_blank" rel="noreferrer" className="button-primary min-w-[250px] justify-center bg-white text-slate-950 hover:bg-slate-100">
            Contactar por WhatsApp
            <ArrowUpRight size={18} />
          </a>
        </div>
      </motion.div>
    </section>
  )
}
