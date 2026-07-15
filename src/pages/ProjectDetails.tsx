import { Link, Navigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock3,
  UserRound,
  Wrench,
} from "lucide-react";

import { projects } from "../data/projectsData";

interface Props {
  darkMode: boolean;
}

export default function ProjectDetails({ darkMode }: Props) {
  const { slug } = useParams();
  const projectIndex = projects.findIndex(
    (item) => item.slug === slug,
  );

  if (projectIndex === -1) {
    return <Navigate to="/projects" replace />;
  }

  const project = projects[projectIndex];
  const nextProject =
    projects[(projectIndex + 1) % projects.length];

  const headingColor = darkMode ? "#F1F0FF" : "#0D0D2B";
  const muted = darkMode
    ? "rgba(241,240,255,0.58)"
    : "rgba(13,13,43,0.58)";
  const border = darkMode
    ? "rgba(255,255,255,0.08)"
    : "rgba(109,40,217,0.11)";
  const cardBackground = darkMode
    ? "rgba(255,255,255,0.035)"
    : "rgba(255,255,255,0.82)";

  return (
    <main
      className="project-details-page"
      style={{
        minHeight: "100vh",
        paddingTop: 72,
        color: headingColor,
        overflow: "hidden",
      }}
    >
      <section
        className="project-details-hero"
        style={{
          padding: "78px 24px 42px",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -180,
            right: -200,
            width: 560,
            height: 560,
            borderRadius: "50%",
            background: `radial-gradient(circle, ${project.color}22, transparent 68%)`,
            pointerEvents: "none",
          }}
        />

        <div
          style={{
            maxWidth: 1120,
            margin: "0 auto",
            position: "relative",
          }}
        >
          <Link
            to="/projects"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              marginBottom: 32,
              color: project.color,
              textDecoration: "none",
              fontSize: 13,
              fontWeight: 700,
            }}
          >
            <ArrowLeft size={16} />
            All projects
          </Link>

          <div
            className="project-details-heading-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "1.35fr 0.65fr",
              gap: 60,
              alignItems: "end",
              marginBottom: 42,
            }}
          >
            <div>
              <div
                style={{
                  color: project.color,
                  fontSize: 12,
                  fontWeight: 800,
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                  marginBottom: 16,
                }}
              >
                {project.category}
              </div>

              <h1
                className="font-display project-details-title"
                style={{
                  margin: "0 0 18px",
                  color: headingColor,
                  fontSize: "clamp(42px, 6vw, 72px)",
                  lineHeight: 1.02,
                  letterSpacing: "-2px",
                }}
              >
                {project.title}
              </h1>

              <p
                style={{
                  maxWidth: 660,
                  margin: 0,
                  color: muted,
                  fontSize: 16,
                  lineHeight: 1.75,
                }}
              >
                {project.shortDescription}
              </p>
            </div>

            <div
              className="project-meta-card"
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 14,
                padding: 20,
                borderRadius: 18,
                border: `1px solid ${border}`,
                background: cardBackground,
              }}
            >
              {[
                {
                  icon: <UserRound size={17} />,
                  label: "Client",
                  value: project.client,
                },
                {
                  icon: <CalendarDays size={17} />,
                  label: "Year",
                  value: project.year,
                },
                {
                  icon: <Clock3 size={17} />,
                  label: "Duration",
                  value: project.duration,
                },
                {
                  icon: <Wrench size={17} />,
                  label: "Tools",
                  value: `${project.tools.length} tools`,
                },
              ].map((item) => (
                <div key={item.label}>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 7,
                      marginBottom: 5,
                      color: project.color,
                      fontSize: 11,
                      fontWeight: 700,
                      textTransform: "uppercase",
                      letterSpacing: "0.06em",
                    }}
                  >
                    {item.icon}
                    {item.label}
                  </div>

                  <div
                    style={{
                      color: headingColor,
                      fontSize: 12.5,
                      fontWeight: 700,
                      lineHeight: 1.4,
                    }}
                  >
                    {item.value}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div
            className="project-details-main-image"
            style={{
              overflow: "hidden",
              borderRadius: 26,
              border: `1px solid ${border}`,
              aspectRatio: "16 / 9",
              background: cardBackground,
              boxShadow: darkMode
                ? "0 30px 80px rgba(0,0,0,0.35)"
                : "0 30px 80px rgba(13,13,43,0.14)",
            }}
          >
            <img
              src={project.img}
              alt={project.title}
              style={{
                width: "100%",
                height: "100%",
                display: "block",
                objectFit: "cover",
              }}
            />
          </div>
        </div>
      </section>

      <section
        className="project-details-content"
        style={{
          padding: "72px 24px 110px",
        }}
      >
        <div
          style={{
            maxWidth: 1000,
            margin: "0 auto",
          }}
        >
          <div
            className="project-story-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 24,
              marginBottom: 24,
            }}
          >
            <StoryCard
              number="01"
              title="Project Overview"
              text={project.overview}
              color={project.color}
              darkMode={darkMode}
            />

            <StoryCard
              number="02"
              title="The Challenge"
              text={project.challenge}
              color={project.color}
              darkMode={darkMode}
            />
          </div>

          <StoryCard
            number="03"
            title="Our Solution"
            text={project.solution}
            color={project.color}
            darkMode={darkMode}
            large
          />

          <div
            className="project-results-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 0.75fr",
              gap: 24,
              marginTop: 24,
            }}
          >
            <div
              style={{
                padding: 30,
                borderRadius: 22,
                border: `1px solid ${border}`,
                background: cardBackground,
              }}
            >
              <div
                style={{
                  color: project.color,
                  fontSize: 12,
                  fontWeight: 800,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  marginBottom: 16,
                }}
              >
                Project outcome
              </div>

              <h2
                className="font-display"
                style={{
                  margin: "0 0 20px",
                  color: headingColor,
                  fontSize: 28,
                }}
              >
                The results
              </h2>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 14,
                }}
              >
                {project.results.map((result) => (
                  <div
                    key={result}
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: 11,
                      color: muted,
                      fontSize: 14,
                      lineHeight: 1.6,
                    }}
                  >
                    <CheckCircle2
                      size={19}
                      style={{
                        flexShrink: 0,
                        marginTop: 1,
                        color: project.color,
                      }}
                    />

                    <span>{result}</span>
                  </div>
                ))}
              </div>
            </div>

            <div
              style={{
                padding: 30,
                borderRadius: 22,
                border: `1px solid ${border}`,
                background:
                  "linear-gradient(145deg, rgba(109,40,217,0.12), rgba(59,130,246,0.06))",
              }}
            >
              <div
                style={{
                  color: project.color,
                  fontSize: 12,
                  fontWeight: 800,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  marginBottom: 16,
                }}
              >
                Creative tools
              </div>

              <h2
                className="font-display"
                style={{
                  margin: "0 0 18px",
                  color: headingColor,
                  fontSize: 24,
                }}
              >
                Tools used
              </h2>

              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 9,
                }}
              >
                {project.tools.map((tool) => (
                  <span
                    key={tool}
                    style={{
                      padding: "8px 11px",
                      borderRadius: 10,
                      border: `1px solid ${project.color}30`,
                      background: `${project.color}12`,
                      color: project.color,
                      fontSize: 12,
                      fontWeight: 700,
                    }}
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <Link
            to={`/projects/${nextProject.slug}`}
            className="next-project-card"
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 230px",
              alignItems: "center",
              gap: 28,
              marginTop: 70,
              overflow: "hidden",
              borderRadius: 24,
              border: `1px solid ${border}`,
              background: cardBackground,
              color: "inherit",
              textDecoration: "none",
              transition:
                "transform 0.3s ease, border-color 0.3s ease",
            }}
          >
            <div style={{ padding: "34px" }}>
              <div
                style={{
                  color: nextProject.color,
                  fontSize: 12,
                  fontWeight: 800,
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                  marginBottom: 12,
                }}
              >
                Next project
              </div>

              <h2
                className="font-display next-project-title"
                style={{
                  margin: "0 0 10px",
                  color: headingColor,
                  fontSize: 30,
                }}
              >
                {nextProject.title}
              </h2>

              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  color: nextProject.color,
                  fontSize: 13,
                  fontWeight: 700,
                }}
              >
                View case study
                <ArrowRight
                  className="next-project-arrow"
                  size={17}
                />
              </div>
            </div>

            <div
              className="next-project-image"
              style={{
                height: "100%",
                minHeight: 190,
                overflow: "hidden",
              }}
            >
              <img
                src={nextProject.img}
                alt={nextProject.title}
                style={{
                  width: "100%",
                  height: "100%",
                  display: "block",
                  objectFit: "cover",
                  transition: "transform 0.4s ease",
                }}
              />
            </div>
          </Link>
        </div>
      </section>

      <style>{`
        .project-details-page,
        .project-details-page * {
          box-sizing: border-box;
        }

        .next-project-card:hover {
          transform: translateY(-5px);
          border-color: ${nextProject.color}55 !important;
        }

        .next-project-card:hover img {
          transform: scale(1.05);
        }

        .next-project-card:hover .next-project-arrow {
          transform: translateX(4px);
        }

        .next-project-arrow {
          transition: transform 0.2s ease;
        }

        @media (max-width: 850px) {
          .project-details-heading-grid,
          .project-results-grid {
            grid-template-columns: 1fr !important;
            gap: 24px !important;
          }

          .project-meta-card {
            max-width: 560px;
          }
        }

        @media (max-width: 700px) {
          .project-details-page {
            padding-top: 64px !important;
          }

          .project-details-hero {
            padding: 62px 16px 30px !important;
          }

          .project-details-title {
            font-size: clamp(38px, 12vw, 54px) !important;
            letter-spacing: -1.5px !important;
          }

          .project-details-main-image {
            border-radius: 18px !important;
            aspect-ratio: 4 / 3 !important;
          }

          .project-details-content {
            padding: 48px 16px 80px !important;
          }

          .project-story-grid {
            grid-template-columns: 1fr !important;
            gap: 14px !important;
            margin-bottom: 14px !important;
          }

          .project-results-grid {
            gap: 14px !important;
            margin-top: 14px !important;
          }

          .next-project-card {
            grid-template-columns: 1fr !important;
            gap: 0 !important;
            margin-top: 50px !important;
            border-radius: 18px !important;
          }

          .next-project-image {
            order: -1;
            min-height: 210px !important;
          }

          .next-project-card > div:first-child {
            padding: 24px !important;
          }

          .next-project-title {
            font-size: 24px !important;
          }
        }

        @media (max-width: 420px) {
          .project-details-hero,
          .project-details-content {
            padding-left: 13px !important;
            padding-right: 13px !important;
          }

          .project-meta-card {
            grid-template-columns: 1fr !important;
          }

          .project-details-main-image {
            aspect-ratio: 1 / 1 !important;
          }
        }
      `}</style>
    </main>
  );
}

