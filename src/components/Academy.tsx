import { useState } from 'react'

interface Props { darkMode: boolean }

const modules = [
  { day: 'Day 1', topic: 'Design Fundamentals & Principles', icon: '◈' },
  { day: 'Day 2', topic: 'Adobe Photoshop Mastery', icon: '⬡' },
  { day: 'Day 3', topic: 'Adobe Illustrator & Vector Art', icon: '▣' },
  { day: 'Day 4', topic: 'Brand Identity & Logo Design', icon: '◎' },
  { day: 'Day 5', topic: 'Social Media & Digital Graphics', icon: '⬕' },
  { day: 'Day 6', topic: 'Flyer, Poster & Print Design', icon: '◫' },
  { day: 'Day 7', topic: 'Portfolio Review & Career Launch', icon: '✦' },
]

const outcomes = [
  'Industry-standard software proficiency',
  'Real-world project experience',
  'Professional portfolio pieces',
  'Brand identity creation skills',
  'Print & digital design expertise',
  'Career-ready skill set',
]

export default function Academy({ darkMode }: Props) {
  const [expandedDay, setExpandedDay] = useState<number | null>(null)
  const muted = darkMode ? 'rgba(241,240,255,0.55)' : 'rgba(13,13,43,0.55)'

  return (
    <section id="training-academy" style={{ padding: '100px 24px', position: 'relative' }}>
      {/* Background */}
      <div style={{
        position: 'absolute', inset: 0,
        background: darkMode
          ? 'radial-gradient(ellipse 70% 50% at 50% 50%, rgba(109,40,217,0.07) 0%, transparent 70%)'
          : 'radial-gradient(ellipse 70% 50% at 50% 50%, rgba(196,181,253,0.15) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: 1280, margin: '0 auto', position: 'relative' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 72 }}>
          <div className="section-label" style={{ justifyContent: 'center' }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#D4AF37', display: 'inline-block' }} />
            MARVEL-Tech Academy
          </div>
          <h2
            className="font-display"
            style={{
              fontSize: 'clamp(34px, 4vw, 56px)',
              fontWeight: 800,
              letterSpacing: '-1.5px',
              marginBottom: 20,
              color: darkMode ? '#F1F0FF' : '#0D0D2B',
            }}
          >
            7-Day Graphic Design <span className="gradient-text">Training</span>
          </h2>
          <p style={{ fontSize: 17, color: muted, maxWidth: 520, margin: '0 auto', lineHeight: 1.7 }}>
            An intensive, hands-on program that takes you from beginner to confident designer in just one week. No prior experience needed.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 40,
          alignItems: 'start',
        }} className="academy-grid">

          {/* Left: Curriculum */}
          <div>
            <h3 className="font-display" style={{
              fontSize: 20, fontWeight: 700,
              color: darkMode ? '#F1F0FF' : '#0D0D2B',
              marginBottom: 24, letterSpacing: '-0.3px',
            }}>
              7-Day Curriculum
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {modules.map((mod, i) => (
                <div
                  key={mod.day}
                  onClick={() => setExpandedDay(expandedDay === i ? null : i)}
                  className="glass card-hover"
                  style={{
                    padding: '16px 20px',
                    borderRadius: 14,
                    border: expandedDay === i
                      ? '1px solid rgba(139,92,246,0.35)'
                      : '1px solid rgba(255,255,255,0.07)',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                    <div style={{
                      width: 36, height: 36, borderRadius: 10, flexShrink: 0,
                      background: expandedDay === i ? 'rgba(139,92,246,0.2)' : 'rgba(255,255,255,0.05)',
                      border: expandedDay === i ? '1px solid rgba(139,92,246,0.3)' : '1px solid rgba(255,255,255,0.08)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: 14, color: expandedDay === i ? '#C4B5FD' : muted,
                    }}>
                      {mod.icon}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 11, fontWeight: 600, color: '#8B5CF6', letterSpacing: '0.05em', marginBottom: 2 }}>
                        {mod.day}
                      </div>
                      <div style={{ fontSize: 14, fontWeight: 600, color: darkMode ? '#F1F0FF' : '#0D0D2B' }}>
                        {mod.topic}
                      </div>
                    </div>
                    <span style={{ color: muted, fontSize: 12 }}>{expandedDay === i ? '▲' : '▼'}</span>
                  </div>
                  {expandedDay === i && (
                    <div style={{ marginTop: 12, paddingTop: 12, borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                      <p style={{ fontSize: 13, color: muted, lineHeight: 1.6 }}>
                        Hands-on sessions covering all core techniques for {mod.topic.toLowerCase()}. Includes practical exercises and live feedback from your instructor.
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Right: Details */}
          <div>
            {/* What you'll learn */}
            <div className="glass-purple" style={{ padding: 28, borderRadius: 20, marginBottom: 20 }}>
              <h3 className="font-display" style={{
                fontSize: 18, fontWeight: 700,
                color: darkMode ? '#F1F0FF' : '#0D0D2B',
                marginBottom: 20,
              }}>
                What You'll Learn
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {outcomes.map(o => (
                  <div key={o} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div style={{
                      width: 22, height: 22, borderRadius: 6, flexShrink: 0,
                      background: 'rgba(212,175,55,0.15)',
                      border: '1px solid rgba(212,175,55,0.3)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: 11, color: '#D4AF37',
                    }}>
                      ✓
                    </div>
                    <span style={{ fontSize: 14, color: darkMode ? 'rgba(241,240,255,0.8)' : 'rgba(13,13,43,0.8)', fontWeight: 500 }}>{o}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Certificate badge */}
            <div className="glass-gold" style={{ padding: 24, borderRadius: 20, marginBottom: 20 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <div style={{
                  width: 60, height: 60, borderRadius: 16,
                  background: 'linear-gradient(135deg, #D4AF37, #F5D061)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 28, flexShrink: 0,
                  boxShadow: '0 8px 24px rgba(212,175,55,0.3)',
                }}>
                  🏅
                </div>
                <div>
                  <div className="font-display" style={{ fontWeight: 700, fontSize: 16, color: darkMode ? '#F1F0FF' : '#0D0D2B', marginBottom: 4 }}>
                    Certificate of Completion
                  </div>
                  <div style={{ fontSize: 13, color: muted, lineHeight: 1.5 }}>
                    Earn a verified MARVEL-Tech certificate recognized by creative employers across the industry.
                  </div>
                </div>
              </div>
            </div>

            {/* Pricing card */}
            <div className="glass" style={{
              padding: 28, borderRadius: 20,
              border: '1px solid rgba(139,92,246,0.25)',
              background: 'linear-gradient(145deg, rgba(109,40,217,0.12), rgba(37,99,235,0.08))',
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
                <div>
                  <div style={{ fontSize: 13, color: muted, marginBottom: 4, fontWeight: 500 }}>7-Day Intensive Program</div>
                  <div className="font-display" style={{ fontSize: 36, fontWeight: 800, color: darkMode ? '#F1F0FF' : '#0D0D2B', letterSpacing: '-1px' }}>
                    ₦15,000
                  </div>
                  <div style={{ fontSize: 12, color: '#8B5CF6', fontWeight: 600 }}>Student-friendly pricing</div>
                </div>
                <div style={{
                  padding: '6px 12px', borderRadius: 8,
                  background: 'rgba(16,185,129,0.15)',
                  border: '1px solid rgba(16,185,129,0.3)',
                  color: '#10B981', fontSize: 12, fontWeight: 700,
                }}>
                  OPEN
                </div>
              </div>
              <button className="btn-gold" style={{ width: '100%', textAlign: 'center' }}>
                Enroll Now — Limited Seats
              </button>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .academy-grid {
          @media (max-width: 900px) {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  )
}
