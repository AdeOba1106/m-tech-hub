import { useState } from 'react'

interface Props { darkMode: boolean }

const socialLinks = [
  { name: 'Instagram', icon: '📸', href: '#' },
  { name: 'Twitter/X', icon: '𝕏', href: '#' },
  { name: 'LinkedIn', icon: '💼', href: '#' },
  { name: 'Behance', icon: '🎨', href: '#' },
  { name: 'WhatsApp', icon: '💬', href: '#' },
]

const quickLinks = {
  Services: ['Brand Identity', 'Logo Design', 'UI/UX Design', 'Social Media', 'Print Solutions', 'Consultation'],
  Company: ['About Us', 'Portfolio', 'Case Studies', 'Training Academy', 'Careers', 'Blog'],
  Support: ['Contact Us', 'FAQ', 'Privacy Policy', 'Terms of Service', 'Refund Policy'],
}

export default function Footer({ darkMode }: Props) {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const border = darkMode ? 'rgba(255,255,255,0.06)' : 'rgba(109,40,217,0.08)'
  const muted = darkMode ? 'rgba(241,240,255,0.45)' : 'rgba(13,13,43,0.5)'
  const subtle = darkMode ? 'rgba(241,240,255,0.65)' : 'rgba(13,13,43,0.7)'
  const bg = darkMode ? 'rgba(255,255,255,0.03)' : 'rgba(109,40,217,0.04)'

  return (
    <footer id="contact" style={{
      borderTop: `1px solid ${border}`,
      padding: '72px 24px 32px',
    }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        {/* Top: Brand + Links */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1.5fr 1fr 1fr 1fr',
          gap: 40,
          marginBottom: 64,
        }} className="footer-grid">

          {/* Brand column */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
              <div style={{
                width: 38, height: 38, borderRadius: 10,
                background: 'linear-gradient(135deg, #6D28D9, #3B82F6)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: '0 4px 16px rgba(109,40,217,0.35)',
              }}>
                <span style={{ color: '#fff', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 16 }}>M</span>
              </div>
              <span className="font-display" style={{ fontWeight: 800, fontSize: 17, color: darkMode ? '#F1F0FF' : '#0D0D2B', letterSpacing: '-0.3px' }}>
                MARVEL<span style={{ color: '#8B5CF6' }}>-Tech</span>
              </span>
            </div>

            <p style={{ fontSize: 14, color: muted, lineHeight: 1.7, marginBottom: 24, maxWidth: 280 }}>
              A creative graphics and branding studio dedicated to building premium visual identities for businesses, entrepreneurs, and students.
            </p>

            {/* Contact */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 28 }}>
              {[
                { icon: '📧', text: 'hello@marvel-tech.studio' },
                { icon: '📞', text: '+234 705 192 5253' },
                { icon: '📍', text: 'Oyo, Nigeria' },
              ].map(c => (
                <div key={c.text} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span style={{ fontSize: 14 }}>{c.icon}</span>
                  <span style={{ fontSize: 13, color: subtle, fontWeight: 500 }}>{c.text}</span>
                </div>
              ))}
            </div>

            {/* Social */}
            <div style={{ display: 'flex', gap: 8 }}>
              {socialLinks.map(s => (
                <a
                  key={s.name}
                  href={s.href}
                  title={s.name}
                  style={{
                    width: 38, height: 38, borderRadius: 10,
                    background: bg,
                    border: `1px solid ${border}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 15, textDecoration: 'none',
                    transition: 'all 0.25s',
                    cursor: 'pointer',
                  }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLAnchorElement).style.background = 'rgba(139,92,246,0.15)'
                    ;(e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(139,92,246,0.3)'
                    ;(e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(-2px)'
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLAnchorElement).style.background = bg
                    ;(e.currentTarget as HTMLAnchorElement).style.borderColor = border
                    ;(e.currentTarget as HTMLAnchorElement).style.transform = 'none'
                  }}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(quickLinks).map(([group, links]) => (
            <div key={group}>
              <h4 className="font-display" style={{
                fontSize: 13,
                fontWeight: 700,
                letterSpacing: '0.08em',
                color: darkMode ? '#F1F0FF' : '#0D0D2B',
                marginBottom: 20,
                textTransform: 'uppercase',
              }}>
                {group}
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {links.map(link => (
                  <a
                    key={link}
                    href="#"
                    style={{
                      fontSize: 13.5,
                      color: muted,
                      textDecoration: 'none',
                      fontWeight: 500,
                      transition: 'color 0.2s',
                    }}
                    onMouseEnter={e => (e.currentTarget as HTMLAnchorElement).style.color = '#8B5CF6'}
                    onMouseLeave={e => (e.currentTarget as HTMLAnchorElement).style.color = muted}
                  >
                    {link}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div
          className="glass"
          style={{
            padding: '32px 36px',
            borderRadius: 20,
            marginBottom: 48,
            border: `1px solid ${border}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 32,
            flexWrap: 'wrap',
          }}
        >
          <div>
            <h4 className="font-display" style={{ fontSize: 20, fontWeight: 700, color: darkMode ? '#F1F0FF' : '#0D0D2B', marginBottom: 6, letterSpacing: '-0.3px' }}>
              Stay Inspired
            </h4>
            <p style={{ fontSize: 14, color: muted }}>Design tips, project reveals, and studio news — delivered monthly.</p>
          </div>
          {subscribed ? (
            <div style={{
              padding: '12px 24px', borderRadius: 12,
              background: 'rgba(16,185,129,0.15)',
              border: '1px solid rgba(16,185,129,0.3)',
              color: '#10B981', fontSize: 14, fontWeight: 600,
            }}>
              ✓ You're subscribed!
            </div>
          ) : (
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <input
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
                style={{
                  padding: '12px 18px',
                  borderRadius: 12,
                  border: `1px solid ${border}`,
                  background: darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(255,255,255,0.8)',
                  color: darkMode ? '#F1F0FF' : '#0D0D2B',
                  fontSize: 14,
                  fontFamily: 'var(--font-body)',
                  outline: 'none',
                  minWidth: 220,
                }}
              />
              <button
                className="btn-primary"
                style={{ padding: '12px 24px', fontSize: 14 }}
                onClick={() => { if (email) setSubscribed(true) }}
              >
                Subscribe
              </button>
            </div>
          )}
        </div>

        {/* Bottom bar */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 16,
          paddingTop: 24,
          borderTop: `1px solid ${border}`,
        }}>
          <span style={{ fontSize: 13, color: muted }}>
            © 2026 MARVEL-Tech Creative Studio. All rights reserved.
          </span>
          <div style={{ display: 'flex', gap: 20 }}>
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map(link => (
              <a
                key={link}
                href="#"
                style={{ fontSize: 13, color: muted, textDecoration: 'none', transition: 'color 0.2s' }}
                onMouseEnter={e => (e.currentTarget as HTMLAnchorElement).style.color = '#8B5CF6'}
                onMouseLeave={e => (e.currentTarget as HTMLAnchorElement).style.color = muted}
              >
                {link}
              </a>
            ))}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#10B981', animation: 'pulse-glow 2s ease-in-out infinite' }} />
            <span style={{ fontSize: 12, color: '#10B981', fontWeight: 600 }}>Available for projects</span>
          </div>
        </div>
      </div>

      <style>{`
        .footer-grid {
          @media (max-width: 960px) {
            grid-template-columns: 1fr 1fr !important;
          }
          @media (max-width: 600px) {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </footer>
  )
}
