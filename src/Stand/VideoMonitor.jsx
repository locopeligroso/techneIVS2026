import * as THREE from 'three'
import { useEffect, useRef, useState, forwardRef } from 'react'

const VideoMonitor = forwardRef(function VideoMonitor(
  {
    width = 1,
    height = 2,
    depth = 0.1,
    videoSrc = '/video.mp4',
    color = '#000000',
    position = [0, 0, 0],
    rotation = [0, 0, 0],
    offset = 0.001,
  },
  ref,
) {
  const [videoTexture, setVideoTexture] = useState(null)
  const videoElRef = useRef(null)

  useEffect(() => {
    const v = document.createElement('video')
    v.muted = true
    v.playsInline = true
    v.setAttribute('playsinline', '')
    v.setAttribute('webkit-playsinline', '')
    v.crossOrigin = 'anonymous'
    v.loop = true
    v.preload = 'auto'
    v.src = videoSrc

    videoElRef.current = v

    const makeTexture = () => {
      const tex = new THREE.VideoTexture(v)
      tex.minFilter = THREE.LinearFilter
      tex.magFilter = THREE.LinearFilter
      tex.generateMipmaps = false
      tex.colorSpace = THREE.SRGBColorSpace
      tex.needsUpdate = true
      setVideoTexture((old) => {
        if (old) old.dispose()
        return tex
      })
    }

    const onLoaded = () => {
      makeTexture()
      v.play().catch(() => {
        const resume = () => {
          v.play().catch(() => {})
          window.removeEventListener('pointerdown', resume)
          window.removeEventListener('touchstart', resume)
        }
        window.addEventListener('pointerdown', resume, { once: true })
        window.addEventListener('touchstart', resume, { once: true })
      })
    }

    v.addEventListener('loadeddata', onLoaded, { once: true })

    return () => {
      v.pause()
      v.removeAttribute('src')
      v.load()
      v.removeEventListener('loadeddata', onLoaded)
      setVideoTexture((old) => {
        if (old) old.dispose()
        return null
      })
    }
  }, [videoSrc])

  return (
    <group ref={ref} position={position} rotation={rotation}>
      {/* Scocca */}
      <mesh name="test">
        <boxGeometry args={[width, height, depth]} />
        <meshStandardMaterial color={color} />
      </mesh>

      {/* Schermo */}
      <mesh position={[0, 0, depth / 2 + offset]}>
        <planeGeometry args={[width, height]} />
        {videoTexture ? (
          <meshBasicMaterial map={videoTexture} toneMapped={false} />
        ) : (
          <meshStandardMaterial color="black" /> // fallback nero se non caricato
        )}
      </mesh>
    </group>
  )
})

export default VideoMonitor
