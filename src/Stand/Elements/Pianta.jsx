import { useMemo, useState } from 'react'
import Pianta01 from './Piante/Pianta01'
import Pianta02 from './Piante/Pianta02'
import Pianta03 from './Piante/Pianta03'
import Pianta04 from './Piante/Pianta04'

export default function Pianta({
  position = [0, -0.25, 0],
  rotation = [0, 0, 0],
  randomizeRotation = true,

  // scale per-modello
  scale01 = 0.09,
  scale02 = 0.03,
  scale03 = 0.15,
  scale04 = 0.2,
  scale05 = 0.09,

  // 👉 ora è obbligatorio che arrivi da fuori
  modelIndex = 0,
}) {
  const [randomYaw] = useState(() => Math.random() * Math.PI * 2)

  const finalRot = useMemo(
    () => [
      rotation[0],
      rotation[1] + (randomizeRotation ? randomYaw : 0),
      rotation[2],
    ],
    [rotation, randomizeRotation, randomYaw],
  )

  switch (modelIndex) {
    case 0:
      return (
        <Pianta01 position={position} rotation={finalRot} scale={scale01} />
      )
    case 1:
      return (
        <Pianta02 position={position} rotation={finalRot} scale={scale02} />
      )
    case 2:
      return (
        <Pianta03 position={position} rotation={finalRot} scale={scale03} />
      )
    case 3:
      return (
        <Pianta04 position={position} rotation={finalRot} scale={scale04} />
      )
    case 4:
    default:
      return (
        <Pianta01 position={position} rotation={finalRot} scale={scale05} />
      )
  }
}
