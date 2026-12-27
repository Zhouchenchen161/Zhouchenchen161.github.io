import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import './Gallery.css'

const albums = { all: 'All', academic: 'Academic', sports: 'Sports', life: 'Personal Life' }

function photo(album, number, title, description, position = '50% 50%') {
  const src = `${import.meta.env.BASE_URL}photos/${album}/${album}${number}.jpg`
  return { album, src, title, description, position }
}

// The first three photos open each collection. Keep the original files for the viewer.
const photos = [
  photo('academic', 6, 'At the lectern', 'Giving a talk at Westlake University', '50% 30%'),
  photo('life', 3, 'Sunrise by the sea', 'Watching the sun come up from the rocks'),
  photo('sports', 2, 'Dragon boat day', 'With the dragon boat team at Shanghai Jiao Tong University'),
  photo('academic', 7, 'In the lab', 'With my supervisor, Prof. Cho Nam-Joon, in the lab', '50% 30%'),
  photo('sports', 1, 'On the court', 'The NTU basketball team'),
  photo('life', 5, 'Singapore after dark', 'An evening by the water at Marina Bay', '50% 35%'),
  photo('academic', 1, 'A lab tour', 'Introducing our research to visiting exchange students'),
  photo('academic', 3, 'A closer look', 'Answering questions from exchange students'),
  photo('academic', 2, 'Visiting students', 'A group portrait with the exchange students'),
  photo('sports', 3, 'A friendly match', 'Both basketball teams together on the court'),
  photo('life', 2, 'At the water’s edge', 'A walk along the blue coastline', '50% 32%'),
  photo('academic', 8, 'AKC 2022', 'Attending the AKC conference in 2022', '50% 25%'),
  photo('academic', 5, 'Westlake University', 'With colleagues at the Society of Engineering Science annual meeting'),
  photo('sports', 4, 'Silver for NTU', 'A silver medal for the NTU basketball team'),
  photo('academic', 4, 'Around the table', 'A gathering with Prof. Cho Nam-Joon’s team'),
  photo('life', 4, 'A robot companion', 'Meeting a robot dog', '50% 45%'),
  photo('life', 1, 'Open water', 'A quiet moment on the beach'),
]

function Chevron({ back = false }) {
  return (
    <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
      <path d={back ? 'M15 4l-8 8 8 8' : 'M9 4l8 8-8 8'} />
    </svg>
  )
}

function PhotoViewer({ items, start, onClose }) {
  const [index, setIndex] = useState(start)
  const dialog = useRef(null)
  const touch = useRef(null)
  const current = items[index]
  const step = (delta) => setIndex(i => (i + delta + items.length) % items.length)

  useLayoutEffect(() => {
    const node = dialog.current
    node.showModal()
    return () => node.close()
  }, [])

  useEffect(() => {
    const selected = dialog.current.querySelector('[aria-current="true"]')
    selected?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
  }, [index])

  function handleSwipe(event) {
    const startPoint = touch.current
    touch.current = null
    if (!startPoint) return
    const end = event.changedTouches[0]
    const dx = end.clientX - startPoint.clientX
    const dy = end.clientY - startPoint.clientY
    if (Math.abs(dx) > Math.max(48, Math.abs(dy) * 1.5)) step(dx < 0 ? 1 : -1)
  }

  return (
    <dialog
      className="photo-viewer" ref={dialog} aria-label="Photo viewer"
      onCancel={event => { event.preventDefault(); onClose() }}
      onClick={event => { if (event.target === event.currentTarget) onClose() }}
      onKeyDown={event => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault()
          step(event.key === 'ArrowLeft' ? -1 : 1)
        }
      }}
    >
      <button className="viewer-exit" aria-label="Close viewer" onClick={onClose}>
        <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.7">
          <path d="M5 5l14 14M19 5L5 19" />
        </svg>
      </button>
      <button className="viewer-prev" aria-label="Previous photo" onClick={() => step(-1)}><Chevron back /></button>
      <img
        className="viewer-image" key={current.src} src={current.src} alt={current.description}
        onTouchStart={event => { touch.current = event.touches.length === 1 ? event.touches[0] : null }}
        onTouchEnd={handleSwipe}
      />
      <button className="viewer-next" aria-label="Next photo" onClick={() => step(1)}><Chevron /></button>
      <div className="viewer-caption" aria-live="polite" aria-atomic="true">
        <span>{albums[current.album]} &nbsp; / &nbsp; {index + 1} of {items.length}</span>
        <p>{current.description}</p>
      </div>
      <div className="viewer-strip">
        {items.map((item, i) => (
          <button key={item.src} aria-current={i === index} onClick={() => setIndex(i)} aria-label={item.title}>
            <img src={item.src} alt="" />
          </button>
        ))}
      </div>
    </dialog>
  )
}

export default function Gallery() {
  const [album, setAlbum] = useState('all')
  const [opened, setOpened] = useState(null)
  const items = album === 'all' ? photos : photos.filter(item => item.album === album)

  return (
    <section className="journal" aria-labelledby="journal-title">
      <div className="journal-top">
        <div>
          <p>Chenchen Zhou</p>
          <h1 id="journal-title">Gallery</h1>
        </div>
        <div className="journal-filters" role="group" aria-label="Filter photos">
          {Object.entries(albums).map(([key, label]) => (
            <button key={key} aria-pressed={album === key} onClick={() => setAlbum(key)}>
              {label}<sup>{key === 'all' ? photos.length : photos.filter(item => item.album === key).length}</sup>
            </button>
          ))}
        </div>
      </div>
      <div key={album} className={items.length > 4 ? 'journal-grid featured' : 'journal-grid'}>
        {items.map((item, i) => (
          <button
            key={item.src}
            className={i === 0 && items.length > 4 ? 'journal-print journal-lead' : 'journal-print'}
            onClick={() => setOpened(i)}
            aria-label={`View photo: ${item.description}`} aria-haspopup="dialog"
          >
            <img src={item.src} alt="" style={{ objectPosition: item.position }} loading={i < 3 ? 'eager' : 'lazy'} />
            <span className="journal-title">
              <small>{albums[item.album]}</small>
              {item.title}
            </span>
            <svg className="journal-expand" width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" stroke="currentColor" fill="none" strokeWidth="1.6">
              <path d="M3 10V3h7m0 14h7v-7M3 3l5 5m9 9-5-5" />
            </svg>
          </button>
        ))}
      </div>
      {opened !== null && <PhotoViewer items={items} start={opened} onClose={() => setOpened(null)} />}
    </section>
  )
}
