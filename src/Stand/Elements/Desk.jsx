import useAssets from '../../customHooks/useAssets'

export default function Desk({
  position = [-2, 0.55, 1.25],
  rotation = [0, Math.PI * 0.5, 0],
}) {
  const {
    models: { tavolo },
  } = useAssets()

  const { nodes } = tavolo
  return (
    <>
      <mesh
        position={position}
        rotation={rotation}
        geometry={nodes.tavolo.geometry}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial color="#cccccc" />
      </mesh>
    </>
  )
}
