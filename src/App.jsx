import { useEffect, useState } from 'react'

import './App.css'
import './components/Profile.css'
import Home from './pages/Home'
import About from './pages/About'
import ProfileFooter from './components/ProfileFooter'
import { FilmActivity } from './components/FilmActivity'
import Header from './components/Header'
import MobileMenu from './components/MobileMenu'
import Research from './pages/Research'
import People from './pages/People'
import News from './pages/News'
import Gallery from './pages/Gallery'
import Publications from './pages/Publications'
import Positions from './pages/Positions'
import Contact from './pages/Contact'

import { pages } from './data/pages'

const homeTitle = document.title
const description = document.querySelector('meta[name="description"]')
const homeDescription = description.content

// 从地址栏 #/xxx 读取当前页；读不到或非法就回首页
const getPageFromHash = () => {
  const hash = window.location.hash.replace(/^#\/?/, '')
  return Object.hasOwn(pages, hash) ? hash : 'home'
}

function App() {
  const [watching, setWatching] = useState(false)
  return (
    <FilmActivity.Provider value={setWatching}>
      <Site watching={watching} />
    </FilmActivity.Provider>
  )
}

function Site({ watching }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [page, setPage] = useState(getPageFromHash)
  const [showBackTop, setShowBackTop] = useState(false)

  useEffect(() => {
    document.title = page === 'home' ? homeTitle : pages[page].label + ' | Max Lab · SJTU'
    description.content = pages[page].description ?? homeDescription
  }, [page])

  // 回到顶部按钮：向下滚动一屏多后出现
  useEffect(() => {
    const onScroll = () => setShowBackTop(window.scrollY > 600)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // 浏览器前进/后退/直接输入网址时，跟着地址栏切页
  useEffect(() => {
    const onHashChange = () => {
      setPage(getPageFromHash())
      setMenuOpen(false)
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  // 点导航 = 改地址栏，切页交给上面的 hashchange 处理
  const openPage = (pageName) => {
    setMenuOpen(false)
    if (pageName === page) window.scrollTo(0, 0)
    window.location.hash = pageName === 'home' ? '/' : '/' + pageName
  }

  return (
    <main className="profile-page">
      <Header page={page} openPage={openPage} setMenuOpen={setMenuOpen} watching={watching} />
      <MobileMenu page={page} menuOpen={menuOpen} setMenuOpen={setMenuOpen} openPage={openPage} />

      {page === 'home' && <Home watching={watching} />}

      {page === 'about' && <About />}

      {page === 'research' && <Research />}

      {page === 'news' && <News />}

      {page === 'people' && <People />}

      {page === 'publications' && <Publications />}
      {page === 'gallery' && <Gallery />}

      {page === 'positions' && <Positions />}

      {page === 'contact' && <Contact />}
      <ProfileFooter />
      {showBackTop && (
        <button
          type="button"
          className="back-top"
          aria-label="Back to top"
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
            })
          }
        >
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 5h14M6 14l6-6 6 6M12 8v13" />
          </svg>
        </button>
      )}
    </main>
  )
}

export default App
