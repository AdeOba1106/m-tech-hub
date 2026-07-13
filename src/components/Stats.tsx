import { useEffect, useRef, useState } from 'react'

interface Props { darkMode: boolean }

const stats = [
  { value: 100, suffix: '+', label: 'Projects Completed', icon: '🎨' },
  { value: 30, suffix: '+', label: 'Happy Clients', icon: '😊' },
  { value: 100, suffix: '+', label: 'Students Trained', icon: '🎓' },
  { value: 5, suffix: '+', label: 'Years of Experience', icon: '⭐' },
]

function useCountUp(target: number, duration = 1800, active: boolean) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!active) return
    let start = 0
    const step = target / (duration / 16)
    const timer = setInterval(() => {
      start += step
      if (start >= target) { setCount(target); clearInterval(timer) }
      else setCount(Math.floor(start))
    }, 16)
    return () => clearInterval(timer)
  }, [target, duration, active])
  return count
}

function StatCard({ stat, darkMode, active }: { stat: typeof stats[0]; darkMode: boolean; active: boolean }) {
  const count = useCountUp(stat.value, 1800, active)
  return (
    <div
      className="glass card-hover"
      style={{
        padding: '32px 24px',
        borderRadius: 20,
        textAlign: 'center',
        border: '1px solid rgba(255,255,255,0.08)',
      }}
    >
      <div style={{ fontSize: 36, marginBottom: 12 }}>{stat.icon}</div>
      <div
        className="font-display gradient-text"
        style={{ fontSize: 48, fontWeight: 800, lineHeight: 1, letterSpacing: '-2px', marginBottom: 8 }}
      >
        {count}{stat.suffix}
      </div>
      <div style={{ fontSize: 14, color: darkMode ? 'rgba(241,240,255,0.55)' : 'rgba(13,13,43,0.55)', fontWeight: 500 }}>
        {stat.label}
      </div>
    </div>
  )
}

export default function Stats({ darkMode }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => { if (e.isIntersecting) setActive(true) }, { threshold: 0.3 })
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={ref} style={{ padding: '80px 24px', position: 'relative' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: 20,
        }}>
          {stats.map(s => <StatCard key={s.label} stat={s} darkMode={darkMode} active={active} />)}
        </div>
      </div>
    </section>
  )
}
