import {
  AccumulativeShadows,
  Environment,
  Grid,
  MeshReflectorMaterial,
  OrbitControls,
  RandomizedLight,
} from '@react-three/drei'

import { Perf } from 'r3f-perf'
import Example from './Example'
import useAssets from './customHooks/useAssets'
import Stand from './Stand/Stand'
import { useControls } from 'leva'

export default function Experience() {
  /* const { gridSize, ...gridConfig } = useControls(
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
      isVisible: false,
    },
    { collapsed: true },
  ) */
  return (
    <>
      <OrbitControls />
      <Environment preset="city" />

      {/* {gridConfig.isVisible && (
        <Grid position={[0, 0.01, 0]} args={gridSize} {...gridConfig} />
      )} */}

      <AccumulativeShadows
        frames={25}
        resolution={1024}
        color="#000000"
        colorBlend={1}
        alphaTest={0.95}
        opacity={0.7}
        scale={8}
        resolution={1024}
        position={[0, 0.01, 0]}
      >
        <RandomizedLight
          amount={8}
          radius={4}
          ambient={0.25}
          intensity={1}
          position={[6, 10, -4]}
          bias={0.0005}
        />
        <RandomizedLight
          amount={4}
          radius={2}
          ambient={0.15}
          intensity={0.6}
          position={[-6, 8, 6]}
          bias={0.0005}
        />
      </AccumulativeShadows>

      <Stand />

      <mesh
        rotation={[Math.PI * -0.5, 0, 0]}
        position={[0, -0.2, 0]}
        receiveShadow
      >
        <planeGeometry args={[100, 100]} />
        <shadowMaterial />
      </mesh>
    </>
  )
}

function OtherStand() {
  return (
    <>
      <mesh receiveShadow position={[-4.05, 1.75, 0]}>
        <boxGeometry args={[0.1, 3.5, 8]} />
        <meshStandardMaterial color="#1d1d1d" />
      </mesh>
      <mesh receiveShadow position={[-8, 1.75, -4.05]}>
        <boxGeometry args={[8, 3.5, 0.1]} />
        <meshStandardMaterial color="#1d1d1d" />
      </mesh>
      <mesh receiveShadow position={[-8, 0.05, 0]}>
        <boxGeometry args={[8, 0.1, 8]} />
        <meshStandardMaterial color="#1d1d1d" />
      </mesh>
    </>
  )
}
