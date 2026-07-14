import {
  BookOpen,
  FolderKanban,
  Award,
  FileText,
  TrendingUp,
  Clock,
  Bell,
} from "lucide-react"
import { useAuth } from "../../context/AuthContext"
import CourseCard from "./CourseCard"
import ProjectCard from "./ProjectCard"

interface Props {
  darkMode: boolean
  onSection: (s: string) => void
}

const statCards = [
  {
    label: "Courses Enrolled",
    value: "4",
    change: "+1 this month",
    icon: BookOpen,
    color: "#8B5CF6",
    glow: "rgba(139,92,246,0.2)",
  },
  {
    label: "Projects Completed",
    value: "7",
    change: "+2 this week",
    icon: FolderKanban,
    color: "#3B82F6",
    glow: "rgba(59,130,246,0.2)",
  },
  {
    label: "Certificates Earned",
    value: "2",
    change: "1 in progress",
    icon: Award,
    color: "#D4AF37",
    glow: "rgba(212,175,55,0.2)",
  },
  {
    label: "Applications Sent",
    value: "3",
    change: "1 under review",
    icon: FileText,
    color: "#10B981",
    glow: "rgba(16,185,129,0.2)",
  },
]

const recentActivity = [
  {
    action: "Completed module 7 in Graphic Design Essentials",
    time: "2 hours ago",
    icon: BookOpen,
    color: "#8B5CF6",
  },
  {
    action: "Project 'Restaurant Branding' submitted for review",
    time: "Yesterday",
    icon: FolderKanban,
    color: "#3B82F6",
  },
  {
    action: "Application to MARVEL-Tech Academy accepted",
    time: "3 days ago",
    icon: FileText,
    color: "#10B981",
  },
  {
    action: "Certificate earned: Adobe Photoshop Basics",
    time: "1 week ago",
    icon: Award,
    color: "#D4AF37",
  },
]

