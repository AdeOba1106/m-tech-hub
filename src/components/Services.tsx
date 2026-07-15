interface Props {
  darkMode: boolean;
}

interface Service {
  icon: string;
  title: string;
  desc: string;
  color: string;
  glow: string;
}

const services: Service[] = [
  {
    icon: "◈",
    title: "Brand Identity Design",
    desc: "Complete visual identity systems including logos, typography, color palettes, and brand guidelines.",
    color: "#6D28D9",
    glow: "rgba(109,40,217,0.2)",
  },
  {
    icon: "⬡",
    title: "Social Media Designs",
    desc: "Engaging creative content and reusable templates for Instagram, Facebook, LinkedIn, and more.",
    color: "#3B82F6",
    glow: "rgba(59,130,246,0.2)",
  },
  {
    icon: "▣",
    title: "Flyer & Poster Design",
    desc: "Eye-catching print and digital designs that communicate your message and encourage action.",
    color: "#8B5CF6",
    glow: "rgba(139,92,246,0.2)",
  },
  {
    icon: "◎",
    title: "Logo Design",
    desc: "Distinctive and memorable logo designs created to represent your brand across every medium.",
    color: "#D4AF37",
    glow: "rgba(212,175,55,0.2)",
  },
  {
    icon: "◫",
    title: "Printing Solutions",
    desc: "Professional printing for business cards, banners, merchandise, packaging, and promotional materials.",
    color: "#10B981",
    glow: "rgba(16,185,129,0.2)",
  },
  {
    icon: "◇",
    title: "Graphic Design Training",
    desc: "Practical training for aspiring designers covering industry tools, techniques, and real-world workflows.",
    color: "#F59E0B",
    glow: "rgba(245,158,11,0.2)",
  },
  {
    icon: "◈",
    title: "Creative Consultation",
    desc: "Strategic creative direction that connects your visual identity with your wider business goals.",
    color: "#6366F1",
    glow: "rgba(99,102,241,0.2)",
  },
];

