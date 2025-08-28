import useAssets from '../../customHooks/useAssets'

export default function Tavolo({
  position = [0.5, 0, -1],
  rotation = [0, Math.PI * 0.5, 0],
}) {
  const {
    models: { elements },
  } = useAssets()

  const { nodes } = elements
  return (
    <>
      <mesh
        name="table"
        castShadow
        geometry={nodes.table.geometry}
        position={position}
      >
        <meshStandardMaterial metalness={1} roughness={0.2} />
      </mesh>
    </>
  )
}
