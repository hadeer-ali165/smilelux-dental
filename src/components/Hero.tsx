import { lazy, Suspense } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'

const HeroScene = lazy(() => import('./HeroScene'))

const featureIcons = [
  // diamond
  'M12 2l4 8-4 12-4-12 4-8z',
  // shield check
  'M12 3l8 4v5c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V7l8-4zM9 12l2 2 4-4',
  // tooth / cosmetic
  'M12 3c2.4 3.2 4 6.4 4 9.2a4 4 0 1 1-8 0C8 9.4 9.6 6.2 12 3z',
  // smile
  'M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z',
  // support headset
  'M4 14v-2a8 8 0 0 1 16 0v2M4 14a2 2 0 0 0 2 2h1v-6H6a2 2 0 0 0-2 2zM20 14a2 2 0 0 1-2 2h-1v-6h1a2 2 0 0 1 2 2zM9 19h6',
]

export default function Hero() {
  const { t } = useTranslation()
  const features = t('features', { returnObjects: true }) as { title: string }[]

  return (
    <section className="hero" id="top">
      <div
        className="hero-photo"
        style={{ backgroundImage: 'url(/images/hero-clinic-bg.jpg)' }}
      />
      <div className="hero-bg" />

      <Suspense fallback={<div className="hero-canvas hero-fallback" />}>
        <HeroScene />
      </Suspense>

      <div className="hero-inner">
        <div className="hero-copy">
          <motion.span
            className="badge"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            {t('hero.badge')}
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7 }}
          >
            {t('hero.titleBefore')}{' '}
            <em>{t('hero.titleHighlight')}</em>{' '}
            {t('hero.titleAfter')}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
          >
            {t('hero.sub')}
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}
          >
            <a href="#contact" className="btn-primary">
              {t('hero.cta')} <span>→</span>
            </a>
            <a href="#services" className="btn-outline">
              <span className="play">▶</span>
              {t('hero.explore')}
            </a>
          </motion.div>

          <motion.div
            className="scroll-hint"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            <span className="mouse" />
            {t('hero.scroll')}
          </motion.div>
        </div>
      </div>

      <motion.div
        className="feature-bar"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.55, duration: 0.7 }}
        style={{ left: 0, right: 0, marginInline: 'auto' }}
      >
        {features.map((f, i) => (
          <div key={f.title} className="feature-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d={featureIcons[i]} strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span>{f.title}</span>
          </div>
        ))}
      </motion.div>

      <a href="#contact" className="chat-fab" title={t('hero.chat')}>
        <span className="chat-tip">{t('hero.chat')}</span>
        <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor">
          <path d="M12 3c-5 0-9 3.6-9 8 0 2.4 1.2 4.5 3.1 6l-.8 3.2 3.5-1.4c1 .3 2 .5 3.2.5 5 0 9-3.6 9-8s-4-8-9-8z" />
        </svg>
      </a>
    </section>
  )
}
