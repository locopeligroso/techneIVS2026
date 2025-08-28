export default function Landing({ onStart }) {
  return (
    <div className="landing">
      <img src="./logo.svg" className="landing__logo" />
      <h2 className="landing__subtitle">IVS 2026</h2>
      <button className="landing__btn" onClick={onStart} type="button">
        visualizza stand
      </button>
    </div>
  )
}
