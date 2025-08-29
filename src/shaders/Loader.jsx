// Loader.jsx
import { Html, useProgress } from '@react-three/drei'
import { useEffect, useRef, useState } from 'react'

export default function Loader() {
  const { progress, loaded, total, item } = useProgress()
  const [displayPct, setDisplayPct] = useState(0)
  const raf = useRef()

  useEffect(() => {
    cancelAnimationFrame(raf.current)
    const tick = () => {
      setDisplayPct((d) => {
        const next = d + (progress - d) * 0.15
        return Math.abs(next - progress) < 0.1 ? progress : next
      })
      raf.current = requestAnimationFrame(tick)
    }
    raf.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf.current)
  }, [progress])

  return (
    <Html fullscreen className="loader-root">
      <div className="loader">
        <p className="loader__text">
          Loading {Math.round(displayPct)}% ({loaded}/{total})
        </p>
        <div className="loader__bar">
          <div
            className="loader__bar-fill"
            style={{ width: `${displayPct}%` }}
          />
        </div>
        <p className="loader__item" style={{ opacity: item ? 1 : 0.5 }}>
          {item ? `→ ${item}` : 'preparing…'}
        </p>
      </div>
    </Html>
  )
}
