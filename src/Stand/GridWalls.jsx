import { useControls } from 'leva'
import CubeGrid from './Elements/CubeGrid'
import Neon from './Elements/Neon'
import VideoMonitor from './VideoMonitor'
import { Select } from '@react-three/postprocessing'

export default function GridWalls() {
  return (
    <>
      <FrontWall />
      <LeftWall />
      <DeskWall />
      <RightWall />
    </>
  )
}

function RightWall() {
  return (
    <>
      <CubeGrid rows={6} cols={5} origin={[-1.25, 0.5, -3.75]} />
      <CubeGrid rows={5} cols={5} origin={[-1.25, 0.5, -3.25]} />

      <VideoMonitor
        width={1.5}
        height={1}
        depth={0.1}
        videoSrc="./Adipec2024.mp4"
        position={[-1.25, 2, -3]}
        rotation={[0, 0, 0]}
      />

      <CubeGrid rows={6} cols={4} origin={[3, 0.5, -3.75]} />
      <CubeGrid rows={5} cols={3} origin={[3.25, 0.5, -3.25]} />
    </>
  )
}

function DeskWall() {
  return (
    <>
      <CubeGrid
        rows={6}
        cols={15}
        origin={[-3.75, 0.5, 0.25]}
        rotationY={Math.PI * 0.5}
        hasPlant
      />
      <CubeGrid
        rows={6}
        cols={1}
        origin={[-3.75, 0.5, -3.75]}
        rotationY={Math.PI * 0.5}
      />

      <VideoMonitor
        width={1}
        height={1}
        depth={0.1}
        videoSrc="./def-post-04.mp4"
        position={[-3.5, 2, 2.5]}
        rotation={[0, Math.PI * 0.5, 0]}
      />
      <VideoMonitor
        width={1}
        height={2}
        depth={0.1}
        videoSrc="./videoTotale.mp4"
        position={[-3.5, 2, 1]}
        rotation={[0, Math.PI * 0.5, 0]}
      />
      <VideoMonitor
        width={1}
        height={1}
        depth={0.1}
        videoSrc="./01-Green Building.mp4"
        position={[-3.5, 2, -0.5]}
        rotation={[0, Math.PI * 0.5, 0]}
      />
    </>
  )
}

function LeftWall() {
  return (
    <>
      <CubeGrid rows={6} cols={6} origin={[-2.5, 0.5, 3.75]} />
      <CubeGrid rows={4} cols={6} origin={[2.5, 0.5, 3.75]} />

      <Select enabled>
        <Neon position={[1.5, 1, 4]} rotation={[0, 0, 0]} scale={2} />
        <Neon position={[2, 2, 4]} rotation={[0, 0, 0]} scale={2} />
        <Neon position={[2.5, 1, 4]} rotation={[0, 0, 0]} scale={2} />
        <Neon
          position={[3.5, 1, 4]}
          rotation={[0, 0, Math.PI * 0.5]}
          scale={2}
        />
        <Neon
          position={[3.5, 2, 4]}
          rotation={[0, 0, Math.PI * 0.5]}
          scale={2}
        />

        <Neon
          position={[-2.5, 1.5, 4]}
          rotation={[0, 0, Math.PI * 0.5]}
          scale={4}
        />
        <Neon
          position={[-2, 2, 4]}
          rotation={[0, 0, Math.PI * 0.5]}
          scale={4}
        />
        <Neon
          position={[-2.5, 2.5, 4]}
          rotation={[0, 0, Math.PI * 0.5]}
          scale={4}
        />

        <Neon
          position={[0.75, 2.5, 1]}
          rotation={[0, 0, Math.PI * 0.5]}
          scale={1}
        />

        <Neon
          position={[0.25, 2, 1]}
          rotation={[0, 0, Math.PI * 0.5]}
          scale={1}
        />

        <Neon
          position={[0.75, 1.5, 1]}
          rotation={[0, 0, Math.PI * 0.5]}
          scale={1}
        />
      </Select>
    </>
  )
}

function FrontWall() {
  return (
    <>
      <CubeGrid
        rows={6}
        cols={6}
        origin={[1.25, 0.5, 2]}
        rotationY={Math.PI * 0.5}
      />
      <CubeGrid rows={6} cols={2} origin={[0.5, 0.5, 0.75]} rotationY={0} />
      <CubeGrid
        rows={4}
        cols={8}
        origin={[3.75, 0.5, -1]}
        rotationY={Math.PI * 0.5}
      />

      <VideoMonitor
        width={1}
        height={1}
        depth={0.1}
        videoSrc="./07-CNC Department.mp4"
        position={[1.5, 2, 2.5]}
        rotation={[0, Math.PI * 0.5, 0]}
      />

      <Select enabled>
        <Neon position={[1.5, 2.5, 1.5]} rotation={[0, 0, 0]} scale={3} />
        <Neon
          position={[1.5, 2, 0.75]}
          rotation={[Math.PI * 0.5, 0, 0]}
          scale={1}
        />
        <Neon
          position={[1.5, 1, 1]}
          rotation={[Math.PI * 0.5, Math.PI * 0.5, Math.PI * 0.5]}
          scale={2}
        />

        <Neon
          position={[3, 2, 3.5]}
          rotation={[Math.PI * 1, Math.PI * 1, Math.PI * 0.5]}
          scale={4}
        />

        <Neon
          position={[4, 2, -2]}
          rotation={[Math.PI * 1, Math.PI * 0.5, Math.PI * 0.5]}
          scale={4}
        />
        <Neon
          position={[4, 1.5, -1]}
          rotation={[Math.PI * 1, Math.PI * 0.5, Math.PI * 0.5]}
          scale={4}
        />
        <Neon
          position={[4, 1, -2]}
          rotation={[Math.PI * 1, Math.PI * 0.5, Math.PI * 0.5]}
          scale={4}
        />
      </Select>
    </>
  )
}
