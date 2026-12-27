import { useLayoutEffect, useRef, useState } from 'react'
import './ArtViewer.css'

export default function ArtViewer({ item: { paper, image, description }, close }) {
  const ref = useRef(null)
  const [zoom, setZoom] = useState(null)
  const frame = useRef(null)
  useLayoutEffect(() => {
    if (!zoom) return
    const box = frame.current
    box.scrollLeft = box.scrollWidth * zoom.x - box.clientWidth / 2
    box.scrollTop = box.scrollHeight * zoom.y - box.clientHeight / 2
  }, [zoom])
  function toggleZoom(event) {
    if (zoom) return setZoom(null)
    const bounds = event.currentTarget.getBoundingClientRect()
    setZoom(event.detail ? {
      x: (event.clientX - bounds.left) / bounds.width,
      y: (event.clientY - bounds.top) / bounds.height,
    } : { x: .5, y: .5 })
  }
  useLayoutEffect(() => {
    const node = ref.current
    node.showModal()
    return () => node.close()
  }, [])
  return (
    <dialog ref={ref} className="art-viewer" aria-label={paper.title}
      onCancel={close} onClick={event => { if (event.currentTarget === event.target) close() }}>
      <button type="button" className="art-close" aria-label="Close preview" onClick={close}>×</button>
      <div ref={frame} className="art-frame">
        <button className="art-zoom" type="button" onClick={toggleZoom} aria-pressed={Boolean(zoom)}
          aria-label={zoom ? 'Fit image to screen' : 'Show full resolution'}>
          <img src={image} alt={description || paper.title} />
        </button>
      </div>
      <p>{paper.journal} · {paper.year}</p>
      <a href={paper.doi} target="_blank" rel="noreferrer">{paper.title}</a>
    </dialog>
  )
}

