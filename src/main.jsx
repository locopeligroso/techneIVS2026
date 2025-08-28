import { StrictMode, Suspense, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Canvas } from '@react-three/fiber'
import { ACESFilmicToneMapping, SRGBColorSpace } from 'three'
import { EffectComposer, Bloom } from '@react-three/postprocessing'
import './styles.css'
import Experience from './Experience'
import Loader from './shaders/Loader'
import Landing from './Stand/Landing'

function App() {
  const [started, setStarted] = useState(false)

  if (!started) return <Landing onStart={() => setStarted(true)} />

  return (
    <Canvas
      shadows
      dpr={[1, 1.5]}
      camera={{ position: [6, 6, 6], fov: 50, near: 0.1, far: 500 }}
      gl={{ alpha: false, antialias: true, stencil: false }}
      onCreated={({ gl }) => {
        gl.toneMapping = ACESFilmicToneMapping
        gl.toneMappingExposure = 1.0
        gl.outputColorSpace = SRGBColorSpace
        gl.shadowMap.enabled = true
        gl.setClearColor('#1d1d1d', 1)
      }}
    >
      <Suspense fallback={<Loader />}>
        <Experience />
      </Suspense>

      {/* Effetti globali */}
      <EffectComposer>
        <Bloom
          intensity={2}
          luminanceThreshold={2} // 0 = tutto partecipa, >0 = solo zone luminose
          luminanceSmoothing={0.3} // morbidezza transizione
          mipmapBlur
        />
      </EffectComposer>
    </Canvas>
  )
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
