import { motion } from 'framer-motion'
import { Expand } from 'lucide-react'
import { galleryItems } from '../data/content'
import { SectionHeading } from './SectionHeading'

export function Gallery() {
  return (
    <section id="trabajos" className="section-shell">
      <SectionHeading
        eyebrow="Trabajos"
        title="Una galería pensada para comunicar campo, tecnología y ejecución"
        description="Se integraron visuales técnicas estilo editorial para reforzar la propuesta comercial mientras llegan fotos reales del cliente."
        align="center"
      />

      <div className="mt-12 grid auto-rows-[230px] gap-5 md:grid-cols-3">
        {galleryItems.map((item, index) => (
          <motion.article
            key={item.title}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: index * 0.05, ease: 'easeOut' }}
            className={`group relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-900 ${item.className}`}
          >
            <img src={item.image} alt={item.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,17,31,0.03),rgba(8,17,31,0.82)_72%,rgba(8,17,31,0.95))]" />
            <div className="absolute inset-x-0 bottom-0 p-6">
              <div className="mb-4 flex justify-end">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white backdrop-blur-md">
                  <Expand size={18} />
                </span>
              </div>
              <p className="text-xs uppercase tracking-[0.28em] text-brand-green">{item.subtitle}</p>
              <h3 className="mt-3 text-2xl font-semibold text-white">{item.title}</h3>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
