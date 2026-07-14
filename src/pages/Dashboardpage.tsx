import { useState } from "react"
import { Navigate } from "react-router-dom"
import { Menu, Sun, Moon, Bell, Search } from "lucide-react"
import { useAuth } from "../context/AuthContext"
import Sidebar from "../components/Dashboard/Sidebar"
import DashboardHome from "../components/Dashboard/DashboardHome"
import CourseCard from "../components/Dashboard/CourseCard"
import ProjectCard from "../components/Dashboard/ProjectCard"
import CertificateCard from "../components/Dashboard/CertificateCard"
import Profile from "../components/Dashboard/Profile"

interface Props {
  darkMode: boolean
  setDarkMode: (v: boolean) => void
}

const allCourses = [
  {
    title: "Graphic Design Essentials",
    category: "Design",
    progress: 75,
    color: "#8B5CF6",
    modules: 12,
    completed: 9,
    status: "in-progress" as const,
  },
  {
    title: "Frontend Development Bootcamp",
    category: "Development",
    progress: 42,
    color: "#3B82F6",
    modules: 20,
    completed: 8,
    status: "in-progress" as const,
  },
  {
    title: "UI/UX Design Fundamentals",
    category: "Design",
    progress: 15,
    color: "#EC4899",
    modules: 16,
    completed: 2,
    status: "in-progress" as const,
  },
  {
    title: "Branding Masterclass",
    category: "Design",
    progress: 100,
    color: "#D4AF37",
    modules: 10,
    completed: 10,
    status: "completed" as const,
  },
]

const allProjects = [
  {
    title: "Restaurant Branding",
    role: "Lead Designer",
    status: "under-review" as const,
    progress: 80,
    deadline: "Jul 20",
    category: "Branding",
    color: "#8B5CF6",
  },
  {
    title: "MARVEL-Tech Website",
    role: "Frontend Developer",
    status: "in-progress" as const,
    progress: 65,
    deadline: "Aug 1",
    category: "Development",
    color: "#3B82F6",
  },
  {
    title: "Fashion Week Posters",
    role: "Graphic Designer",
    status: "approved" as const,
    progress: 100,
    deadline: "Jun 30",
    category: "Print",
    color: "#D4AF37",
  },
  {
    title: "Mobile App UI",
    role: "UI/UX Designer",
    status: "in-progress" as const,
    progress: 30,
    deadline: "Aug 15",
    category: "UI/UX",
    color: "#EC4899",
  },
]

const allCertificates = [
  {
    title: "Graphic Design Essentials",
    issueDate: "Jul 1, 2025",
    status: "earned" as const,
    id: "MT-2025-GDE-001",
  },
  {
    title: "Adobe Photoshop Basics",
    issueDate: "May 15, 2025",
    status: "earned" as const,
    id: "MT-2025-APB-003",
  },
  {
    title: "Branding Masterclass",
    issueDate: "Est. Aug 2025",
    status: "in-progress" as const,
    id: "MT-2025-BRM-—",
  },
]

const allApplications = [
  {
    title: "7-Day Graphic Design Training",
    type: "Academy Enrollment",
    status: "approved" as const,
    date: "Jun 10, 2025",
    color: "#10B981",
  },
  {
    title: "Frontend Developer — MARVEL-Tech",
    type: "Job Application",
    status: "under-review" as const,
    date: "Jul 2, 2025",
    color: "#F59E0B",
  },
  {
    title: "Branding Partnership — StartupHub",
    type: "Partnership",
    status: "in-progress" as const,
    date: "Jul 8, 2025",
    color: "#3B82F6",
  },
]

const sectionTitles: Record<string, string> = {
  overview: "Dashboard Overview",
  courses: "My Courses",
  projects: "My Projects",
  applications: "Applications",
  messages: "Messages",
  certificates: "Certificates",
  profile: "Profile",
  settings: "Settings",
}

