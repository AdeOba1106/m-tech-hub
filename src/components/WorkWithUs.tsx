import { useState, useRef } from "react"

interface Props {
  darkMode: boolean
  onBack: () => void
}

/* ─── Data ───────────────────────────────────────────────────────────────── */

const reasons = [
  {
    icon: "◈",
    title: "Real Projects",
    desc: "Work on meaningful projects for businesses, startups, and organizations across Africa and beyond.",
    color: "#8B5CF6",
    glow: "rgba(139,92,246,0.18)",
  },
  {
    icon: "∞",
    title: "Creative Freedom",
    desc: "Bring your full ideas and expertise into a genuinely collaborative environment — no micromanagement.",
    color: "#3B82F6",
    glow: "rgba(59,130,246,0.18)",
  },
  {
    icon: "⚡",
    title: "Growth Opportunities",
    desc: "Sharpen your craft by working alongside talented professionals on challenging, diverse briefs.",
    color: "#D4AF37",
    glow: "rgba(212,175,55,0.18)",
  },
  {
    icon: "◎",
    title: "Community",
    desc: "Join a vibrant network of developers, designers, and technology experts who push each other forward.",
    color: "#10B981",
    glow: "rgba(16,185,129,0.18)",
  },
]

const skills = {
  Development: {
    icon: "⌨",
    color: "#3B82F6",
    roles: [
      "Frontend Developer",
      "Backend Developer",
      "Full Stack Developer",
      "Software Engineer",
      "Mobile Developer",
    ],
  },
  Design: {
    icon: "◈",
    color: "#8B5CF6",
    roles: [
      "UI/UX Designer",
      "Graphic Designer",
      "Logo Designer",
      "Brand Designer",
      "Motion Designer",
    ],
  },
  "Data & AI": {
    icon: "◇",
    color: "#D4AF37",
    roles: [
      "Data Analyst",
      "Data Scientist",
      "AI Engineer",
      "Machine Learning Engineer",
    ],
  },
  Media: {
    icon: "▣",
    color: "#EC4899",
    roles: ["Video Editor", "Content Creator", "Digital Marketer"],
  },
}

const steps = [
  {
    num: "01",
    title: "Submit Application",
    desc: "Fill in the form below with your skills, experience, and portfolio links. Takes under 5 minutes.",
    icon: "◫",
    color: "#8B5CF6",
  },
  {
    num: "02",
    title: "Review & Interview",
    desc: "Our team reviews every application within 48 hours. Promising candidates are invited to a quick intro call.",
    icon: "◎",
    color: "#3B82F6",
  },
  {
    num: "03",
    title: "Start Collaborating",
    desc: "Onboard, get matched to relevant projects, and start building your portfolio with the MARVEL-Tech team.",
    icon: "✦",
    color: "#D4AF37",
  },
]

const skillOptions = [
  "Frontend Developer",
  "Backend Developer",
  "Full Stack Developer",
  "Software Engineer",
  "Mobile Developer",
  "UI/UX Designer",
  "Graphic Designer",
  "Logo Designer",
  "Brand Designer",
  "Motion Designer",
  "Data Analyst",
  "Data Scientist",
  "AI Engineer",
  "Machine Learning Engineer",
  "Video Editor",
  "Content Creator",
  "Digital Marketer",
  "Other",
]

const levels = [
  "Entry Level (0–1 yr)",
  "Junior (1–2 yrs)",
  "Mid-Level (2–4 yrs)",
  "Senior (4–7 yrs)",
  "Lead / Principal (7+ yrs)",
]

/* ─── Sub-components ─────────────────────────────────────────────────────── */

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        fontSize: 12,
        fontWeight: 600,
        letterSpacing: "0.12em",
        textTransform: "uppercase" as const,
        color: "#D4AF37",
        background: "rgba(212,175,55,0.1)",
        border: "1px solid rgba(212,175,55,0.2)",
        padding: "6px 14px",
        borderRadius: 100,
        marginBottom: 20,
      }}
    >
      <span
        style={{
          width: 6,
          height: 6,
          borderRadius: "50%",
          background: "#D4AF37",
          display: "inline-block",
        }}
      />
      {children}
    </div>
  )
}

function InputField({
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  darkMode,
  required,
}: {
  label: string
  type?: string
  placeholder: string
  value: string
  onChange: (v: string) => void
  darkMode: boolean
  required?: boolean
}) {
  const [focused, setFocused] = useState(false)
  const inputBg = darkMode ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.8)"
  const textColor = darkMode ? "#F1F0FF" : "#0D0D2B"
  const border = focused
    ? "1px solid rgba(139,92,246,0.6)"
    : darkMode
      ? "1px solid rgba(255,255,255,0.08)"
      : "1px solid rgba(109,40,217,0.12)"

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      <label
        style={{
          fontSize: 13,
          fontWeight: 600,
          color: darkMode ? "rgba(241,240,255,0.7)" : "rgba(13,13,43,0.7)",
          fontFamily: "var(--font-body)",
          letterSpacing: "0.02em",
        }}
      >
        {label}
        {required && <span style={{ color: "#EC4899", marginLeft: 3 }}>*</span>}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        required={required}
        style={{
          padding: "13px 16px",
          borderRadius: 12,
          border,
          background: inputBg,
          color: textColor,
          fontSize: 14,
          fontFamily: "var(--font-body)",
          outline: "none",
          transition: "all 0.25s",
          boxShadow: focused ? "0 0 0 3px rgba(139,92,246,0.12)" : "none",
          width: "100%",
        }}
      />
    </div>
  )
}

function SelectField({
  label,
  options,
  value,
  onChange,
  darkMode,
  required,
}: {
  label: string
  options: string[]
  value: string
  onChange: (v: string) => void
  darkMode: boolean
  required?: boolean
}) {
  const [focused, setFocused] = useState(false)
  const inputBg = darkMode ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.8)"
  const textColor = darkMode ? "#F1F0FF" : "#0D0D2B"
  const border = focused
    ? "1px solid rgba(139,92,246,0.6)"
    : darkMode
      ? "1px solid rgba(255,255,255,0.08)"
      : "1px solid rgba(109,40,217,0.12)"

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      <label
        style={{
          fontSize: 13,
          fontWeight: 600,
          color: darkMode ? "rgba(241,240,255,0.7)" : "rgba(13,13,43,0.7)",
          fontFamily: "var(--font-body)",
          letterSpacing: "0.02em",
        }}
      >
        {label}
        {required && <span style={{ color: "#EC4899", marginLeft: 3 }}>*</span>}
      </label>
      <div style={{ position: "relative" }}>
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          required={required}
          style={{
            padding: "13px 40px 13px 16px",
            borderRadius: 12,
            border,
            background: inputBg,
            color: value
              ? textColor
              : darkMode
                ? "rgba(241,240,255,0.35)"
                : "rgba(13,13,43,0.35)",
            fontSize: 14,
            fontFamily: "var(--font-body)",
            outline: "none",
            transition: "all 0.25s",
            boxShadow: focused ? "0 0 0 3px rgba(139,92,246,0.12)" : "none",
            width: "100%",
            appearance: "none",
            cursor: "pointer",
          }}
        >
          <option value="" disabled>
            Select an option
          </option>
          {options.map((o) => (
            <option
              key={o}
              value={o}
              style={{
                background: darkMode ? "#0D0D2B" : "#F8F7FF",
                color: textColor,
              }}
            >
              {o}
            </option>
          ))}
        </select>
        <span
          style={{
            position: "absolute",
            right: 14,
            top: "50%",
            transform: "translateY(-50%)",
            color: darkMode ? "rgba(241,240,255,0.4)" : "rgba(13,13,43,0.4)",
            pointerEvents: "none",
            fontSize: 12,
          }}
        >
          ▼
        </span>
      </div>
    </div>
  )
}

