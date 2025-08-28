import { useMemo } from 'react'
import useAssets from '../../../customHooks/useAssets'
import useAutoMaterials from '../../../customHooks/useAutoMaterials'

export default function Pianta04({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 0.02,
}) {
  const {
    models: { pianta04 },
  } = useAssets()

  const { nodes } = pianta04
  const scl = Array.isArray(scale) ? scale : [scale, scale, scale]

  const { Pianta04RedMaterial, Pianta04GreenMaterial, Pianta04Material } =
    useAutoMaterials()

  // lista materiali disponibili
  const materials = [
    Pianta04RedMaterial,
    Pianta04GreenMaterial,
    Pianta04Material,
  ]

  // randomizza una volta sola
  const randomMaterials = useMemo(() => {
    const shuffled = [...materials].sort(() => Math.random() - 0.5)
    return {
      object2: shuffled[0],
      object3: shuffled[1 % shuffled.length],
      object4: shuffled[2 % shuffled.length],
    }
  }, [])

  return (
    <group dispose={null} position={position} rotation={rotation} scale={scl}>
      <group rotation={[-Math.PI / 2, 0, 0]}>
        {nodes.Object_2 && (
          <mesh
            castShadow
            receiveShadow
            geometry={nodes.Object_2.geometry}
            material={randomMaterials.object2}
            position={[-0.007, -3.177, 1.529]}
            scale={0.859}
          />
        )}
        {nodes.Object_3 && (
          <mesh
            castShadow
            receiveShadow
            geometry={nodes.Object_3.geometry}
            material={randomMaterials.object3}
          />
        )}
        {nodes.Object_4 && (
          <mesh
            castShadow
            receiveShadow
            geometry={nodes.Object_4.geometry}
            position={[0, 3.462, 0.669]}
            material={randomMaterials.object4}
          />
        )}
      </group>
    </group>
  )
}
