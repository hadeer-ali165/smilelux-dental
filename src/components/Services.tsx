import { useEffect, useState, type MouseEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { AnimatePresence, motion } from 'framer-motion'
import CardTilt from './CardTilt'
import MouseTilt from './MouseTilt'

const serviceSlides = [
  [
    '/images/services/general.jpg',
    '/images/services/smile.jpg',
    '/images/services/whitening.jpg',
  ],
  [
    '/images/services/ortho.jpg',
    '/images/services/cosmetic.jpg',
    '/images/services/general.jpg',
  ],
  [
    '/images/services/cosmetic.jpg',
    '/images/services/whitening.jpg',
    '/images/services/smile.jpg',
  ],
  [
    '/images/services/implant.jpg',
    '/images/services/general.jpg',
    '/images/services/ortho.jpg',
  ],
  [
    '/images/services/whitening.jpg',
    '/images/services/smile.jpg',
    '/images/services/cosmetic.jpg',
  ],
  [
    '/images/services/smile.jpg',
    '/images/services/whitening.jpg',
    '/images/services/implant.jpg',
  ],
]

function ServiceSlider({ images, label }: { images: string[]; label: string }) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length)
    }, 3400)
    return () => window.clearInterval(id)
  }, [images.length])

  const go = (next: number, e: MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIndex((next + images.length) % images.length)
  }

  return (
    <div className="service-slider" aria-label={label}>
      <AnimatePresence mode="wait" initial={false}>
        <motion.img
          key={images[index]}
          src={`${images[index]}?v=3`}
          alt=""
          className="service-slider-img"
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.97 }}
          transition={{ duration: 0.32 }}
        />
      </AnimatePresence>

      <button
        type="button"
        className="service-slider-nav service-slider-nav--prev"
        aria-label="Previous image"
        onClick={(e) => go(index - 1, e)}
      >
        ‹
      </button>
      <button
        type="button"
        className="service-slider-nav service-slider-nav--next"
        aria-label="Next image"
        onClick={(e) => go(index + 1, e)}
      >
        ›
      </button>

      <div className="service-slider-dots" role="tablist">
        {images.map((src, i) => (
          <button
            key={src}
            type="button"
            role="tab"
            aria-selected={i === index}
            className={`service-slider-dot${i === index ? ' is-active' : ''}`}
            onClick={(e) => go(i, e)}
          />
        ))}
      </div>
    </div>
  )
}

export default function Services() {
  const { t } = useTranslation()
  const items = t('services.items', { returnObjects: true }) as {
    title: string
  }[]

  return (
    <section className="section services-exact" id="services">
      <div className="services-exact-bg" aria-hidden />
      <div className="services-trail services-trail--l" aria-hidden />
      <div className="services-trail services-trail--r" aria-hidden />

      <motion.div
        className="section-intro services-exact-intro"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <p className="eyebrow">——— {t('services.eyebrow')} ———</p>
        <h2>
          {t('services.titleBefore')}{' '}
          <em>{t('services.titleHighlight')}</em>{' '}
          {t('services.titleAfter')}
        </h2>
        <p className="section-sub">{t('services.sub')}</p>
      </motion.div>

      <div className="services-stage">
        <div className="services-exact-grid">
          {items.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04 }}
            >
              <CardTilt href="#contact" className="service-exact-card" maxTilt={11}>
                <div className="service-exact-visual">
                  <ServiceSlider images={serviceSlides[i]} label={item.title} />
                </div>
                <div className="service-exact-foot">
                  <h3>{item.title}</h3>
                  <span className="service-arrow" aria-hidden>
                    →
                  </span>
                </div>
              </CardTilt>
            </motion.div>
          ))}
        </div>

        <motion.aside
          className="services-portrait"
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <MouseTilt maxTilt={8} depth={16}>
            <img src="/images/services-smile-woman.png?v=7" alt="" />
          </MouseTilt>
        </motion.aside>
      </div>
    </section>
  )
}
