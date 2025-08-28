import useAssets from '../../customHooks/useAssets'
import useAutoMaterials from '../../customHooks/useAutoMaterials'

export default function Person01({ position, rotation }) {
  const {
    models: { people },
  } = useAssets()

  const { nodes } = people

  const { person01Material } = useAutoMaterials()

  return (
    <>
      <group position={position} rotation={rotation}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes['Female_-_Woman_04_-_Renderpeople'].geometry}
          material={person01Material}
        />
      </group>
    </>
  )
}
