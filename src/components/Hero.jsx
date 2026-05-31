import { motion } from 'framer-motion'
import { ArrowUpRight, BadgeCheck, MapPinned, ScanSearch } from 'lucide-react'
import { stats, whatsappHref } from '../data/content'

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 0.7, ease: 'easeOut' },
}

export function Hero() {
  return (
    <section id="inicio" className="relative min-h-[100svh] overflow-hidden pt-32 md:pt-36">
      <div className="absolute inset-0">
        <video
          className="h-full w-full object-cover object-center"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/gallery/infrastructure.svg"
        >
          <source src="/videos/header-mobile.mp4" type="video/mp4" media="(max-width: 767px)" />
          <source src="/videos/header-desktop.mp4" type="video/mp4" />
        </video>
      </div>
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(4,10,18,0.92)_0%,rgba(4,10,18,0.82)_34%,rgba(4,10,18,0.58)_60%,rgba(4,10,18,0.7)_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(79,209,143,0.16),_transparent_26%),radial-gradient(circle_at_top_right,_rgba(18,88,145,0.30),_transparent_34%),linear-gradient(180deg,rgba(6,17,29,0.22)_0%,rgba(6,17,29,0.58)_100%)]" />
      <div className="hero-grid absolute inset-0 opacity-40" />

      <div className="section-shell relative flex min-h-[calc(100svh-6rem)] items-center">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div {...fadeUp}>
            <div className="inline-flex items-center gap-3 rounded-full border border-brand-green/[0.25] bg-brand-green/[0.10] px-4 py-2 text-sm font-medium text-brand-green">
              <ScanSearch size={16} />
              Precision, tecnologia y respaldo tecnico
            </div>

            <h1 className="mt-6 max-w-4xl text-balance font-display text-5xl font-semibold leading-[0.92] text-white sm:text-6xl xl:text-7xl">
              Servicios Profesionales de Topografia
            </h1>

            <p className="mt-6 max-w-2xl text-pretty text-lg leading-8 text-slate-300 md:text-xl">
              Precision, tecnologia y experiencia aplicada a relevamientos, mediciones y proyectos de obra con enfoque profesional.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a href={whatsappHref} target="_blank" rel="noreferrer" className="button-primary">
                Solicitar Presupuesto
              </a>
              <a href="#contacto" className="button-secondary">
                Contactar por WhatsApp
                <ArrowUpRight size={18} />
              </a>
            </div>

            <div className="mt-8 flex flex-wrap gap-3 text-sm text-slate-300">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-4 py-2">
                <BadgeCheck size={16} className="text-brand-green" />
                Obras civiles y arquitectura
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-4 py-2">
                <MapPinned size={16} className="text-brand-blue-light" />
                Loteos, mensuras y desarrollos
              </span>
            </div>
          </motion.div>

          <motion.div {...fadeUp} transition={{ duration: 0.8, delay: 0.15, ease: 'easeOut' }} className="relative">
            <div className="absolute -inset-8 rounded-[2rem] bg-[radial-gradient(circle,_rgba(79,209,143,0.2),_transparent_40%),radial-gradient(circle_at_top,_rgba(29,122,197,0.28),_transparent_32%)] blur-2xl" />

            <div className="glass-panel relative overflow-hidden rounded-[2rem] p-4 md:p-5">
              <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.08),transparent_35%,rgba(79,209,143,0.08)_100%)]" />
              <div className="relative grid gap-4">
                <div className="overflow-hidden rounded-[1.6rem] border border-white/10 bg-slate-950/50">
                  <div className="relative h-[260px] overflow-hidden md:h-[320px]">
                    <img
                      src="/brand/src-survey-pro-logo.jpg"
                      alt="Logo SRC Survey Pro"
                      className="absolute inset-0 h-full w-full object-cover opacity-25 blur-[2px]"
                    />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,17,29,0.15),rgba(6,17,29,0.78))]" />
                    <div className="relative flex h-full items-end p-6">
                      <div>
                        <p className="text-xs uppercase tracking-[0.32em] text-brand-green">Trabajo en campo</p>
                        <h2 className="mt-3 max-w-sm font-display text-3xl font-semibold text-white">
                          Operativa profesional para mediciones, obra y control territorial
                        </h2>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  {stats.map((stat) => (
                    <div key={stat.label} className="rounded-[1.4rem] border border-white/10 bg-white/[0.06] p-4">
                      <p className="font-display text-3xl font-semibold text-white">{stat.value}</p>
                      <p className="mt-2 text-sm leading-6 text-slate-300">{stat.label}</p>
                    </div>
                  ))}
                </div>

                <div className="rounded-[1.6rem] border border-white/10 bg-[#081627] p-5">
                  <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.25em] text-slate-400">
                    <span>Topografia</span>
                    <span className="h-1 w-1 rounded-full bg-brand-green" />
                    <span>Georreferenciacion</span>
                    <span className="h-1 w-1 rounded-full bg-brand-blue-light" />
                    <span>Obra civil</span>
                  </div>
                  <p className="mt-4 text-base leading-7 text-slate-200">
                    Soluciones tecnicas para mediciones, documentacion y control de proyectos con imagen corporativa premium y orientada a resultados.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
