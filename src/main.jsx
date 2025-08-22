import { Canvas } from '@react-three/fiber'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ACESFilmicToneMapping, PCFSoftShadowMap } from 'three'

import './styles.css'
import Experience from './Experience'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Canvas
      shadows={false}
      camera={{ position: [6, 6, 6], fov: 50, near: 0.1, far: 500 }}
      gl={(gl) => {}}
    >
      <color attach="background" args={['#cccccc']} />
      <Experience />
    </Canvas>
  </StrictMode>,
)
