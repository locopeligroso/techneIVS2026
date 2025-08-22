import { useControls } from 'leva'

export default function Pianta({ nodes }) {
  const { posY } = useControls('Pianta', {
    posY: { value: 0, min: -1, max: 1, step: 0.001 },
  })

  return (
    <>
      <group
        name="Diffenbachia___Vbvisual"
        rotation={[Math.PI / 2, 0, 0]}
        position={[0, posY, 0]}
        scale={0.006}
      >
        <mesh
          name="vb_Dieffenbachia_1"
          castShadow
          receiveShadow
          geometry={nodes.vb_Dieffenbachia_1.geometry}
          position={[0.15, -0.531, -22.084]}
          rotation={[0, 0, 0.611]}
        />
        <mesh
          name="vb_Pot_Ton_2_05"
          castShadow
          receiveShadow
          geometry={nodes.vb_Pot_Ton_2_05.geometry}
          position={[-0.271, 0.711, -2.377]}
          rotation={[0, 0, 1.911]}
          scale={[1, 1, 0.625]}
        />
      </group>
    </>
  )
}
