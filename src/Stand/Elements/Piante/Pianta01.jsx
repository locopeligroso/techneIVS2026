import { useLayoutEffect, useRef } from 'react'
import * as THREE from 'three'
import useAutoMaterials from '../../../customHooks/useAutoMaterials'
import useAssets from '../../../customHooks/useAssets'

export default function Pianta01({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = [0.09, 0.09, 0.09],
}) {
  const {
    models: { pianta01 },
  } = useAssets()
  const { Plant01Material, LeafMaterial } = useAutoMaterials()

  const stemGeo = pianta01?.nodes?.pianta?.geometry
  const leavesGeo = pianta01?.nodes?.gohlie?.geometry

  const stemRef = useRef()
  const leavesRef = useRef()

  useLayoutEffect(() => {
    if (!stemRef.current || !leavesRef.current || !stemGeo || !leavesGeo) return
    const m = new THREE.Matrix4()
    const q = new THREE.Quaternion()
    const s = new THREE.Vector3()
    const p = new THREE.Vector3(...position)
    q.setFromEuler(
      new THREE.Euler(rotation[0], rotation[1], rotation[2], 'XYZ'),
    )
    const scl = Array.isArray(scale) ? scale : [scale, scale, scale]
    s.set(...scl)
    m.compose(p, q, s)
    stemRef.current.setMatrixAt(0, m)
    leavesRef.current.setMatrixAt(0, m)
    stemRef.current.instanceMatrix.needsUpdate = true
    leavesRef.current.instanceMatrix.needsUpdate = true
  }, [position, rotation, scale, stemGeo, leavesGeo])

  return (
    <group dispose={null}>
      {stemGeo && (
        <instancedMesh ref={stemRef} args={[stemGeo, Plant01Material, 1]} />
      )}
      {leavesGeo && (
        <instancedMesh ref={leavesRef} args={[leavesGeo, LeafMaterial, 1]} />
      )}
    </group>
  )
}
