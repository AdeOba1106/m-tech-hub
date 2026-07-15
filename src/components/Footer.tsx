import { useState } from "react";
import { Link } from "react-router-dom";

interface Props {
  darkMode: boolean;
}

interface SocialLink {
  name: string;
  icon: string;
  href: string;
}

const socialLinks: SocialLink[] = [
  {
    name: "Instagram",
    icon: "📸",
    href: "#",
  },
  {
    name: "Twitter/X",
    icon: "𝕏",
    href: "#",
  },
  {
    name: "LinkedIn",
    icon: "💼",
    href: "#",
  },
  {
    name: "Behance",
    icon: "🎨",
    href: "#",
  },
  {
    name: "WhatsApp",
    icon: "💬",
    href: "#",
  },
];

const quickLinks = [
  {
    group: "Services",
    links: [
      { label: "Brand Identity", path: "/services" },
      { label: "Logo Design", path: "/services" },
      { label: "UI/UX Design", path: "/services" },
      { label: "Social Media", path: "/services" },
      { label: "Print Solutions", path: "/services" },
      { label: "Consultation", path: "/contact" },
    ],
  },
  {
    group: "Company",
    links: [
      { label: "About Us", path: "/about" },
      { label: "Portfolio", path: "/portfolio" },
      { label: "Case Studies", path: "/projects" },
      { label: "Training Academy", path: "/academy" },
      { label: "Careers", path: "/careers" },
      { label: "Blog", path: "/blog" },
    ],
  },
  {
    group: "Support",
    links: [
      { label: "Contact Us", path: "/contact" },
      { label: "FAQ", path: "/faq" },
      { label: "Privacy Policy", path: "/privacy-policy" },
      { label: "Terms of Service", path: "/terms" },
      { label: "Refund Policy", path: "/refund-policy" },
    ],
  },
];

