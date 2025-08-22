import { useEffect, useMemo, useState } from 'react'
import * as THREE from 'three'
import Pianta from './Pianta'

export default function Cubo({ nodes, position = [0, 0, 0], hasPlant }) {
  const [insidePlant, setInsidePlant] = useState(null)

  useEffect(() => {
    setInsidePlant(Math.floor(Math.random() * 5)) // 0..4
  }, [])

  const innerHeight = useMemo(() => 0.2 + Math.random() * (0.45 - 0.2), [])

  const COLORS = ['#2ecc71', '#e74c3c', '#3498db', '#f1c40f', '#9b59b6']

  const matOuter = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#1d1d1d',
        metalness: 1,
        roughness: 0.5,
      }),
    [],
  )

  const matInner = useMemo(() => {
    const idx = insidePlant ?? 0
    return new THREE.MeshStandardMaterial({
      color: COLORS[idx],
      metalness: 0,
      roughness: 0.9,
    })
  }, [insidePlant])

  const pillars = [
    { name: 'pilastro', pos: [24.06, -24.06, 0], rot: [0, 0, 0] },
    { name: 'pilastro_2', pos: [-24.06, -24.06, 0], rot: [0, 0, -Math.PI / 2] },
    { name: 'pilastro_3', pos: [-24.06, 24.06, 0], rot: [0, 0, Math.PI] },
    { name: 'pilastro_4', pos: [24.06, 24.06, 0], rot: [0, 0, Math.PI / 2] },
  ]

  return (
    <group position={position}>
      <Pianta nodes={nodes} />
      {/* Cubo base (lato 0.5) */}
      <mesh
        name="cubo_50cm"
        geometry={nodes.cubo_50cm.geometry}
        material={matOuter}
        castShadow
        receiveShadow
        scale={0.01}
        rotation={[Math.PI / 2, 0, 0]}
      >
        {pillars.map(({ name, pos, rot }) => (
          <mesh
            key={name}
            name={name}
            geometry={nodes.pilastro.geometry}
            material={matOuter}
            castShadow
            receiveShadow
            position={pos}
            rotation={rot}
          />
        ))}
      </mesh>

      {hasPlant && (
        <>
          {insidePlant !== null && (
            <mesh
              position={[0, -0.25 + innerHeight / 2, 0]}
              castShadow
              receiveShadow
              material={matInner}
            >
              <boxGeometry args={[0.2, innerHeight, 0.2]} />
            </mesh>
          )}
        </>
      )}
    </group>
  )
}
