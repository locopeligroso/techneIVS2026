// /hooks/useAutoMaterials.js
import { useMemo } from 'react'
import {
  MeshStandardMaterial,
  MeshPhysicalMaterial,
  Color,
  Vector2,
} from 'three'
import useAssets from './useAssets'
import { resolveMaterialProp } from './materialMaps'
import { sourceList } from '../sources'

// Proprietà SCALARI che richiedono il MeshPhysicalMaterial
const PHYSICAL_ONLY_SCALARS = new Set([
  'clearcoat',
  'clearcoatRoughness',
  'sheen',
  'sheenRoughness',
  'transmission',
  'thickness',
  'attenuationColor',
  'attenuationDistance',
  'ior',
  'specularIntensity',
  'specularColor',
  'iridescence',
  'iridescenceIOR',
  'iridescenceThicknessRange',
])

// Mappe che richiedono il MeshPhysicalMaterial
const PHYSICAL_ONLY_MAPS = new Set([
  'clearcoatMap',
  'clearcoatRoughnessMap',
  'clearcoatNormalMap',
  'sheenColorMap',
  'sheenRoughnessMap',
  'transmissionMap',
  'thicknessMap',
  'specularIntensityMap',
  'specularColorMap',
  'iridescenceMap',
  'iridescenceThicknessMap',
])

function needsPhysicalFromGroup(group) {
  if (!group || group?.type === 'gltf') return false
  for (const key of Object.keys(group)) {
    const val = group[key]
    if (val && typeof val === 'object' && ('path' in val || 'type' in val))
      continue
    if (PHYSICAL_ONLY_SCALARS.has(key)) return true
  }
  for (const key of Object.keys(group)) {
    const val = group[key]
    if (val && typeof val === 'object' && val.path && val.type) {
      if (PHYSICAL_ONLY_MAPS.has(key)) return true
    }
  }
  return false
}

function needsPhysicalFromMaps(mapsObj) {
  for (const key of Object.keys(mapsObj)) {
    const resolved = resolveMaterialProp(key)
    if (PHYSICAL_ONLY_MAPS.has(resolved)) return true
  }
  return false
}

function applyMaps(mat, mapsObj, group) {
  Object.entries(mapsObj).forEach(([mapKey, tex]) => {
    const prop = resolveMaterialProp(mapKey)
    if (prop && tex && prop in mat) {
      mat[prop] = tex

      // 🔹 Gestione speciale per aoMap
      if (prop === 'aoMap') {
        mat.aoMapIntensity = group?.aoMapIntensity ?? 1
        if (!mat.userData?.hasUV2) {
          console.warn(
            `[useAutoMaterials] Attenzione: aoMap assegnata a ${mat.name}, ma la geometria potrebbe non avere uv2`,
          )
        }
      }

      // 🔹 Gestione speciale per displacementMap
      if (prop === 'displacementMap') {
        mat.displacementScale = group?.displacementScale ?? 0.05
        mat.displacementBias = group?.displacementBias ?? 0
      }
    }
  })
}

function applyScalars(mat, group) {
  if (!group) return
  for (const key of Object.keys(group)) {
    const val = group[key]
    if (val && typeof val === 'object' && ('path' in val || 'type' in val))
      continue
    if (!(key in mat)) continue

    if (key.endsWith('Color')) {
      try {
        mat[key] = new Color(val)
      } catch {}
      continue
    }
    if (key === 'normalScale' || key === 'clearcoatNormalScale') {
      if (Array.isArray(val) && val.length >= 2)
        mat[key] = new Vector2(val[0], val[1])
      else if (typeof val === 'number') mat[key] = new Vector2(val, val)
      continue
    }
    if (
      key === 'iridescenceThicknessRange' &&
      Array.isArray(val) &&
      val.length >= 2
    ) {
      mat[key] = [val[0], val[1]]
      continue
    }
    mat[key] = val
  }
}

export default function useAutoMaterials() {
  const { textures } = useAssets()

  return useMemo(() => {
    const out = {}

    const materialNames = Object.keys(sourceList).filter((name) => {
      const group = sourceList[name]
      return group && !group.type
    })

    materialNames.forEach((materialName) => {
      const group = sourceList[materialName]
      const mapsObj = textures[materialName] ?? {}
      const physicalNeeded =
        needsPhysicalFromGroup(group) || needsPhysicalFromMaps(mapsObj)

      const mat = physicalNeeded
        ? new MeshPhysicalMaterial()
        : new MeshStandardMaterial()

      applyMaps(mat, mapsObj, group)
      applyScalars(mat, group)

      out[`${materialName}Material`] = mat
    })

    return out
  }, [textures])
}
