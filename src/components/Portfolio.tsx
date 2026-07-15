import { useState } from "react";
import { Link } from "react-router-dom";

import havilahImg from "../assets/havilah-food-store.jpg";
import bobbyImg from "../assets/bobby-techhub.jpg";
import hopeImg from "../assets/hope-you-know.jpg";
import zionImg from "../assets/zion.jpg";
import energyImg from "../assets/fresh-energy.jpg";
import defenseImg from "../assets/IT-Defense.jpg";

interface Props {
  darkMode: boolean;
}

interface Project {
  id: number;
  title: string;
  category: string;
  tags: string[];
  img: string;
  color: string;
  desc: string;
}

const categories = [
  "All",
  "Branding",
  "Social Media",
  "Flyer & Poster Design",
  "Print",
  "Logo",
];

const projects: Project[] = [
  {
    id: 1,
    title: "Havilah Food Store",
    category: "Flyer & Poster Design",
    tags: ["Identity", "Packaging"],
    img: havilahImg,
    color: "#8B5CF6",
    desc: "A food delivery brand focused on comfort, accessibility, and affordability.",
  },
  {
    id: 2,
    title: "Bobby Tech Hub",
    category: "Social Media",
    tags: ["Web App", "SaaS"],
    img: bobbyImg,
    color: "#3B82F6",
    desc: "A clean digital campaign designed to improve visibility and engagement.",
  },
  {
    id: 3,
    title: "Harvest Organics Identity",
    category: "Branding",
    tags: ["Branding", "Brand Mark"],
    img: hopeImg,
    color: "#10B981",
    desc: "A minimalist identity capturing natural authenticity for a creative design brand.",
  },
  {
    id: 4,
    title: "World of Light Printing Services",
    category: "Print",
    tags: ["Poster", "Event"],
    img: defenseImg,
    color: "#EC4899",
    desc: "A bold print design system created for promotional and event communication.",
  },
  {
    id: 5,
    title: "Nexus Capital Social Suite",
    category: "Social Media",
    tags: ["Instagram", "LinkedIn"],
    img: energyImg,
    color: "#D4AF37",
    desc: "A reusable social content and visual template system for a growing business.",
  },
  {
    id: 6,
    title: "Elevation Word and Worship Festival",
    category: "Branding",
    tags: ["Identity", "Collateral"],
    img: zionImg,
    color: "#6D28D9",
    desc: "A commanding visual identity created for a faith-based worship gathering.",
  },
];

