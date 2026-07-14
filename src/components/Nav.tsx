import { useState, useEffect } from "react"
import { Link } from "react-router-dom"

interface Props {
  darkMode: boolean
  setDarkMode: (v: boolean) => void
  onWorkWithUs: () => void
}

const links = [
  "Home",
  "Services",
  "Portfolio",
  "Training Academy",
  // "Testimonials",
  "About",
  // "Contact",
]

export default function Nav({ darkMode, setDarkMode, onWorkWithUs }: Props) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 30)
    window.addEventListener("scroll", handler)
    return () => window.removeEventListener("scroll", handler)
  }, [])

  const textColor = darkMode ? "rgba(241,240,255,0.8)" : "rgba(13,13,43,0.8)"
  const textHover = darkMode ? "#F1F0FF" : "#0D0D2B"
  const logoColor = darkMode ? "#F1F0FF" : "#0D0D2B"

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        padding: "0 24px",
        transition: "all 0.4s ease",
        background: scrolled
          ? darkMode
            ? "rgba(7,7,26,0.85)"
            : "rgba(248,247,255,0.85)"
          : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled
          ? darkMode
            ? "1px solid rgba(255,255,255,0.06)"
            : "1px solid rgba(109,40,217,0.1)"
          : "1px solid transparent",
      }}
    >
      <div
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: 72,
        }}
      >
        {/* Logo */}
        <a
          href="#"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            textDecoration: "none",
          }}
        >
          <div
            style={{
              width: 38,
              height: 38,
              borderRadius: 10,
              background: "linear-gradient(135deg, #6D28D9, #3B82F6)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 4px 16px rgba(109,40,217,0.35)",
            }}
          >
            <span
              style={{
                color: "#fff",
                fontFamily: "var(--font-display)",
                fontWeight: 800,
                fontSize: 16,
                letterSpacing: "-0.5px",
              }}
            >
              M
            </span>
          </div>
          <span
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 800,
              fontSize: 17,
              color: logoColor,
              letterSpacing: "-0.3px",
            }}
          >
            MARVEL<span style={{ color: "#8B5CF6" }}>-Tech</span>
          </span>
        </a>

        {/* Desktop Links */}
        <div
          style={{ display: "flex", alignItems: "center", gap: 6 }}
          className="hidden-mobile"
        >
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase().replace(" ", "-")}`}
              style={{
                padding: "8px 14px",
                borderRadius: 8,
                fontSize: 14,
                fontWeight: 500,
                color: textColor,
                textDecoration: "none",
                transition: "all 0.2s",
                fontFamily: "var(--font-body)",
              }}
              onMouseEnter={(e) => {
                ;(e.currentTarget as HTMLAnchorElement).style.color = textHover
                ;(e.currentTarget as HTMLAnchorElement).style.background =
                  darkMode ? "rgba(255,255,255,0.06)" : "rgba(109,40,217,0.06)"
              }}
              onMouseLeave={(e) => {
                ;(e.currentTarget as HTMLAnchorElement).style.color = textColor
                ;(e.currentTarget as HTMLAnchorElement).style.background =
                  "transparent"
              }}
            >
              {link}
            </a>
          ))}
        </div>

        {/* Right side */}
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          {/* Dark mode toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            style={{
              width: 40,
              height: 40,
              borderRadius: 10,
              border: darkMode
                ? "1px solid rgba(255,255,255,0.1)"
                : "1px solid rgba(109,40,217,0.15)",
              background: darkMode
                ? "rgba(255,255,255,0.05)"
                : "rgba(109,40,217,0.05)",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 16,
              transition: "all 0.2s",
            }}
          >
            {darkMode ? "☀️" : "🌙"}
          </button>

          {/* Auth buttons — desktop only */}
          <div
            className="nav-auth-btns"
            style={{ display: "flex", alignItems: "center", gap: 8 }}
          >
            <Link
              to="/login"
              style={{
                padding: "9px 18px",
                borderRadius: 10,
                fontSize: 13,
                fontWeight: 600,
                fontFamily: "var(--font-body)",
                textDecoration: "none",
                border: darkMode
                  ? "1px solid rgba(196,181,253,0.3)"
                  : "1px solid rgba(109,40,217,0.2)",
                color: darkMode ? "#C4B5FD" : "#6D28D9",
                background: "transparent",
                transition: "all 0.2s",
                display: "inline-block",
              }}
            >
              Sign In
            </Link>
            <Link
              to="/signup"
              style={{
                padding: "9px 18px",
                borderRadius: 10,
                fontSize: 13,
                fontWeight: 700,
                fontFamily: "var(--font-body)",
                textDecoration: "none",
                background: "linear-gradient(135deg, #6D28D9, #8B5CF6)",
                color: "#fff",
                border: "1px solid rgba(139,92,246,0.4)",
                boxShadow: "0 4px 14px rgba(109,40,217,0.3)",
                transition: "all 0.2s",
                display: "inline-block",
              }}
            >
              Get Started
            </Link>
          </div>

          <button
            className="btn-primary"
            style={{ padding: "10px 22px", fontSize: 14 }}
            onClick={onWorkWithUs}
          >
            Work With Us
          </button>

          {/* Hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="show-mobile"
            style={{
              width: 40,
              height: 40,
              borderRadius: 10,
              border: "1px solid rgba(255,255,255,0.1)",
              background: "rgba(255,255,255,0.05)",
              cursor: "pointer",
              display: "none",
              alignItems: "center",
              justifyContent: "center",
              flexDirection: "column",
              gap: 5,
            }}
          >
            <span
              style={{
                width: 18,
                height: 2,
                background: darkMode ? "#F1F0FF" : "#0D0D2B",
                borderRadius: 1,
                transition: "all 0.3s",
              }}
            />
            <span
              style={{
                width: 18,
                height: 2,
                background: darkMode ? "#F1F0FF" : "#0D0D2B",
                borderRadius: 1,
                transition: "all 0.3s",
              }}
            />
            <span
              style={{
                width: 18,
                height: 2,
                background: darkMode ? "#F1F0FF" : "#0D0D2B",
                borderRadius: 1,
                transition: "all 0.3s",
              }}
            />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          style={{
            position: "absolute",
            top: "100%",
            left: 0,
            right: 0,
            background: darkMode
              ? "rgba(7,7,26,0.95)"
              : "rgba(248,247,255,0.97)",
            backdropFilter: "blur(20px)",
            borderBottom: darkMode
              ? "1px solid rgba(255,255,255,0.08)"
              : "1px solid rgba(109,40,217,0.1)",
            padding: "16px 24px 24px",
          }}
        >
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase().replace(" ", "-")}`}
              onClick={() => setMenuOpen(false)}
              style={{
                display: "block",
                padding: "12px 0",
                borderBottom: darkMode
                  ? "1px solid rgba(255,255,255,0.05)"
                  : "1px solid rgba(109,40,217,0.06)",
                color: textColor,
                textDecoration: "none",
                fontWeight: 500,
                fontSize: 15,
                fontFamily: "var(--font-body)",
              }}
            >
              {link}
            </a>
          ))}
          {/* Mobile auth buttons */}
          <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
            <Link
              to="/login"
              onClick={() => setMenuOpen(false)}
              style={{
                flex: 1,
                padding: "12px",
                borderRadius: 10,
                fontSize: 14,
                fontWeight: 600,
                fontFamily: "var(--font-body)",
                textDecoration: "none",
                border: darkMode
                  ? "1px solid rgba(196,181,253,0.3)"
                  : "1px solid rgba(109,40,217,0.2)",
                color: darkMode ? "#C4B5FD" : "#6D28D9",
                background: "transparent",
                textAlign: "center",
                display: "block",
              }}
            >
              Sign In
            </Link>
            <Link
              to="/signup"
              onClick={() => setMenuOpen(false)}
              style={{
                flex: 1,
                padding: "12px",
                borderRadius: 10,
                fontSize: 14,
                fontWeight: 700,
                fontFamily: "var(--font-body)",
                textDecoration: "none",
                background: "linear-gradient(135deg, #6D28D9, #8B5CF6)",
                color: "#fff",
                textAlign: "center",
                display: "block",
              }}
            >
              Get Started
            </Link>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 900px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: flex !important; }
          .nav-auth-btns { display: none !important; }
        }
      `}</style>
    </nav>
  )
}