export default function DashboardPage({ darkMode, setDarkMode }: Props) {
  const { isAuthenticated, user } = useAuth()
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("overview")

  if (!isAuthenticated) return <Navigate to="/login" replace />

  const bg = darkMode ? "#07071A" : "#F8F7FF"
  const hc = darkMode ? "#F1F0FF" : "#0D0D2B"
  const muted = darkMode ? "rgba(241,240,255,0.5)" : "rgba(13,13,43,0.5)"
  const border = darkMode ? "rgba(255,255,255,0.06)" : "rgba(109,40,217,0.08)"
  const topBg = darkMode ? "rgba(7,7,26,0.9)" : "rgba(248,247,255,0.9)"

  const handleSection = (s: string) => {
    setActiveSection(s)
    setMobileSidebarOpen(false)
  }

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        background: bg,
        position: "relative",
      }}
    >
      {/* Desktop sidebar */}
      <div className="dash-sidebar-desktop">
        <Sidebar
          darkMode={darkMode}
          collapsed={sidebarCollapsed}
          onToggle={() => setSidebarCollapsed((c) => !c)}
          activeSection={activeSection}
          onSection={handleSection}
        />
      </div>

      {/* Mobile sidebar overlay */}
      {mobileSidebarOpen && (
        <>
          <div
            onClick={() => setMobileSidebarOpen(false)}
            style={{
              position: "fixed",
              inset: 0,
              background: "rgba(0,0,0,0.5)",
              backdropFilter: "blur(4px)",
              zIndex: 98,
            }}
          />
          <div
            style={{
              position: "fixed",
              left: 0,
              top: 0,
              bottom: 0,
              zIndex: 99,
            }}
          >
            <Sidebar
              darkMode={darkMode}
              collapsed={false}
              onToggle={() => setMobileSidebarOpen(false)}
              activeSection={activeSection}
              onSection={handleSection}
            />
          </div>
        </>
      )}

      {/* Main */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          minWidth: 0,
          overflow: "hidden",
        }}
      >
        {/* Top bar */}
        <header
          style={{
            height: 64,
            padding: "0 24px",
            display: "flex",
            alignItems: "center",
            gap: 16,
            borderBottom: `1px solid ${border}`,
            background: topBg,
            backdropFilter: "blur(16px)",
            WebkitBackdropFilter: "blur(16px)",
            position: "sticky",
            top: 0,
            zIndex: 40,
          }}
        >
          {/* Mobile menu btn */}
          <button
            onClick={() => setMobileSidebarOpen(true)}
            className="dash-mobile-menu"
            style={{
              background: "none",
              border: `1px solid ${border}`,
              borderRadius: 9,
              width: 36,
              height: 36,
              cursor: "pointer",
              display: "none",
              alignItems: "center",
              justifyContent: "center",
              color: muted,
              flexShrink: 0,
            }}
          >
            <Menu size={16} />
          </button>

          {/* Page title */}
          <div style={{ flex: 1, minWidth: 0 }}>
            <h1
              className="font-display"
              style={{
                fontSize: 17,
                fontWeight: 700,
                color: hc,
                letterSpacing: "-0.3px",
              }}
            >
              {sectionTitles[activeSection]}
            </h1>
            <p style={{ fontSize: 12, color: muted }}>
              {new Date().toLocaleDateString("en-GB", {
                weekday: "short",
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </p>
          </div>

          {/* Search */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              padding: "8px 14px",
              borderRadius: 10,
              border: `1px solid ${border}`,
              background: darkMode
                ? "rgba(255,255,255,0.04)"
                : "rgba(255,255,255,0.7)",
              maxWidth: 220,
              flex: 1,
            }}
            className="dash-search"
          >
            <Search size={14} style={{ color: muted, flexShrink: 0 }} />
            <input
              placeholder="Search…"
              style={{
                background: "none",
                border: "none",
                outline: "none",
                fontSize: 13,
                color: hc,
                width: "100%",
                fontFamily: "var(--font-body)",
              }}
            />
          </div>

          {/* Notification */}
          <button
            style={{
              position: "relative",
              background: "none",
              border: `1px solid ${border}`,
              borderRadius: 9,
              width: 36,
              height: 36,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: muted,
              flexShrink: 0,
            }}
          >
            <Bell size={15} />
            <span
              style={{
                position: "absolute",
                top: 8,
                right: 8,
                width: 7,
                height: 7,
                borderRadius: "50%",
                background: "#8B5CF6",
                border: "1.5px solid " + bg,
              }}
            />
          </button>

          {/* Dark mode */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            style={{
              background: "none",
              border: `1px solid ${border}`,
              borderRadius: 9,
              width: 36,
              height: 36,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: muted,
              flexShrink: 0,
            }}
          >
            {darkMode ? <Sun size={15} /> : <Moon size={15} />}
          </button>

          {/* Avatar */}
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: "50%",
              background: "linear-gradient(135deg, #6D28D9, #3B82F6)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 14,
              fontWeight: 700,
              color: "#fff",
              fontFamily: "var(--font-display)",
              flexShrink: 0,
              cursor: "pointer",
            }}
          >
            {user?.name?.[0] ?? "M"}
          </div>
        </header>

        {/* Content */}
        <main style={{ flex: 1, padding: "28px 28px", overflowY: "auto" }}>
          {activeSection === "overview" && (
            <DashboardHome darkMode={darkMode} onSection={handleSection} />
          )}
          {activeSection === "courses" && (
            <CoursesSection darkMode={darkMode} />
          )}
          {activeSection === "projects" && (
            <ProjectsSection darkMode={darkMode} />
          )}
          {activeSection === "applications" && (
            <ApplicationsSection
              darkMode={darkMode}
              muted={muted}
              hc={hc}
              border={border}
            />
          )}
          {activeSection === "certificates" && (
            <CertificatesSection darkMode={darkMode} />
          )}
          {activeSection === "profile" && <Profile darkMode={darkMode} />}
          {activeSection === "messages" && (
            <MessagesSection
              darkMode={darkMode}
              hc={hc}
              muted={muted}
              border={border}
            />
          )}
          {activeSection === "settings" && (
            <SettingsSection
              darkMode={darkMode}
              hc={hc}
              muted={muted}
              border={border}
              setDarkMode={setDarkMode}
            />
          )}
        </main>
      </div>

      <style>{`
        .dash-sidebar-desktop { @media (max-width: 900px) { display: none; } }
        .dash-mobile-menu { @media (max-width: 900px) { display: flex !important; } }
        .dash-search { @media (max-width: 600px) { display: none !important; } }
      `}</style>
    </div>
  )
}

