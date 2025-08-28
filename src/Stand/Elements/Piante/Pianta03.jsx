// Pianta03.jsx

import useAssets from '../../../customHooks/useAssets'
import useAutoMaterials from '../../../customHooks/useAutoMaterials'

export default function Pianta03({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 0.02,
}) {
  const {
    models: { pianta03 },
  } = useAssets()
  const nodes = pianta03?.nodes

  const { Plant03Material } = useAutoMaterials()

  const scl = Array.isArray(scale) ? scale : [scale, scale, scale]

  return (
    <group dispose={null} position={position} rotation={rotation} scale={scl}>
      <group rotation={[-Math.PI / 2, 0, 0]} scale={6.581}>
        <group rotation={[Math.PI / 2, 0, 0]} scale={0.01}>
          {nodes.Cube_Stem_0 && (
            <mesh
              geometry={nodes.Cube_Stem_0.geometry}
              material={Plant03Material}
              position={[-0.212, 0.062, 0.494]}
              rotation={[-1.591, -0.008, -0.144]}
              scale={100}
            />
          )}
          {nodes.Cube003_Stem_0 && (
            <mesh
              geometry={nodes.Cube003_Stem_0.geometry}
              material={Plant03Material}
              position={[-7.093, -0.183, -1.466]}
              rotation={[-1.763, -0.167, 0.752]}
              scale={69.596}
            />
          )}
          {nodes.Cube004_Stem_0 && (
            <mesh
              geometry={nodes.Cube004_Stem_0.geometry}
              material={Plant03Material}
              position={[12.08, -0.639, 6.915]}
              rotation={[-1.375, 0.138, -2.739]}
              scale={74.826}
            />
          )}
          {nodes.Cube005_Stem_0 && (
            <mesh
              geometry={nodes.Cube005_Stem_0.geometry}
              material={Plant03Material}
              position={[-3.729, -0.833, 17.373]}
              rotation={[-1.655, -0.233, 2.359]}
              scale={81.284}
            />
          )}
          {nodes.Cube006_Stem_0 && (
            <mesh
              geometry={nodes.Cube006_Stem_0.geometry}
              material={Plant03Material}
              position={[8.795, 1.017, -7.342]}
              rotation={[-1.871, 0.319, -1.214]}
              scale={67.899}
            />
          )}
          {nodes.Cube007_Stem_0 && (
            <mesh
              geometry={nodes.Cube007_Stem_0.geometry}
              material={Plant03Material}
              position={[1.92, -0.907, 21.507]}
              rotation={[-1.298, -0.459, 3.015]}
              scale={51.787}
            />
          )}
          {nodes.Plane_Leaf_0 && (
            <mesh
              geometry={nodes.Plane_Leaf_0.geometry}
              material={Plant03Material}
              position={[0.105, 50.151, -6.301]}
              rotation={[-2.108, 0.065, -0.129]}
              scale={35.758}
            />
          )}
          {nodes.Plane004_Leaf_0 && (
            <mesh
              geometry={nodes.Plane004_Leaf_0.geometry}
              material={Plant03Material}
              position={[-15.672, 32.63, -10.809]}
              rotation={[-2.191, -0.5, 0.608]}
              scale={24.886}
            />
          )}
          {nodes.Plane006_Leaf_0 && (
            <mesh
              geometry={nodes.Plane006_Leaf_0.geometry}
              material={Plant03Material}
              position={[19.019, 34.853, 17.995]}
              rotation={[-0.871, 0.318, -2.855]}
              scale={26.756}
            />
          )}
          {nodes.Plane007_Leaf_0 && (
            <mesh
              geometry={nodes.Plane007_Leaf_0.geometry}
              material={Plant03Material}
              position={[-16.319, 38.278, 17.508]}
              rotation={[-1.221, -0.573, 2.533]}
              scale={29.066}
            />
          )}
          {nodes.Plane008_Leaf_0 && (
            <mesh
              geometry={nodes.Plane008_Leaf_0.geometry}
              material={Plant03Material}
              position={[22.983, 30.409, -17.961]}
              rotation={[-2.123, 0.797, -1.076]}
              scale={24.279}
            />
          )}
          {nodes.Plane009_Leaf_0 && (
            <mesh
              geometry={nodes.Plane009_Leaf_0.geometry}
              material={Plant03Material}
              position={[-9.882, 20.603, 30.631]}
              rotation={[-0.715, -0.456, -3.005]}
              scale={18.518}
            />
          )}
        </group>
      </group>
    </group>
  )
}
