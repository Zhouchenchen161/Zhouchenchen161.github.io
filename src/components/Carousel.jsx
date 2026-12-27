import { useEffect, useState } from 'react'
import './Carousel.css'

const interval = 8000
const twoDigits = n => String(n).padStart(2, '0')

function ControlIcon({ name }) {
  const paths = {
    previous: 'M19 12H5m7-7-7 7 7 7',
    next: 'M5 12h14m-7-7 7 7-7 7',
    pause: 'M9 5v14m6-14v14',
    play: 'M8 5l11 7-11 7Z',
    zoom: 'M4 10V4h6m4 16h6v-6M4 4l6 6m10 10-6-6',
  }
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor"
      strokeWidth={name === 'pause' ? 2.5 : 1.6} strokeLinejoin="round" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  )
}

export default function Carousel({ slides, onEnlarge, viewing }) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const [hidden, setHidden] = useState(document.hidden)
  const playing = !paused && !viewing && !hovered && !focused && !hidden
  const count = slides.length

  useEffect(() => {
    const visibilityChanged = () => setHidden(document.hidden)
    document.addEventListener('visibilitychange', visibilityChanged)
    return () => document.removeEventListener('visibilitychange', visibilityChanged)
  }, [])

  useEffect(() => {
    if (!playing) return
    const timer = window.setTimeout(() => setIndex(i => (i + 1) % count), interval)
    return () => window.clearTimeout(timer)
  }, [playing, index, count])

  function move(delta) {
    setIndex(i => (i + delta + count) % count)
  }

  return (
    <section
      className={'spotlight spotlight-' + slides[index].id}
      aria-label="Featured research" aria-roledescription="carousel"
      onPointerEnter={e => setHovered(e.pointerType === 'mouse')}
      onPointerLeave={() => setHovered(false)}
      onFocus={e => setFocused(e.target.matches(':focus-visible'))}
      onBlur={() => setFocused(false)}
      onKeyDown={e => {
        if (e.key === 'ArrowLeft') move(-1)
        if (e.key === 'ArrowRight') move(1)
      }}
    >
      <div className="spotlight-pages" aria-live={playing ? 'off' : 'polite'}>
        {slides.map((slide, i) => (
          <article key={slide.id} inert={i !== index} aria-hidden={i !== index}
            className={'spotlight-slide slide-' + slide.id}>
            <button type="button" className="spotlight-art" onClick={() => onEnlarge(slide)}
              aria-haspopup="dialog" aria-label={'Enlarge illustration: ' + slide.description}>
              <img src={import.meta.env.BASE_URL + 'highlights/' + slide.id + '.webp'}
                fetchPriority={i === 0 ? 'high' : 'low'} alt={slide.description} />
              <span><ControlIcon name="zoom" /></span>
            </button>
            <div className="spotlight-copy">
              <h2>
                <a href={slide.paper.doi} target="_blank" rel="noreferrer" title={slide.paper.title}>
                  {slide.lines[0]}<br />{slide.lines[1]}
                </a>
              </h2>
              <p className="spotlight-source"><em>{slide.paper.journal}</em>, {slide.paper.year}</p>
              <a className="paper-doi" href={slide.paper.doi} target="_blank" rel="noreferrer">
                DOI: {slide.paper.doi.replace('https://doi.org/', '')}
              </a>
            </div>
          </article>
        ))}
      </div>
      <div className="spotlight-nav">
        <button type="button" aria-label="Previous research" onClick={() => move(-1)}><ControlIcon name="previous" /></button>
        <button type="button" aria-label="Next research" onClick={() => move(1)}><ControlIcon name="next" /></button>
        <span className="spotlight-number">{twoDigits(index + 1)}</span>
        <div className="spotlight-steps">
          {slides.map((slide, i) => (
            <button key={slide.id} type="button" aria-label={slide.lines.join(' ')}
              aria-current={i === index} onClick={() => setIndex(i)} />
          ))}
        </div>
        <span className="spotlight-total">{twoDigits(count)}</span>
        <button type="button" aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}
          onClick={() => {
            if (paused) {
              setHovered(false)
              setFocused(false)
            }
            setPaused(!paused)
          }}><ControlIcon name={paused ? 'play' : 'pause'} /></button>
      </div>
    </section>
  )
}