export default function DashboardHome({ darkMode, onSection }: Props) {
  const { user } = useAuth()
  const hc = darkMode ? "#F1F0FF" : "#0D0D2B"
  const muted = darkMode ? "rgba(241,240,255,0.55)" : "rgba(13,13,43,0.55)"
  const cardBg = darkMode ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.7)"
  const border = darkMode ? "rgba(255,255,255,0.07)" : "rgba(109,40,217,0.09)"

  return (
    <div>
      {/* Welcome banner */}
      <div
        style={{
          borderRadius: 20,
          padding: "28px 32px",
          marginBottom: 24,
          background:
            "linear-gradient(135deg, #1A0A3D 0%, #0D1B4D 60%, #0A1628 100%)",
          border: "1px solid rgba(139,92,246,0.2)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(ellipse 60% 80% at 10% 50%, rgba(109,40,217,0.25) 0%, transparent 60%)",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "relative",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 20,
          }}
        >
          <div>
            <p
              style={{
                fontSize: 13,
                color: "rgba(212,175,55,0.9)",
                fontWeight: 600,
                letterSpacing: "0.05em",
                marginBottom: 6,
              }}
            >
              {new Date().toLocaleDateString("en-GB", {
                weekday: "long",
                day: "numeric",
                month: "long",
              })}
            </p>
            <h2
              className="font-display"
              style={{
                fontSize: "clamp(22px, 3vw, 30px)",
                fontWeight: 800,
                color: "#F1F0FF",
                letterSpacing: "-0.5px",
                marginBottom: 8,
              }}
            >
              Welcome back, {user?.name?.split(" ")[0]} 👋
            </h2>
            <p
              style={{
                fontSize: 14,
                color: "rgba(241,240,255,0.55)",
                lineHeight: 1.6,
                maxWidth: 420,
              }}
            >
              Continue your learning journey and track your progress. You're
              doing great!
            </p>
          </div>
          <div style={{ display: "flex", gap: 12 }}>
            <button
              onClick={() => onSection("courses")}
              style={{
                padding: "10px 22px",
                borderRadius: 12,
                background: "linear-gradient(135deg, #D4AF37, #F5D061)",
                color: "#07071A",
                fontSize: 13,
                fontWeight: 700,
                border: "none",
                cursor: "pointer",
                fontFamily: "var(--font-display)",
                whiteSpace: "nowrap",
              }}
            >
              Continue Learning →
            </button>
          </div>
        </div>
      </div>

      {/* Stat cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
          gap: 16,
          marginBottom: 28,
        }}
      >
        {statCards.map((s) => (
          <div
            key={s.label}
            className="card-hover"
            style={{
              padding: "22px 20px",
              borderRadius: 16,
              background: cardBg,
              backdropFilter: "blur(12px)",
              WebkitBackdropFilter: "blur(12px)",
              border: `1px solid ${border}`,
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: 2,
                background: `linear-gradient(90deg, transparent, ${s.color}, transparent)`,
                opacity: 0.5,
              }}
            />
            <div
              style={{
                display: "flex",
                alignItems: "flex-start",
                justifyContent: "space-between",
                marginBottom: 14,
              }}
            >
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 11,
                  background: s.glow,
                  border: `1px solid ${s.color}30`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <s.icon size={18} style={{ color: s.color }} />
              </div>
              <TrendingUp
                size={14}
                style={{ color: "#10B981", marginTop: 4 }}
              />
            </div>
            <div
              className="font-display"
              style={{
                fontSize: 30,
                fontWeight: 800,
                color: hc,
                letterSpacing: "-1px",
                marginBottom: 4,
              }}
            >
              {s.value}
            </div>
            <div
              style={{
                fontSize: 12.5,
                fontWeight: 600,
                color: muted,
                marginBottom: 4,
              }}
            >
              {s.label}
            </div>
            <div style={{ fontSize: 11, color: s.color, fontWeight: 600 }}>
              {s.change}
            </div>
          </div>
        ))}
      </div>

      {/* Two-col layout */}
      <div
        style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: 20 }}
        className="dash-two-col"
      >
        {/* Courses in progress */}
        <div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 16,
            }}
          >
            <h3
              className="font-display"
              style={{
                fontSize: 17,
                fontWeight: 700,
                color: hc,
                letterSpacing: "-0.3px",
              }}
            >
              Courses In Progress
            </h3>
            <button
              onClick={() => onSection("courses")}
              style={{
                fontSize: 12,
                color: "#8B5CF6",
                fontWeight: 600,
                background: "none",
                border: "none",
                cursor: "pointer",
              }}
            >
              View all →
            </button>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <CourseCard
              darkMode={darkMode}
              title="Graphic Design Essentials"
              progress={75}
              category="Design"
              color="#8B5CF6"
              modules={12}
              completed={9}
              status="in-progress"
            />
            <CourseCard
              darkMode={darkMode}
              title="Frontend Development"
              progress={42}
              category="Development"
              color="#3B82F6"
              modules={20}
              completed={8}
              status="in-progress"
            />
            <CourseCard
              darkMode={darkMode}
              title="UI/UX Design Fundamentals"
              progress={15}
              category="Design"
              color="#EC4899"
              modules={16}
              completed={2}
              status="in-progress"
            />
          </div>
        </div>

        {/* Right column */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {/* Recent activity */}
          <div
            style={{
              padding: "20px",
              borderRadius: 16,
              background: cardBg,
              backdropFilter: "blur(12px)",
              WebkitBackdropFilter: "blur(12px)",
              border: `1px solid ${border}`,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                marginBottom: 16,
              }}
            >
              <Bell size={15} style={{ color: "#D4AF37" }} />
              <h3
                className="font-display"
                style={{ fontSize: 15, fontWeight: 700, color: hc }}
              >
                Recent Activity
              </h3>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {recentActivity.map((a, i) => (
                <div key={i} style={{ display: "flex", gap: 12 }}>
                  <div
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: 9,
                      background: `${a.color}15`,
                      border: `1px solid ${a.color}25`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <a.icon size={14} style={{ color: a.color }} />
                  </div>
                  <div>
                    <p
                      style={{
                        fontSize: 12.5,
                        color: darkMode
                          ? "rgba(241,240,255,0.75)"
                          : "rgba(13,13,43,0.75)",
                        lineHeight: 1.5,
                        marginBottom: 2,
                      }}
                    >
                      {a.action}
                    </p>
                    <div
                      style={{ display: "flex", alignItems: "center", gap: 4 }}
                    >
                      <Clock size={10} style={{ color: muted }} />
                      <span style={{ fontSize: 11, color: muted }}>
                        {a.time}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Active project */}
          <div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: 12,
              }}
            >
              <h3
                className="font-display"
                style={{ fontSize: 15, fontWeight: 700, color: hc }}
              >
                Active Project
              </h3>
              <button
                onClick={() => onSection("projects")}
                style={{
                  fontSize: 12,
                  color: "#8B5CF6",
                  fontWeight: 600,
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                }}
              >
                All →
              </button>
            </div>
            <ProjectCard
              darkMode={darkMode}
              title="Restaurant Branding"
              role="Lead Designer"
              status="under-review"
              progress={80}
              deadline="Jul 20"
              category="Branding"
              color="#8B5CF6"
              compact
            />
          </div>
        </div>
      </div>

      <style>{`
        .dash-two-col {
          @media (max-width: 900px) {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  )
}
