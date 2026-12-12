import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion, AnimatePresence } from 'framer-motion'
import { applyDocumentDirection } from '../i18n'

export default function Navbar() {
  const { t, i18n } = useTranslation()
  const isAr = i18n.language === 'ar'
  const [open, setOpen] = useState(false)

  const links = [
    { href: '#top', label: t('nav.home'), active: true },
    { href: '#about', label: t('nav.about') },
    { href: '#services', label: t('nav.services'), dropdown: true },
    { href: '#doctors', label: t('nav.doctors') },
    { href: '#gallery', label: t('nav.gallery') },
    { href: '#testimonials', label: t('nav.testimonials') },
    { href: '#contact', label: t('nav.contact') },
  ]

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1100) setOpen(false)
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <motion.header
      className="nav"
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <a href="#top" className="logo" onClick={() => setOpen(false)}>
        <span className="logo-icon" aria-hidden>
          <svg className="logo-tooth" viewBox="0 0 64 64" width="42" height="42" aria-hidden>
            <path
              fill="#ffffff"
              d="M18.5 10.5c-3.2 0-5.8 2.8-5.8 6.4 0 3.8 1.4 7.6 3.2 11.2 1.1 2.2 1.7 4.2 1.7 6.2v3.2c0 1.6-.2 3.2-.7 4.7-1.2 3.6-1.4 7.6-.4 10.8.5 1.6 1.8 2.6 3.4 2.6 1.8 0 3.2-1.3 3.5-3.1.4 2.4 2.1 4.1 4.6 4.1s4.2-1.7 4.6-4.1c.3 1.8 1.7 3.1 3.5 3.1 1.6 0 2.9-1 3.4-2.6 1-3.2.8-7.2-.4-10.8-.5-1.5-.7-3.1-.7-4.7v-3.2c0-2 .6-4 1.7-6.2 1.8-3.6 3.2-7.4 3.2-11.2 0-3.6-2.6-6.4-5.8-6.4-2.2 0-4.1 1.2-5.2 3-1.1-1.8-3-3-5.2-3-2.2 0-4.1 1.2-5.2 3-1.1-1.8-3-3-5.2-3z"
            />
          </svg>
        </span>
        <span className="logo-text">
          <strong>{t('brand')}</strong>
          <small>Dental Clinic</small>
        </span>
      </a>

      <nav className="nav-pill" aria-label="Primary">
        {links.map((l) => (
          <a key={l.href} href={l.href} className={l.active ? 'is-active' : undefined}>
            {l.label}
            {l.dropdown ? <span className="nav-caret">▾</span> : null}
          </a>
        ))}
      </nav>

      <div className="nav-right">
        <button
          type="button"
          className="lang-btn"
          onClick={() => {
            const next = isAr ? 'en' : 'ar'
            i18n.changeLanguage(next)
            applyDocumentDirection(next)
          }}
        >
          {isAr ? 'EN' : 'عربي'}
        </button>
        <a href="#contact" className="btn-book">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="5" width="18" height="16" rx="2" />
            <path d="M3 10h18M8 3v4M16 3v4" />
          </svg>
          <span className="btn-book-label">{t('nav.book')}</span>
        </a>
        <button
          type="button"
          className={`nav-burger${open ? ' is-open' : ''}`}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            className="nav-drawer"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
          >
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
                {l.label}
              </a>
            ))}
            <a href="#contact" className="btn-primary nav-drawer-cta" onClick={() => setOpen(false)}>
              {t('nav.book')}
            </a>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.header>
  )
}
