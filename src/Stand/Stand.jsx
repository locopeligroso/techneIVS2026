import useAssets from '../customHooks/useAssets'
import CubeGrid from './Elements/CubeGrid'

export default function Stand() {
  const {
    models: { elements },
  } = useAssets()

  const { nodes } = elements

  return (
    <>
      <CubeGrid nodes={nodes} rows={6} cols={13} origin={[0.75, 0.5, -3.75]} />
      <CubeGrid
        nodes={nodes}
        rows={4}
        cols={13}
        origin={[0.75, 0.5, -3.75 + 0.5]}
      />

      <CubeGrid
        nodes={nodes}
        rows={6}
        cols={15}
        origin={[-3.75, 0.5, 0.25]}
        rotationY={Math.PI * 0.5}
        hasPlant={false}
      />
      <CubeGrid
        nodes={nodes}
        rows={6}
        cols={1}
        origin={[-3.75, 0.5, -3.75]}
        rotationY={Math.PI * 0.5}
      />

      <CubeGrid nodes={nodes} rows={6} cols={6} origin={[-2.5, 0.5, 3.75]} />
      <CubeGrid nodes={nodes} rows={4} cols={6} origin={[2.5, 0.5, 3.75]} />
      <CubeGrid
        nodes={nodes}
        rows={6}
        cols={8}
        origin={[1.25, 0.5, 1.5]}
        rotationY={Math.PI * 0.5}
      />

      <CubeGrid
        nodes={nodes}
        rows={4}
        cols={8}
        origin={[3.75, 0.5, -1]}
        rotationY={Math.PI * 0.5}
      />

      <mesh position={[-3, 1.75, -3]}>
        <boxGeometry args={[1, 3.5, 2]} />
        <meshStandardMaterial />
      </mesh>

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[8, 8]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
    </>
  )
}