/* ── Section components ─────────────────────────────────────────────────── */

function CoursesSection({ darkMode }: { darkMode: boolean }) {
  const [filter, setFilter] = useState("all")
  const hc = darkMode ? "#F1F0FF" : "#0D0D2B"
  const muted = darkMode ? "rgba(241,240,255,0.5)" : "rgba(13,13,43,0.5)"
  const filters = ["all", "in-progress", "completed"]

  const filtered =
    filter === "all"
      ? allCourses
      : allCourses.filter((c) => c.status === filter)

  return (
    <div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 12,
          marginBottom: 24,
        }}
      >
        <div>
          <h2
            className="font-display"
            style={{
              fontSize: 20,
              fontWeight: 800,
              color: hc,
              letterSpacing: "-0.5px",
            }}
          >
            My Courses
          </h2>
          <p style={{ fontSize: 13, color: muted, marginTop: 4 }}>
            {allCourses.length} courses enrolled
          </p>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              style={{
                padding: "7px 16px",
                borderRadius: 100,
                fontSize: 12,
                fontWeight: 600,
                fontFamily: "var(--font-body)",
                cursor: "pointer",
                border:
                  filter === f
                    ? "1px solid rgba(139,92,246,0.4)"
                    : darkMode
                      ? "1px solid rgba(255,255,255,0.08)"
                      : "1px solid rgba(109,40,217,0.1)",
                background:
                  filter === f ? "rgba(139,92,246,0.15)" : "transparent",
                color: filter === f ? "#8B5CF6" : muted,
                textTransform: "capitalize",
              }}
            >
              {f.replace("-", " ")}
            </button>
          ))}
        </div>
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
          gap: 16,
        }}
      >
        {filtered.map((c) => (
          <CourseCard key={c.title} darkMode={darkMode} {...c} />
        ))}
      </div>
    </div>
  )
}