export default function Footer({ darkMode }: Props) {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState("");

  const border = darkMode
    ? "rgba(255,255,255,0.07)"
    : "rgba(109,40,217,0.1)";

  const muted = darkMode
    ? "rgba(241,240,255,0.48)"
    : "rgba(13,13,43,0.52)";

  const subtle = darkMode
    ? "rgba(241,240,255,0.7)"
    : "rgba(13,13,43,0.72)";

  const headingColor = darkMode ? "#F1F0FF" : "#0D0D2B";

  const iconBackground = darkMode
    ? "rgba(255,255,255,0.04)"
    : "rgba(109,40,217,0.045)";

  const footerBackground = darkMode
    ? "rgba(6,6,24,0.35)"
    : "rgba(248,247,255,0.55)";

  const handleSubscribe = () => {
    const cleanEmail = email.trim();

    if (!cleanEmail) {
      setError("Enter your email address.");
      return;
    }

    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!validEmail.test(cleanEmail)) {
      setError("Enter a valid email address.");
      return;
    }

    setError("");
    setSubscribed(true);
  };

  return (
    <footer
      id="contact"
      className="main-footer"
      style={{
        position: "relative",
        overflow: "hidden",
        padding: "76px 24px 30px",
        borderTop: `1px solid ${border}`,
        background: footerBackground,
      }}
    >
      {/* Background decoration */}
      <div
        style={{
          position: "absolute",
          bottom: -220,
          left: "50%",
          width: 700,
          height: 420,
          borderRadius: "50%",
          transform: "translateX(-50%)",
          background:
            "radial-gradient(circle, rgba(109,40,217,0.08) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div
        className="footer-container"
        style={{
          position: "relative",
          width: "100%",
          maxWidth: 1280,
          margin: "0 auto",
        }}
      >
        {/* Main footer content */}
        <div
          className="footer-main-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "1.45fr repeat(3, minmax(0, 1fr))",
            gap: 42,
            marginBottom: 54,
          }}
        >
          {/* Brand */}
          <div className="footer-brand">
            <Link
              to="/"
              className="footer-logo"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                marginBottom: 18,
                textDecoration: "none",
              }}
            >
              <div
                className="footer-logo-icon"
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 11,
                  background:
                    "linear-gradient(135deg, #6D28D9, #3B82F6)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 5px 18px rgba(109,40,217,0.35)",
                  flexShrink: 0,
                }}
              >
                <span
                  style={{
                    color: "#ffffff",
                    fontFamily: "var(--font-display)",
                    fontWeight: 800,
                    fontSize: 16,
                  }}
                >
                  M
                </span>
              </div>

              <span
                className="font-display footer-logo-text"
                style={{
                  color: headingColor,
                  fontSize: 18,
                  fontWeight: 800,
                  letterSpacing: "-0.4px",
                }}
              >
                MARVEL
                <span style={{ color: "#8B5CF6" }}>-Tech</span>
              </span>
            </Link>

            <p
              className="footer-brand-description"
              style={{
                maxWidth: 310,
                margin: "0 0 22px",
                color: muted,
                fontSize: 13.5,
                lineHeight: 1.7,
              }}
            >
              A creative graphics and branding studio building premium visual
              identities for businesses, entrepreneurs, and emerging
              creatives.
            </p>

            {/* Contact information */}
            <div
              className="footer-contact-list"
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 11,
                marginBottom: 24,
              }}
            >
              <a
                href="mailto:hello@marvel-tech.studio"
                className="footer-contact-item"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  color: subtle,
                  fontSize: 13,
                  fontWeight: 500,
                  textDecoration: "none",
                }}
              >
                <span className="footer-contact-icon">📧</span>
                <span>hello@marvel-tech.studio</span>
              </a>

              <a
                href="tel:+2347051925253"
                className="footer-contact-item"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  color: subtle,
                  fontSize: 13,
                  fontWeight: 500,
                  textDecoration: "none",
                }}
              >
                <span className="footer-contact-icon">📞</span>
                <span>+234 705 192 5253</span>
              </a>

              <div
                className="footer-contact-item"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  color: subtle,
                  fontSize: 13,
                  fontWeight: 500,
                }}
              >
                <span className="footer-contact-icon">📍</span>
                <span>Oyo, Nigeria</span>
              </div>
            </div>

            {/* Social links */}
            <div
              className="footer-socials"
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: 8,
              }}
            >
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  title={social.name}
                  aria-label={social.name}
                  className="footer-social-link"
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: 10,
                    background: iconBackground,
                    border: `1px solid ${border}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: headingColor,
                    fontSize: 15,
                    textDecoration: "none",
                    transition:
                      "transform 0.2s ease, background 0.2s ease, border-color 0.2s ease",
                  }}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Link groups */}
          <div className="footer-links-grid">
            {quickLinks.map((section) => (
              <div
                key={section.group}
                className="footer-link-column"
              >
                <h4
                  className="font-display footer-link-heading"
                  style={{
                    margin: "0 0 18px",
                    color: headingColor,
                    fontSize: 12.5,
                    fontWeight: 800,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                  }}
                >
                  {section.group}
                </h4>

                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 10,
                  }}
                >
                  {section.links.map((link) => (
                    <Link
                      key={`${section.group}-${link.label}`}
                      to={link.path}
                      className="footer-link"
                      style={{
                        color: muted,
                        fontSize: 13,
                        fontWeight: 500,
                        lineHeight: 1.4,
                        textDecoration: "none",
                        transition: "color 0.2s ease",
                      }}
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Newsletter */}
        <div
          className="glass footer-newsletter"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 28,
            marginBottom: 42,
            padding: "28px 30px",
            borderRadius: 18,
            border: `1px solid ${border}`,
          }}
        >
          <div className="newsletter-copy">
            <h4
              className="font-display newsletter-title"
              style={{
                margin: "0 0 6px",
                color: headingColor,
                fontSize: "19px",
                fontWeight: 700,
                letterSpacing: "-0.3px",
              }}
            >
              Stay Inspired
            </h4>

            <p
              className="newsletter-description"
              style={{
                margin: 0,
                color: muted,
                fontSize: 13.5,
                lineHeight: 1.6,
              }}
            >
              Design tips, project reveals, and studio updates delivered
              monthly.
            </p>
          </div>

          {subscribed ? (
            <div
              className="newsletter-success"
              style={{
                padding: "12px 20px",
                borderRadius: 11,
                background: "rgba(16,185,129,0.13)",
                border: "1px solid rgba(16,185,129,0.28)",
                color: "#10B981",
                fontSize: 13,
                fontWeight: 700,
                whiteSpace: "nowrap",
              }}
            >
              ✓ You&apos;re subscribed
            </div>
          ) : (
            <div className="newsletter-form-wrapper">
              <div
                className="newsletter-form"
                style={{
                  display: "flex",
                  alignItems: "stretch",
                  gap: 9,
                }}
              >
                <input
                  type="email"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);

                    if (error) {
                      setError("");
                    }
                  }}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") {
                      handleSubscribe();
                    }
                  }}
                  placeholder="Enter your email"
                  aria-label="Email address"
                  style={{
                    width: 250,
                    minWidth: 0,
                    padding: "12px 15px",
                    borderRadius: 11,
                    border: `1px solid ${
                      error ? "rgba(239,68,68,0.55)" : border
                    }`,
                    background: darkMode
                      ? "rgba(255,255,255,0.05)"
                      : "rgba(255,255,255,0.82)",
                    color: headingColor,
                    fontSize: 13.5,
                    fontFamily: "var(--font-body)",
                    outline: "none",
                  }}
                />

                <button
                  type="button"
                  className="btn-primary newsletter-button"
                  onClick={handleSubscribe}
                  style={{
                    flexShrink: 0,
                    padding: "12px 22px",
                    borderRadius: 11,
                    fontSize: 13.5,
                    whiteSpace: "nowrap",
                  }}
                >
                  Subscribe
                </button>
              </div>

              {error && (
                <p
                  style={{
                    margin: "7px 0 0 2px",
                    color: "#EF4444",
                    fontSize: 11.5,
                  }}
                >
                  {error}
                </p>
              )}
            </div>
          )}
        </div>

        {/* Bottom bar */}
        <div
          className="footer-bottom"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr auto auto",
            alignItems: "center",
            gap: 24,
            paddingTop: 24,
            borderTop: `1px solid ${border}`,
          }}
        >
          <span
            className="footer-copyright"
            style={{
              color: muted,
              fontSize: 12.5,
              lineHeight: 1.5,
            }}
          >
            © 2026 MARVEL-Tech Creative Studio. All rights reserved.
          </span>

          <div
            className="footer-legal-links"
            style={{
              display: "flex",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 18,
            }}
          >
            {[
              { label: "Privacy Policy", path: "/privacy-policy" },
              { label: "Terms of Service", path: "/terms" },
              { label: "Cookie Policy", path: "/cookie-policy" },
            ].map((link) => (
              <Link
                key={link.label}
                to={link.path}
                className="footer-link"
                style={{
                  color: muted,
                  fontSize: 12.5,
                  textDecoration: "none",
                }}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div
            className="availability-status"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "flex-end",
              gap: 8,
              whiteSpace: "nowrap",
            }}
          >
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                background: "#10B981",
                boxShadow: "0 0 0 5px rgba(16,185,129,0.1)",
                animation: "pulse-glow 2s ease-in-out infinite",
              }}
            />

            <span
              style={{
                color: "#10B981",
                fontSize: 11.5,
                fontWeight: 700,
              }}
            >
              Available for projects
            </span>
          </div>
        </div>
      </div>

      <style>{`
        .footer-main-grid {
          align-items: start;
        }

        .footer-links-grid {
          display: contents;
        }

        .footer-link:hover {
          color: #8b5cf6 !important;
        }

        .footer-social-link:hover {
          transform: translateY(-3px);
          background: rgba(139, 92, 246, 0.14) !important;
          border-color: rgba(139, 92, 246, 0.3) !important;
        }

        @media (max-width: 1000px) {
          .footer-main-grid {
            grid-template-columns: 1.2fr 1.8fr !important;
            gap: 46px !important;
          }

          .footer-links-grid {
            display: grid !important;
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 28px;
          }

          .footer-newsletter {
            align-items: flex-start !important;
          }

          .footer-bottom {
            grid-template-columns: 1fr auto !important;
          }

          .availability-status {
            grid-column: 1 / -1;
            justify-content: flex-start !important;
          }
        }

        @media (max-width: 760px) {
          .main-footer {
            padding: 64px 20px 28px !important;
          }

          .footer-main-grid {
            grid-template-columns: 1fr !important;
            gap: 38px !important;
            margin-bottom: 42px !important;
          }

          .footer-brand-description {
            max-width: 460px !important;
          }

          .footer-links-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 24px;
          }

          .footer-newsletter {
            flex-direction: column;
            padding: 24px !important;
            gap: 18px !important;
          }

          .newsletter-form-wrapper,
          .newsletter-form {
            width: 100%;
          }

          .newsletter-form input {
            flex: 1;
            width: auto !important;
          }
        }

        @media (max-width: 600px) {
          .main-footer {
            padding: 54px 16px 24px !important;
          }

          .footer-main-grid {
            gap: 32px !important;
            margin-bottom: 36px !important;
          }

          .footer-logo-icon {
            width: 37px !important;
            height: 37px !important;
          }

          .footer-logo-text {
            font-size: 16px !important;
          }

          .footer-brand-description {
            max-width: 100% !important;
            font-size: 13px !important;
            margin-bottom: 20px !important;
          }

          .footer-contact-list {
            margin-bottom: 21px !important;
          }

          .footer-contact-item {
            font-size: 12.5px !important;
          }

          .footer-social-link {
            width: 36px !important;
            height: 36px !important;
          }

          .footer-links-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 28px 20px;
          }

          .footer-link-heading {
            margin-bottom: 14px !important;
            font-size: 11.5px !important;
          }

          .footer-link-column:last-child {
            grid-column: 1 / -1;
          }

          .footer-link-column:last-child > div {
            display: grid !important;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            column-gap: 18px;
            row-gap: 9px;
          }

          .footer-link {
            font-size: 12.5px !important;
          }

          .footer-newsletter {
            margin-bottom: 34px !important;
            padding: 21px 18px !important;
            border-radius: 16px !important;
          }

          .newsletter-title {
            font-size: 17px !important;
          }

          .newsletter-description {
            font-size: 12.5px !important;
          }

          .newsletter-form {
            flex-direction: column;
          }

          .newsletter-form input {
            width: 100% !important;
            min-height: 46px;
          }

          .newsletter-button {
            width: 100%;
            min-height: 46px;
          }

          .newsletter-success {
            width: 100%;
            text-align: center;
          }

          .footer-bottom {
            grid-template-columns: 1fr !important;
            justify-items: center;
            gap: 16px !important;
            text-align: center;
            padding-top: 21px !important;
          }

          .footer-legal-links {
            justify-content: center;
            gap: 13px !important;
          }

          .availability-status {
            grid-column: auto;
            justify-content: center !important;
          }
        }

        @media (max-width: 380px) {
          .main-footer {
            padding-left: 13px !important;
            padding-right: 13px !important;
          }

          .footer-links-grid {
            gap: 24px 14px;
          }

          .footer-link-column:last-child > div {
            grid-template-columns: 1fr;
          }

          .footer-contact-item {
            align-items: flex-start !important;
          }

          .footer-contact-item span:last-child {
            overflow-wrap: anywhere;
          }

          .footer-legal-links {
            flex-direction: column;
            gap: 8px !important;
          }

          .footer-copyright {
            font-size: 11.5px !important;
          }
        }
      `}</style>
    </footer>
  );
}