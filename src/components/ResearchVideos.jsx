import { useContext, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { FilmActivity } from './FilmActivity'
import { PUBS } from '../data/publications'
import './ResearchVideos.css'

const media = import.meta.env.BASE_URL + 'videos/'
const ncVideoAvailable = __NC_VIDEO_AVAILABLE__
const studies = {
  am: {
    paper: PUBS.find(p => p.doi.endsWith('/adma.75433')),
    title: 'Pollen-engraved ceramic beads',
    seconds: 21,
    video: media + 'am-1.mp4', poster: media + 'am-1.jpg',
    caption: 'Supplementary Video 1 · Silent',
  },
  nc: {
    paper: PUBS.find(p => p.doi.endsWith('/s41467-024-53016-8')),
    title: 'Making ceramic particles with microfluidics',
    seconds: 57,
    video: media + 'nc.mp4', poster: ncVideoAvailable ? media + 'nc-poster.jpg' : import.meta.env.BASE_URL + 'covers/nc-ceramic.jpg',
    caption: 'Nanyang Technological University, Singapore',
  },
}

const duration = seconds => Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0')

function PlayIcon() {
  return <svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
    <path d="M5 3.3a1 1 0 0 1 1.5-.86l11 6.7a1 1 0 0 1 0 1.72l-11 6.7A1 1 0 0 1 5 16.7Z" />
  </svg>
}

function VideoDialog({ study, close }) {
  const dialog = useRef(null)
  const setWatching = useContext(FilmActivity)
  const [failed, setFailed] = useState(false)
  const { paper, title, video, poster, caption } = studies[study]
  useLayoutEffect(() => {
    const node = dialog.current
    setWatching(true)
    node.showModal()
    return () => {
      node.close()
      setWatching(false)
    }
  }, [setWatching])

  return (
    <dialog ref={dialog} className="film-dialog" aria-label={title}
      onCancel={close} onClick={e => { if (e.target === e.currentTarget) close() }}>
      <div className="film-panel">
        <header>
          <div>
            <span>{paper.journal} · {paper.year}</span>
            <h3>{title}</h3>
          </div>
          <button className="film-close" aria-label="Close video" onClick={close}>×</button>
        </header>
        {failed ? (
          <div role="alert">Video unavailable. <a href={video}>Open MP4 file</a></div>
        ) : (
          <video className={study === 'nc' ? 'nc-film' : undefined}
            src={video} controls autoPlay playsInline
            poster={poster} aria-label={title} onError={() => setFailed(true)} />
        )}
        <div className="film-caption">
          <span>{caption}</span>
          <a href={paper.doi} target="_blank" rel="noreferrer">DOI: {paper.doi.replace('https://doi.org/', '')}</a>
        </div>
      </div>
    </dialog>
  )
}

function MotionCard({ study, open }) {
  const { paper, title, seconds, poster } = studies[study]
  const [preview, setPreview] = useState(false)
  const button = useRef(null)

  useEffect(() => {
    if (!preview) return
    const stop = () => setPreview(false)
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) stop()
    })
    observer.observe(button.current)
    document.addEventListener('visibilitychange', stop)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', stop)
    }
  }, [preview])

  return (
    <article className="motion-card">
      {study === 'nc' && !ncVideoAvailable ? (
        <a className="film-poster motion-paper" href={paper.doi} target="_blank" rel="noreferrer" aria-label={'Read ' + paper.title}>
          <img src={poster} loading="lazy" alt="" />
          <span className="film-length">Read paper ↗</span>
        </a>
      ) : (
        <button className="film-poster" ref={button} aria-haspopup="dialog" aria-label={'Watch ' + title}
        onClick={() => { setPreview(false); open(study) }}
        onPointerEnter={event => {
          if (event.pointerType === 'mouse' && window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) setPreview(true)
        }}
        onPointerLeave={() => setPreview(false)}
      >
        <img src={poster} loading="lazy" alt="" />
        {preview && (
          <video src={media + study + '-preview.mp4'} muted playsInline autoPlay aria-hidden="true"
            onEnded={() => setPreview(false)} onError={() => setPreview(false)} />
        )}
        <span className="film-play"><PlayIcon /></span>
        <span className="film-length">{duration(seconds)}</span>
        </button>
      )}
      <h3><a href={paper.doi} target="_blank" rel="noreferrer" title={paper.title}>{title}</a></h3>
      <div className="motion-meta">
        <span><em>{paper.journal}</em>, {paper.year}</span>
        <a className="paper-doi" href={paper.doi} target="_blank" rel="noreferrer">
          DOI: {paper.doi.replace('https://doi.org/', '')}
        </a>
      </div>
    </article>
  )
}

export function ResearchInMotion() {
  const [active, select] = useState(null)
  return (
    <section id="research-in-motion" className="home-section" aria-labelledby="motion-heading">
      <div className="home-section-heading">
        <h2 id="motion-heading">Research in Motion</h2>
      </div>
      <div className="motion-grid">
        <MotionCard study="am" open={select} />
        <MotionCard study="nc" open={select} />
      </div>
      {active && <VideoDialog study={active} close={() => select(null)} />}
    </section>
  )
}

export function PublicationVideos({ study }) {
  const [open, setOpen] = useState(false)
  const { seconds, title } = studies[study]
  if (study === 'nc' && !ncVideoAvailable) return null
  return (
    <div className="publication-films">
      <button className="film-link" onClick={() => setOpen(true)}
        aria-label={'Watch video: ' + title} aria-haspopup="dialog">
        <PlayIcon /> Watch video <span>{duration(seconds)}</span>
      </button>
      {open && <VideoDialog study={study} close={() => setOpen(false)} />}
    </div>
  )
}
