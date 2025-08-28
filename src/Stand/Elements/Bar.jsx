import { useEffect } from 'react'
import useAutoMaterials from '../../customHooks/useAutoMaterials'

export default function Bar({ position = [1, 0, -3] }) {
  const { bar01Material, bar02Material } = useAutoMaterials()

  useEffect(() => {
    if (bar01Material) {
      Object.keys(bar01Material).forEach((key) => {
        const value = bar01Material[key]
        if (value?.isTexture) {
          value.flipY = true
          value.needsUpdate = true
        }
      })
    }
  }, [bar01Material])
  useEffect(() => {
    if (bar02Material) {
      Object.keys(bar02Material).forEach((key) => {
        const value = bar02Material[key]
        if (value?.isTexture) {
          value.flipY = true
          value.needsUpdate = true
        }
      })
    }
  }, [bar02Material])

  return (
    <>
      <group position={position}>
        <mesh position={[0, 1.75, -0.75]}>
          <boxGeometry args={[2, 3.5, 0.5]} />
          <meshStandardMaterial color="#cccccc" />
        </mesh>

        <mesh position={[0, 1.75, -0.498]} material={bar01Material}>
          <planeGeometry args={[2, 3.5]} />
        </mesh>

        <mesh position={[0, 0.75, 0.661]} material={bar02Material}>
          <planeGeometry args={[2, 1.5]} />
        </mesh>

        <mesh position={[0, 0.75, 0.5]}>
          <boxGeometry args={[2, 1.5, 0.3]} />
          <meshStandardMaterial />
        </mesh>

        <mesh>
          <boxGeometry args={[2, 0.1, 1]} />
        </mesh>
      </group>
    </>
  )
}
