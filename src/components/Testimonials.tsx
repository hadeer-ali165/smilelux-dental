import { Suspense } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import ParticlesBg from './ParticlesBg'

const avatars = [
  '/images/patient-sarah.jpg',
  '/images/patient-ahmed.jpg',
  '/images/patient-nour.jpg',
]

export default function Testimonials() {
  const { t } = useTranslation()
  const items = t('testimonials.items', { returnObjects: true }) as {
    name: string
    text: string
  }[]

  return (
    <section className="section testimonials" id="testimonials">
      <Suspense fallback={null}>
        <div className="testimonials-particles">
          <ParticlesBg />
        </div>
      </Suspense>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        {t('testimonials.title')}
      </motion.h2>

      <div className="testi-grid">
        {items.map((item, i) => (
          <motion.article
            key={item.name}
            className="glass-card testi-card"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ y: -4 }}
          >
            <img className="avatar-img" src={avatars[i]} alt={item.name} />
            <div className="stars">★★★★★</div>
            <p>“{item.text}”</p>
            <strong>{item.name}</strong>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
