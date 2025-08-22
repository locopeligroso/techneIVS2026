import React from 'react'
import Cubo from './Cubo'

/**
 * Griglia di cubi (8x6, ecc.)
 * Ogni cubo è 0.5 di lato (di default) e la distanza tra i centri è definita da `spacing`.
 *
 * Props:
 * - nodes: GLTF nodes (richiesto)
 * - rows: numero di righe (default 6)
 * - cols: numero di colonne (default 8)
 * - spacing: distanza tra i cubi (default 0.5)
 * - cubeSize: lato del cubo (default 0.5) - utile per calcolare il plane opzionale
 * - origin: posizione del gruppo [x,y,z] (default [0, 1, -3.75])
 * - baseHeight: offset in altezza della prima riga (default 0.25)
 */
export default function CubeGrid({
  nodes,
  rows = 6,
  cols = 8,
  spacing = 0.5,
  cubeDimensions = [spacing, spacing, spacing],
  origin = [0, 1, -3.75],
  rotationY = 0,
  baseHeight = 0.25,
  hasPlant = false,
}) {
  const halfCols = (cols - 1) / 2

  return (
    <group position={origin} rotation={[0, rotationY, 0]}>
      {/* Griglia */}
      {Array.from({ length: rows }).flatMap((_, row) =>
        Array.from({ length: cols }).map((_, col) => {
          const x = (col - halfCols) * spacing
          const y = baseHeight + row * spacing
          const z = 0
          return (
            <Cubo
              key={`${row}-${col}`}
              position={[x, y, z]}
              nodes={nodes}
              hasPlant={hasPlant}
            />
          )
        }),
      )}

      {Array.from({ length: cols }).map((_, col) => {
        const x = (col - halfCols) * spacing
        const y = baseHeight - spacing // sotto la prima riga
        const z = 0
        return (
          <mesh key={`extra-${col}`} position={[x, y, z]}>
            <boxGeometry args={cubeDimensions} />
            <meshStandardMaterial />
          </mesh>
        )
      })}
    </group>
  )
}
