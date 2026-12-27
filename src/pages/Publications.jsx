import { useRef, useState } from 'react'
import ArtViewer from '../components/ArtViewer'
import { PublicationVideos } from '../components/ResearchVideos'
import { PUBS, PUB_YEARS } from '../data/publications'
import './Publications.css'

const base = import.meta.env.BASE_URL
const selected = [
  ['10.1002/adfm.79211', 'covers/afm-pollen-paper.jpg', 'Graphical abstract'],
  ['10.1002/adma.75433', 'news/news11.jpg', 'Journal cover', 'am'],
  ['10.1002/aenm.71517', 'intro/intro5.jpg', 'Journal cover'],
  ['10.1038/s41467-024-53016-8', 'covers/nc-ceramic.jpg', 'Graphical abstract', 'nc'],
  ['10.1016/j.mattod.2023.05.009', 'covers/mt-lithography.webp', 'Graphical abstract'],
].map(([doi, image, type, study]) => {
  const paper = PUBS.find(p => p.doi === 'https://doi.org/' + doi)
  return { paper, image: base + image, description: `${paper.journal} ${type.toLowerCase()}`, type, study }
}).sort((a, b) => b.paper.year - a.paper.year)

const mediaByDoi = new Map(selected.map(item => [item.paper.doi, item]))

function PaperTitle({ paper }) {
  return <a className="papers-title" href={paper.doi} target="_blank" rel="noreferrer">{paper.title}</a>
}

function Authors({ authors }) {
  return authors.split(/(\bC\.\s+Zhou\b[†*]*)/g).map((part, index) => (
    index % 2 === 1 ? <strong key={index}>{part}</strong> : part
  ))
}

function SelectedPaper({ item, openImage }) {
  const { paper, image, description, type, study } = item
  return (
    <li className="papers-feature">
      <button type="button" className="papers-thumb" aria-label={`Enlarge ${description}`}
        aria-haspopup="dialog" onClick={() => openImage(item)}>
        <img src={image} alt="" decoding="async" />
      </button>
      <div>
        <p className="papers-source"><em>{paper.journal}</em> <span>· {paper.year}</span></p>
        <h3><PaperTitle paper={paper} /></h3>
        {type === 'Journal cover' && <p className="papers-cover-label">Journal cover</p>}
        {study && <PublicationVideos study={study} />}
      </div>
    </li>
  )
}

function Publication({ paper, openImage }) {
  const item = mediaByDoi.get(paper.doi)
  return (
    <li className="papers-entry">
      <h4><PaperTitle paper={paper} /></h4>
      <p className="papers-authors"><Authors authors={paper.authors} /></p>
      <p className="papers-citation"><em>{paper.journal}</em>, {paper.detail}</p>
      {item && (
        <div className="papers-media">
          <button type="button" className="papers-text-button" aria-haspopup="dialog"
            aria-label={`View ${item.description}`} onClick={() => openImage(item)}>
            {item.type === 'Journal cover' ? 'View cover' : 'View figure'}
          </button>
          {item.study && <PublicationVideos study={item.study} />}
        </div>
      )}
    </li>
  )
}

export default function Publications() {
  const [query, setQuery] = useState('')
  const [year, setYear] = useState('')
  const [viewing, setViewing] = useState(null)
  const search = useRef(null)
  const allHeading = useRef(null)
  const keyword = query.trim().toLowerCase()
  const filtering = Boolean(year || keyword)
  const papers = PUBS.filter(p => (
    (!year || p.year === Number(year)) &&
    (!keyword || `${p.title} ${p.authors} ${p.journal} ${p.doi}`.toLowerCase().includes(keyword))
  ))
  const years = PUB_YEARS.filter(y => papers.some(p => p.year === y))

  function showAll() {
    allHeading.current.focus({ preventScroll: true })
    allHeading.current.scrollIntoView({ block: 'start' })
  }

  function reset() {
    setQuery('')
    setYear('')
    search.current.focus()
  }

  return (
    <section className="papers-page" aria-labelledby="papers-title">
      <header className="papers-intro">
        <div>
          <h1 id="papers-title">Publications</h1>
          <p>{PUBS.length} publications <span aria-hidden="true">·</span> {PUB_YEARS.at(-1)}–{PUB_YEARS[0]}</p>
        </div>
        <a className="papers-scholar" href="https://scholar.google.com/citations?user=vnR2fa8AAAAJ&hl=en"
          target="_blank" rel="noreferrer">Google Scholar <span aria-hidden="true">↗</span></a>
      </header>

      <div className="papers-controls" role="search" aria-label="Filter publications">
        <div className="papers-search">
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
            <circle cx="10.5" cy="10.5" r="5.5" /><path d="m15 15 4 4" />
          </svg>
          <input ref={search} type="search" aria-label="Search publications"
            placeholder="Search publications" value={query}
            onChange={event => setQuery(event.target.value)} />
        </div>
        <select aria-label="Publication year" value={year} onChange={event => setYear(event.target.value)}>
          <option value="">All years</option>
          {PUB_YEARS.map(y => <option key={y} value={y}>{y}</option>)}
        </select>
      </div>

      {!filtering && (
        <section className="papers-selected" aria-labelledby="papers-selected">
          <div className="papers-heading">
            <h2 id="papers-selected">Selected Publications</h2>
            <button type="button" className="papers-text-button" onClick={showAll}>
              View full list <span aria-hidden="true">↓</span>
            </button>
          </div>
          <ul className="papers-feature-list" role="list">
            {selected.map(item => <SelectedPaper key={item.paper.doi} item={item} openImage={setViewing} />)}
          </ul>
        </section>
      )}

      <section className="papers-record" aria-labelledby="papers-all">
        <div className="papers-heading">
          <h2 id="papers-all" ref={allHeading} tabIndex={-1}>{filtering ? 'Search Results' : 'All Publications'}</h2>
          {filtering && <button type="button" className="papers-text-button" onClick={reset}>Clear filters</button>}
        </div>
        <p className="papers-result" role="status">
          {filtering && (papers.length ? `Showing ${papers.length} of ${PUBS.length} publications` : 'No publications match your filters.')}
        </p>
        {years.map(y => (
          <section key={y} className="papers-year" aria-labelledby={`papers-year-${y}`}>
            <h3 id={`papers-year-${y}`}>{y}</h3>
            <ul role="list">
              {papers.filter(p => p.year === y).map(paper => <Publication key={paper.doi} paper={paper} openImage={setViewing} />)}
            </ul>
          </section>
        ))}
      </section>

      {viewing && <ArtViewer item={viewing} close={() => setViewing(null)} />}
    </section>
  )
}
