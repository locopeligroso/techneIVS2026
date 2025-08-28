import { useEffect } from 'react'
import useAutoMaterials from '../../customHooks/useAutoMaterials'

export default function Cabinet({ position = [-3, 0, -3] }) {
  const { cabinet01Material, cabinet02Material } = useAutoMaterials()

  useEffect(() => {
    if (cabinet01Material) {
      Object.keys(cabinet01Material).forEach((key) => {
        const value = cabinet01Material[key]
        if (value?.isTexture) {
          value.flipY = true
          value.needsUpdate = true
        }
      })
    }
  }, [cabinet01Material])

  useEffect(() => {
    if (cabinet02Material) {
      Object.keys(cabinet02Material).forEach((key) => {
        const value = cabinet02Material[key]
        if (value?.isTexture) {
          value.flipY = true
          value.needsUpdate = true
        }
      })
    }
  }, [cabinet02Material])

  return (
    <group position={position}>
      <mesh
        position={[0, 1.75, 1]}
        castShadow
        receiveShadow
        material={cabinet01Material}
      >
        <boxGeometry args={[1, 3.5, 0.01]} />
      </mesh>

      <mesh position={[0, 1.75, -1]} castShadow receiveShadow>
        <boxGeometry args={[1, 3.5, 0.01]} />
      </mesh>

      <mesh
        position={[0.5, 1.75, 0]}
        castShadow
        receiveShadow
        material={cabinet02Material}
      >
        <boxGeometry args={[0.01, 3.5, 2]} />
      </mesh>

      <mesh name="test" position={[-0.5, 1.75, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.01, 3.5, 2]} />
      </mesh>

      {/* floor */}
      <mesh position={[0, 0.05, 0]}>
        <boxGeometry args={[1, 0.1, 2]} />
        <meshStandardMaterial />
      </mesh>
    </group>
  )
}
