interface Props {
  darkMode: boolean;
}

import juliaImg from "../assets/julia.jpg";

const testimonials = [
  {
    name: "Juliana Awolade",
    role: "CEO, Julia Pastries and More",
    img: juliaImg,
    rating: 5,
    review:
      "MARVEL-Tech completely transformed how our brand is perceived. The logo and identity they created is timeless — clients constantly compliment our visual presence. Working with them felt effortless.",
    accent: "#8B5CF6",
  },
  {
    name: "David Mensah",
    role: "Founder, TechFlow Solutions",
    img: "https://images.unsplash.com/photo-1463453091185-61582044d556?w=120&h=120&fit=crop&auto=format",
    rating: 5,
    review:
      "The UI/UX redesign delivered by MARVEL-Tech increased our user retention by 40%. Their process is thorough, communication is excellent, and the final product exceeded every expectation.",
    accent: "#3B82F6",
  },
  {
    name: "Fatima Al-Hassan",
    role: "Marketing Director, Radiance Co.",
    img: "https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=120&h=120&fit=crop&auto=format",
    rating: 5,
    review:
      "Our social media engagement tripled after we started using MARVEL-Tech's designs. Every post looks polished, strategic, and unmistakably on-brand.",
    accent: "#D4AF37",
  },
  {
    name: "Chidi Eze",
    role: "Student & Freelance Designer",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&h=120&fit=crop&auto=format",
    rating: 5,
    review:
      "The 7-day training was one of the best investments I have made. Within two months of completing the program, I landed my first paid client.",
    accent: "#10B981",
  },
  {
    name: "Ngozi Adeyemi",
    role: "Event Producer, Elevation Group",
    img: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=120&h=120&fit=crop&auto=format",
    rating: 5,
    review:
      "Fast, professional, and creative. MARVEL-Tech delivered our festival branding in 72 hours when we were in a bind. Every element was perfect.",
    accent: "#EC4899",
  },
  {
    name: "Kwame Asante",
    role: "Real Estate Developer, Arcadia Properties",
    img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&h=120&fit=crop&auto=format",
    rating: 5,
    review:
      "The brand identity MARVEL-Tech built for Arcadia gives us the premium positioning we needed. The attention to detail is remarkable.",
    accent: "#F59E0B",
  },
];

