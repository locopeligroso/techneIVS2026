import { useRef, useEffect } from 'react'
import useAssets from '../../customHooks/useAssets'
import useAutoMaterials from '../../customHooks/useAutoMaterials'
import * as THREE from 'three'

export default function Person01({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
}) {
  const {
    models: { people },
  } = useAssets()

  const { nodes } = people
  const { person01Material } = useAutoMaterials()

  const instRef = useRef()

  useEffect(() => {
    if (!instRef.current) return
    const dummy = new THREE.Object3D()

    // Applica posizione e rotazione alla prima istanza
    dummy.position.set(...position)
    dummy.rotation.set(...rotation)
    dummy.updateMatrix()
    instRef.current.setMatrixAt(0, dummy.matrix)
    instRef.current.instanceMatrix.needsUpdate = true
  }, [position, rotation])

  return (
    <instancedMesh
      ref={instRef}
      args={[
        nodes['Female_-_Woman_04_-_Renderpeople'].geometry,
        person01Material,
        1,
      ]}
      castShadow
      receiveShadow
    />
  )
}
