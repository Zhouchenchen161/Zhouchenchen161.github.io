import { useEffect, useRef, useState } from 'react'

// 纯数字的统计值滚动到可见位置时从 0 数到目标值；非数字（如 2027/28）原样显示
function CountUp({ value }) {
  const ref = useRef(null)
  const isNumeric = /^\d+$/.test(value)
  const [display, setDisplay] = useState(isNumeric ? '0'.repeat(value.length) : value)

  useEffect(() => {
    const el = ref.current
    if (!el || !isNumeric) return
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(value)
      return
    }

    const target = parseInt(value, 10)
    let raf
    let started = false
    const start = () => {
      if (started) return
      started = true
      const t0 = performance.now()
      const duration = 1100
      const tick = (now) => {
        const p = Math.min((now - t0) / duration, 1)
        const eased = 1 - Math.pow(1 - p, 3)
        setDisplay(String(Math.round(target * eased)).padStart(value.length, '0'))
        if (p < 1) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    }

    if (!('IntersectionObserver' in window)) {
      start()
      return () => cancelAnimationFrame(raf)
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            start()
            observer.disconnect()
          }
        })
      },
      { threshold: 0.4 }
    )
    observer.observe(el)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [value, isNumeric])

  return <strong ref={ref}>{display}</strong>
}

export default CountUp
