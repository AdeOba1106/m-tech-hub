interface Props { darkMode: boolean }

export default function CTA({ darkMode }: Props) {
  return (
    <section style={{ padding: '80px 24px 100px' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <div
          style={{
            borderRadius: 28,
            padding: 'clamp(48px, 6vw, 80px) clamp(32px, 5vw, 80px)',
            position: 'relative',
            overflow: 'hidden',
            background: 'linear-gradient(135deg, #1A0A3D 0%, #0D1B4D 50%, #0A1628 100%)',
            border: '1px solid rgba(139,92,246,0.2)',
            textAlign: 'center',
          }}
        >
          {/* Mesh overlays */}
          <div style={{
            position: 'absolute', inset: 0,
            background: 'radial-gradient(ellipse 60% 80% at 50% -20%, rgba(109,40,217,0.35) 0%, transparent 65%)',
            pointerEvents: 'none',
          }} />
          <div style={{
            position: 'absolute', inset: 0,
            background: 'radial-gradient(ellipse 40% 40% at 80% 120%, rgba(212,175,55,0.12) 0%, transparent 60%)',
            pointerEvents: 'none',
          }} />
          {/* Grid lines decoration */}
          <div style={{
            position: 'absolute', inset: 0,
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
            pointerEvents: 'none',
          }} />

          <div style={{ position: 'relative', zIndex: 1 }}>
            {/* Badge */}
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '8px 18px',
              borderRadius: 100,
              background: 'rgba(212,175,55,0.1)',
              border: '1px solid rgba(212,175,55,0.25)',
              marginBottom: 28,
            }}>
              <span style={{ fontSize: 14 }}>✦</span>
              <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.1em', color: '#D4AF37' }}>
                READY TO CREATE SOMETHING GREAT?
              </span>
            </div>

            <h2
              className="font-display"
              style={{
                fontSize: 'clamp(36px, 5vw, 68px)',
                fontWeight: 800,
                letterSpacing: '-2px',
                lineHeight: 1.05,
                color: '#F1F0FF',
                marginBottom: 20,
              }}
            >
              Let's Build Something<br />
              <span className="gradient-text">Amazing Together.</span>
            </h2>

            <p style={{
              fontSize: 18,
              color: 'rgba(241,240,255,0.6)',
              maxWidth: 520,
              margin: '0 auto 40px',
              lineHeight: 1.7,
            }}>
              Whether you're launching a brand, growing a business, or learning to design — MARVEL-Tech is your creative partner every step of the way.
            </p>

            <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
              <button className="btn-gold" style={{ fontSize: 16, padding: '16px 36px' }}>
                Start Your Project →
              </button>
              <button className="btn-secondary" style={{ fontSize: 16, padding: '15px 36px' }}>
                Book a Free Call
              </button>
            </div>

            {/* Trust signals */}
            <div style={{
              marginTop: 48,
              display: 'flex',
              justifyContent: 'center',
              gap: 32,
              flexWrap: 'wrap',
            }}>
              {[
                { icon: '⚡', text: '48-hour response' },
                { icon: '🔒', text: 'NDA available' },
                { icon: '✓', text: '100% satisfaction' },
              ].map(item => (
                <div key={item.text} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ color: '#D4AF37' }}>{item.icon}</span>
                  <span style={{ fontSize: 13, color: 'rgba(241,240,255,0.55)', fontWeight: 500 }}>{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
