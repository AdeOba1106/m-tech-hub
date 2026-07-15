import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";

interface Props {
  darkMode: boolean;
  setDarkMode: (value: boolean) => void;
  onWorkWithUs: () => void;
}

const links = [
  {
    label: "Home",
    path: "/",
  },
  {
    label: "Portfolio",
    path: "/portfolio",
  },
  {
    label: "Training Academy",
    path: "/academy",
  },
  {
    label: "About",
    path: "/about",
  },
  {
    label: "Contact",
    path: "/contact",
  },
];

export default function Nav({
  darkMode,
  setDarkMode,
  onWorkWithUs,
}: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 900) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const textColor = darkMode
    ? "rgba(241,240,255,0.8)"
    : "rgba(13,13,43,0.8)";

  const headingColor = darkMode ? "#F1F0FF" : "#0D0D2B";

  const menuBackground = darkMode
    ? "rgba(9,9,29,0.98)"
    : "rgba(255,255,255,0.98)";

  const dividerColor = darkMode
    ? "rgba(255,255,255,0.08)"
    : "rgba(109,40,217,0.1)";

  const handleWorkWithUs = () => {
    setMenuOpen(false);
    onWorkWithUs();
  };

  return (
    <nav
      className="main-navbar"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        padding: "0 24px",
        transition: "all 0.35s ease",
        background:
          scrolled || menuOpen
            ? darkMode
              ? "rgba(7,7,26,0.9)"
              : "rgba(248,247,255,0.93)"
            : "transparent",
        backdropFilter: scrolled || menuOpen ? "blur(20px)" : "none",
        WebkitBackdropFilter:
          scrolled || menuOpen ? "blur(20px)" : "none",
        borderBottom:
          scrolled || menuOpen
            ? darkMode
              ? "1px solid rgba(255,255,255,0.06)"
              : "1px solid rgba(109,40,217,0.1)"
            : "1px solid transparent",
      }}
    >
      <div
        className="nav-container"
        style={{
          width: "100%",
          maxWidth: 1280,
          height: 72,
          margin: "0 auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 20,
        }}
      >
        {/* Logo */}
        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            textDecoration: "none",
            flexShrink: 0,
          }}
        >
          <div
            className="nav-logo-icon"
            style={{
              width: 38,
              height: 38,
              borderRadius: 10,
              background: "linear-gradient(135deg, #6D28D9, #3B82F6)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 4px 16px rgba(109,40,217,0.35)",
              flexShrink: 0,
            }}
          >
            <span
              style={{
                color: "#ffffff",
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
            className="nav-logo-text"
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 800,
              fontSize: 17,
              color: headingColor,
              letterSpacing: "-0.3px",
              whiteSpace: "nowrap",
            }}
          >
            MARVEL
            <span style={{ color: "#8B5CF6" }}>-Tech</span>
          </span>
        </Link>

        {/* Desktop navigation */}
        <div
          className="desktop-nav-links"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 4,
          }}
        >
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              style={({ isActive }) => ({
                padding: "9px 12px",
                borderRadius: 9,
                fontSize: 13,
                fontWeight: isActive ? 700 : 500,
                color: isActive ? "#8B5CF6" : textColor,
                background: isActive
                  ? darkMode
                    ? "rgba(139,92,246,0.14)"
                    : "rgba(109,40,217,0.08)"
                  : "transparent",
                textDecoration: "none",
                transition: "all 0.2s ease",
                fontFamily: "var(--font-body)",
                whiteSpace: "nowrap",
              })}
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        {/* Desktop actions */}
        <div
          className="nav-actions"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-end",
            gap: 10,
          }}
        >
          {/* Theme toggle */}
          <button
            type="button"
            onClick={() => setDarkMode(!darkMode)}
            aria-label={
              darkMode ? "Switch to light mode" : "Switch to dark mode"
            }
            style={{
              width: 40,
              height: 40,
              padding: 0,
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
              transition: "all 0.2s ease",
              flexShrink: 0,
            }}
          >
            {darkMode ? "☀️" : "🌙"}
          </button>

          {/* Desktop authentication */}
          <div
            className="desktop-auth-buttons"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <Link
              to="/login"
              style={{
                padding: "9px 16px",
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
                transition: "all 0.2s ease",
                whiteSpace: "nowrap",
              }}
            >
              Sign In
            </Link>

            <Link
              to="/signup"
              style={{
                padding: "9px 16px",
                borderRadius: 10,
                fontSize: 13,
                fontWeight: 700,
                fontFamily: "var(--font-body)",
                textDecoration: "none",
                background: "linear-gradient(135deg, #6D28D9, #8B5CF6)",
                color: "#ffffff",
                border: "1px solid rgba(139,92,246,0.4)",
                boxShadow: "0 4px 14px rgba(109,40,217,0.3)",
                transition: "all 0.2s ease",
                whiteSpace: "nowrap",
              }}
            >
              Get Started
            </Link>
          </div>

          {/* Desktop Work With Us */}
          <button
            type="button"
            className="btn-primary desktop-work-button"
            onClick={onWorkWithUs}
            style={{
              padding: "10px 18px",
              fontSize: 13,
              whiteSpace: "nowrap",
            }}
          >
            Work With Us
          </button>

          {/* Mobile hamburger */}
          <button
            type="button"
            onClick={() => setMenuOpen((current) => !current)}
            className={`mobile-menu-button ${menuOpen ? "is-open" : ""}`}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            style={{
              width: 40,
              height: 40,
              padding: 0,
              borderRadius: 10,
              border: darkMode
                ? "1px solid rgba(255,255,255,0.1)"
                : "1px solid rgba(109,40,217,0.15)",
              background: darkMode
                ? "rgba(255,255,255,0.05)"
                : "rgba(109,40,217,0.05)",
              cursor: "pointer",
              display: "none",
              alignItems: "center",
              justifyContent: "center",
              flexDirection: "column",
              gap: 5,
              flexShrink: 0,
            }}
          >
            <span
              className="hamburger-line hamburger-line-one"
              style={{
                width: 18,
                height: 2,
                background: headingColor,
                borderRadius: 1,
                transition: "all 0.3s ease",
              }}
            />

            <span
              className="hamburger-line hamburger-line-two"
              style={{
                width: 18,
                height: 2,
                background: headingColor,
                borderRadius: 1,
                transition: "all 0.3s ease",
              }}
            />

            <span
              className="hamburger-line hamburger-line-three"
              style={{
                width: 18,
                height: 2,
                background: headingColor,
                borderRadius: 1,
                transition: "all 0.3s ease",
              }}
            />
          </button>
        </div>
      </div>

      {/* Mobile navigation */}
      {menuOpen && (
        <>
          <button
            type="button"
            aria-label="Close mobile menu"
            onClick={() => setMenuOpen(false)}
            className="mobile-menu-overlay"
          />

          <div
            className="mobile-dropdown"
            style={{
              position: "absolute",
              top: "calc(100% + 10px)",
              left: 16,
              right: 16,
              zIndex: 1002,
              maxHeight: "calc(100vh - 96px)",
              overflowY: "auto",
              background: menuBackground,
              backdropFilter: "blur(24px)",
              WebkitBackdropFilter: "blur(24px)",
              border: darkMode
                ? "1px solid rgba(255,255,255,0.1)"
                : "1px solid rgba(109,40,217,0.12)",
              borderRadius: 20,
              padding: 14,
              boxShadow: darkMode
                ? "0 24px 70px rgba(0,0,0,0.55)"
                : "0 24px 70px rgba(13,13,43,0.2)",
            }}
          >
            {/* Menu heading */}
            <div
              style={{
                padding: "6px 6px 12px",
              }}
            >
              <p
                style={{
                  margin: 0,
                  color: headingColor,
                  fontSize: 15,
                  fontWeight: 700,
                  fontFamily: "var(--font-display)",
                }}
              >
                Explore MARVEL-Tech
              </p>

              <p
                style={{
                  margin: "4px 0 0",
                  color: textColor,
                  fontSize: 12,
                  lineHeight: 1.5,
                }}
              >
                Navigate through our services and training programs.
              </p>
            </div>

            {/* Navigation links */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 5,
              }}
            >
              {links.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  end={link.path === "/"}
                  onClick={() => setMenuOpen(false)}
                  style={({ isActive }) => ({
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 12,
                    padding: "13px 14px",
                    borderRadius: 12,
                    color: isActive ? "#8B5CF6" : textColor,
                    background: isActive
                      ? darkMode
                        ? "rgba(139,92,246,0.14)"
                        : "rgba(109,40,217,0.08)"
                      : "transparent",
                    textDecoration: "none",
                    fontWeight: isActive ? 700 : 600,
                    fontSize: 15,
                    fontFamily: "var(--font-body)",
                    transition: "all 0.2s ease",
                  })}
                >
                  <span>{link.label}</span>

                  <span
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: 8,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      background: darkMode
                        ? "rgba(255,255,255,0.05)"
                        : "rgba(109,40,217,0.06)",
                      color: "#8B5CF6",
                      fontSize: 17,
                      flexShrink: 0,
                    }}
                  >
                    ›
                  </span>
                </NavLink>
              ))}
            </div>

            {/* Divider */}
            <div
              style={{
                height: 1,
                margin: "14px 0",
                background: dividerColor,
              }}
            />

            {/* Authentication buttons */}
            <div
              className="mobile-auth-buttons"
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 10,
              }}
            >
              <Link
                to="/login"
                onClick={() => setMenuOpen(false)}
                style={{
                  minHeight: 46,
                  padding: "11px 12px",
                  borderRadius: 11,
                  fontSize: 14,
                  fontWeight: 700,
                  fontFamily: "var(--font-body)",
                  textDecoration: "none",
                  border: darkMode
                    ? "1px solid rgba(196,181,253,0.3)"
                    : "1px solid rgba(109,40,217,0.2)",
                  color: darkMode ? "#C4B5FD" : "#6D28D9",
                  background: darkMode
                    ? "rgba(196,181,253,0.04)"
                    : "rgba(109,40,217,0.03)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  textAlign: "center",
                }}
              >
                Sign In
              </Link>

              <Link
                to="/signup"
                onClick={() => setMenuOpen(false)}
                style={{
                  minHeight: 46,
                  padding: "11px 12px",
                  borderRadius: 11,
                  fontSize: 14,
                  fontWeight: 700,
                  fontFamily: "var(--font-body)",
                  textDecoration: "none",
                  background: "linear-gradient(135deg, #6D28D9, #8B5CF6)",
                  color: "#ffffff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  textAlign: "center",
                  boxShadow: "0 6px 18px rgba(109,40,217,0.28)",
                }}
              >
                Get Started
              </Link>
            </div>

            {/* Work With Us button */}
            <button
              type="button"
              onClick={handleWorkWithUs}
              className="mobile-work-button"
              style={{
                width: "100%",
                minHeight: 50,
                marginTop: 10,
                padding: "13px 18px",
                border: "1px solid rgba(212,175,55,0.45)",
                borderRadius: 12,
                background:
                  "linear-gradient(135deg, #D4AF37 0%, #F5D061 50%, #D4AF37 100%)",
                color: "#17111F",
                fontSize: 14,
                fontWeight: 800,
                fontFamily: "var(--font-body)",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 10,
                boxShadow: "0 8px 24px rgba(212,175,55,0.24)",
                transition:
                  "transform 0.2s ease, box-shadow 0.2s ease",
              }}
            >
              <span
                style={{
                  fontSize: 17,
                  lineHeight: 1,
                }}
              >
                ✦
              </span>

              <span>Work With Us</span>

              <span
                style={{
                  width: 26,
                  height: 26,
                  marginLeft: 2,
                  borderRadius: 8,
                  background: "rgba(23,17,31,0.1)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 15,
                }}
              >
                →
              </span>
            </button>

            <p
              style={{
                margin: "11px 6px 2px",
                textAlign: "center",
                color: textColor,
                fontSize: 11,
                lineHeight: 1.5,
              }}
            >
              Have a project in mind? Let&apos;s create something amazing
              together.
            </p>
          </div>
        </>
      )}

      <style>{`
        .mobile-menu-overlay {
          position: fixed;
          inset: 72px 0 0;
          width: 100%;
          height: calc(100vh - 72px);
          padding: 0;
          border: none;
          background: rgba(0, 0, 0, 0.38);
          backdrop-filter: blur(3px);
          -webkit-backdrop-filter: blur(3px);
          z-index: 1001;
          cursor: default;
        }

        .mobile-menu-button.is-open .hamburger-line-one {
          transform: translateY(7px) rotate(45deg);
        }

        .mobile-menu-button.is-open .hamburger-line-two {
          opacity: 0;
          transform: scaleX(0);
        }

        .mobile-menu-button.is-open .hamburger-line-three {
          transform: translateY(-7px) rotate(-45deg);
        }

        .mobile-work-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 28px rgba(212, 175, 55, 0.34) !important;
        }

        .mobile-work-button:active {
          transform: scale(0.98);
        }

        @media (max-width: 1150px) {
          .desktop-nav-links {
            gap: 1px !important;
          }

          .desktop-nav-links a {
            padding-left: 8px !important;
            padding-right: 8px !important;
          }

          .desktop-work-button {
            display: none !important;
          }
        }

        @media (max-width: 900px) {
          .main-navbar {
            padding-left: 16px !important;
            padding-right: 16px !important;
          }

          .nav-container {
            height: 68px !important;
          }

          .desktop-nav-links,
          .desktop-auth-buttons,
          .desktop-work-button {
            display: none !important;
          }

          .mobile-menu-button {
            display: flex !important;
          }

          .mobile-menu-overlay {
            inset: 68px 0 0;
            height: calc(100vh - 68px);
          }
        }

        @media (max-width: 480px) {
          .main-navbar {
            padding-left: 12px !important;
            padding-right: 12px !important;
          }

          .nav-container {
            height: 64px !important;
            gap: 8px !important;
          }

          .nav-logo-icon {
            width: 35px !important;
            height: 35px !important;
            border-radius: 9px !important;
          }

          .nav-logo-text {
            font-size: 15px !important;
          }

          .nav-actions {
            gap: 7px !important;
          }

          .nav-actions > button {
            width: 38px !important;
            height: 38px !important;
          }

          .mobile-dropdown {
            top: calc(100% + 8px) !important;
            left: 8px !important;
            right: 8px !important;
            padding: 12px !important;
            border-radius: 16px !important;
            max-height: calc(100vh - 80px) !important;
          }

          .mobile-menu-overlay {
            inset: 64px 0 0;
            height: calc(100vh - 64px);
          }
        }

        @media (max-width: 360px) {
          .nav-logo-text {
            font-size: 14px !important;
          }

          .nav-logo-icon {
            width: 33px !important;
            height: 33px !important;
          }

          .mobile-auth-buttons {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </nav>
  );
}