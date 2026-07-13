interface Props { darkMode: boolean }

const reasons = [
  {
    icon: '✦',
    title: 'Creative Excellence',
    desc: 'Every pixel, every curve, every typeface choice is made with intentionality. We raise the bar on what great design looks like.',
    color: '#8B5CF6',
  },
  {
    icon: '⚡',
    title: 'Fast Delivery',
    desc: 'Speed without sacrifice. Our streamlined process ensures rapid turnarounds without compromising on quality or detail.',
    color: '#3B82F6',
  },
  {
    icon: '◎',
    title: 'Attention to Detail',
    desc: 'The details that clients never consciously notice — perfect kerning, consistent weights, pixel-perfect alignment — are what they feel.',
    color: '#D4AF37',
  },
  {
    icon: '♟',
    title: 'Student-Friendly Pricing',
    desc: 'Premium creative work should not be exclusive. We offer flexible pricing structures that make excellent design accessible to all.',
    color: '#10B981',
  },
  {
    icon: '◈',
    title: 'Professional Communication',
    desc: 'Clear timelines, honest feedback, proactive updates. You will always know the status of your project.',
    color: '#EC4899',
  },
  {
    icon: '∞',
    title: 'Unlimited Creativity',
    desc: 'No cookie-cutter templates. Each project begins as a blank canvas — we craft original, one-of-a-kind creative solutions.',
    color: '#F59E0B',
  },
]

export default function WhyUs({ darkMode }: Props) {
  const muted = darkMode ? 'rgba(241,240,255,0.55)' : 'rgba(13,13,43,0.55)'

  return (
    <section id="about" style={{ padding: '100px 24px', position: 'relative', overflow: 'hidden' }}>
      {/* Decorative line */}
      <div style={{
        position: 'absolute', left: '50%', top: 0, bottom: 0, width: 1,
        background: 'linear-gradient(to bottom, transparent, rgba(139,92,246,0.15), transparent)',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        {/* Header */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'center', marginBottom: 80 }}
          className="why-header"
        >
          <div>
            <div className="section-label">
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#D4AF37', display: 'inline-block' }} />
              Why MARVEL-Tech
            </div>
            <h2
              className="font-display"
              style={{
                fontSize: 'clamp(34px, 4vw, 56px)',
                fontWeight: 800,
                letterSpacing: '-1.5px',
                color: darkMode ? '#F1F0FF' : '#0D0D2B',
                lineHeight: 1.1,
              }}
            >
              Built Different.<br />
              <span className="gradient-text">By Design.</span>
            </h2>
          </div>
          <div>
            <p style={{ fontSize: 17, color: muted, lineHeight: 1.75 }}>
              We are not just a design studio — we are a creative partner invested in your success. Our philosophy is simple: every brand deserves design that commands attention and builds lasting trust.
            </p>
            <div style={{ marginTop: 28, display: 'flex', gap: 16 }}>
              <button className="btn-primary">Start a Project</button>
              <button className="btn-secondary">Learn Our Process</button>
            </div>
          </div>
        </div>

        {/* Reasons Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
          gap: 20,
        }}>
          {reasons.map((r, i) => (
            <div
              key={r.title}
              className="card-hover"
              style={{
                display: 'flex',
                gap: 20,
                padding: '26px 24px',
                borderRadius: 18,
                background: darkMode ? 'rgba(255,255,255,0.03)' : 'rgba(255,255,255,0.7)',
                border: `1px solid ${darkMode ? 'rgba(255,255,255,0.06)' : 'rgba(109,40,217,0.08)'}`,
                transition: 'all 0.35s cubic-bezier(0.4,0,0.2,1)',
              }}
            >
              {/* Icon */}
              <div style={{
                width: 48, height: 48, borderRadius: 12, flexShrink: 0,
                background: `${r.color}18`,
                border: `1px solid ${r.color}30`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 20, color: r.color,
              }}>
                {r.icon}
              </div>
              <div>
                <h3 className="font-display" style={{
                  fontSize: 16, fontWeight: 700,
                  color: darkMode ? '#F1F0FF' : '#0D0D2B',
                  marginBottom: 8, letterSpacing: '-0.2px',
                }}>
                  {r.title}
                </h3>
                <p style={{ fontSize: 13.5, color: muted, lineHeight: 1.65 }}>
                  {r.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .why-header {
          @media (max-width: 768px) {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  )
}
