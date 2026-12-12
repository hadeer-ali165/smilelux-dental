import { useState } from 'react'
import type { FormEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import MouseTilt from './MouseTilt'

export default function Contact() {
  const { t } = useTranslation()
  const [sent, setSent] = useState(false)

  return (
    <section className="section contact" id="contact">
      <div className="contact-grid">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2>{t('contact.title')}</h2>
          <p>{t('contact.sub')}</p>
          <MouseTilt className="contact-tooth" maxTilt={12} depth={20}>
            <img
              src="/images/molar-tooth.png?v=contact"
              alt=""
              className="contact-tooth-img"
            />
          </MouseTilt>
        </motion.div>

        <motion.form
          className="glass-card contact-form"
          onSubmit={(e: FormEvent) => {
            e.preventDefault()
            setSent(true)
          }}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <label>
            <span>{t('contact.name')}</span>
            <input name="name" required />
          </label>
          <label>
            <span>{t('contact.email')}</span>
            <input name="email" type="email" required />
          </label>
          <label>
            <span>{t('contact.phone')}</span>
            <input name="phone" type="tel" />
          </label>
          <label>
            <span>{t('contact.message')}</span>
            <textarea name="message" rows={4} required />
          </label>
          <button type="submit" className="btn-primary" disabled={sent}>
            {sent ? '✓' : t('contact.submit')}
          </button>
        </motion.form>
      </div>
    </section>
  )
}
