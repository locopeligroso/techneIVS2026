// Cubo.jsx
import { useEffect, useMemo, useState, useRef } from 'react'
import * as THREE from 'three'
import { useThree } from '@react-three/fiber'
import Pianta from './Pianta'

function BoundingHelper({ size = 0.01, onHitTest, onNoHit }) {
  const ref = useRef()
  const { scene } = useThree()

  useEffect(() => {
    if (!ref.current) return

    ref.current.updateWorldMatrix(true, true)
    const box1 = new THREE.Box3().setFromObject(ref.current)

    let hitTest = false
    scene.traverse((child) => {
      if (child === ref.current) return
      if (child.isMesh && child.name === 'test') {
        child.updateWorldMatrix(true, true)
        const box2 = new THREE.Box3().setFromObject(child)
        if (box1.intersectsBox(box2)) {
          hitTest = true
        }
      }
    })

    if (hitTest && onHitTest) onHitTest()
    if (!hitTest && onNoHit) onNoHit()
  }, [scene, onHitTest, onNoHit])

  return (
    <mesh ref={ref} visible={false}>
      <boxGeometry args={[size, size, size]} />
      <meshBasicMaterial visible={false} />
    </mesh>
  )
}

export default function Cubo({
  nodes,
  position = [0, 0, 0],
  hasPlant, // prop iniziale
}) {
  // stato pianta: parte "sospeso" per evitare flicker
  const [plantEnabled, setPlantEnabled] = useState(null)
  const [plantIndex, setPlantIndex] = useState(null)

  // scegli l'indice random UNA VOLTA qui (0..4)
  const randomIndex = useMemo(() => Math.floor(Math.random() * 5), [])

  // materiali / dati
  const matOuter = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#1d1d1d',
        metalness: 1,
        roughness: 0.5,
      }),
    [],
  )

  const pillars = [
    { name: 'pilastro', pos: [24.06, -24.06, 0], rot: [0, 0, 0] },
    { name: 'pilastro_2', pos: [-24.06, -24.06, 0], rot: [0, 0, -Math.PI / 2] },
    { name: 'pilastro_3', pos: [-24.06, 24.06, 0], rot: [0, 0, Math.PI] },
    { name: 'pilastro_4', pos: [24.06, 24.06, 0], rot: [0, 0, Math.PI / 2] },
  ]

  return (
    <group position={position}>
      {/* Cubo base */}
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

      <BoundingHelper
        size={0.49}
        onHitTest={() => {
          setPlantEnabled(true)
          setPlantIndex(0) // Pianta01
        }}
        onNoHit={() => {
          setPlantEnabled(!!hasPlant)
          setPlantIndex(hasPlant ? randomIndex : null)
        }}
      />

      {plantEnabled === true && plantIndex !== null && (
        <Pianta modelIndex={plantIndex} />
      )}
    </group>
  )
}
