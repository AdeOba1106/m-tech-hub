interface Props {
  darkMode: boolean;
}

interface Reason {
  icon: string;
  title: string;
  desc: string;
  color: string;
}

const reasons: Reason[] = [
  {
    icon: "✦",
    title: "Creative Excellence",
    desc: "Every pixel, curve, and typeface choice is made intentionally. We raise the standard of what great design should look like.",
    color: "#8B5CF6",
  },
  {
    icon: "⚡",
    title: "Fast Delivery",
    desc: "Our streamlined process ensures quick turnaround times without compromising quality, detail, or creativity.",
    color: "#3B82F6",
  },
  {
    icon: "◎",
    title: "Attention to Detail",
    desc: "Perfect spacing, typography, visual balance, and alignment help every final design feel polished and professional.",
    color: "#D4AF37",
  },
  {
    icon: "♟",
    title: "Student-Friendly Pricing",
    desc: "We offer flexible pricing options that make professional creative services more accessible to students and growing businesses.",
    color: "#10B981",
  },
  {
    icon: "◈",
    title: "Professional Communication",
    desc: "Clear timelines, honest feedback, and regular updates ensure that you always know the status of your project.",
    color: "#EC4899",
  },
  {
    icon: "∞",
    title: "Unlimited Creativity",
    desc: "Every project begins with a fresh idea. We create original solutions instead of relying on generic templates.",
    color: "#F59E0B",
  },
];

