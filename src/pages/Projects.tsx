import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  FolderOpen,
  Search,
  Sparkles,
} from "lucide-react";

import {
  projectCategories,
  projects,
} from "../data/projectsData";

interface Props {
  darkMode: boolean;
}

export default function Projects({ darkMode }: Props) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");

  const headingColor = darkMode ? "#F1F0FF" : "#0D0D2B";
  const muted = darkMode
    ? "rgba(241,240,255,0.58)"
    : "rgba(13,13,43,0.58)";

  const cardBackground = darkMode
    ? "rgba(255,255,255,0.035)"
    : "rgba(255,255,255,0.82)";

  const border = darkMode
    ? "rgba(255,255,255,0.08)"
    : "rgba(109,40,217,0.11)";

  const filteredProjects = useMemo(() => {
    const cleanSearch = search.trim().toLowerCase();

    return projects.filter((project) => {
      const categoryMatch =
        activeCategory === "All" ||
        project.category === activeCategory;

      const searchMatch =
        !cleanSearch ||
        project.title.toLowerCase().includes(cleanSearch) ||
        project.category.toLowerCase().includes(cleanSearch) ||
        project.tags.some((tag) =>
          tag.toLowerCase().includes(cleanSearch),
        );

      return categoryMatch && searchMatch;
    });
  }, [activeCategory, search]);

  return (
    <main
      className="projects-page"
      style={{
        minHeight: "100vh",
        paddingTop: 72,
        color: headingColor,
        overflow: "hidden",
      }}
    >
      <section
        className="projects-hero"
        style={{
          position: "relative",
          padding: "100px 24px 72px",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            width: 650,
            height: 650,
            top: -300,
            left: -220,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(109,40,217,0.17), transparent 68%)",
            pointerEvents: "none",
          }}
        />

        <div
          style={{
            position: "absolute",
            width: 500,
            height: 500,
            right: -180,
            bottom: -260,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(59,130,246,0.12), transparent 68%)",
            pointerEvents: "none",
          }}
        />

        <div
          style={{
            maxWidth: 1100,
            margin: "0 auto",
            position: "relative",
            textAlign: "center",
          }}
        >
          <Link
            to="/"
            className="projects-back-link"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              marginBottom: 28,
              color: darkMode ? "#C4B5FD" : "#6D28D9",
              textDecoration: "none",
              fontSize: 13,
              fontWeight: 700,
            }}
          >
            <ArrowLeft size={16} />
            Back to home
          </Link>

          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "7px 14px",
              marginBottom: 20,
              borderRadius: 999,
              background: "rgba(212,175,55,0.1)",
              border: "1px solid rgba(212,175,55,0.22)",
              color: "#D4AF37",
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            <Sparkles size={14} />
            Selected creative work
          </div>

          <h1
            className="font-display projects-heading"
            style={{
              margin: "0 0 20px",
              color: headingColor,
              fontSize: "clamp(42px, 6vw, 76px)",
              lineHeight: 1.02,
              fontWeight: 800,
              letterSpacing: "-2.3px",
            }}
          >
            Ideas turned into{" "}
            <span className="gradient-text">visual impact.</span>
          </h1>

          <p
            className="projects-hero-description"
            style={{
              maxWidth: 650,
              margin: "0 auto",
              color: muted,
              fontSize: 17,
              lineHeight: 1.75,
            }}
          >
            Explore branding, social media, print, logo, and campaign
            projects created to help businesses communicate clearly and
            confidently.
          </p>
        </div>
      </section>

      <section
        className="projects-content"
        style={{
          padding: "30px 24px 110px",
        }}
      >
        <div
          style={{
            maxWidth: 1280,
            margin: "0 auto",
          }}
        >
          <div
            className="projects-toolbar"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 20,
              marginBottom: 38,
            }}
          >
            <div className="projects-filter-scroll">
              <div
                className="projects-filters"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 9,
                }}
              >
                {projectCategories.map((category) => {
                  const selected = category === activeCategory;

                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setActiveCategory(category)}
                      style={{
                        flexShrink: 0,
                        padding: "9px 16px",
                        borderRadius: 999,
                        border: selected
                          ? "1px solid #8B5CF6"
                          : `1px solid ${border}`,
                        background: selected
                          ? "linear-gradient(135deg, #6D28D9, #8B5CF6)"
                          : cardBackground,
                        color: selected ? "#ffffff" : muted,
                        fontSize: 12.5,
                        fontWeight: selected ? 700 : 600,
                        fontFamily: "var(--font-body)",
                        cursor: "pointer",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>

            <label
              className="projects-search"
              style={{
                width: 290,
                minWidth: 0,
                position: "relative",
                display: "block",
              }}
            >
              <Search
                size={17}
                style={{
                  position: "absolute",
                  left: 14,
                  top: "50%",
                  transform: "translateY(-50%)",
                  color: muted,
                }}
              />

              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search projects"
                style={{
                  width: "100%",
                  minWidth: 0,
                  padding: "12px 15px 12px 42px",
                  borderRadius: 12,
                  border: `1px solid ${border}`,
                  background: cardBackground,
                  color: headingColor,
                  fontSize: 13.5,
                  fontFamily: "var(--font-body)",
                  outline: "none",
                }}
              />
            </label>
          </div>

          <div
            style={{
              marginBottom: 20,
              color: muted,
              fontSize: 13,
              fontWeight: 600,
            }}
          >
            {filteredProjects.length}{" "}
            {filteredProjects.length === 1 ? "project" : "projects"}
          </div>

          {filteredProjects.length > 0 ? (
            <div
              className="all-projects-grid"
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(3, minmax(0, 1fr))",
                gap: 22,
              }}
            >
              {filteredProjects.map((project) => (
                <Link
                  key={project.id}
                  to={`/projects/${project.slug}`}
                  className="all-project-card"
                  style={{
                    display: "block",
                    minWidth: 0,
                    overflow: "hidden",
                    borderRadius: 20,
                    background: cardBackground,
                    border: `1px solid ${border}`,
                    color: "inherit",
                    textDecoration: "none",
                    transition:
                      "transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease",
                  }}
                >
                  <div
                    className="all-project-image"
                    style={{
                      position: "relative",
                      aspectRatio: "4 / 3",
                      overflow: "hidden",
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
                      className="all-project-overlay"
                      style={{
                        position: "absolute",
                        inset: 0,
                        display: "flex",
                        alignItems: "flex-end",
                        justifyContent: "space-between",
                        gap: 12,
                        padding: 18,
                        background: `linear-gradient(to top, ${project.color}E8, transparent 72%)`,
                        opacity: 0,
                        transition: "opacity 0.3s ease",
                      }}
                    >
                      <span
                        style={{
                          color: "#ffffff",
                          fontSize: 12,
                          fontWeight: 700,
                        }}
                      >
                        View project
                      </span>

                      <span
                        style={{
                          width: 34,
                          height: 34,
                          borderRadius: 10,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#ffffff",
                          background: "rgba(255,255,255,0.18)",
                          backdropFilter: "blur(8px)",
                        }}
                      >
                        <ArrowRight size={17} />
                      </span>
                    </div>
                  </div>

                  <div style={{ padding: "20px" }}>
                    <div
                      style={{
                        display: "flex",
                        gap: 6,
                        flexWrap: "wrap",
                        marginBottom: 12,
                      }}
                    >
                      {project.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          style={{
                            padding: "4px 9px",
                            borderRadius: 999,
                            background: `${project.color}15`,
                            color: project.color,
                            fontSize: 10.5,
                            fontWeight: 700,
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <h2
                      className="font-display"
                      style={{
                        margin: "0 0 8px",
                        color: headingColor,
                        fontSize: 18,
                        lineHeight: 1.3,
                      }}
                    >
                      {project.title}
                    </h2>

                    <p
                      style={{
                        margin: "0 0 17px",
                        color: muted,
                        fontSize: 13,
                        lineHeight: 1.6,
                      }}
                    >
                      {project.shortDescription}
                    </p>

                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 12,
                      }}
                    >
                      <span
                        style={{
                          color: project.color,
                          fontSize: 12,
                          fontWeight: 700,
                        }}
                      >
                        {project.category}
                      </span>

                      <ArrowRight
                        className="project-card-arrow"
                        size={17}
                        style={{
                          color: project.color,
                          transition: "transform 0.2s ease",
                        }}
                      />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div
              style={{
                padding: "70px 24px",
                textAlign: "center",
                borderRadius: 20,
                border: `1px solid ${border}`,
                background: cardBackground,
              }}
            >
              <FolderOpen
                size={42}
                style={{ color: "#8B5CF6", marginBottom: 16 }}
              />

              <h2
                className="font-display"
                style={{
                  margin: "0 0 8px",
                  color: headingColor,
                  fontSize: 22,
                }}
              >
                No projects found
              </h2>

              <p
                style={{
                  margin: 0,
                  color: muted,
                  fontSize: 14,
                }}
              >
                Try another search or category.
              </p>
            </div>
          )}

          <div
            className="projects-cta"
            style={{
              marginTop: 80,
              padding: "50px",
              borderRadius: 26,
              textAlign: "center",
              border: `1px solid ${border}`,
              background:
                "linear-gradient(145deg, rgba(109,40,217,0.14), rgba(59,130,246,0.09))",
            }}
          >
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                width: 52,
                height: 52,
                marginBottom: 18,
                borderRadius: 15,
                background: "rgba(139,92,246,0.15)",
                color: "#8B5CF6",
              }}
            >
              <Sparkles size={24} />
            </div>

            <h2
              className="font-display projects-cta-title"
              style={{
                margin: "0 0 12px",
                color: headingColor,
                fontSize: "clamp(28px, 4vw, 44px)",
                letterSpacing: "-1px",
              }}
            >
              Ready to build something memorable?
            </h2>

            <p
              style={{
                maxWidth: 520,
                margin: "0 auto 24px",
                color: muted,
                fontSize: 15,
                lineHeight: 1.7,
              }}
            >
              Let us create a visual identity or campaign that gives your
              business the attention it deserves.
            </p>

            <Link
              to="/contact"
              className="btn-primary"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                textDecoration: "none",
              }}
            >
              Start a Project
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      <style>{`
        .projects-page,
        .projects-page * {
          box-sizing: border-box;
        }

        .all-project-card:hover {
          transform: translateY(-6px);
          border-color: rgba(139, 92, 246, 0.28) !important;
          box-shadow: ${
            darkMode
              ? "0 22px 55px rgba(0,0,0,0.3)"
              : "0 22px 55px rgba(13,13,43,0.12)"
          };
        }

        .all-project-card:hover img {
          transform: scale(1.055);
        }

        .all-project-card:hover .all-project-overlay {
          opacity: 1 !important;
        }

        .all-project-card:hover .project-card-arrow {
          transform: translateX(4px);
        }

        .projects-back-link:hover {
          color: #8B5CF6 !important;
        }

        @media (max-width: 1050px) {
          .all-projects-grid {
            grid-template-columns:
              repeat(2, minmax(0, 1fr)) !important;
          }

          .projects-toolbar {
            align-items: flex-start !important;
            flex-direction: column;
          }

          .projects-filter-scroll {
            width: 100%;
            overflow-x: auto;
            scrollbar-width: none;
          }

          .projects-filter-scroll::-webkit-scrollbar {
            display: none;
          }

          .projects-search {
            width: min(100%, 420px) !important;
          }
        }

        @media (max-width: 700px) {
          .projects-page {
            padding-top: 64px !important;
          }

          .projects-hero {
            padding: 72px 18px 50px !important;
          }

          .projects-heading {
            font-size: clamp(36px, 12vw, 52px) !important;
            letter-spacing: -1.6px !important;
          }

          .projects-hero-description {
            font-size: 14px !important;
            line-height: 1.65 !important;
          }

          .projects-content {
            padding: 22px 16px 78px !important;
          }

          .projects-toolbar {
            margin-bottom: 28px !important;
          }

          .projects-filter-scroll {
            margin-left: -16px;
            margin-right: -16px;
            width: calc(100% + 32px);
            padding: 0 16px 7px;
          }

          .all-projects-grid {
            grid-template-columns: 1fr !important;
            gap: 14px !important;
          }

          .all-project-card {
            border-radius: 16px !important;
          }

          .all-project-image {
            aspect-ratio: 16 / 10 !important;
          }

          .all-project-overlay {
            display: none !important;
          }

          .projects-cta {
            margin-top: 54px !important;
            padding: 34px 20px !important;
            border-radius: 20px !important;
          }

          .projects-cta-title {
            font-size: 29px !important;
          }
        }

        @media (max-width: 420px) {
          .projects-hero {
            padding-left: 14px !important;
            padding-right: 14px !important;
          }

          .projects-heading {
            font-size: 38px !important;
          }

          .projects-content {
            padding-left: 13px !important;
            padding-right: 13px !important;
          }

          .projects-filter-scroll {
            margin-left: -13px;
            margin-right: -13px;
            width: calc(100% + 26px);
            padding-left: 13px;
            padding-right: 13px;
          }

          .all-project-card > div:last-child {
            padding: 17px !important;
          }

          .projects-cta {
            padding: 28px 17px !important;
          }

          .projects-cta .btn-primary {
            width: 100%;
            justify-content: center;
          }
        }
      `}</style>
    </main>
  );
}