export default function Testimonials({ darkMode }: Props) {
  const muted = darkMode
    ? "rgba(241,240,255,0.55)"
    : "rgba(13,13,43,0.55)";

  const headingColor = darkMode ? "#F1F0FF" : "#0D0D2B";

  const reviewColor = darkMode
    ? "rgba(241,240,255,0.78)"
    : "rgba(13,13,43,0.75)";

  return (
    <section
      id="testimonials"
      className="testimonials-section"
      style={{
        padding: "90px 24px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background decoration */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          right: -200,
          width: 500,
          height: 500,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(109,40,217,0.08) 0%, transparent 70%)",
          transform: "translateY(-50%)",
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
          className="testimonials-header"
          style={{
            textAlign: "center",
            marginBottom: 54,
          }}
        >
          <div
            className="section-label"
            style={{
              justifyContent: "center",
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

            Client Stories
          </div>

          <h2
            className="font-display testimonials-heading"
            style={{
              fontSize: "clamp(32px, 4vw, 54px)",
              fontWeight: 800,
              letterSpacing: "-1.5px",
              marginBottom: 16,
              color: headingColor,
            }}
          >
            What Clients <span className="gradient-text">Say</span>
          </h2>

          <p
            className="testimonials-description"
            style={{
              fontSize: 16,
              color: muted,
              maxWidth: 470,
              margin: "0 auto",
              lineHeight: 1.7,
            }}
          >
            Hear from businesses and students who have worked with
            MARVEL-Tech.
          </p>
        </div>

        {/* Testimonials */}
        <div
          className="testimonials-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
            gap: 18,
          }}
        >
          {testimonials.map((testimonial) => (
            <article
              key={testimonial.name}
              className="glass card-hover testimonial-card"
              style={{
                padding: "24px",
                borderRadius: 18,
                border: darkMode
                  ? "1px solid rgba(255,255,255,0.07)"
                  : "1px solid rgba(109,40,217,0.09)",
                position: "relative",
                overflow: "hidden",
                minWidth: 0,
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
                  background: `linear-gradient(90deg, transparent, ${testimonial.accent}, transparent)`,
                  opacity: 0.7,
                }}
              />

              {/* Quote decoration */}
              <div
                className="testimonial-quote"
                style={{
                  position: "absolute",
                  top: 15,
                  right: 20,
                  fontSize: 52,
                  lineHeight: 1,
                  color: testimonial.accent,
                  opacity: 0.1,
                  fontFamily: "Georgia, serif",
                  fontWeight: 900,
                  pointerEvents: "none",
                }}
              >
                “
              </div>

              {/* Stars */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 3,
                  marginBottom: 14,
                }}
              >
                {Array.from({ length: testimonial.rating }).map(
                  (_, index) => (
                    <span
                      key={index}
                      style={{
                        color: "#D4AF37",
                        fontSize: 13,
                        lineHeight: 1,
                      }}
                    >
                      ★
                    </span>
                  ),
                )}
              </div>

              {/* Review */}
              <p
                className="testimonial-review"
                style={{
                  fontSize: 14,
                  color: reviewColor,
                  lineHeight: 1.65,
                  margin: "0 0 20px",
                  fontStyle: "italic",
                }}
              >
                “{testimonial.review}”
              </p>

              {/* Author */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                }}
              >
                <img
                  className="testimonial-image"
                  src={testimonial.img}
                  alt={testimonial.name}
                  loading="lazy"
                  style={{
                    width: 42,
                    height: 42,
                    borderRadius: "50%",
                    objectFit: "cover",
                    border: `2px solid ${testimonial.accent}40`,
                    flexShrink: 0,
                  }}
                />

                <div
                  style={{
                    minWidth: 0,
                  }}
                >
                  <div
                    className="font-display testimonial-name"
                    style={{
                      fontSize: 14,
                      fontWeight: 700,
                      color: headingColor,
                      marginBottom: 3,
                    }}
                  >
                    {testimonial.name}
                  </div>

                  <div
                    className="testimonial-role"
                    style={{
                      fontSize: 11.5,
                      color: testimonial.accent,
                      fontWeight: 600,
                      lineHeight: 1.4,
                    }}
                  >
                    {testimonial.role}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Mobile scroll instruction */}
        <p
          className="testimonial-scroll-hint"
          style={{
            display: "none",
            margin: "16px 0 0",
            textAlign: "center",
            color: muted,
            fontSize: 11,
          }}
        >
          Swipe to see more testimonials →
        </p>
      </div>

      <style>{`
        .testimonials-grid {
          scrollbar-width: none;
        }

        .testimonials-grid::-webkit-scrollbar {
          display: none;
        }

        @media (max-width: 1050px) {
          .testimonials-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
          }
        }

        @media (max-width: 700px) {
          .testimonials-section {
            padding: 70px 0 64px !important;
          }

          .testimonials-header {
            margin-bottom: 34px !important;
            padding: 0 20px;
          }

          .testimonials-heading {
            font-size: clamp(29px, 9vw, 38px) !important;
            letter-spacing: -1px !important;
            margin-bottom: 12px !important;
          }

          .testimonials-description {
            max-width: 340px !important;
            font-size: 14px !important;
            line-height: 1.6 !important;
          }

          .testimonials-grid {
            display: flex !important;
            grid-template-columns: none !important;
            gap: 14px !important;
            overflow-x: auto;
            scroll-snap-type: x mandatory;
            scroll-padding-left: 18px;
            padding: 2px 18px 10px;
            overscroll-behavior-inline: contain;
            -webkit-overflow-scrolling: touch;
          }

          .testimonial-card {
            min-width: min(84vw, 320px) !important;
            width: min(84vw, 320px) !important;
            padding: 20px !important;
            border-radius: 16px !important;
            scroll-snap-align: start;
            flex-shrink: 0;
          }

          .testimonial-review {
            font-size: 13.5px !important;
            line-height: 1.6 !important;
            margin-bottom: 18px !important;
          }

          .testimonial-quote {
            top: 12px !important;
            right: 16px !important;
            font-size: 44px !important;
          }

          .testimonial-image {
            width: 40px !important;
            height: 40px !important;
          }

          .testimonial-name {
            font-size: 13.5px !important;
          }

          .testimonial-role {
            font-size: 11px !important;
          }

          .testimonial-scroll-hint {
            display: block !important;
          }
        }

        @media (max-width: 420px) {
          .testimonials-section {
            padding-top: 58px !important;
            padding-bottom: 54px !important;
          }

          .testimonials-header {
            padding: 0 16px;
            margin-bottom: 28px !important;
          }

          .testimonials-heading {
            font-size: 30px !important;
          }

          .testimonials-description {
            max-width: 300px !important;
            font-size: 13.5px !important;
          }

          .testimonials-grid {
            gap: 12px !important;
            padding-left: 14px !important;
            padding-right: 14px !important;
            scroll-padding-left: 14px;
          }

          .testimonial-card {
            min-width: calc(100vw - 48px) !important;
            width: calc(100vw - 48px) !important;
            padding: 18px !important;
          }

          .testimonial-review {
            font-size: 13px !important;
            line-height: 1.55 !important;
          }
        }

        @media (max-width: 340px) {
          .testimonial-card {
            min-width: calc(100vw - 36px) !important;
            width: calc(100vw - 36px) !important;
          }
        }
      `}</style>
    </section>
  );
}