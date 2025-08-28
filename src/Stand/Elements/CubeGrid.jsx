import React, { useMemo } from 'react'
import { Instances, Instance } from '@react-three/drei'
import Cubo from './Cubo'
import useAutoMaterials from '../../customHooks/useAutoMaterials'
import useAssets from '../../customHooks/useAssets'
import * as THREE from 'three'

export default function CubeGrid({
  rows = 6,
  cols = 8,
  spacing = 0.5,
  cubeDimensions = [spacing, spacing, spacing],
  origin = [0, 0.5, 0],
  rotationY = 0,
  baseHeight = 0.25,
  hasPlant = true,
}) {
  const {
    models: { elements },
  } = useAssets()
  const { nodes } = elements
  const { basementConcreteMaterial } = useAutoMaterials()

  const halfCols = (cols - 1) * 0.5

  // precalcolo posizioni
  const gridPositions = useMemo(() => {
    return Array.from({ length: rows }).flatMap((_, row) =>
      Array.from({ length: cols }).map((_, col) => ({
        key: `${row}-${col}`,
        x: (col - halfCols) * spacing,
        y: baseHeight + row * spacing,
        z: 0,
      })),
    )
  }, [rows, cols, spacing, baseHeight, halfCols])

  const extraRowPositions = useMemo(() => {
    return Array.from({ length: cols }).map((_, col) => ({
      key: `extra-${col}`,
      x: (col - halfCols) * spacing,
      y: baseHeight - spacing,
      z: 0,
    }))
  }, [cols, spacing, baseHeight, halfCols])

  return (
    <group position={origin} rotation={[0, rotationY, 0]}>
      {/* Istanza cubi base */}
      <Instances
        limit={rows * cols}
        geometry={nodes.cubo_50cm.geometry}
        material={basementConcreteMaterial}
        castShadow
        receiveShadow
      >
        {gridPositions.map(({ key, x, y, z }) =>
          hasPlant ? (
            <Cubo key={key} position={[x, y, z]} nodes={nodes} hasPlant />
          ) : (
            <Instance
              key={key}
              position={[x, y, z]}
              rotation={[Math.PI / 2, 0, 0]}
              scale={0.01}
            />
          ),
        )}
      </Instances>

      {/* Riga extra sotto */}
      <Instances
        limit={cols}
        geometry={new THREE.BoxGeometry(...cubeDimensions)}
        material={basementConcreteMaterial}
        castShadow
        receiveShadow
      >
        {extraRowPositions.map(({ key, x, y, z }) => (
          <Instance key={key} position={[x, y, z]} />
        ))}
      </Instances>
    </group>
  )
}