/* ─── Main Component ─────────────────────────────────────────────────────── */

export default function WorkWithUs({ darkMode, onBack }: Props) {
  const [activeCategory, setActiveCategory] = useState("Development")
  const [activeTab, setActiveTab] = useState<"apply" | "partner">("apply")
  const [hoveredRole, setHoveredRole] = useState<string | null>(null)
  const [submitted, setSubmitted] = useState(false)
  const formRef = useRef<HTMLDivElement>(null)

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    location: "",
    skill: "",
    level: "",
    portfolio: "",
    about: "",
    cv: null as File | null,
  })

  const muted = darkMode ? "rgba(241,240,255,0.55)" : "rgba(13,13,43,0.55)"
  const headingColor = darkMode ? "#F1F0FF" : "#0D0D2B"

  const set = (key: keyof typeof form) => (v: string) =>
    setForm((f) => ({ ...f, [key]: v }))

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const scrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  return (
    <div className="work-with-us-page" style={{ minHeight: "100vh", paddingTop: 80 }}>
      {/* ── Back button ─────────────────────────────────────────────────── */}
      <div
        className="wwu-back-wrapper"
        style={{
          position: "fixed",
          top: 24,
          left: 24,
          zIndex: 200,
        }}
      >
        <button
          className="wwu-back-button"
          onClick={onBack}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            padding: "10px 18px",
            borderRadius: 12,
            border: darkMode
              ? "1px solid rgba(255,255,255,0.1)"
              : "1px solid rgba(109,40,217,0.15)",
            background: darkMode
              ? "rgba(7,7,26,0.8)"
              : "rgba(248,247,255,0.85)",
            backdropFilter: "blur(16px)",
            WebkitBackdropFilter: "blur(16px)",
            color: darkMode ? "#C4B5FD" : "#6D28D9",
            fontSize: 13,
            fontWeight: 600,
            fontFamily: "var(--font-body)",
            cursor: "pointer",
            transition: "all 0.2s",
          }}
          onMouseEnter={(e) => {
            ;(e.currentTarget as HTMLButtonElement).style.transform =
              "translateX(-2px)"
          }}
          onMouseLeave={(e) => {
            ;(e.currentTarget as HTMLButtonElement).style.transform = "none"
          }}
        >
          ← Back to site
        </button>
      </div>

      {/* ══════════════════════════════════════════════════════════════════
          HERO
      ══════════════════════════════════════════════════════════════════ */}
      <section
        className="wwu-hero-section"
        style={{
          minHeight: "92vh",
          display: "flex",
          alignItems: "center",
          padding: "60px 24px 80px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Ambient orbs */}
        <div
          style={{
            position: "absolute",
            width: 700,
            height: 700,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(109,40,217,0.16) 0%, transparent 70%)",
            top: -200,
            left: -200,
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            width: 500,
            height: 500,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(37,99,235,0.12) 0%, transparent 70%)",
            bottom: -100,
            right: -100,
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            width: 300,
            height: 300,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(212,175,55,0.07) 0%, transparent 70%)",
            top: "40%",
            left: "50%",
            transform: "translate(-50%,-50%)",
            pointerEvents: "none",
          }}
        />

        <div
          style={{
            maxWidth: 1280,
            margin: "0 auto",
            width: "100%",
            position: "relative",
            zIndex: 1,
          }}
        >
          <div
            className="wwu-hero-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 72,
              alignItems: "center",
            }}
          >
            {/* Left: Copy */}
            <div className="wwu-hero-copy">
              <SectionLabel>Careers & Collaboration</SectionLabel>

              <h1
                className="font-display wwu-hero-title"
                style={{
                  fontSize: "clamp(40px, 5vw, 72px)",
                  fontWeight: 800,
                  lineHeight: 1.04,
                  letterSpacing: "-2px",
                  marginBottom: 24,
                  color: headingColor,
                }}
              >
                Let's Build
                <br />
                Something <span className="gradient-text">Amazing</span>
                <br />
                Together.
              </h1>

              <p
                className="wwu-hero-description"
                style={{
                  fontSize: 17,
                  lineHeight: 1.75,
                  color: muted,
                  maxWidth: 480,
                  marginBottom: 40,
                }}
              >
                Join our network of talented creatives, developers, and
                innovators. Whether you want to collaborate on projects, partner
                with us, or grow with our team — we would love to hear from you.
              </p>

              <div className="wwu-hero-actions" style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
                <button
                  className="btn-primary"
                  onClick={scrollToForm}
                  style={{ fontSize: 15, padding: "14px 28px" }}
                >
                  Apply To Work With Us →
                </button>
                <button
                  className="btn-secondary"
                  onClick={() => {
                    setActiveTab("partner")
                    scrollToForm()
                  }}
                  style={{ fontSize: 15, padding: "13px 28px" }}
                >
                  Become A Partner
                </button>
              </div>

              {/* Stats row */}
              <div
                className="wwu-hero-stats"
                style={{
                  marginTop: 52,
                  display: "flex",
                  gap: 36,
                  flexWrap: "wrap",
                }}
              >
                {[
                  { v: "200+", l: "Team Members" },
                  { v: "40+", l: "Active Projects" },
                  { v: "12", l: "Countries" },
                ].map((s) => (
                  <div key={s.l} className="wwu-hero-stat">
                    <div
                      className="font-display gradient-text"
                      style={{
                        fontSize: 30,
                        fontWeight: 800,
                        letterSpacing: "-1px",
                        lineHeight: 1,
                        marginBottom: 4,
                      }}
                    >
                      {s.v}
                    </div>
                    <div
                      style={{ fontSize: 13, color: muted, fontWeight: 500 }}
                    >
                      {s.l}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Collaboration illustration */}
            <div
              className="wwu-hero-visual"
              style={{
                position: "relative",
                height: 520,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {/* Central hub */}
              <div
                className="animate-pulse-glow"
                style={{
                  position: "absolute",
                  width: 120,
                  height: 120,
                  borderRadius: "50%",
                  background: "linear-gradient(135deg, #6D28D9, #3B82F6)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow:
                    "0 0 60px rgba(109,40,217,0.4), 0 0 120px rgba(109,40,217,0.15)",
                  zIndex: 10,
                }}
              >
                <span
                  className="font-display"
                  style={{
                    color: "#fff",
                    fontWeight: 800,
                    fontSize: 14,
                    letterSpacing: "-0.5px",
                    textAlign: "center",
                    lineHeight: 1.2,
                  }}
                >
                  MARVEL
                  <br />
                  Tech
                </span>
              </div>

              {/* Orbiting role cards */}
              {[
                {
                  label: "Designer",
                  icon: "◈",
                  color: "#8B5CF6",
                  top: "5%",
                  left: "50%",
                  tx: "-50%",
                  anim: "animate-float",
                },
                {
                  label: "Developer",
                  icon: "⌨",
                  color: "#3B82F6",
                  top: "30%",
                  right: "2%",
                  tx: "0",
                  anim: "animate-float2",
                },
                {
                  label: "AI Engineer",
                  icon: "◇",
                  color: "#D4AF37",
                  bottom: "10%",
                  right: "10%",
                  tx: "0",
                  anim: "animate-float3",
                },
                {
                  label: "Creator",
                  icon: "▣",
                  color: "#EC4899",
                  bottom: "10%",
                  left: "10%",
                  tx: "0",
                  anim: "animate-float",
                },
                {
                  label: "Strategist",
                  icon: "✦",
                  color: "#10B981",
                  top: "30%",
                  left: "2%",
                  tx: "0",
                  anim: "animate-float2",
                },
              ].map((node) => (
                <div
                  key={node.label}
                  className={`glass ${node.anim}`}
                  style={{
                    position: "absolute",
                    top: node.top,
                    bottom: node.bottom,
                    left: node.left,
                    right: node.right,
                    transform: `translateX(${node.tx})`,
                    padding: "12px 16px",
                    borderRadius: 14,
                    border: `1px solid ${node.color}30`,
                    background: `${node.color}10`,
                    backdropFilter: "blur(12px)",
                    WebkitBackdropFilter: "blur(12px)",
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    minWidth: 130,
                    boxShadow: `0 4px 24px ${node.color}20`,
                  }}
                >
                  <div
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: 9,
                      background: `${node.color}20`,
                      border: `1px solid ${node.color}40`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 16,
                      color: node.color,
                      flexShrink: 0,
                    }}
                  >
                    {node.icon}
                  </div>
                  <div>
                    <div
                      style={{
                        fontSize: 13,
                        fontWeight: 700,
                        color: headingColor,
                        fontFamily: "var(--font-display)",
                      }}
                    >
                      {node.label}
                    </div>
                    <div
                      style={{
                        fontSize: 10,
                        color: node.color,
                        fontWeight: 600,
                        letterSpacing: "0.04em",
                      }}
                    >
                      OPEN ROLES
                    </div>
                  </div>
                </div>
              ))}

              {/* Connection lines (SVG) */}
              <svg
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  pointerEvents: "none",
                  opacity: 0.2,
                }}
                viewBox="0 0 500 520"
              >
                {[
                  [250, 50, 250, 200],
                  [460, 176, 310, 240],
                  [380, 468, 290, 300],
                  [120, 468, 210, 300],
                  [40, 176, 190, 240],
                ].map(([x1, y1, x2, y2], i) => (
                  <line
                    key={i}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke="url(#lineGrad)"
                    strokeWidth="1.5"
                    strokeDasharray="6 4"
                  />
                ))}
                <defs>
                  <linearGradient
                    id="lineGrad"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#8B5CF6" />
                    <stop offset="100%" stopColor="#3B82F6" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          WHY WORK WITH US
      ══════════════════════════════════════════════════════════════════ */}
      <section
        className="wwu-section wwu-reasons-section"
        style={{
          padding: "100px 24px",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: darkMode
              ? "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(109,40,217,0.06) 0%, transparent 70%)"
              : "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(196,181,253,0.12) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />
        <div style={{ maxWidth: 1280, margin: "0 auto", position: "relative" }}>
          <div className="wwu-section-header" style={{ textAlign: "center", marginBottom: 64 }}>
            <SectionLabel>Why Join Us</SectionLabel>
            <h2
              className="font-display"
              style={{
                fontSize: "clamp(32px, 4vw, 52px)",
                fontWeight: 800,
                letterSpacing: "-1.5px",
                marginBottom: 16,
                color: headingColor,
              }}
            >
              Why Work With <span className="gradient-text">MARVEL-Tech</span>
            </h2>
            <p
              style={{
                fontSize: 16,
                color: muted,
                maxWidth: 460,
                margin: "0 auto",
                lineHeight: 1.7,
              }}
            >
              More than a studio — a launchpad for your creative career.
            </p>
          </div>

          <div
            className="wwu-reasons-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: 20,
            }}
          >
            {reasons.map((r) => (
              <div
                key={r.title}
                className="glass card-hover wwu-reason-card"
                style={{
                  padding: "34px 28px",
                  borderRadius: 22,
                  border: "1px solid rgba(255,255,255,0.07)",
                  position: "relative",
                  overflow: "hidden",
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: "20%",
                    right: "20%",
                    height: 1,
                    background: `linear-gradient(90deg, transparent, ${r.color}, transparent)`,
                    opacity: 0.5,
                  }}
                />
                <div
                  style={{
                    width: 60,
                    height: 60,
                    borderRadius: 18,
                    background: r.glow,
                    border: `1px solid ${r.color}30`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 26,
                    color: r.color,
                    margin: "0 auto 20px",
                    boxShadow: `0 4px 20px ${r.glow}`,
                  }}
                >
                  {r.icon}
                </div>
                <h3
                  className="font-display"
                  style={{
                    fontSize: 19,
                    fontWeight: 700,
                    color: headingColor,
                    marginBottom: 12,
                    letterSpacing: "-0.3px",
                  }}
                >
                  {r.title}
                </h3>
                <p
                  style={{
                    fontSize: 14,
                    color: muted,
                    lineHeight: 1.7,
                  }}
                >
                  {r.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          SKILLS WE'RE LOOKING FOR
      ══════════════════════════════════════════════════════════════════ */}
      <section className="wwu-section wwu-skills-section" style={{ padding: "100px 24px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div className="wwu-section-header" style={{ textAlign: "center", marginBottom: 56 }}>
            <SectionLabel>Open Roles</SectionLabel>
            <h2
              className="font-display"
              style={{
                fontSize: "clamp(32px, 4vw, 52px)",
                fontWeight: 800,
                letterSpacing: "-1.5px",
                marginBottom: 16,
                color: headingColor,
              }}
            >
              Skills We're <span className="gradient-text">Looking For</span>
            </h2>
            <p
              style={{
                fontSize: 16,
                color: muted,
                maxWidth: 460,
                margin: "0 auto",
                lineHeight: 1.7,
              }}
            >
              We value diverse skill sets. Browse by category and see where you
              fit in.
            </p>
          </div>

          {/* Category tabs */}
          <div
            className="wwu-category-tabs"
            style={{
              display: "flex",
              gap: 10,
              justifyContent: "center",
              flexWrap: "wrap",
              marginBottom: 40,
            }}
          >
            {Object.keys(skills).map((cat) => {
              const isActive = activeCategory === cat
              const catColor = skills[(cat as keyof typeof skills)].color
              return (
                <button
                  className="wwu-category-button"
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    padding: "10px 22px",
                    borderRadius: 100,
                    fontSize: 14,
                    fontWeight: 600,
                    fontFamily: "var(--font-body)",
                    cursor: "pointer",
                    transition: "all 0.25s ease",
                    border: isActive
                      ? `1px solid ${catColor}60`
                      : darkMode
                        ? "1px solid rgba(255,255,255,0.08)"
                        : "1px solid rgba(109,40,217,0.12)",
                    background: isActive
                      ? `${catColor}18`
                      : darkMode
                        ? "rgba(255,255,255,0.04)"
                        : "rgba(255,255,255,0.7)",
                    color: isActive ? catColor : muted,
                    boxShadow: isActive ? `0 0 20px ${catColor}20` : "none",
                  }}
                >
                  <span style={{ fontSize: 16 }}>
                    {skills[(cat as keyof typeof skills)].icon}
                  </span>
                  {cat}
                </button>
              )
            })}
          </div>

          {/* Role cards */}
          <div
            className="wwu-roles-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
              gap: 14,
            }}
          >
            {skills[(activeCategory as keyof typeof skills)].roles.map(
              (role) => {
                const catColor =
                  skills[(activeCategory as keyof typeof skills)].color
                const isHovered = hoveredRole === role
                return (
                  <div
                    key={role}
                    className="wwu-role-card"
                    onMouseEnter={() => setHoveredRole(role)}
                    onMouseLeave={() => setHoveredRole(null)}
                    onClick={scrollToForm}
                    style={{
                      padding: "20px 18px",
                      borderRadius: 16,
                      border: isHovered
                        ? `1px solid ${catColor}50`
                        : darkMode
                          ? "1px solid rgba(255,255,255,0.07)"
                          : "1px solid rgba(109,40,217,0.1)",
                      background: isHovered
                        ? `${catColor}10`
                        : darkMode
                          ? "rgba(255,255,255,0.03)"
                          : "rgba(255,255,255,0.6)",
                      backdropFilter: "blur(12px)",
                      WebkitBackdropFilter: "blur(12px)",
                      cursor: "pointer",
                      transition: "all 0.25s cubic-bezier(0.4,0,0.2,1)",
                      transform: isHovered ? "translateY(-4px)" : "none",
                      boxShadow: isHovered
                        ? `0 12px 40px ${catColor}20`
                        : "none",
                      display: "flex",
                      flexDirection: "column",
                      gap: 10,
                    }}
                  >
                    <div
                      style={{
                        width: 36,
                        height: 36,
                        borderRadius: 10,
                        background: `${catColor}15`,
                        border: `1px solid ${catColor}25`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 16,
                        color: catColor,
                      }}
                    >
                      {skills[(activeCategory as keyof typeof skills)].icon}
                    </div>
                    <div>
                      <div
                        className="font-display"
                        style={{
                          fontSize: 14,
                          fontWeight: 700,
                          color: headingColor,
                          marginBottom: 4,
                        }}
                      >
                        {role}
                      </div>
                      <div
                        style={{
                          fontSize: 11,
                          color: catColor,
                          fontWeight: 600,
                          letterSpacing: "0.04em",
                        }}
                      >
                        Apply →
                      </div>
                    </div>
                  </div>
                )
              },
            )}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          APPLICATION PROCESS
      ══════════════════════════════════════════════════════════════════ */}
      <section className="wwu-section wwu-process-section" style={{ padding: "100px 24px", position: "relative" }}>
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: darkMode
              ? "linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)"
              : "linear-gradient(rgba(109,40,217,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(109,40,217,0.03) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
            pointerEvents: "none",
          }}
        />
        <div style={{ maxWidth: 1000, margin: "0 auto", position: "relative" }}>
          <div className="wwu-section-header" style={{ textAlign: "center", marginBottom: 72 }}>
            <SectionLabel>How It Works</SectionLabel>
            <h2
              className="font-display"
              style={{
                fontSize: "clamp(32px, 4vw, 52px)",
                fontWeight: 800,
                letterSpacing: "-1.5px",
                color: headingColor,
              }}
            >
              Simple <span className="gradient-text">Application Process</span>
            </h2>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 24,
              position: "relative",
            }}
            className="steps-grid"
          >
            {/* Connector line */}
            <div
              style={{
                position: "absolute",
                top: 52,
                left: "16.5%",
                right: "16.5%",
                height: 1,
                background: "linear-gradient(90deg, #8B5CF6, #3B82F6, #D4AF37)",
                opacity: 0.3,
                pointerEvents: "none",
              }}
              className="steps-connector"
            />

            {steps.map((step, i) => (
              <div
                key={step.num}
                className="glass card-hover wwu-step-card"
                style={{
                  padding: "36px 28px",
                  borderRadius: 22,
                  border: "1px solid rgba(255,255,255,0.07)",
                  textAlign: "center",
                  position: "relative",
                }}
              >
                {/* Step number bubble */}
                <div
                  style={{
                    width: 64,
                    height: 64,
                    borderRadius: "50%",
                    background: `linear-gradient(135deg, ${step.color}30, ${step.color}10)`,
                    border: `2px solid ${step.color}50`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 24px",
                    boxShadow: `0 0 30px ${step.color}20`,
                    position: "relative",
                    zIndex: 1,
                  }}
                >
                  <span
                    className="font-display"
                    style={{
                      fontSize: 20,
                      fontWeight: 800,
                      color: step.color,
                      letterSpacing: "-0.5px",
                    }}
                  >
                    {step.num}
                  </span>
                </div>

                <div
                  style={{
                    fontSize: 24,
                    marginBottom: 14,
                    color: step.color,
                  }}
                >
                  {step.icon}
                </div>

                <h3
                  className="font-display"
                  style={{
                    fontSize: 18,
                    fontWeight: 700,
                    color: headingColor,
                    marginBottom: 12,
                    letterSpacing: "-0.3px",
                  }}
                >
                  {step.title}
                </h3>
                <p
                  style={{
                    fontSize: 13.5,
                    color: muted,
                    lineHeight: 1.65,
                  }}
                >
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          APPLICATION FORM + PARTNER TAB
      ══════════════════════════════════════════════════════════════════ */}
      <section ref={formRef} id="apply" className="wwu-form-section" style={{ padding: "100px 24px 120px" }}>
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          {/* Tab switcher */}
          <div
            className="wwu-tab-switcher"
            style={{
              display: "flex",
              gap: 0,
              marginBottom: 48,
              padding: 6,
              borderRadius: 16,
              background: darkMode
                ? "rgba(255,255,255,0.04)"
                : "rgba(109,40,217,0.06)",
              border: darkMode
                ? "1px solid rgba(255,255,255,0.07)"
                : "1px solid rgba(109,40,217,0.1)",
              width: "fit-content",
            }}
          >
            {(["apply", "partner"] as const).map((tab) => (
              <button
                className="wwu-tab-button"
                key={tab}
                onClick={() => setActiveTab(tab)}
                style={{
                  padding: "11px 28px",
                  borderRadius: 11,
                  fontSize: 14,
                  fontWeight: 600,
                  fontFamily: "var(--font-body)",
                  cursor: "pointer",
                  transition: "all 0.25s ease",
                  border: "none",
                  background:
                    activeTab === tab
                      ? "linear-gradient(135deg, #6D28D9, #8B5CF6)"
                      : "transparent",
                  color: activeTab === tab ? "#fff" : muted,
                  boxShadow:
                    activeTab === tab
                      ? "0 4px 16px rgba(109,40,217,0.3)"
                      : "none",
                }}
              >
                {tab === "apply" ? "Apply To Join" : "Partner With Us"}
              </button>
            ))}
          </div>

          {/* ── Apply Form ─────────────────────────────────────────── */}
          {activeTab === "apply" && (
            <div>
              <div style={{ marginBottom: 36 }}>
                <SectionLabel>Application Form</SectionLabel>
                <h2
                  className="font-display"
                  style={{
                    fontSize: "clamp(28px, 3.5vw, 44px)",
                    fontWeight: 800,
                    letterSpacing: "-1.2px",
                    color: headingColor,
                    marginBottom: 12,
                  }}
                >
                  Ready to <span className="gradient-text">Join the Team?</span>
                </h2>
                <p style={{ fontSize: 15, color: muted, lineHeight: 1.7 }}>
                  Tell us about yourself and we'll be in touch within 48 hours.
                </p>
              </div>

              {submitted ? (
                <div
                  className="glass"
                  style={{
                    padding: "64px 48px",
                    borderRadius: 24,
                    border: "1px solid rgba(16,185,129,0.25)",
                    background: "rgba(16,185,129,0.06)",
                    textAlign: "center",
                  }}
                >
                  <div style={{ fontSize: 56, marginBottom: 20 }}>🎉</div>
                  <h3
                    className="font-display"
                    style={{
                      fontSize: 28,
                      fontWeight: 800,
                      color: headingColor,
                      marginBottom: 12,
                      letterSpacing: "-0.5px",
                    }}
                  >
                    Application Received!
                  </h3>
                  <p
                    style={{
                      fontSize: 15,
                      color: muted,
                      lineHeight: 1.7,
                      maxWidth: 400,
                      margin: "0 auto 28px",
                    }}
                  >
                    Thank you for applying to MARVEL-Tech. Our team will review
                    your application and get back to you within 48 hours.
                  </p>
                  <button
                    className="btn-primary"
                    onClick={() => {
                      setSubmitted(false)
                      setForm({
                        name: "",
                        email: "",
                        phone: "",
                        location: "",
                        skill: "",
                        level: "",
                        portfolio: "",
                        about: "",
                        cv: null,
                      })
                    }}
                  >
                    Submit Another Application
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div
                    className="glass wwu-form-card"
                    style={{
                      padding: "40px",
                      borderRadius: 24,
                      border: "1px solid rgba(255,255,255,0.08)",
                      display: "flex",
                      flexDirection: "column",
                      gap: 24,
                    }}
                  >
                    {/* Row 1 */}
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: 20,
                      }}
                      className="form-row"
                    >
                      <InputField
                        label="Full Name"
                        placeholder="Amara Okafor"
                        value={form.name}
                        onChange={set("name")}
                        darkMode={darkMode}
                        required
                      />
                      <InputField
                        label="Email Address"
                        type="email"
                        placeholder="amara@example.com"
                        value={form.email}
                        onChange={set("email")}
                        darkMode={darkMode}
                        required
                      />
                    </div>

                    {/* Row 2 */}
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: 20,
                      }}
                      className="form-row"
                    >
                      <InputField
                        label="Phone Number"
                        type="tel"
                        placeholder="+234 800 000 0000"
                        value={form.phone}
                        onChange={set("phone")}
                        darkMode={darkMode}
                        required
                      />
                      <InputField
                        label="Location"
                        placeholder="Lagos, Nigeria"
                        value={form.location}
                        onChange={set("location")}
                        darkMode={darkMode}
                        required
                      />
                    </div>

                    {/* Row 3 */}
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: 20,
                      }}
                      className="form-row"
                    >
                      <SelectField
                        label="Select Your Skill"
                        options={skillOptions}
                        value={form.skill}
                        onChange={set("skill")}
                        darkMode={darkMode}
                        required
                      />
                      <SelectField
                        label="Experience Level"
                        options={levels}
                        value={form.level}
                        onChange={set("level")}
                        darkMode={darkMode}
                        required
                      />
                    </div>

                    {/* Portfolio */}
                    <InputField
                      label="Portfolio / GitHub / LinkedIn Link"
                      placeholder="https://yourportfolio.com"
                      value={form.portfolio}
                      onChange={set("portfolio")}
                      darkMode={darkMode}
                    />

                    {/* About */}
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: 8,
                      }}
                    >
                      <label
                        style={{
                          fontSize: 13,
                          fontWeight: 600,
                          color: darkMode
                            ? "rgba(241,240,255,0.7)"
                            : "rgba(13,13,43,0.7)",
                          fontFamily: "var(--font-body)",
                          letterSpacing: "0.02em",
                        }}
                      >
                        Tell Us About Yourself{" "}
                        <span style={{ color: "#EC4899" }}>*</span>
                      </label>
                      <textarea
                        placeholder="What makes you a great fit for MARVEL-Tech? Share your background, passions, and what kind of work excites you most..."
                        value={form.about}
                        onChange={(e) => set("about")(e.target.value)}
                        required
                        rows={5}
                        style={{
                          padding: "13px 16px",
                          borderRadius: 12,
                          border: darkMode
                            ? "1px solid rgba(255,255,255,0.08)"
                            : "1px solid rgba(109,40,217,0.12)",
                          background: darkMode
                            ? "rgba(255,255,255,0.04)"
                            : "rgba(255,255,255,0.8)",
                          color: darkMode ? "#F1F0FF" : "#0D0D2B",
                          fontSize: 14,
                          fontFamily: "var(--font-body)",
                          outline: "none",
                          resize: "vertical",
                          transition: "all 0.25s",
                          lineHeight: 1.6,
                        }}
                        onFocus={(e) => {
                          e.currentTarget.style.border =
                            "1px solid rgba(139,92,246,0.6)"
                          e.currentTarget.style.boxShadow =
                            "0 0 0 3px rgba(139,92,246,0.12)"
                        }}
                        onBlur={(e) => {
                          e.currentTarget.style.border = darkMode
                            ? "1px solid rgba(255,255,255,0.08)"
                            : "1px solid rgba(109,40,217,0.12)"
                          e.currentTarget.style.boxShadow = "none"
                        }}
                      />
                    </div>

                    {/* CV Upload */}
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: 8,
                      }}
                    >
                      <label
                        style={{
                          fontSize: 13,
                          fontWeight: 600,
                          color: darkMode
                            ? "rgba(241,240,255,0.7)"
                            : "rgba(13,13,43,0.7)",
                          fontFamily: "var(--font-body)",
                          letterSpacing: "0.02em",
                        }}
                      >
                        Upload CV or Portfolio
                      </label>
                      <label
                        className="wwu-upload-area"
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: 10,
                          padding: "28px",
                          borderRadius: 14,
                          border: form.cv
                            ? "2px solid rgba(16,185,129,0.5)"
                            : darkMode
                              ? "2px dashed rgba(255,255,255,0.1)"
                              : "2px dashed rgba(109,40,217,0.18)",
                          background: form.cv
                            ? "rgba(16,185,129,0.06)"
                            : darkMode
                              ? "rgba(255,255,255,0.02)"
                              : "rgba(109,40,217,0.02)",
                          cursor: "pointer",
                          transition: "all 0.25s",
                        }}
                        onMouseEnter={(e) => {
                          if (!form.cv)
                            (e.currentTarget as HTMLLabelElement).style.background =
                              darkMode
                                ? "rgba(139,92,246,0.06)"
                                : "rgba(109,40,217,0.04)"
                        }}
                        onMouseLeave={(e) => {
                          if (!form.cv)
                            (e.currentTarget as HTMLLabelElement).style.background =
                              darkMode
                                ? "rgba(255,255,255,0.02)"
                                : "rgba(109,40,217,0.02)"
                        }}
                      >
                        <input
                          type="file"
                          accept=".pdf,.doc,.docx,.zip"
                          style={{ display: "none" }}
                          onChange={(e) => {
                            const file = e.target.files?.[0] || null
                            setForm((f) => ({ ...f, cv: file }))
                          }}
                        />
                        {form.cv ? (
                          <>
                            <span style={{ fontSize: 28 }}>✓</span>
                            <span
                              style={{
                                fontSize: 14,
                                fontWeight: 600,
                                color: "#10B981",
                              }}
                            >
                              {form.cv.name}
                            </span>
                            <span style={{ fontSize: 12, color: muted }}>
                              Click to replace
                            </span>
                          </>
                        ) : (
                          <>
                            <span
                              style={{
                                fontSize: 32,
                                color: darkMode
                                  ? "rgba(255,255,255,0.2)"
                                  : "rgba(109,40,217,0.25)",
                              }}
                            >
                              ⬆
                            </span>
                            <span
                              style={{
                                fontSize: 14,
                                fontWeight: 600,
                                color: darkMode
                                  ? "rgba(241,240,255,0.5)"
                                  : "rgba(13,13,43,0.5)",
                              }}
                            >
                              Click to upload or drag & drop
                            </span>
                            <span style={{ fontSize: 12, color: muted }}>
                              PDF, DOC, DOCX, ZIP — max 10MB
                            </span>
                          </>
                        )}
                      </label>
                    </div>

                    {/* Submit */}
                    <button
                      type="submit"
                      className="wwu-submit-button"
                      style={{
                        width: "100%",
                        padding: "18px",
                        borderRadius: 14,
                        background:
                          "linear-gradient(135deg, #6D28D9, #8B5CF6, #3B82F6)",
                        backgroundSize: "200% 200%",
                        color: "#fff",
                        fontSize: 16,
                        fontWeight: 700,
                        fontFamily: "var(--font-display)",
                        border: "none",
                        cursor: "pointer",
                        transition: "all 0.3s ease",
                        letterSpacing: "0.01em",
                        boxShadow: "0 8px 30px rgba(109,40,217,0.35)",
                        marginTop: 8,
                      }}
                      onMouseEnter={(e) => {
                        ;(e.currentTarget as HTMLButtonElement).style.transform =
                          "translateY(-2px)"
                        ;(e.currentTarget as HTMLButtonElement).style.boxShadow =
                          "0 14px 40px rgba(109,40,217,0.45)"
                      }}
                      onMouseLeave={(e) => {
                        ;(e.currentTarget as HTMLButtonElement).style.transform =
                          "none"
                        ;(e.currentTarget as HTMLButtonElement).style.boxShadow =
                          "0 8px 30px rgba(109,40,217,0.35)"
                      }}
                    >
                      Submit Application →
                    </button>

                    <p
                      style={{
                        textAlign: "center",
                        fontSize: 12,
                        color: muted,
                        lineHeight: 1.6,
                      }}
                    >
                      By submitting, you agree to our{" "}
                      <a
                        href="#"
                        style={{ color: "#8B5CF6", textDecoration: "none" }}
                      >
                        Privacy Policy
                      </a>
                      . We review every application within 48 hours.
                    </p>
                  </div>
                </form>
              )}
            </div>
          )}

          {/* ── Partner Form ───────────────────────────────────────── */}
          {activeTab === "partner" && (
            <PartnerSection
              darkMode={darkMode}
              headingColor={headingColor}
              muted={muted}
            />
          )}
        </div>
      </section>

      <style>{`
        .work-with-us-page, .work-with-us-page * { box-sizing: border-box; }
        .work-with-us-page { width: 100%; overflow-x: hidden; }
        .wwu-reasons-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 20px; }
        .wwu-roles-grid { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 14px; }
        .wwu-category-tabs { scrollbar-width: none; }
        .wwu-category-tabs::-webkit-scrollbar { display: none; }
        .wwu-tab-button { white-space: nowrap; }
        .form-row, .form-row > *, .wwu-role-card, .wwu-reason-card, .wwu-step-card { min-width: 0; }
        .wwu-upload-area { min-width: 0; overflow: hidden; }
        .wwu-upload-area span { max-width: 100%; overflow-wrap: anywhere; text-align: center; }
        input, select, textarea, button { max-width: 100%; }

        @media (max-width: 1100px) {
          .wwu-hero-grid { gap: 44px !important; }
          .wwu-reasons-grid { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; }
          .wwu-roles-grid { grid-template-columns: repeat(3, minmax(0, 1fr)) !important; }
        }

        @media (max-width: 900px) {
          .work-with-us-page { padding-top: 70px !important; }
          .wwu-back-wrapper { top: 14px !important; left: 16px !important; }
          .wwu-back-button { padding: 9px 14px !important; font-size: 12px !important; border-radius: 10px !important; }
          .wwu-hero-section { min-height: auto !important; padding: 72px 22px 68px !important; }
          .wwu-hero-grid { grid-template-columns: 1fr !important; gap: 34px !important; }
          .wwu-hero-copy { max-width: 680px; margin: 0 auto; text-align: center; }
          .wwu-hero-title { font-size: clamp(40px, 8vw, 58px) !important; letter-spacing: -1.5px !important; margin-bottom: 20px !important; }
          .wwu-hero-description { max-width: 580px !important; margin-left: auto !important; margin-right: auto !important; font-size: 15.5px !important; }
          .wwu-hero-actions, .wwu-hero-stats { justify-content: center; }
          .wwu-hero-stats { margin-top: 42px !important; gap: 42px !important; }
          .wwu-hero-visual { display: none !important; }
          .wwu-section { padding: 78px 22px !important; }
          .wwu-form-section { padding: 78px 22px 90px !important; }
          .wwu-form-card { padding: 30px !important; }
        }

        @media (max-width: 700px) {
          .wwu-hero-section { padding: 62px 18px 58px !important; }
          .wwu-section, .wwu-form-section { padding-left: 18px !important; padding-right: 18px !important; }
          .wwu-section-header { margin-bottom: 42px !important; }
          .wwu-section-header h2 { font-size: clamp(29px, 8vw, 38px) !important; letter-spacing: -1px !important; }
          .wwu-section-header p { max-width: 360px !important; font-size: 14px !important; line-height: 1.62 !important; }
          .wwu-reasons-grid { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; gap: 14px !important; }
          .wwu-reason-card { padding: 22px 18px !important; border-radius: 17px !important; }
          .wwu-reason-card h3 { font-size: 16px !important; margin-bottom: 8px !important; }
          .wwu-reason-card p { font-size: 12.5px !important; line-height: 1.58 !important; }
          .wwu-category-tabs { justify-content: flex-start !important; flex-wrap: nowrap !important; overflow-x: auto; padding: 2px 2px 10px; margin-bottom: 28px !important; overscroll-behavior-inline: contain; }
          .wwu-category-button { flex-shrink: 0; padding: 9px 15px !important; font-size: 12.5px !important; }
          .wwu-roles-grid { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; gap: 11px !important; }
          .wwu-role-card { padding: 16px 14px !important; border-radius: 14px !important; }
          .steps-grid { grid-template-columns: 1fr !important; gap: 13px !important; }
          .steps-connector { display: none !important; }
          .wwu-step-card { padding: 22px 18px !important; border-radius: 17px !important; }
          .wwu-tab-switcher { width: 100% !important; margin-bottom: 36px !important; }
          .wwu-tab-button { flex: 1; padding: 11px 14px !important; font-size: 13px !important; }
          .form-row { grid-template-columns: 1fr !important; gap: 18px !important; }
          .wwu-form-card { padding: 24px !important; gap: 20px !important; border-radius: 18px !important; }
        }

        @media (max-width: 520px) {
          .work-with-us-page { padding-top: 62px !important; }
          .wwu-back-wrapper { top: 11px !important; left: 12px !important; }
          .wwu-back-button { padding: 8px 11px !important; font-size: 11.5px !important; }
          .wwu-hero-section { padding: 54px 15px 50px !important; }
          .wwu-hero-copy { text-align: left; }
          .wwu-hero-title { font-size: clamp(36px, 12vw, 47px) !important; line-height: 1.03 !important; letter-spacing: -1.4px !important; margin-bottom: 18px !important; }
          .wwu-hero-description { margin-left: 0 !important; margin-right: 0 !important; font-size: 14px !important; line-height: 1.62 !important; }
          .wwu-hero-actions { display: grid !important; grid-template-columns: 1fr; width: 100%; gap: 10px !important; }
          .wwu-hero-actions button { width: 100%; min-height: 48px; padding: 12px 15px !important; font-size: 13.5px !important; }
          .wwu-hero-stats { display: grid !important; grid-template-columns: repeat(3, minmax(0, 1fr)); width: 100%; gap: 8px !important; margin-top: 32px !important; }
          .wwu-hero-stat { min-width: 0; padding: 12px 7px; text-align: center; border-radius: 12px; background: ${darkMode ? 'rgba(255,255,255,0.035)' : 'rgba(109,40,217,0.04)'}; border: 1px solid ${darkMode ? 'rgba(255,255,255,0.06)' : 'rgba(109,40,217,0.08)'}; }
          .wwu-hero-stat > div:first-child { font-size: 22px !important; }
          .wwu-hero-stat > div:last-child { font-size: 10px !important; line-height: 1.3 !important; }
          .wwu-section { padding: 58px 15px !important; }
          .wwu-form-section { padding: 58px 15px 70px !important; }
          .wwu-section-header { margin-bottom: 32px !important; }
          .wwu-section-header h2 { font-size: 29px !important; }
          .wwu-section-header p { font-size: 13.5px !important; }
          .wwu-reasons-grid { grid-template-columns: 1fr !important; gap: 11px !important; }
          .wwu-reason-card { display: grid !important; grid-template-columns: 44px 1fr; column-gap: 13px; text-align: left !important; padding: 16px !important; border-radius: 15px !important; }
          .wwu-reason-card > div:nth-of-type(2) { width: 44px !important; height: 44px !important; margin: 0 !important; border-radius: 12px !important; font-size: 19px !important; grid-row: 1 / 3; }
          .wwu-reason-card h3 { margin: 1px 0 5px !important; font-size: 14.5px !important; }
          .wwu-reason-card p { margin: 0 !important; font-size: 12px !important; line-height: 1.52 !important; }
          .wwu-roles-grid { gap: 9px !important; }
          .wwu-role-card { padding: 13px 11px !important; gap: 8px !important; }
          .wwu-role-card > div:first-child { width: 32px !important; height: 32px !important; }
          .wwu-role-card .font-display { font-size: 12.5px !important; }
          .wwu-process-section .wwu-section-header { margin-bottom: 28px !important; }
          .wwu-step-card { display: grid !important; grid-template-columns: 48px 1fr; column-gap: 13px; text-align: left !important; padding: 16px !important; }
          .wwu-step-card > div:first-of-type { width: 48px !important; height: 48px !important; margin: 0 !important; grid-row: 1 / 4; }
          .wwu-step-card > div:nth-of-type(2) { display: none !important; }
          .wwu-step-card h3 { margin: 0 0 4px !important; font-size: 15px !important; }
          .wwu-step-card p { margin: 0 !important; font-size: 12px !important; line-height: 1.5 !important; }
          .wwu-tab-switcher { padding: 4px !important; border-radius: 13px !important; }
          .wwu-tab-button { padding: 10px 8px !important; font-size: 11.5px !important; }
          .wwu-form-card { padding: 18px 14px !important; gap: 18px !important; border-radius: 16px !important; }
          .wwu-form-card input, .wwu-form-card select, .wwu-form-card textarea { font-size: 16px !important; }
          .wwu-upload-area { padding: 20px 12px !important; }
          .wwu-submit-button { padding: 15px !important; font-size: 14px !important; }
        }

        @media (max-width: 360px) {
          .wwu-hero-title { font-size: 33px !important; }
          .wwu-hero-stats { grid-template-columns: 1fr !important; }
          .wwu-hero-stat { display: flex; align-items: center; justify-content: space-between; padding: 10px 14px; text-align: left; }
          .wwu-roles-grid { grid-template-columns: 1fr !important; }
          .wwu-tab-switcher { flex-direction: column; }
        }
      `}</style>
    </div>
  )
}