export default function Portfolio({ darkMode }: Props) {
  const [active, setActive] = useState("All");
  const [hovered, setHovered] = useState<number | null>(null);

  const filtered =
    active === "All"
      ? projects
      : projects.filter((project) => project.category === active);

  const muted = darkMode
    ? "rgba(241,240,255,0.55)"
    : "rgba(13,13,43,0.55)";

  const headingColor = darkMode ? "#F1F0FF" : "#0D0D2B";

  return (
    <section
      id="portfolio"
      className="portfolio-section"
      style={{
        padding: "92px 24px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: "35%",
          left: -180,
          width: 420,
          height: 420,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(109,40,217,0.07) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div
        className="portfolio-container"
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          position: "relative",
        }}
      >
        {/* Header */}
        <div
          className="portfolio-header"
          style={{
            textAlign: "center",
            marginBottom: 44,
          }}
        >
          <div
            className="section-label"
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: 8,
              fontSize: 13,
              color: muted,
            }}
          >
            <span
              style={{
                width: 6,
                height: 6,
                background: "#D4AF37",
                borderRadius: "50%",
              }}
            />

            Our Work
          </div>

          <h2
            className="portfolio-title font-display"
            style={{
              fontSize: "clamp(34px, 4vw, 56px)",
              fontWeight: 800,
              letterSpacing: "-1.5px",
              color: headingColor,
              margin: "18px 0 16px",
            }}
          >
            Featured{" "}
            <span
              style={{
                background: "linear-gradient(90deg, #6D28D9, #3B82F6)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              Portfolio
            </span>
          </h2>

          <p
            className="portfolio-description"
            style={{
              maxWidth: 490,
              margin: "0 auto",
              fontSize: 16,
              lineHeight: 1.7,
              color: muted,
            }}
          >
            A selection of projects where creative vision met strategic
            thinking.
          </p>
        </div>

        {/* Filters */}
        <div
          className="portfolio-filters"
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 9,
            flexWrap: "wrap",
            marginBottom: 40,
          }}
        >
          {categories.map((category) => {
            const isActive = active === category;

            return (
              <button
                key={category}
                type="button"
                onClick={() => setActive(category)}
                className={isActive ? "filter-button active" : "filter-button"}
                style={{
                  padding: "9px 17px",
                  borderRadius: 999,
                  border: isActive
                    ? "1px solid #8B5CF6"
                    : darkMode
                      ? "1px solid rgba(255,255,255,0.1)"
                      : "1px solid rgba(109,40,217,0.15)",
                  background: isActive
                    ? "#8B5CF6"
                    : darkMode
                      ? "rgba(255,255,255,0.05)"
                      : "#ffffff",
                  color: isActive ? "#ffffff" : muted,
                  cursor: "pointer",
                  fontFamily: "var(--font-body)",
                  fontSize: 12.5,
                  fontWeight: isActive ? 700 : 500,
                  transition: "all 0.2s ease",
                  whiteSpace: "nowrap",
                }}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Project grid */}
        <div
          className="portfolio-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
            gap: 20,
          }}
        >
          {filtered.map((project) => (
            <article
              key={project.id}
              className="project-card"
              onMouseEnter={() => setHovered(project.id)}
              onMouseLeave={() => setHovered(null)}
              style={{
                overflow: "hidden",
                borderRadius: 18,
                background: darkMode
                  ? "rgba(13,13,43,0.95)"
                  : "#ffffff",
                border: darkMode
                  ? "1px solid rgba(255,255,255,0.08)"
                  : "1px solid rgba(109,40,217,0.1)",
                transition:
                  "transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease",
                minWidth: 0,
              }}
            >
              <div
                className="project-image-wrapper"
                style={{
                  position: "relative",
                  overflow: "hidden",
                  aspectRatio: "4 / 3",
                  background: darkMode
                    ? "rgba(255,255,255,0.03)"
                    : "rgba(109,40,217,0.04)",
                }}
              >
                <img
                  src={project.img}
                  alt={project.title}
                  loading="lazy"
                  style={{
                    width: "100%",
                    height: "100%",
                    display: "block",
                    objectFit: "cover",
                    transition: "transform 0.45s ease",
                  }}
                />

                <div
                  className="project-overlay"
                  style={{
                    position: "absolute",
                    inset: 0,
                    display: "flex",
                    alignItems: "flex-end",
                    padding: 18,
                    background: `linear-gradient(to top, ${project.color}DD, transparent 72%)`,
                    opacity: hovered === project.id ? 1 : 0,
                    transition: "opacity 0.3s ease",
                  }}
                >
                  <span
                    style={{
                      background: "rgba(255,255,255,0.18)",
                      color: "#ffffff",
                      padding: "8px 13px",
                      borderRadius: 8,
                      fontSize: 12,
                      fontWeight: 600,
                      backdropFilter: "blur(8px)",
                      WebkitBackdropFilter: "blur(8px)",
                    }}
                  >
                    View Case Study →
                  </span>
                </div>
              </div>

              <div
                className="project-info"
                style={{
                  padding: "18px 18px 20px",
                }}
              >
                <div
                  className="project-tags"
                  style={{
                    display: "flex",
                    gap: 6,
                    flexWrap: "wrap",
                    marginBottom: 11,
                  }}
                >
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      style={{
                        fontSize: 10.5,
                        padding: "4px 9px",
                        borderRadius: 999,
                        background: "rgba(139,92,246,0.12)",
                        color: "#8B5CF6",
                        fontWeight: 600,
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h3
                  className="font-display project-title"
                  style={{
                    fontSize: 16,
                    color: headingColor,
                    margin: "0 0 7px",
                    lineHeight: 1.35,
                  }}
                >
                  {project.title}
                </h3>

                <p
                  className="project-description"
                  style={{
                    fontSize: 12.5,
                    lineHeight: 1.55,
                    color: muted,
                    margin: 0,
                  }}
                >
                  {project.desc}
                </p>
              </div>
            </article>
          ))}
        </div>

        <p
          className="portfolio-swipe-hint"
          style={{
            display: "none",
            margin: "14px 0 0",
            textAlign: "center",
            color: muted,
            fontSize: 11,
          }}
        >
          Swipe to explore more projects →
        </p>

        <div
          className="portfolio-cta"
          style={{
            textAlign: "center",
            marginTop: 44,
          }}
        >
          <Link to="/projects" className="btn-secondary">
            View All Projects →
          </Link>
        </div>
      </div>

      <style>{`
        .portfolio-grid {
          scrollbar-width: none;
        }

        .portfolio-grid::-webkit-scrollbar {
          display: none;
        }

        .project-card:hover {
          transform: translateY(-5px);
          box-shadow: ${
            darkMode
              ? "0 18px 40px rgba(0,0,0,0.28)"
              : "0 18px 40px rgba(13,13,43,0.11)"
          };
        }

        .project-card:hover img {
          transform: scale(1.045);
        }

        .filter-button:hover {
          border-color: rgba(139,92,246,0.45) !important;
          color: ${darkMode ? "#F1F0FF" : "#6D28D9"} !important;
        }

        .filter-button.active:hover {
          color: #ffffff !important;
        }

        @media (max-width: 1020px) {
          .portfolio-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
          }
        }

        @media (max-width: 700px) {
          .portfolio-section {
            padding: 68px 0 62px !important;
          }

          .portfolio-header {
            padding: 0 20px;
            margin-bottom: 30px !important;
          }

          .portfolio-title {
            font-size: clamp(29px, 9vw, 38px) !important;
            letter-spacing: -1px !important;
            margin-top: 14px !important;
            margin-bottom: 12px !important;
          }

          .portfolio-description {
            max-width: 330px !important;
            font-size: 14px !important;
            line-height: 1.6 !important;
          }

          .portfolio-filters {
            justify-content: flex-start !important;
            flex-wrap: nowrap !important;
            overflow-x: auto;
            gap: 8px !important;
            padding: 0 18px 8px;
            margin-bottom: 26px !important;
            scrollbar-width: none;
            overscroll-behavior-inline: contain;
            -webkit-overflow-scrolling: touch;
          }

          .portfolio-filters::-webkit-scrollbar {
            display: none;
          }

          .filter-button {
            flex-shrink: 0;
            padding: 8px 13px !important;
            font-size: 11.5px !important;
          }

          .portfolio-grid {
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

          .project-card {
            min-width: min(84vw, 315px) !important;
            width: min(84vw, 315px) !important;
            flex-shrink: 0;
            scroll-snap-align: start;
            border-radius: 16px !important;
          }

          .project-image-wrapper {
            aspect-ratio: 4 / 3 !important;
          }

          .project-info {
            padding: 16px !important;
          }

          .project-title {
            font-size: 15px !important;
          }

          .project-description {
            font-size: 12px !important;
            line-height: 1.5 !important;
          }

          .project-overlay {
            display: none !important;
          }

          .portfolio-swipe-hint {
            display: block !important;
          }

          .portfolio-cta {
            margin-top: 28px !important;
            padding: 0 18px;
          }
        }

        @media (max-width: 420px) {
          .portfolio-section {
            padding-top: 58px !important;
            padding-bottom: 54px !important;
          }

          .portfolio-header {
            padding: 0 16px;
            margin-bottom: 26px !important;
          }

          .portfolio-title {
            font-size: 30px !important;
          }

          .portfolio-description {
            max-width: 300px !important;
            font-size: 13.5px !important;
          }

          .portfolio-filters {
            padding-left: 14px;
            padding-right: 14px;
          }

          .portfolio-grid {
            gap: 12px !important;
            padding-left: 14px !important;
            padding-right: 14px !important;
            scroll-padding-left: 14px;
          }

          .project-card {
            min-width: calc(100vw - 48px) !important;
            width: calc(100vw - 48px) !important;
          }
        }

        @media (max-width: 340px) {
          .project-card {
            min-width: calc(100vw - 34px) !important;
            width: calc(100vw - 34px) !important;
          }

          .portfolio-title {
            font-size: 27px !important;
          }
        }
      `}</style>
    </section>
  );
}