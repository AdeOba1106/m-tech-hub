import { useState } from "react";

interface Props {
  darkMode: boolean;
}

interface Module {
  day: string;
  topic: string;
  description: string;
  icon: string;
}

interface Program {
  id: string;
  title: string;
  shortTitle: string;
  icon: string;
  duration: string;
  description: string;
  price: string;
  badge: string;
  modules: Module[];
  outcomes: string[];
}

const programs: Program[] = [
  {
    id: "graphic-design",
    title: "Graphic Design Training",
    shortTitle: "Graphic Design",
    icon: "✦",
    duration: "7-Day Intensive Program",
    description:
      "Learn the essential tools and principles needed to create professional digital and print designs.",
    price: "₦15,000",
    badge: "POPULAR",
    modules: [
      {
        day: "Day 1",
        topic: "Design Fundamentals & Principles",
        icon: "◈",
        description:
          "Understand color theory, typography, visual hierarchy, layout, balance, and composition.",
      },
      {
        day: "Day 2",
        topic: "Adobe Photoshop Mastery",
        icon: "⬡",
        description:
          "Learn photo editing, image manipulation, background removal, and professional design effects.",
      },
      {
        day: "Day 3",
        topic: "Adobe Illustrator & Vector Art",
        icon: "▣",
        description:
          "Create clean vector graphics, illustrations, icons, and scalable design assets.",
      },
      {
        day: "Day 4",
        topic: "Brand Identity & Logo Design",
        icon: "◎",
        description:
          "Learn how to develop logos, brand colors, typography systems, and visual identities.",
      },
      {
        day: "Day 5",
        topic: "Social Media & Digital Graphics",
        icon: "⬕",
        description:
          "Create attractive social media posts, promotional banners, and digital campaign assets.",
      },
      {
        day: "Day 6",
        topic: "Flyer, Poster & Print Design",
        icon: "◫",
        description:
          "Design professional flyers, posters, business cards, and print-ready marketing materials.",
      },
      {
        day: "Day 7",
        topic: "Portfolio Review & Career Launch",
        icon: "✦",
        description:
          "Polish your best work, create a portfolio, and learn how to attract clients and employers.",
      },
    ],
    outcomes: [
      "Industry-standard software proficiency",
      "Real-world project experience",
      "Professional portfolio pieces",
      "Brand identity creation skills",
      "Print and digital design expertise",
      "Career-ready creative skills",
    ],
  },

  {
    id: "logo-design",
    title: "Logo Design Training",
    shortTitle: "Logo Design",
    icon: "◎",
    duration: "5-Day Practical Program",
    description:
      "Learn how to research, sketch, design, and present memorable logos for businesses and brands.",
    price: "₦12,000",
    badge: "OPEN",
    modules: [
      {
        day: "Day 1",
        topic: "Logo Design Fundamentals",
        icon: "◈",
        description:
          "Understand what makes a logo effective, memorable, simple, versatile, and relevant.",
      },
      {
        day: "Day 2",
        topic: "Brand Research & Creative Direction",
        icon: "⌕",
        description:
          "Learn how to study a business, its audience, competitors, values, and brand personality.",
      },
      {
        day: "Day 3",
        topic: "Sketching & Concept Development",
        icon: "✎",
        description:
          "Turn research into original logo concepts through sketching and idea exploration.",
      },
      {
        day: "Day 4",
        topic: "Vector Logo Creation",
        icon: "⬡",
        description:
          "Build clean and scalable logo designs using Adobe Illustrator or similar vector tools.",
      },
      {
        day: "Day 5",
        topic: "Logo Presentation & Brand Mockups",
        icon: "▣",
        description:
          "Present logos professionally using mockups, color variations, and brand guideline sheets.",
      },
    ],
    outcomes: [
      "Logo research and strategy",
      "Creative concept development",
      "Professional vector design",
      "Logo color and typography selection",
      "Brand mockup presentation",
      "Client-ready logo portfolio",
    ],
  },

  {
    id: "video-editing",
    title: "Video Editing Training",
    shortTitle: "Video Editing",
    icon: "▶",
    duration: "7-Day Practical Program",
    description:
      "Learn how to transform raw footage into engaging videos for social media, businesses, and personal brands.",
    price: "₦20,000",
    badge: "NEW",
    modules: [
      {
        day: "Day 1",
        topic: "Introduction to Video Editing",
        icon: "▶",
        description:
          "Understand video formats, frame rates, resolution, timelines, and the editing workflow.",
      },
      {
        day: "Day 2",
        topic: "Cutting & Arranging Footage",
        icon: "✂",
        description:
          "Learn how to trim clips, arrange scenes, remove mistakes, and create smooth sequences.",
      },
      {
        day: "Day 3",
        topic: "Transitions & Visual Effects",
        icon: "✦",
        description:
          "Apply clean transitions, motion effects, zooms, overlays, and engaging visual treatments.",
      },
      {
        day: "Day 4",
        topic: "Audio Editing & Sound Design",
        icon: "♫",
        description:
          "Improve voice quality, remove noise, add music, and balance audio professionally.",
      },
      {
        day: "Day 5",
        topic: "Color Correction & Grading",
        icon: "◉",
        description:
          "Correct exposure and colors, then create a consistent visual mood for your videos.",
      },
      {
        day: "Day 6",
        topic: "Social Media Video Production",
        icon: "▣",
        description:
          "Create reels, promotional videos, YouTube content, and short-form vertical videos.",
      },
      {
        day: "Day 7",
        topic: "Final Project & Portfolio",
        icon: "★",
        description:
          "Complete a polished video project and prepare it for your professional portfolio.",
      },
    ],
    outcomes: [
      "Professional timeline editing",
      "Smooth cuts and transitions",
      "Audio cleanup and sound design",
      "Color correction and grading",
      "Social media video production",
      "Exporting for different platforms",
    ],
  },

  {
    id: "ui-ux-design",
    title: "UI/UX Design Training",
    shortTitle: "UI/UX Design",
    icon: "◫",
    duration: "10-Day Intensive Program",
    description:
      "Learn how to research users and design modern, useful, and visually appealing digital products.",
    price: "₦25,000",
    badge: "HOT",
    modules: [
      {
        day: "Day 1",
        topic: "Introduction to UI/UX Design",
        icon: "◈",
        description:
          "Understand the difference between UI and UX and how digital products are designed.",
      },
      {
        day: "Day 2",
        topic: "User Research & Problem Discovery",
        icon: "⌕",
        description:
          "Learn how to identify user problems through interviews, surveys, and competitor research.",
      },
      {
        day: "Day 3",
        topic: "User Personas & Journey Mapping",
        icon: "♙",
        description:
          "Create user personas, empathy maps, and customer journey maps based on research.",
      },
      {
        day: "Day 4",
        topic: "Information Architecture",
        icon: "⌘",
        description:
          "Organize screens, content, navigation, and product features into a clear structure.",
      },
      {
        day: "Day 5",
        topic: "Wireframing",
        icon: "▤",
        description:
          "Create low-fidelity layouts that define the structure and functionality of each screen.",
      },
      {
        day: "Day 6",
        topic: "Figma Interface Design",
        icon: "◫",
        description:
          "Learn Figma tools, components, auto layout, styles, grids, and reusable design systems.",
      },
      {
        day: "Day 7",
        topic: "Typography, Color & Visual Design",
        icon: "◉",
        description:
          "Create attractive interfaces using appropriate colors, spacing, typography, and imagery.",
      },
      {
        day: "Day 8",
        topic: "Responsive Mobile & Web Design",
        icon: "▱",
        description:
          "Design interfaces that adapt properly across mobile, tablet, and desktop screens.",
      },
      {
        day: "Day 9",
        topic: "Prototyping & User Testing",
        icon: "▶",
        description:
          "Build clickable prototypes and test your designs with real or representative users.",
      },
      {
        day: "Day 10",
        topic: "Case Study & Portfolio Presentation",
        icon: "★",
        description:
          "Turn your design process into a structured case study for your professional portfolio.",
      },
    ],
    outcomes: [
      "User research and problem discovery",
      "Wireframing and information architecture",
      "Professional Figma proficiency",
      "Responsive interface design",
      "Interactive prototyping",
      "Portfolio-ready UX case study",
    ],
  },

  {
    id: "web-design",
    title: "Web Design Training",
    shortTitle: "Web Design",
    icon: "⌘",
    duration: "10-Day Practical Program",
    description:
      "Learn how to plan, design, and build responsive websites for businesses and personal brands.",
    price: "₦30,000",
    badge: "OPEN",
    modules: [
      {
        day: "Day 1",
        topic: "Introduction to Modern Web Design",
        icon: "⌘",
        description:
          "Understand how websites work and learn the basic principles of modern web design.",
      },
      {
        day: "Day 2",
        topic: "Website Planning & Structure",
        icon: "▤",
        description:
          "Plan website goals, pages, content structure, navigation, and user journeys.",
      },
      {
        day: "Day 3",
        topic: "Wireframing in Figma",
        icon: "◫",
        description:
          "Create low-fidelity website layouts before moving into visual design.",
      },
      {
        day: "Day 4",
        topic: "Website UI Design",
        icon: "◉",
        description:
          "Design professional landing pages using typography, colors, images, and proper spacing.",
      },
      {
        day: "Day 5",
        topic: "HTML Fundamentals",
        icon: "</>",
        description:
          "Learn how to structure website content using semantic HTML elements.",
      },
      {
        day: "Day 6",
        topic: "CSS Styling",
        icon: "#",
        description:
          "Style web pages using colors, typography, spacing, layout, and reusable CSS rules.",
      },
      {
        day: "Day 7",
        topic: "Responsive Web Design",
        icon: "▱",
        description:
          "Make websites adapt properly to mobile phones, tablets, and desktop screens.",
      },
      {
        day: "Day 8",
        topic: "JavaScript Basics",
        icon: "JS",
        description:
          "Add simple interactions such as menus, buttons, form validation, and dynamic content.",
      },
      {
        day: "Day 9",
        topic: "Website Deployment",
        icon: "↑",
        description:
          "Publish your website online using platforms such as Vercel or Netlify.",
      },
      {
        day: "Day 10",
        topic: "Final Project & Portfolio",
        icon: "★",
        description:
          "Build and publish a complete responsive website for your professional portfolio.",
      },
    ],
    outcomes: [
      "Website planning and wireframing",
      "Professional landing page design",
      "HTML and CSS fundamentals",
      "Responsive website development",
      "Basic JavaScript interactions",
      "Live portfolio website deployment",
    ],
  },
];

