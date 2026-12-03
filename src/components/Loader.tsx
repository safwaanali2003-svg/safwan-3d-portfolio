import { useEffect, useState } from 'react'

export default function Loader() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(interval)
          return 100
        }
        return p + Math.random() * 15
      })
    }, 100)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="loader">
      <div className="loader__content">
        <h1 className="loader__name">SAFWAN ALI</h1>
        <div className="loader__bar-track">
          <div
            className="loader__bar-fill"
            style={{ width: `${Math.min(progress, 100)}%` }}
          />
        </div>
        <p className="loader__text">Loading experience…</p>
      </div>
    </div>
  )
}