/* ─── Partner Section ────────────────────────────────────────────────────── */

function PartnerSection({
  darkMode,
  headingColor,
  muted,
}: {
  darkMode: boolean
  headingColor: string
  muted: string
}) {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({
    company: "",
    name: "",
    email: "",
    website: "",
    type: "",
    idea: "",
  })
  const set = (k: keyof typeof form) => (v: string) =>
    setForm((f) => ({ ...f, [k]: v }))

  return (
    <div>
      <div style={{ marginBottom: 36 }}>
        <SectionLabel>Partnership Enquiry</SectionLabel>
        <h2
          className="font-display"
          style={{
            fontSize: "clamp(28px, 3.5vw, 44px)",
            fontWeight: 800,
            letterSpacing: "-1.2px",
            color: headingColor,
            marginBottom: 12,
          }}
        >
          Have a Project or{" "}
          <span className="gradient-text">Business Idea?</span>
        </h2>
        <p
          style={{ fontSize: 15, color: muted, lineHeight: 1.7, maxWidth: 500 }}
        >
          Let's collaborate and create something impactful. Whether you're a
          startup, agency, or organization — we'd love to explore the
          possibilities.
        </p>
      </div>

      {/* Partnership types */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 14,
          marginBottom: 36,
        }}
        className="form-row"
      >
        {[
          {
            title: "Project Collaboration",
            icon: "◈",
            desc: "Let's build something together",
            color: "#8B5CF6",
          },
          {
            title: "Agency Partnership",
            icon: "◎",
            desc: "White-label or co-branding",
            color: "#3B82F6",
          },
          {
            title: "Investment / Sponsorship",
            icon: "✦",
            desc: "Fund creative innovation",
            color: "#D4AF37",
          },
        ].map((pt) => (
          <div
            key={pt.title}
            onClick={() => set("type")(pt.title)}
            style={{
              padding: "18px 16px",
              borderRadius: 16,
              border:
                form.type === pt.title
                  ? `1px solid ${pt.color}50`
                  : darkMode
                    ? "1px solid rgba(255,255,255,0.07)"
                    : "1px solid rgba(109,40,217,0.1)",
              background:
                form.type === pt.title
                  ? `${pt.color}10`
                  : darkMode
                    ? "rgba(255,255,255,0.03)"
                    : "rgba(255,255,255,0.6)",
              backdropFilter: "blur(10px)",
              cursor: "pointer",
              transition: "all 0.25s",
              textAlign: "center",
            }}
          >
            <div style={{ fontSize: 24, color: pt.color, marginBottom: 8 }}>
              {pt.icon}
            </div>
            <div
              className="font-display"
              style={{
                fontSize: 13,
                fontWeight: 700,
                color: headingColor,
                marginBottom: 4,
              }}
            >
              {pt.title}
            </div>
            <div style={{ fontSize: 11, color: muted }}>{pt.desc}</div>
          </div>
        ))}
      </div>

      {submitted ? (
        <div
          className="glass"
          style={{
            padding: "64px 48px",
            borderRadius: 24,
            border: "1px solid rgba(212,175,55,0.25)",
            background: "rgba(212,175,55,0.05)",
            textAlign: "center",
          }}
        >
          <div style={{ fontSize: 56, marginBottom: 20 }}>🤝</div>
          <h3
            className="font-display"
            style={{
              fontSize: 26,
              fontWeight: 800,
              color: headingColor,
              marginBottom: 12,
            }}
          >
            Partnership Enquiry Sent!
          </h3>
          <p
            style={{
              fontSize: 15,
              color: muted,
              maxWidth: 380,
              margin: "0 auto",
            }}
          >
            Our partnerships team will reach out within 24 hours to schedule an
            intro call.
          </p>
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault()
            setSubmitted(true)
          }}
        >
          <div
            className="glass"
            style={{
              padding: "40px",
              borderRadius: 24,
              border: "1px solid rgba(255,255,255,0.08)",
              display: "flex",
              flexDirection: "column",
              gap: 22,
            }}
          >
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 20,
              }}
              className="form-row"
            >
              <InputField
                label="Company / Organization Name"
                placeholder="Acme Corp"
                value={form.company}
                onChange={set("company")}
                darkMode={darkMode}
                required
              />
              <InputField
                label="Your Full Name"
                placeholder="John Adeyemi"
                value={form.name}
                onChange={set("name")}
                darkMode={darkMode}
                required
              />
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 20,
              }}
              className="form-row"
            >
              <InputField
                label="Email Address"
                type="email"
                placeholder="john@acmecorp.com"
                value={form.email}
                onChange={set("email")}
                darkMode={darkMode}
                required
              />
              <InputField
                label="Website"
                placeholder="https://acmecorp.com"
                value={form.website}
                onChange={set("website")}
                darkMode={darkMode}
              />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <label
                style={{
                  fontSize: 13,
                  fontWeight: 600,
                  color: darkMode
                    ? "rgba(241,240,255,0.7)"
                    : "rgba(13,13,43,0.7)",
                  fontFamily: "var(--font-body)",
                }}
              >
                Tell Us About Your Project or Idea{" "}
                <span style={{ color: "#EC4899" }}>*</span>
              </label>
              <textarea
                placeholder="Describe your project, business goals, and what kind of creative support you're looking for..."
                value={form.idea}
                onChange={(e) => set("idea")(e.target.value)}
                required
                rows={6}
                style={{
                  padding: "13px 16px",
                  borderRadius: 12,
                  border: darkMode
                    ? "1px solid rgba(255,255,255,0.08)"
                    : "1px solid rgba(109,40,217,0.12)",
                  background: darkMode
                    ? "rgba(255,255,255,0.04)"
                    : "rgba(255,255,255,0.8)",
                  color: darkMode ? "#F1F0FF" : "#0D0D2B",
                  fontSize: 14,
                  fontFamily: "var(--font-body)",
                  outline: "none",
                  resize: "vertical",
                  lineHeight: 1.6,
                  transition: "all 0.25s",
                }}
                onFocus={(e) => {
                  e.currentTarget.style.border =
                    "1px solid rgba(212,175,55,0.5)"
                  e.currentTarget.style.boxShadow =
                    "0 0 0 3px rgba(212,175,55,0.1)"
                }}
                onBlur={(e) => {
                  e.currentTarget.style.border = darkMode
                    ? "1px solid rgba(255,255,255,0.08)"
                    : "1px solid rgba(109,40,217,0.12)"
                  e.currentTarget.style.boxShadow = "none"
                }}
              />
            </div>

            <button
              type="submit"
              className="btn-gold"
              style={{
                width: "100%",
                fontSize: 16,
                padding: "18px",
                textAlign: "center",
                marginTop: 8,
              }}
            >
              Start A Partnership →
            </button>
          </div>
        </form>
      )}
    </div>
  )
}