function StoryCard({
  number,
  title,
  text,
  color,
  darkMode,
  large = false,
}: {
  number: string;
  title: string;
  text: string;
  color: string;
  darkMode: boolean;
  large?: boolean;
}) {
  const headingColor = darkMode ? "#F1F0FF" : "#0D0D2B";
  const muted = darkMode
    ? "rgba(241,240,255,0.58)"
    : "rgba(13,13,43,0.58)";
  const border = darkMode
    ? "rgba(255,255,255,0.08)"
    : "rgba(109,40,217,0.11)";
  const background = darkMode
    ? "rgba(255,255,255,0.035)"
    : "rgba(255,255,255,0.82)";

  return (
    <article
      style={{
        padding: large ? 34 : 30,
        borderRadius: 22,
        border: `1px solid ${border}`,
        background,
      }}
    >
      <div
        style={{
          color,
          fontSize: 12,
          fontWeight: 800,
          letterSpacing: "0.08em",
          marginBottom: 16,
        }}
      >
        {number}
      </div>

      <h2
        className="font-display"
        style={{
          margin: "0 0 12px",
          color: headingColor,
          fontSize: large ? 30 : 25,
        }}
      >
        {title}
      </h2>

      <p
        style={{
          maxWidth: large ? 760 : undefined,
          margin: 0,
          color: muted,
          fontSize: 14,
          lineHeight: 1.75,
        }}
      >
        {text}
      </p>
    </article>
  );
}
