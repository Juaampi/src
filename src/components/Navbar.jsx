import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { navLinks, whatsappHref } from '../data/content'

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return undefined

    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false)
    }

    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [open])

  const navClass = scrolled
    ? 'border-white/10 bg-[#08111f]/88 shadow-[0_20px_80px_rgba(2,12,27,0.45)] backdrop-blur-xl'
    : 'border-white/[0.08] bg-[#08111f]/62 backdrop-blur-lg'

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 py-4 md:px-6">
      <div className={`mx-auto flex max-w-7xl items-center justify-between rounded-full border px-4 py-3 transition duration-300 md:px-6 ${navClass}`}>
        <a href="#inicio" className="flex items-center gap-3">
          <img
            src="/brand/src-survey-pro-logo.jpg"
            alt="SRC Survey Pro"
            className="h-11 w-11 rounded-full border border-white/12 object-cover object-left"
          />
          <div>
            <p className="font-display text-sm uppercase tracking-[0.28em] text-slate-300">SRC</p>
            <p className="font-display text-lg font-semibold leading-none text-white">Survey Pro</p>
          </div>
        </a>

        <nav className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="text-sm font-medium text-slate-300 transition hover:text-white">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a href={whatsappHref} target="_blank" rel="noreferrer" className="button-primary">
            WhatsApp
          </a>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.06] text-white lg:hidden"
          onClick={() => setOpen((prev) => !prev)}
          aria-label={open ? 'Cerrar menu' : 'Abrir menu'}
          aria-expanded={open}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: -18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -18 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="mx-auto mt-3 max-w-7xl overflow-hidden rounded-[28px] border border-white/10 bg-[#08111f]/96 px-5 py-5 shadow-[0_24px_80px_rgba(2,12,27,0.45)] backdrop-blur-xl lg:hidden"
          >
            <nav className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-2xl px-4 py-3 text-sm font-medium text-slate-200 transition hover:bg-white/[0.06] hover:text-white"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <a href={whatsappHref} target="_blank" rel="noreferrer" className="button-primary mt-4 w-full justify-center">
              Contactar por WhatsApp
            </a>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