function ProjectsSection({ darkMode }: { darkMode: boolean }) {
  const hc = darkMode ? "#F1F0FF" : "#0D0D2B"
  const muted = darkMode ? "rgba(241,240,255,0.5)" : "rgba(13,13,43,0.5)"
  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h2
          className="font-display"
          style={{
            fontSize: 20,
            fontWeight: 800,
            color: hc,
            letterSpacing: "-0.5px",
          }}
        >
          My Projects
        </h2>
        <p style={{ fontSize: 13, color: muted, marginTop: 4 }}>
          {allProjects.length} active and completed projects
        </p>
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
          gap: 16,
        }}
      >
        {allProjects.map((p) => (
          <ProjectCard key={p.title} darkMode={darkMode} {...p} />
        ))}
      </div>
    </div>
  )
}

function CertificatesSection({ darkMode }: { darkMode: boolean }) {
  const hc = darkMode ? "#F1F0FF" : "#0D0D2B"
  const muted = darkMode ? "rgba(241,240,255,0.5)" : "rgba(13,13,43,0.5)"
  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h2
          className="font-display"
          style={{
            fontSize: 20,
            fontWeight: 800,
            color: hc,
            letterSpacing: "-0.5px",
          }}
        >
          Certificates
        </h2>
        <p style={{ fontSize: 13, color: muted, marginTop: 4 }}>
          2 earned · 1 in progress
        </p>
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
          gap: 16,
        }}
      >
        {allCertificates.map((c) => (
          <CertificateCard key={c.id} darkMode={darkMode} {...c} />
        ))}
      </div>
    </div>
  )
}

