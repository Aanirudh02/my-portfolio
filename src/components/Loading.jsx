import { useEffect } from 'react'

export default function Loading({ onDone }) {
  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    const id = setTimeout(onDone, reduced ? 200 : 1600)
    return () => clearTimeout(id)
  }, [onDone])

  return (
    <div className="loader" role="status" aria-label="Loading">
      <div className="loader-inner">
        <div className="loader-mark">AA</div>
        <p style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700 }}>Aanirudh</p>
        <div className="loader-bar"><span /></div>
      </div>
    </div>
  )
}