export default function Services({ darkMode }: Props) {
  const mutedColor = darkMode
    ? "rgba(241,240,255,0.56)"
    : "rgba(13,13,43,0.58)";

  const headingColor = darkMode ? "#F1F0FF" : "#0D0D2B";

  return (
    <section
      id="services"
      className="services-section"
      style={{
        position: "relative",
        overflow: "hidden",
        padding: "92px 24px",
      }}
    >
      {/* Background glow */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          width: 760,
          height: 760,
          borderRadius: "50%",
          transform: "translate(-50%, -50%)",
          background:
            "radial-gradient(circle, rgba(109,40,217,0.055) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          width: "100%",
          maxWidth: 1280,
          margin: "0 auto",
          position: "relative",
        }}
      >
        {/* Header */}
        <div
          className="services-header"
          style={{
            textAlign: "center",
            marginBottom: 54,
          }}
        >
          <div
            className="section-label"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
              color: mutedColor,
              fontSize: 13,
            }}
          >
            <span
              style={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                background: "#D4AF37",
                flexShrink: 0,
              }}
            />

            What We Do
          </div>

          <h2
            className="font-display services-title"
            style={{
              margin: "18px 0 16px",
              fontSize: "clamp(34px, 4vw, 56px)",
              fontWeight: 800,
              lineHeight: 1.1,
              letterSpacing: "-1.5px",
              color: headingColor,
            }}
          >
            Premium Creative{" "}
            <span className="gradient-text">Services</span>
          </h2>

          <p
            className="services-description"
            style={{
              maxWidth: 520,
              margin: "0 auto",
              fontSize: 16,
              lineHeight: 1.7,
              color: mutedColor,
            }}
          >
            From concept to completion, every service is delivered with
            precision, passion, and creative excellence.
          </p>
        </div>

        {/* Services grid */}
        <div
          className="services-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
            gap: 18,
          }}
        >
          {services.map((service) => (
            <article
              key={service.title}
              className="glass card-hover service-card"
              style={{
                position: "relative",
                minWidth: 0,
                overflow: "hidden",
                padding: "25px",
                borderRadius: 18,
                border: darkMode
                  ? "1px solid rgba(255,255,255,0.07)"
                  : "1px solid rgba(109,40,217,0.09)",
                cursor: "default",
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
                  opacity: 0.65,
                  background: `linear-gradient(
                    90deg,
                    transparent,
                    ${service.color},
                    transparent
                  )`,
                }}
              />

              {/* Decorative glow */}
              <div
                style={{
                  position: "absolute",
                  top: -55,
                  right: -50,
                  width: 130,
                  height: 130,
                  borderRadius: "50%",
                  background: service.glow,
                  filter: "blur(12px)",
                  opacity: 0.6,
                  pointerEvents: "none",
                }}
              />

              <div
                className="service-card-content"
                style={{
                  position: "relative",
                  zIndex: 1,
                }}
              >
                {/* Icon */}
                <div
                  className="service-icon"
                  style={{
                    width: 50,
                    height: 50,
                    marginBottom: 18,
                    borderRadius: 14,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: service.glow,
                    border: `1px solid ${service.color}30`,
                    color: service.color,
                    fontSize: 21,
                    boxShadow: `0 6px 20px ${service.glow}`,
                  }}
                >
                  {service.icon}
                </div>

                <h3
                  className="font-display service-title"
                  style={{
                    margin: "0 0 9px",
                    color: headingColor,
                    fontSize: 17,
                    fontWeight: 700,
                    lineHeight: 1.35,
                    letterSpacing: "-0.3px",
                  }}
                >
                  {service.title}
                </h3>

                <p
                  className="service-description"
                  style={{
                    margin: 0,
                    color: mutedColor,
                    fontSize: 13.5,
                    fontWeight: 400,
                    lineHeight: 1.65,
                  }}
                >
                  {service.desc}
                </p>

                <button
                  type="button"
                  className="service-link"
                  style={{
                    marginTop: 18,
                    padding: 0,
                    border: "none",
                    background: "transparent",
                    color: service.color,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 7,
                    fontFamily: "var(--font-body)",
                    fontSize: 12.5,
                    fontWeight: 700,
                    cursor: "pointer",
                  }}
                >
                  Learn more

                  <span
                    className="service-arrow"
                    style={{
                      display: "inline-block",
                      transition: "transform 0.2s ease",
                    }}
                  >
                    →
                  </span>
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Mobile swipe hint */}
        <p
          className="services-swipe-hint"
          style={{
            display: "none",
            margin: "14px 0 0",
            textAlign: "center",
            color: mutedColor,
            fontSize: 11,
          }}
        >
          Swipe to explore our services →
        </p>
      </div>

      <style>{`
        .services-grid {
          scrollbar-width: none;
        }

        .services-grid::-webkit-scrollbar {
          display: none;
        }

        .service-card {
          transition:
            transform 0.3s ease,
            border-color 0.3s ease,
            box-shadow 0.3s ease;
        }

        .service-card:hover {
          transform: translateY(-5px);
          border-color: rgba(139, 92, 246, 0.25) !important;
          box-shadow: ${
            darkMode
              ? "0 18px 45px rgba(0,0,0,0.24)"
              : "0 18px 45px rgba(13,13,43,0.1)"
          };
        }

        .service-link:hover .service-arrow {
          transform: translateX(4px);
        }

        @media (max-width: 1050px) {
          .services-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
          }
        }

        @media (max-width: 700px) {
          .services-section {
            padding: 68px 0 62px !important;
          }

          .services-header {
            padding: 0 20px;
            margin-bottom: 32px !important;
          }

          .services-title {
            margin-top: 14px !important;
            margin-bottom: 12px !important;
            font-size: clamp(29px, 9vw, 38px) !important;
            letter-spacing: -1px !important;
          }

          .services-description {
            max-width: 340px !important;
            font-size: 14px !important;
            line-height: 1.6 !important;
          }

          .services-grid {
            display: flex !important;
            grid-template-columns: none !important;
            gap: 14px !important;
            overflow-x: auto;
            padding: 2px 18px 10px;
            scroll-padding-left: 18px;
            scroll-snap-type: x mandatory;
            overscroll-behavior-inline: contain;
            -webkit-overflow-scrolling: touch;
          }

          .service-card {
            width: min(82vw, 300px) !important;
            min-width: min(82vw, 300px) !important;
            min-height: 270px;
            padding: 20px !important;
            border-radius: 16px !important;
            flex-shrink: 0;
            scroll-snap-align: start;
          }

          .service-icon {
            width: 44px !important;
            height: 44px !important;
            margin-bottom: 15px !important;
            border-radius: 12px !important;
            font-size: 18px !important;
          }

          .service-title {
            font-size: 15.5px !important;
            margin-bottom: 8px !important;
          }

          .service-description {
            font-size: 12.5px !important;
            line-height: 1.58 !important;
          }

          .service-link {
            margin-top: 16px !important;
            font-size: 12px !important;
          }

          .services-swipe-hint {
            display: block !important;
          }
        }

        @media (max-width: 420px) {
          .services-section {
            padding-top: 58px !important;
            padding-bottom: 54px !important;
          }

          .services-header {
            padding: 0 16px;
            margin-bottom: 27px !important;
          }

          .services-title {
            font-size: 30px !important;
          }

          .services-description {
            max-width: 300px !important;
            font-size: 13.5px !important;
          }

          .services-grid {
            gap: 12px !important;
            padding-left: 14px !important;
            padding-right: 14px !important;
            scroll-padding-left: 14px;
          }

          .service-card {
            width: calc(100vw - 52px) !important;
            min-width: calc(100vw - 52px) !important;
            min-height: 252px;
            padding: 18px !important;
          }

          .service-icon {
            width: 42px !important;
            height: 42px !important;
          }

          .service-title {
            font-size: 15px !important;
          }

          .service-description {
            font-size: 12px !important;
          }
        }

        @media (max-width: 340px) {
          .service-card {
            width: calc(100vw - 36px) !important;
            min-width: calc(100vw - 36px) !important;
          }

          .services-title {
            font-size: 27px !important;
          }
        }
      `}</style>
    </section>
  );
}