export default function WhyUs({ darkMode }: Props) {
  const muted = darkMode
    ? "rgba(241,240,255,0.56)"
    : "rgba(13,13,43,0.56)";

  const headingColor = darkMode ? "#F1F0FF" : "#0D0D2B";

  const cardBackground = darkMode
    ? "rgba(255,255,255,0.03)"
    : "rgba(255,255,255,0.72)";

  const cardBorder = darkMode
    ? "rgba(255,255,255,0.07)"
    : "rgba(109,40,217,0.09)";

  return (
    <section
      id="about"
      className="why-us-section"
      style={{
        padding: "96px 24px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative vertical line */}
      <div
        className="why-us-line"
        style={{
          position: "absolute",
          left: "50%",
          top: 0,
          bottom: 0,
          width: 1,
          background:
            "linear-gradient(to bottom, transparent, rgba(139,92,246,0.14), transparent)",
          pointerEvents: "none",
        }}
      />

      {/* Background glow */}
      <div
        style={{
          position: "absolute",
          top: "35%",
          left: "50%",
          width: 650,
          height: 650,
          borderRadius: "50%",
          transform: "translate(-50%, -50%)",
          background:
            "radial-gradient(circle, rgba(109,40,217,0.055) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          position: "relative",
        }}
      >
        {/* Header */}
        <div
          className="why-header"
          style={{
            display: "grid",
            gridTemplateColumns: "0.9fr 1.1fr",
            gap: 64,
            alignItems: "center",
            marginBottom: 66,
          }}
        >
          <div className="why-heading-content">
            <div
              className="section-label"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                color: muted,
                fontSize: 13,
                marginBottom: 18,
              }}
            >
              <span
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  background: "#D4AF37",
                  display: "inline-block",
                  flexShrink: 0,
                }}
              />

              Why MARVEL-Tech
            </div>

            <h2
              className="font-display why-title"
              style={{
                margin: 0,
                fontSize: "clamp(34px, 4vw, 56px)",
                fontWeight: 800,
                letterSpacing: "-1.5px",
                color: headingColor,
                lineHeight: 1.08,
              }}
            >
              Built Different.
              <br />
              <span className="gradient-text">By Design.</span>
            </h2>
          </div>

          <div className="why-description-content">
            <p
              className="why-intro"
              style={{
                margin: 0,
                fontSize: 16.5,
                color: muted,
                lineHeight: 1.75,
              }}
            >
              We are more than a design studio. We are a creative partner
              committed to helping your brand command attention, communicate
              clearly, and build lasting trust.
            </p>

            <div
              className="why-actions"
              style={{
                marginTop: 26,
                display: "flex",
                alignItems: "center",
                gap: 12,
                flexWrap: "wrap",
              }}
            >
              <button
                type="button"
                className="btn-primary why-primary-button"
              >
                Start a Project
              </button>

              <button
                type="button"
                className="btn-secondary why-secondary-button"
              >
                Learn Our Process
              </button>
            </div>
          </div>
        </div>

        {/* Reasons grid */}
        <div
          className="why-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
            gap: 18,
          }}
        >
          {reasons.map((reason) => (
            <article
              key={reason.title}
              className="card-hover why-card"
              style={{
                position: "relative",
                display: "flex",
                alignItems: "flex-start",
                gap: 17,
                minWidth: 0,
                padding: "23px",
                borderRadius: 18,
                overflow: "hidden",
                background: cardBackground,
                border: `1px solid ${cardBorder}`,
                transition:
                  "transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease",
              }}
            >
              {/* Accent line */}
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  height: 2,
                  opacity: 0.55,
                  background: `linear-gradient(
                    90deg,
                    transparent,
                    ${reason.color},
                    transparent
                  )`,
                }}
              />

              {/* Glow */}
              <div
                style={{
                  position: "absolute",
                  top: -50,
                  right: -45,
                  width: 120,
                  height: 120,
                  borderRadius: "50%",
                  background: `${reason.color}18`,
                  filter: "blur(12px)",
                  pointerEvents: "none",
                }}
              />

              {/* Icon */}
              <div
                className="why-icon"
                style={{
                  width: 46,
                  height: 46,
                  borderRadius: 13,
                  flexShrink: 0,
                  background: `${reason.color}16`,
                  border: `1px solid ${reason.color}30`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: reason.color,
                  fontSize: 19,
                  boxShadow: `0 7px 20px ${reason.color}14`,
                  position: "relative",
                  zIndex: 1,
                }}
              >
                {reason.icon}
              </div>

              <div
                className="why-card-content"
                style={{
                  minWidth: 0,
                  position: "relative",
                  zIndex: 1,
                }}
              >
                <h3
                  className="font-display why-card-title"
                  style={{
                    margin: "0 0 8px",
                    color: headingColor,
                    fontSize: 16,
                    fontWeight: 700,
                    lineHeight: 1.35,
                    letterSpacing: "-0.2px",
                  }}
                >
                  {reason.title}
                </h3>

                <p
                  className="why-card-description"
                  style={{
                    margin: 0,
                    color: muted,
                    fontSize: 13,
                    lineHeight: 1.62,
                  }}
                >
                  {reason.desc}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>

      <style>{`
        .why-card:hover {
          transform: translateY(-5px);
          border-color: rgba(139, 92, 246, 0.24) !important;
          box-shadow: ${
            darkMode
              ? "0 18px 42px rgba(0,0,0,0.22)"
              : "0 18px 42px rgba(13,13,43,0.09)"
          };
        }

        @media (max-width: 1050px) {
          .why-header {
            gap: 42px !important;
          }

          .why-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
          }
        }

        @media (max-width: 780px) {
          .why-us-section {
            padding: 72px 20px !important;
          }

          .why-us-line {
            display: none;
          }

          .why-header {
            grid-template-columns: 1fr !important;
            gap: 24px !important;
            margin-bottom: 44px !important;
            text-align: center;
          }

          .why-heading-content .section-label {
            justify-content: center;
          }

          .why-title {
            font-size: clamp(31px, 8vw, 42px) !important;
            letter-spacing: -1px !important;
          }

          .why-intro {
            max-width: 620px;
            margin: 0 auto !important;
            font-size: 15px !important;
            line-height: 1.65 !important;
          }

          .why-actions {
            justify-content: center;
            margin-top: 22px !important;
          }

          .why-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
            gap: 14px !important;
          }

          .why-card {
            flex-direction: column;
            gap: 14px !important;
            padding: 20px !important;
          }

          .why-icon {
            width: 43px !important;
            height: 43px !important;
            font-size: 18px !important;
          }

          .why-card-title {
            font-size: 15px !important;
          }

          .why-card-description {
            font-size: 12.5px !important;
            line-height: 1.58 !important;
          }
        }

        @media (max-width: 560px) {
          .why-us-section {
            padding: 60px 16px !important;
          }

          .why-header {
            margin-bottom: 34px !important;
          }

          .why-title {
            font-size: 31px !important;
          }

          .why-intro {
            max-width: 340px;
            font-size: 13.5px !important;
          }

          .why-actions {
            display: grid !important;
            grid-template-columns: 1fr 1fr;
            width: 100%;
            max-width: 380px;
            margin-left: auto;
            margin-right: auto;
            gap: 10px !important;
          }

          .why-primary-button,
          .why-secondary-button {
            width: 100%;
            min-height: 44px;
            padding-left: 12px !important;
            padding-right: 12px !important;
            font-size: 12.5px !important;
            white-space: nowrap;
          }

          .why-grid {
            grid-template-columns: 1fr !important;
            gap: 12px !important;
          }

          .why-card {
            flex-direction: row;
            align-items: flex-start;
            gap: 14px !important;
            padding: 17px !important;
            border-radius: 15px !important;
          }

          .why-icon {
            width: 40px !important;
            height: 40px !important;
            border-radius: 11px !important;
            font-size: 16px !important;
          }

          .why-card-title {
            font-size: 14.5px !important;
            margin-bottom: 6px !important;
          }

          .why-card-description {
            font-size: 12px !important;
            line-height: 1.52 !important;
          }
        }

        @media (max-width: 380px) {
          .why-us-section {
            padding-left: 13px !important;
            padding-right: 13px !important;
          }

          .why-title {
            font-size: 28px !important;
          }

          .why-actions {
            grid-template-columns: 1fr !important;
            max-width: 280px;
          }

          .why-card {
            padding: 15px !important;
            gap: 12px !important;
          }

          .why-icon {
            width: 38px !important;
            height: 38px !important;
          }
        }
      `}</style>
    </section>
  );
}