import Navigation from './Navigation'
import { useState } from 'react'
import BackgroundMusic from './BackgroundMusic'

function Header({ page, openPage, setMenuOpen, watching }) {
  const [zoomSrc, setZoomSrc] = useState(null)
  const base = import.meta.env.BASE_URL

  return (
    <header className="site-header">
      <div className="logo-area">
        <button
          className="logo-zoom-btn"
          onClick={() => setZoomSrc(`${base}logo.png`)}
          aria-label="Zoom group logo"
        >
          <img src={`${base}logo.png`} alt="Group logo" className="lab-logo" />
        </button>

        <button
          className="logo-zoom-btn"
          onClick={() => setZoomSrc(`${base}sjtu-logo.png`)}
          aria-label="Zoom SJTU logo"
        >
          <img src={`${base}sjtu-logo.png`} alt="SJTU logo" className="lab-logo" />
        </button>
      </div>

      <div className="header-actions">
        <Navigation className="top-nav" page={page} openPage={openPage} />
        <BackgroundMusic watching={watching} />

        <button
          className="mobile-menu-button"
          aria-label="Open navigation"
          onClick={() => setMenuOpen(true)}
        >
          ☰
        </button>
      </div>

      {zoomSrc && (
        <div className="logo-lightbox" onClick={() => setZoomSrc(null)}>
          <button
            className="lightbox-close"
            onClick={() => setZoomSrc(null)}
          >
            ×
          </button>
          <img src={zoomSrc} alt="Enlarged logo" />
        </div>
      )}
    </header>
  )
}

export default Header
