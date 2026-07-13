interface Props { darkMode: boolean }
import juliaImg from "../assets/julia.jpg"

const testimonials = [
  {
    name: 'Juliana Awolade',
    role: 'CEO, Julia Pastries and more',
    img: juliaImg,
    rating: 5,
    review: "MARVEL-Tech completely transformed how our brand is perceived. The logo and identity they created is timeless — clients constantly compliment our visual presence. Working with them felt effortless.",
    accent: '#8B5CF6',
  },
  {
    name: 'David Mensah',
    role: 'Founder, TechFlow Solutions',
    img: 'https://images.unsplash.com/photo-1463453091185-61582044d556?w=80&h=80&fit=crop&auto=format',
    rating: 5,
    review: "The UI/UX redesign delivered by MARVEL-Tech increased our user retention by 40%. Their process is thorough, communication is excellent, and the final product exceeded every expectation.",
    accent: '#3B82F6',
  },
  {
    name: 'Fatima Al-Hassan',
    role: 'Marketing Director, Radiance Co.',
    img: 'https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=80&h=80&fit=crop&auto=format',
    rating: 5,
    review: "Our social media engagement tripled after we started using MARVEL-Tech's designs. Every post looks polished, strategic, and unmistakably on-brand. I would recommend them to any serious business.",
    accent: '#D4AF37',
  },
  {
    name: 'Chidi Eze',
    role: 'Student & Freelance Designer',
    img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&auto=format',
    rating: 5,
    review: "The 7-day training was one of the best investments I have made. Within two months of completing the program, I landed my first paid client. The instructors are brilliant and genuinely care.",
    accent: '#10B981',
  },
  {
    name: 'Ngozi Adeyemi',
    role: 'Event Producer, Elevation Group',
    img: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=80&h=80&fit=crop&auto=format',
    rating: 5,
    review: "Fast, professional, creative — MARVEL-Tech delivered our festival branding in 72 hours when we were in a bind. Every element was perfect. They have earned a client for life.",
    accent: '#EC4899',
  },
  {
    name: 'Kwame Asante',
    role: 'Real Estate Developer, Arcadia Properties',
    img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&auto=format',
    rating: 5,
    review: "The brand identity MARVEL-Tech built for Arcadia gives us the premium positioning we needed in the luxury market. The attention to detail in every deliverable is remarkable.",
    accent: '#F59E0B',
  },
]

export default function Testimonials({ darkMode }: Props) {
  const muted = darkMode ? 'rgba(241,240,255,0.55)' : 'rgba(13,13,43,0.55)'

  return (
    <section id="testimonials" style={{ padding: '100px 24px', position: 'relative', overflow: 'hidden' }}>
      {/* BG orb */}
      <div style={{
        position: 'absolute', top: '50%', right: -200, width: 500, height: 500, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(109,40,217,0.08) 0%, transparent 70%)',
        transform: 'translateY(-50%)', pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: 1280, margin: '0 auto', position: 'relative' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 72 }}>
          <div className="section-label" style={{ justifyContent: 'center' }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#D4AF37', display: 'inline-block' }} />
            Client Stories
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
            What Clients <span className="gradient-text">Say</span>
          </h2>
          <p style={{ fontSize: 17, color: muted, maxWidth: 440, margin: '0 auto', lineHeight: 1.7 }}>
            Don't take our word for it — hear from the businesses and students who've worked with us.
          </p>
        </div>

        {/* Testimonials grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
          gap: 20,
        }}>
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              className="glass card-hover"
              style={{
                padding: '28px 26px',
                borderRadius: 20,
                border: '1px solid rgba(255,255,255,0.07)',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {/* Accent top */}
              <div style={{
                position: 'absolute', top: 0, left: 0, right: 0, height: 2,
                background: `linear-gradient(90deg, transparent, ${t.accent}, transparent)`,
                opacity: 0.6,
              }} />

              {/* Quote mark */}
              <div style={{
                position: 'absolute', top: 20, right: 24,
                fontSize: 60, lineHeight: 1,
                color: t.accent,
                opacity: 0.12,
                fontFamily: 'Georgia, serif',
                fontWeight: 900,
              }}>
                "
              </div>

              {/* Stars */}
              <div style={{ display: 'flex', gap: 3, marginBottom: 16 }}>
                {[...Array(t.rating)].map((_, si) => (
                  <span key={si} style={{ color: '#D4AF37', fontSize: 14 }}>★</span>
                ))}
              </div>

              {/* Review text */}
              <p style={{
                fontSize: 14.5,
                color: darkMode ? 'rgba(241,240,255,0.8)' : 'rgba(13,13,43,0.75)',
                lineHeight: 1.7,
                marginBottom: 24,
                fontStyle: 'italic',
              }}>
                "{t.review}"
              </p>

              {/* Author */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <img
                  src={t.img}
                  alt={t.name}
                  style={{
                    width: 46, height: 46, borderRadius: '50%',
                    objectFit: 'cover',
                    border: `2px solid ${t.accent}40`,
                  }}
                />
                <div>
                  <div className="font-display" style={{
                    fontSize: 15, fontWeight: 700,
                    color: darkMode ? '#F1F0FF' : '#0D0D2B',
                    marginBottom: 2,
                  }}>
                    {t.name}
                  </div>
                  <div style={{ fontSize: 12, color: t.accent, fontWeight: 600 }}>{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
