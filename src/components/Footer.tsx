import { useTranslation } from 'react-i18next'

export default function Footer() {
  const { t } = useTranslation()
  const year = new Date().getFullYear()

  return (
    <footer className="footer" id="doctors">
      <div className="footer-grid">
        <div>
          <div className="logo footer-logo">
            <span className="logo-icon" aria-hidden>
              <svg className="logo-tooth" viewBox="0 0 64 64" width="32" height="32" aria-hidden>
                <path
                  fill="#ffffff"
                  d="M18.5 10.5c-3.2 0-5.8 2.8-5.8 6.4 0 3.8 1.4 7.6 3.2 11.2 1.1 2.2 1.7 4.2 1.7 6.2v3.2c0 1.6-.2 3.2-.7 4.7-1.2 3.6-1.4 7.6-.4 10.8.5 1.6 1.8 2.6 3.4 2.6 1.8 0 3.2-1.3 3.5-3.1.4 2.4 2.1 4.1 4.6 4.1s4.2-1.7 4.6-4.1c.3 1.8 1.7 3.1 3.5 3.1 1.6 0 2.9-1 3.4-2.6 1-3.2.8-7.2-.4-10.8-.5-1.5-.7-3.1-.7-4.7v-3.2c0-2 .6-4 1.7-6.2 1.8-3.6 3.2-7.4 3.2-11.2 0-3.6-2.6-6.4-5.8-6.4-2.2 0-4.1 1.2-5.2 3-1.1-1.8-3-3-5.2-3-2.2 0-4.1 1.2-5.2 3-1.1-1.8-3-3-5.2-3z"
                />
              </svg>
            </span>
            <strong>{t('brandFull')}</strong>
          </div>
          <p>{t('footer.tagline')}</p>
        </div>

        <div>
          <h4>{t('footer.quick')}</h4>
          <a href="#top">{t('nav.home')}</a>
          <a href="#about">{t('nav.about')}</a>
          <a href="#services">{t('nav.services')}</a>
          <a href="#contact">{t('nav.contact')}</a>
        </div>

        <div>
          <h4>{t('footer.contactTitle')}</h4>
          <p>{t('footer.phone')}</p>
          <p>{t('footer.email')}</p>
          <p>{t('footer.address')}</p>
        </div>

        <div>
          <h4>{t('footer.newsletter')}</h4>
          <p>{t('footer.newsletterSub')}</p>
          <form
            className="news-form"
            onSubmit={(e) => e.preventDefault()}
          >
            <input type="email" placeholder="Email" />
            <button type="submit" aria-label="Subscribe">
              →
            </button>
          </form>
        </div>
      </div>
      <div className="footer-bottom">
        © {year} {t('brand')}. {t('footer.rights')}
      </div>
      <div id="gallery" className="sr-only" />
    </footer>
  )
}
