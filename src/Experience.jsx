import { Environment, Grid, OrbitControls } from '@react-three/drei'

import { Perf } from 'r3f-perf'
import Example from './Example'
import useAssets from './customHooks/useAssets'
import Stand from './Stand/Stand'
import { useControls } from 'leva'

export default function Experience() {
  const { gridSize, ...gridConfig } = useControls(
    'griglia',
    {
      gridSize: [50, 50],
      cellSize: { value: 0.5, min: 0, max: 10, step: 0.1 },
      cellThickness: { value: 1, min: 0, max: 5, step: 0.1 },
      cellColor: '#6f6f6f',
      sectionSize: { value: 4, min: 0, max: 10, step: 0.1 },
      sectionThickness: { value: 1.5, min: 0, max: 5, step: 0.1 },
      sectionColor: '#9d4b4b',
      fadeDistance: { value: 25, min: 0, max: 100, step: 1 },
      fadeStrength: { value: 1, min: 0, max: 1, step: 0.1 },
      followCamera: false,
      infiniteGrid: true,
    },
    { collapsed: true },
  )
  return (
    <>
      <OrbitControls />
      <directionalLight position={[20, 20, 20]} castShadow />
      <Environment preset="sunset" />
      <Grid position={[0, 0.01, 0]} args={gridSize} {...gridConfig} />

      <Stand />

      <mesh castShadow receiveShadow position={[-4.05, 1.75, 0]}>
        <boxGeometry args={[0.1, 3.5, 8]} />
        <meshStandardMaterial />
      </mesh>
      <mesh castShadow receiveShadow position={[-8, 1.75, -4.05]}>
        <boxGeometry args={[8, 3.5, 0.1]} />
        <meshStandardMaterial />
      </mesh>
      <mesh castShadow receiveShadow position={[-8, 0.05, 0]}>
        <boxGeometry args={[8, 0.1, 8]} />
        <meshStandardMaterial />
      </mesh>

      {/* TEST */}

      {/* <mesh>
        <boxGeometry />
      </mesh> */}

      {/* <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[100, 100, 1, 1]} />
        <meshStandardMaterial color="#888888" metalness={0} roughness={1} />
      </mesh> */}
    </>
  )
}
