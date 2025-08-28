import { Html, useProgress } from '@react-three/drei'

export default function Loader() {
  return (
    <Html fullscreen className="loader-root">
      <div className="loader">
        <p className="loader__text">Loading</p>
      </div>
    </Html>
  )
}
