import { EffectComposer, Bloom } from '@react-three/postprocessing'

export default function Neon({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = [1],
}) {
  return (
    <>
      <mesh scale={[1, scale, 1]} position={position} rotation={rotation}>
        <cylinderGeometry args={[0.0125, 0.0125, 0.5]} />
        <meshStandardMaterial
          emissive="#ffffff"
          emissiveIntensity={2}
          toneMapped={false}
        />
      </mesh>
    </>
  )
}
