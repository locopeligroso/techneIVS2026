import { useLayoutEffect, useRef } from 'react'
import * as THREE from 'three'
import useAutoMaterials from '../../../customHooks/useAutoMaterials'
import useAssets from '../../../customHooks/useAssets'

export default function Pianta02({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 0.04,
}) {
  const {
    models: { pianta02 },
  } = useAssets()
  const { Plant02Material, Plant01Material } = useAutoMaterials()

  const geo = pianta02?.nodes?.pianta02?.geometry
  const mat =
    Plant02Material ?? pianta02?.nodes?.pianta02?.material ?? Plant01Material

  const ref = useRef()

  useLayoutEffect(() => {
    if (!ref.current || !geo) return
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
    ref.current.setMatrixAt(0, m)
    ref.current.instanceMatrix.needsUpdate = true
  }, [position, rotation, scale, geo])

  return (
    <group dispose={null}>
      {geo && <instancedMesh ref={ref} args={[geo, mat, 1]} />}
    </group>
  )
}