function ApplicationsSection({
  darkMode,
  muted,
  hc,
  border,
}: {
  darkMode: boolean
  muted: string
  hc: string
  border: string
}) {
  const statusColors: Record<string, string> = {
    approved: "#10B981",
    "under-review": "#F59E0B",
    "in-progress": "#3B82F6",
    rejected: "#EF4444",
  }
  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h2
          className="font-display"
          style={{
            fontSize: 20,
            fontWeight: 800,
            color: hc,
            letterSpacing: "-0.5px",
          }}
        >
          Applications
        </h2>
        <p style={{ fontSize: 13, color: muted, marginTop: 4 }}>
          Track your submitted applications and requests.
        </p>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {allApplications.map((a) => (
          <div
            key={a.title}
            className="card-hover"
            style={{
              padding: "20px 22px",
              borderRadius: 16,
              background: darkMode
                ? "rgba(255,255,255,0.04)"
                : "rgba(255,255,255,0.7)",
              backdropFilter: "blur(12px)",
              WebkitBackdropFilter: "blur(12px)",
              border: `1px solid ${border}`,
              display: "flex",
              alignItems: "center",
              gap: 18,
              flexWrap: "wrap",
            }}
          >
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 12,
                background: `${a.color}15`,
                border: `1px solid ${a.color}25`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 20,
                flexShrink: 0,
              }}
            >
              {a.type === "Academy Enrollment"
                ? "🎓"
                : a.type === "Job Application"
                  ? "💼"
                  : "🤝"}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div
                className="font-display"
                style={{
                  fontSize: 15,
                  fontWeight: 700,
                  color: hc,
                  marginBottom: 4,
                }}
              >
                {a.title}
              </div>
              <div style={{ fontSize: 12, color: muted }}>
                {a.type} · Applied {a.date}
              </div>
            </div>
            <span
              style={{
                fontSize: 12,
                fontWeight: 700,
                color: statusColors[a.status],
                background: `${statusColors[a.status]}15`,
                border: `1px solid ${statusColors[a.status]}30`,
                padding: "5px 14px",
                borderRadius: 100,
                flexShrink: 0,
                textTransform: "capitalize",
              }}
            >
              {a.status.replace("-", " ")}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

function MessagesSection({
  darkMode,
  hc,
  muted,
  border,
}: {
  darkMode: boolean
  hc: string
  muted: string
  border: string
}) {
  const conversations = [
    {
      name: "MARVEL-Tech Admin",
      msg: "Your application has been approved! Welcome aboard.",
      time: "2h ago",
      unread: true,
      avatar: "M",
    },
    {
      name: "Course Instructor",
      msg: "Great work on Module 7! Keep it up 🎉",
      time: "Yesterday",
      unread: true,
      avatar: "C",
    },
    {
      name: "Project Manager",
      msg: "Please review the latest design feedback.",
      time: "2 days ago",
      unread: false,
      avatar: "P",
    },
  ]
  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h2
          className="font-display"
          style={{
            fontSize: 20,
            fontWeight: 800,
            color: hc,
            letterSpacing: "-0.5px",
          }}
        >
          Messages
        </h2>
        <p style={{ fontSize: 13, color: muted, marginTop: 4 }}>
          3 conversations · 2 unread
        </p>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {conversations.map((c) => (
          <div
            key={c.name}
            className="card-hover"
            style={{
              padding: "18px 20px",
              borderRadius: 16,
              background: darkMode
                ? "rgba(255,255,255,0.04)"
                : "rgba(255,255,255,0.7)",
              backdropFilter: "blur(12px)",
              WebkitBackdropFilter: "blur(12px)",
              border: c.unread
                ? "1px solid rgba(139,92,246,0.25)"
                : `1px solid ${border}`,
              display: "flex",
              gap: 16,
              cursor: "pointer",
            }}
          >
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: "50%",
                background: c.unread
                  ? "linear-gradient(135deg, #6D28D9, #3B82F6)"
                  : darkMode
                    ? "rgba(255,255,255,0.08)"
                    : "rgba(109,40,217,0.08)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 15,
                fontWeight: 700,
                color: c.unread ? "#fff" : muted,
                fontFamily: "var(--font-display)",
                flexShrink: 0,
              }}
            >
              {c.avatar}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  marginBottom: 4,
                }}
              >
                <span
                  className="font-display"
                  style={{ fontSize: 14, fontWeight: 700, color: hc }}
                >
                  {c.name}
                </span>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    flexShrink: 0,
                  }}
                >
                  <span style={{ fontSize: 11, color: muted }}>{c.time}</span>
                  {c.unread && (
                    <span
                      style={{
                        width: 8,
                        height: 8,
                        borderRadius: "50%",
                        background: "#8B5CF6",
                      }}
                    />
                  )}
                </div>
              </div>
              <p
                style={{
                  fontSize: 13,
                  color: muted,
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
              >
                {c.msg}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function SettingsSection({
  darkMode,
  hc,
  muted,
  border,
  setDarkMode,
}: {
  darkMode: boolean
  hc: string
  muted: string
  border: string
  setDarkMode: (v: boolean) => void
}) {
  const cardBg = darkMode ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.7)"
  const toggleStyle = (on: boolean) => ({
    width: 44,
    height: 24,
    borderRadius: 12,
    background: on
      ? "linear-gradient(90deg, #6D28D9, #8B5CF6)"
      : darkMode
        ? "rgba(255,255,255,0.1)"
        : "rgba(109,40,217,0.1)",
    position: "relative" as const,
    cursor: "pointer",
    border: "none",
    transition: "all 0.25s",
    flexShrink: 0,
  })
  const knobStyle = (on: boolean) => ({
    position: "absolute" as const,
    top: 3,
    left: on ? 23 : 3,
    width: 18,
    height: 18,
    borderRadius: "50%",
    background: "#fff",
    transition: "left 0.25s",
    boxShadow: "0 1px 4px rgba(0,0,0,0.2)",
  })

  const [notifs, setNotifs] = useState(true)
  const [email, setEmailNotif] = useState(true)
  const [public_, setPublic] = useState(false)

  const Row = ({
    label,
    desc,
    on,
    toggle,
  }: {
    label: string
    desc: string
    on: boolean
    toggle: () => void
  }) => (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 16,
        padding: "16px 0",
        borderBottom: `1px solid ${border}`,
      }}
    >
      <div>
        <div
          style={{ fontSize: 14, fontWeight: 600, color: hc, marginBottom: 3 }}
        >
          {label}
        </div>
        <div style={{ fontSize: 12.5, color: muted }}>{desc}</div>
      </div>
      <button style={toggleStyle(on)} onClick={toggle}>
        <div style={knobStyle(on)} />
      </button>
    </div>
  )

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h2
          className="font-display"
          style={{
            fontSize: 20,
            fontWeight: 800,
            color: hc,
            letterSpacing: "-0.5px",
          }}
        >
          Settings
        </h2>
        <p style={{ fontSize: 13, color: muted, marginTop: 4 }}>
          Manage your preferences and account settings.
        </p>
      </div>

      {[
        {
          title: "Appearance",
          rows: [
            {
              label: "Dark Mode",
              desc: "Use dark theme across the dashboard",
              on: darkMode,
              toggle: () => setDarkMode(!darkMode),
            },
          ],
        },
        {
          title: "Notifications",
          rows: [
            {
              label: "Push Notifications",
              desc: "Get notified about activity and updates",
              on: notifs,
              toggle: () => setNotifs((v) => !v),
            },
            {
              label: "Email Notifications",
              desc: "Receive weekly summaries and course updates",
              on: email,
              toggle: () => setEmailNotif((v) => !v),
            },
          ],
        },
        {
          title: "Privacy",
          rows: [
            {
              label: "Public Profile",
              desc: "Allow others to find your profile in the directory",
              on: public_,
              toggle: () => setPublic((v) => !v),
            },
          ],
        },
      ].map((section) => (
        <div
          key={section.title}
          style={{
            marginBottom: 20,
            padding: "24px",
            borderRadius: 18,
            background: cardBg,
            backdropFilter: "blur(12px)",
            WebkitBackdropFilter: "blur(12px)",
            border: `1px solid ${border}`,
          }}
        >
          <h3
            className="font-display"
            style={{
              fontSize: 15,
              fontWeight: 700,
              color: hc,
              marginBottom: 4,
            }}
          >
            {section.title}
          </h3>
          {section.rows.map((r) => (
            <Row key={r.label} {...r} />
          ))}
        </div>
      ))}

      {/* Danger zone */}
      <div
        style={{
          padding: "24px",
          borderRadius: 18,
          border: "1px solid rgba(239,68,68,0.2)",
          background: "rgba(239,68,68,0.04)",
        }}
      >
        <h3
          className="font-display"
          style={{
            fontSize: 15,
            fontWeight: 700,
            color: "#EF4444",
            marginBottom: 4,
          }}
        >
          Danger Zone
        </h3>
        <p style={{ fontSize: 13, color: muted, marginBottom: 16 }}>
          Permanently delete your account and all associated data. This cannot
          be undone.
        </p>
        <button
          style={{
            padding: "10px 20px",
            borderRadius: 10,
            background: "transparent",
            border: "1px solid rgba(239,68,68,0.4)",
            color: "#EF4444",
            fontSize: 13,
            fontWeight: 700,
            cursor: "pointer",
            fontFamily: "var(--font-body)",
          }}
        >
          Delete Account
        </button>
      </div>
    </div>
  )
}
