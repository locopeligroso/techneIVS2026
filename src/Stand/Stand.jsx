import { useControls } from 'leva'
import useAutoMaterials from '../customHooks/useAutoMaterials'
import Desk from './Elements/Desk'
import Person01 from './People/Person01'
import Tavolo from './Elements/Tavolo'
import GridWalls from './GridWalls'
import Cabinet from './Elements/Cabinet'
import Bar from './Elements/Bar'

export default function Stand() {
  /* const { pX, pZ, rY } = useControls('people', {
    pX: { value: 0, max: 6, min: -6, step: 0.1 },
    pZ: { value: 0, max: 6, min: -6, step: 0.1 },
    rY: { value: 0, max: Math.PI * 2, min: 0, step: 0.1 },
  }) */

  return (
    <>
      <Desk />
      <Bar />
      <Cabinet />

      <GridWalls />

      <Floor />

      <People />

      <Tavolo position={[1.5, 0, -1.25]} />
      <Tavolo position={[-0.5, 0, -1.5]} />

      {/* valvole */}
      {/* <mesh position={[2.5, 0.6, 1.5]} castShadow>
        <boxGeometry args={[0.3, 1.2, 0.3]} />
        <meshStandardMaterial color="#cccccc" />
      </mesh>
      <mesh position={[2.5, 0.6, 1]} castShadow>
        <boxGeometry args={[0.3, 1.2, 0.3]} />
        <meshStandardMaterial color="#cccccc" />
      </mesh>
      <mesh position={[2.5, 0.6, 0.5]} castShadow>
        <boxGeometry args={[0.3, 1.2, 0.3]} />
        <meshStandardMaterial color="#cccccc" />
      </mesh> */}
    </>
  )
}

function Floor() {
  const { basementConcreteMaterial } = useAutoMaterials()

  return (
    <mesh
      rotation={[-Math.PI * 0.5, 0, 0]}
      position={[0, 0, 0]}
      receiveShadow
      material={basementConcreteMaterial}
    >
      <planeGeometry args={[8, 8]} />
    </mesh>
  )
}

function People() {
  return (
    <>
      <Person01 position={[-2.75, 0, 1]} rotation={[0, 0, 0]} />
      <Person01 position={[-2.75, 0, 2.5]} rotation={[0, 0, 0]} />

      {/* Ingressi */}
      <Person01 position={[0, 0, 5]} rotation={[0, Math.PI * 0.5, 0]} />
      <Person01 position={[5, 0, 2.5]} rotation={[0, Math.PI, 0]} />
    </>
  )
}