export default function Academy({ darkMode }: Props) {
  const [selectedProgramId, setSelectedProgramId] =
    useState<string>("graphic-design");

  const [expandedDay, setExpandedDay] = useState<number | null>(null);

  const selectedProgram =
    programs.find((program) => program.id === selectedProgramId) || programs[0];

  const muted = darkMode
    ? "rgba(241,240,255,0.55)"
    : "rgba(13,13,43,0.55)";

  const textColor = darkMode ? "#F1F0FF" : "#0D0D2B";

  const handleProgramChange = (programId: string) => {
    setSelectedProgramId(programId);
    setExpandedDay(null);
  };

  return (
    <section
      id="training-academy"
      style={{
        padding: "100px 24px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: darkMode
            ? "radial-gradient(ellipse 70% 50% at 50% 50%, rgba(109,40,217,0.07) 0%, transparent 70%)"
            : "radial-gradient(ellipse 70% 50% at 50% 50%, rgba(196,181,253,0.15) 0%, transparent 70%)",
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
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <div
            className="section-label"
            style={{ justifyContent: "center" }}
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

            MARVEL-Tech Academy
          </div>

          <h2
            className="font-display"
            style={{
              fontSize: "clamp(34px, 4vw, 56px)",
              fontWeight: 800,
              letterSpacing: "-1.5px",
              marginBottom: 20,
              color: textColor,
            }}
          >
            Build Creative and Digital{" "}
            <span className="gradient-text">Skills</span>
          </h2>

          <p
            style={{
              fontSize: 17,
              color: muted,
              maxWidth: 650,
              margin: "0 auto",
              lineHeight: 1.7,
            }}
          >
            Choose from our practical training programs and gain the skills,
            confidence, and portfolio needed to begin your creative career.
          </p>
        </div>

        {/* Program selector */}
        <div
          className="program-selector"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(5, minmax(0, 1fr))",
            gap: 12,
            marginBottom: 56,
          }}
        >
          {programs.map((program) => {
            const isSelected = selectedProgram.id === program.id;

            return (
              <button
                key={program.id}
                type="button"
                onClick={() => handleProgramChange(program.id)}
                className="glass program-button"
                style={{
                  padding: "18px 12px",
                  borderRadius: 14,
                  border: isSelected
                    ? "1px solid rgba(139,92,246,0.6)"
                    : "1px solid rgba(255,255,255,0.08)",
                  background: isSelected
                    ? "linear-gradient(145deg, rgba(139,92,246,0.22), rgba(37,99,235,0.12))"
                    : undefined,
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                  color: textColor,
                  fontFamily: "inherit",
                }}
              >
                <span
                  style={{
                    display: "flex",
                    width: 38,
                    height: 38,
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 10px",
                    borderRadius: 10,
                    background: isSelected
                      ? "rgba(139,92,246,0.22)"
                      : "rgba(139,92,246,0.08)",
                    color: isSelected ? "#C4B5FD" : "#8B5CF6",
                    fontSize: 17,
                  }}
                >
                  {program.icon}
                </span>

                <span
                  style={{
                    display: "block",
                    fontSize: 13,
                    fontWeight: 700,
                  }}
                >
                  {program.shortTitle}
                </span>
              </button>
            );
          })}
        </div>

        {/* Selected program heading */}
        <div style={{ textAlign: "center", marginBottom: 42 }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "7px 13px",
              marginBottom: 16,
              borderRadius: 999,
              background: "rgba(139,92,246,0.12)",
              border: "1px solid rgba(139,92,246,0.22)",
              color: "#8B5CF6",
              fontSize: 12,
              fontWeight: 700,
            }}
          >
            {selectedProgram.duration}
          </div>

          <h3
            className="font-display"
            style={{
              color: textColor,
              fontSize: "clamp(27px, 3vw, 40px)",
              fontWeight: 800,
              letterSpacing: "-1px",
              marginBottom: 12,
            }}
          >
            {selectedProgram.title}
          </h3>

          <p
            style={{
              maxWidth: 620,
              margin: "0 auto",
              color: muted,
              fontSize: 15,
              lineHeight: 1.7,
            }}
          >
            {selectedProgram.description}
          </p>
        </div>

        <div
          className="academy-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 40,
            alignItems: "start",
          }}
        >
          {/* Curriculum */}
          <div>
            <h3
              className="font-display"
              style={{
                fontSize: 20,
                fontWeight: 700,
                color: textColor,
                marginBottom: 24,
                letterSpacing: "-0.3px",
              }}
            >
              Program Curriculum
            </h3>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 10,
              }}
            >
              {selectedProgram.modules.map((module, index) => {
                const isExpanded = expandedDay === index;

                return (
                  <div
                    key={`${selectedProgram.id}-${module.day}`}
                    onClick={() =>
                      setExpandedDay(isExpanded ? null : index)
                    }
                    className="glass card-hover"
                    style={{
                      padding: "16px 20px",
                      borderRadius: 14,
                      border: isExpanded
                        ? "1px solid rgba(139,92,246,0.35)"
                        : "1px solid rgba(255,255,255,0.07)",
                      cursor: "pointer",
                      transition: "all 0.3s ease",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 14,
                      }}
                    >
                      <div
                        style={{
                          width: 38,
                          height: 38,
                          borderRadius: 10,
                          flexShrink: 0,
                          background: isExpanded
                            ? "rgba(139,92,246,0.2)"
                            : "rgba(139,92,246,0.07)",
                          border: isExpanded
                            ? "1px solid rgba(139,92,246,0.3)"
                            : "1px solid rgba(139,92,246,0.1)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: 13,
                          color: isExpanded ? "#C4B5FD" : muted,
                          fontWeight: 700,
                        }}
                      >
                        {module.icon}
                      </div>

                      <div style={{ flex: 1 }}>
                        <div
                          style={{
                            fontSize: 11,
                            fontWeight: 600,
                            color: "#8B5CF6",
                            letterSpacing: "0.05em",
                            marginBottom: 2,
                          }}
                        >
                          {module.day}
                        </div>

                        <div
                          style={{
                            fontSize: 14,
                            fontWeight: 600,
                            color: textColor,
                          }}
                        >
                          {module.topic}
                        </div>
                      </div>

                      <span
                        style={{
                          color: muted,
                          fontSize: 11,
                          transition: "transform 0.3s ease",
                          transform: isExpanded
                            ? "rotate(180deg)"
                            : "rotate(0deg)",
                        }}
                      >
                        ▼
                      </span>
                    </div>

                    {isExpanded && (
                      <div
                        style={{
                          marginTop: 12,
                          paddingTop: 12,
                          borderTop:
                            "1px solid rgba(255,255,255,0.06)",
                        }}
                      >
                        <p
                          style={{
                            fontSize: 13,
                            color: muted,
                            lineHeight: 1.6,
                            margin: 0,
                          }}
                        >
                          {module.description}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Program details */}
          <div>
            <div
              className="glass-purple"
              style={{
                padding: 28,
                borderRadius: 20,
                marginBottom: 20,
              }}
            >
              <h3
                className="font-display"
                style={{
                  fontSize: 18,
                  fontWeight: 700,
                  color: textColor,
                  marginBottom: 20,
                }}
              >
                What You&apos;ll Learn
              </h3>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 12,
                }}
              >
                {selectedProgram.outcomes.map((outcome) => (
                  <div
                    key={outcome}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 12,
                    }}
                  >
                    <div
                      style={{
                        width: 22,
                        height: 22,
                        borderRadius: 6,
                        flexShrink: 0,
                        background: "rgba(212,175,55,0.15)",
                        border: "1px solid rgba(212,175,55,0.3)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 11,
                        color: "#D4AF37",
                      }}
                    >
                      ✓
                    </div>

                    <span
                      style={{
                        fontSize: 14,
                        color: darkMode
                          ? "rgba(241,240,255,0.8)"
                          : "rgba(13,13,43,0.8)",
                        fontWeight: 500,
                      }}
                    >
                      {outcome}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Certificate */}
            <div
              className="glass-gold"
              style={{
                padding: 24,
                borderRadius: 20,
                marginBottom: 20,
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                }}
              >
                <div
                  style={{
                    width: 60,
                    height: 60,
                    borderRadius: 16,
                    background:
                      "linear-gradient(135deg, #D4AF37, #F5D061)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 28,
                    flexShrink: 0,
                    boxShadow: "0 8px 24px rgba(212,175,55,0.3)",
                  }}
                >
                  🏅
                </div>

                <div>
                  <div
                    className="font-display"
                    style={{
                      fontWeight: 700,
                      fontSize: 16,
                      color: textColor,
                      marginBottom: 4,
                    }}
                  >
                    Certificate of Completion
                  </div>

                  <div
                    style={{
                      fontSize: 13,
                      color: muted,
                      lineHeight: 1.5,
                    }}
                  >
                    Receive a verified MARVEL-Tech certificate after
                    completing the program and final project.
                  </div>
                </div>
              </div>
            </div>

            {/* Pricing */}
            <div
              className="glass"
              style={{
                padding: 28,
                borderRadius: 20,
                border: "1px solid rgba(139,92,246,0.25)",
                background:
                  "linear-gradient(145deg, rgba(109,40,217,0.12), rgba(37,99,235,0.08))",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  gap: 16,
                  marginBottom: 16,
                }}
              >
                <div>
                  <div
                    style={{
                      fontSize: 13,
                      color: muted,
                      marginBottom: 4,
                      fontWeight: 500,
                    }}
                  >
                    {selectedProgram.duration}
                  </div>

                  <div
                    className="font-display"
                    style={{
                      fontSize: 36,
                      fontWeight: 800,
                      color: textColor,
                      letterSpacing: "-1px",
                    }}
                  >
                    {selectedProgram.price}
                  </div>

                  <div
                    style={{
                      fontSize: 12,
                      color: "#8B5CF6",
                      fontWeight: 600,
                    }}
                  >
                    Student-friendly pricing
                  </div>
                </div>

                <div
                  style={{
                    padding: "6px 12px",
                    borderRadius: 8,
                    background: "rgba(16,185,129,0.15)",
                    border: "1px solid rgba(16,185,129,0.3)",
                    color: "#10B981",
                    fontSize: 11,
                    fontWeight: 700,
                  }}
                >
                  {selectedProgram.badge}
                </div>
              </div>

              <button
                type="button"
                className="btn-gold"
                style={{
                  width: "100%",
                  textAlign: "center",
                }}
              >
                Enroll for {selectedProgram.shortTitle}
              </button>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .program-button:hover {
          transform: translateY(-3px);
          border-color: rgba(139, 92, 246, 0.4) !important;
        }

        @media (max-width: 1000px) {
          .program-selector {
            grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
          }
        }

        @media (max-width: 900px) {
          .academy-grid {
            grid-template-columns: 1fr !important;
          }
        }

        @media (max-width: 600px) {
          .program-selector {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
          }

          .program-button {
            padding: 15px 8px !important;
          }
        }
      `}</style>
    </section>
  );
}