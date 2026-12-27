import { useLayoutEffect, useRef, useState } from 'react'
import './BackgroundMusic.css'

const title = 'Under the northern lights — 顺德灵机'
const songPage = 'https://music.163.com/song?id=3469180650'
const tracks = import.meta.glob('../music/under-the-northern-lights.{mp3,m4a,ogg,wav,flac}', {
  eager: true, query: '?url', import: 'default',
})
const track = Object.values(tracks)[0]
const localPreview = import.meta.env.DEV || location.protocol === 'file:'
const volume = 0.18

function MusicIcon({ playing }) {
  return (
    <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      {playing ? (
        <g className="music-wave">
          <path d="M4 9v6" /><path d="M8 5v14" /><path d="M12 3v18" />
          <path d="M16 7v10" /><path d="M20 9v6" />
        </g>
      ) : (
        <>
          <path d="M8 17.5V6l12-3v11.5M8 10l12-3" />
          <ellipse cx="5.25" cy="17.8" rx="2.75" ry="2.35" />
          <ellipse cx="17.25" cy="14.8" rx="2.75" ry="2.35" />
        </>
      )}
    </svg>
  )
}

function fade(audio, target, duration) {
  const from = audio.volume
  const start = performance.now()
  const timer = window.setInterval(() => {
    const progress = Math.min((performance.now() - start) / duration, 1)
    audio.volume = from + (target - from) * progress
    if (progress === 1) {
      clearInterval(timer)
      if (!target) audio.pause()
    }
  }, 30)
  return () => clearInterval(timer)
}

export default function BackgroundMusic({ watching }) {
  const audio = useRef(null)
  const picker = useRef(null)
  const [localFile, setLocalFile] = useState('')
  const [enabled, setEnabled] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [failed, setFailed] = useState(false)
  const source = track || localFile

  useLayoutEffect(() => () => {
    if (localFile) URL.revokeObjectURL(localFile)
  }, [localFile])

  // Keep the visitor's choice independent of temporary pauses for film dialogs.
  useLayoutEffect(() => {
    const player = audio.current
    if (!player) return
    if (watching || (!enabled && player.volume === 0)) {
      player.pause()
      player.volume = 0
      return
    }
    if (!enabled) {
      if (!player.paused) return fade(player, 0, 450)
      return
    }
    if (player.paused) player.volume = 0
    if (player.error) player.load()
    let cancelled = false
    let cancelFade
    player.play().then(() => {
      if (!cancelled) cancelFade = fade(player, volume, 1200)
    }).catch(() => {
      if (cancelled) return
      setEnabled(false)
      setFailed(true)
    })
    return () => {
      cancelled = true
      cancelFade?.()
    }
  }, [enabled, watching, source])

  if (!source && !localPreview) {
    return (
      <a className="music-toggle" href={songPage} target="_blank" rel="noreferrer"
        aria-label={'Listen on NetEase Cloud Music · ' + title} title={title}>
        <MusicIcon />
      </a>
    )
  }

  const action = !source ? 'Choose a local audio file' : enabled ? 'Pause music' : 'Play music'
  return (
    <div className="site-music">
      <audio ref={audio} src={source || undefined} preload="none" loop
        onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)}
        onError={() => {
          setPlaying(false)
          setEnabled(false)
          setFailed(true)
          setLocalFile('')
        }} />
      {!track && <input hidden type="file" ref={picker} accept=".mp3,.m4a,.wav,.ogg,.flac"
        onChange={event => {
          const file = event.target.files[0]
          if (!file) return
          setLocalFile(URL.createObjectURL(file))
          setEnabled(true)
          event.target.value = ''
        }} />}
      <button className="music-toggle" type="button" aria-label={action + ' · ' + title}
        aria-pressed={enabled} data-playing={playing && !watching} data-failed={failed}
        onClick={() => {
          setFailed(false)
          if (!source) picker.current.click()
          else setEnabled(value => !value)
        }}>
        <MusicIcon playing={playing && !watching} />
      </button>
      <span className="music-tip" role="status">
        {title}
        {!source && !failed && <small>Choose MP3 or M4A for local preview</small>}
        {failed && <small>Unable to play this audio. Please try again.</small>}
      </span>
    </div>
  )
}
