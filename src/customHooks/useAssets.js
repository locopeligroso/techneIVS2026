// /hooks/useAssets.js
import { useMemo, useEffect } from 'react'
import { useTexture, useGLTF, useProgress } from '@react-three/drei'
import { SRGBColorSpace } from 'three'
import { sourceList } from '../sources'
import { resolveMaterialProp } from './materialMaps'

function useTextures({ enablePreload = false } = {}) {
  const textureEntries = useMemo(() => {
    const out = []
    for (const materialName of Object.keys(sourceList)) {
      const group = sourceList[materialName]
      if (group?.type === 'gltf') continue
      for (const key of Object.keys(group)) {
        const item = group[key]
        if (!item?.path || !item?.type) continue
        if (['jpg', 'jpeg', 'png', 'webp', 'ktx2'].includes(item.type)) {
          out.push({ materialName, mapKey: key, path: item.path })
        }
      }
    }
    return out
  }, [])

  const texturesArray = useTexture(textureEntries.map((e) => e.path))

  // ✅ Preload opzionale e post-mount (non prima del fallback)
  useEffect(() => {
    if (!enablePreload) return
    textureEntries.forEach((e) => useTexture.preload(e.path))
  }, [enablePreload, textureEntries])

  useMemo(() => {
    texturesArray.forEach((tex, i) => {
      if (!tex) return
      tex.flipY = false
      const targetProp = resolveMaterialProp(textureEntries[i].mapKey)
      if (targetProp === 'map') {
        tex.colorSpace = SRGBColorSpace
      }
    })
  }, [texturesArray, textureEntries])

  return useMemo(() => {
    const grouped = {}
    textureEntries.forEach((entry, i) => {
      const tex = texturesArray[i]
      if (!grouped[entry.materialName]) grouped[entry.materialName] = {}
      grouped[entry.materialName][entry.mapKey] = tex
    })
    return grouped
  }, [texturesArray, textureEntries])
}

export function useModels() {
  const sources = useMemo(() => {
    return Object.entries(sourceList)
      .filter(([, v]) => v?.type === 'gltf')
      .map(([name, v]) => ({ name, path: v.path }))
  }, [])

  const modelsArray = useGLTF(
    sources.map((s) => s.path),
    true,
  )

  useMemo(() => {
    modelsArray.forEach((gltf) => {
      gltf.scene.traverse((child) => {
        if (child.isMesh) {
          if (child.geometry.attributes.uv && !child.geometry.attributes.uv2) {
            child.geometry.setAttribute('uv2', child.geometry.attributes.uv)
          }
        }
      })
    })
  }, [modelsArray])

  return useMemo(
    () => Object.fromEntries(sources.map((s, i) => [s.name, modelsArray[i]])),
    [sources, modelsArray],
  )
}

export default function useAssets(opts = {}) {
  const textures = useTextures(opts) // <— niente preload di default
  const models = useModels()
  const progress = useProgress()
  return { textures, models, progress }
}
