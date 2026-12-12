import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import MouseTilt from './MouseTilt'

const statIcons = [
  'M12 3c2.4 3.2 4 6.4 4 9.2a4 4 0 1 1-8 0C8 9.4 9.6 6.2 12 3z',
  'M16 19v-1a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v1M12 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM20 19v-1a3 3 0 0 0-2-2.8M16 5.1a3 3 0 0 1 0 5.8',
  'M8 21h8M12 17v4M7 4h10v8a5 5 0 0 1-10 0V4z',
]

export default function About() {
  const { t } = useTranslation()
  const stats = t('about.stats', { returnObjects: true }) as {
    value: string
    label: string
  }[]

  return (
    <section className="section about-exact" id="about">
      <div className="about-trail" aria-hidden />

      <div className="about-exact-grid">
        <motion.div
          className="about-media"
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <img src="/images/about-clinic-room.jpg?v=3" alt="" />
          <button type="button" className="about-play" aria-label="Play">
            <span>▶</span>
          </button>
        </motion.div>

        <motion.div
          className="about-exact-copy"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="eyebrow">——— {t('about.eyebrow')} ———</p>
          <h2>
            {t('about.titleBefore')} <em>{t('about.titleHighlight')}</em>
          </h2>
          <p>{t('about.body')}</p>
          <a href="#contact" className="btn-learn">
            {t('about.learn')} <span>→</span>
          </a>
        </motion.div>

        <motion.div
          className="about-exact-side"
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <div className="about-stats-panel">
            <ul className="about-stats-list">
              {stats.map((s, i) => (
                <li key={s.label}>
                  <span className="about-stat-icon" aria-hidden>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                      <path d={statIcons[i]} strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <div>
                    <strong>{s.value}</strong>
                    <span>{s.label}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>

      <motion.div
        className="about-shield-art"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <MouseTilt maxTilt={10} depth={16}>
          <img src="/images/about-tooth-shield.png?v=4" alt="" />
        </MouseTilt>
      </motion.div>

      <div className="wave-divider" aria-hidden>
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" width="100%" height="100%">
          <path
            d="M0,64 C240,120 480,0 720,40 C960,80 1200,120 1440,48 L1440,120 L0,120 Z"
            fill="#f8fafc"
          />
        </svg>
      </div>
    </section>
  )
}
