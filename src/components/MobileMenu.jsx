import Navigation from './Navigation'

function MobileMenu({ page, menuOpen, setMenuOpen, openPage }) {
  return (
    <>
      {menuOpen && (
        <div
          className="overlay"
          onClick={() => setMenuOpen(false)}
        />
      )}

      <aside inert={!menuOpen} className={menuOpen ? 'side-menu open' : 'side-menu'}>
        <button
          className="close-button"
          aria-label="Close navigation"
          onClick={() => setMenuOpen(false)}
        >
          ×
        </button>

        <Navigation page={page} openPage={openPage} />
      </aside>
    </>
  )
}

export default MobileMenu