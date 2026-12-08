import { useEffect } from 'react'

export default function Loading({ onDone }) {
  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    const id = setTimeout(onDone, reduced ? 150 : 1000)
    return () => clearTimeout(id)
  }, [onDone])

  return (
    <div className="loader" role="status" aria-label="Loading">
      <div className="loader-inner">
        <div className="loader-name">Aanirudh</div>
        <p className="loader-sub">Full-stack developer</p>
        <div className="loader-bar"><span /></div>
      </div>
    </div>
  )
}
