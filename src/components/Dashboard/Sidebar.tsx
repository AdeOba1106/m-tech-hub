import { Link } from "react-router-dom"
import {
  LayoutDashboard,
  BookOpen,
  FolderKanban,
  FileText,
  MessageSquare,
  Award,
  User,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Zap,
} from "lucide-react"
import { useAuth } from "../../context/AuthContext"

interface Props {
  darkMode: boolean
  collapsed: boolean
  onToggle: () => void
  activeSection: string
  onSection: (s: string) => void
}

const navItems = [
  { id: "overview", label: "Dashboard", icon: LayoutDashboard },
  { id: "courses", label: "Courses", icon: BookOpen },
  { id: "projects", label: "Projects", icon: FolderKanban },
  { id: "applications", label: "Applications", icon: FileText },
  { id: "messages", label: "Messages", icon: MessageSquare, badge: 3 },
  { id: "certificates", label: "Certificates", icon: Award },
  { id: "profile", label: "Profile", icon: User },
  { id: "settings", label: "Settings", icon: Settings },
]

export default function Sidebar({
  darkMode,
  collapsed,
  onToggle,
  activeSection,
  onSection,
}: Props) {
  const { user, logout } = useAuth()

  const bg = darkMode ? "rgba(13,13,43,0.95)" : "rgba(248,247,255,0.95)"
  const border = darkMode ? "rgba(255,255,255,0.06)" : "rgba(109,40,217,0.08)"
  const hc = darkMode ? "#F1F0FF" : "#0D0D2B"
  const muted = darkMode ? "rgba(241,240,255,0.45)" : "rgba(13,13,43,0.45)"

  return (
    <aside
      style={{
        width: collapsed ? 72 : 240,
        flexShrink: 0,
        background: bg,
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        borderRight: `1px solid ${border}`,
        display: "flex",
        flexDirection: "column",
        height: "100vh",
        position: "sticky",
        top: 0,
        transition: "width 0.3s cubic-bezier(0.4,0,0.2,1)",
        overflow: "hidden",
        zIndex: 50,
      }}
    >
      {/* Logo */}
      <div
        style={{
          padding: collapsed ? "20px 0" : "20px 20px",
          display: "flex",
          alignItems: "center",
          justifyContent: collapsed ? "center" : "space-between",
          borderBottom: `1px solid ${border}`,
          minHeight: 72,
        }}
      >
        {!collapsed && (
          <Link
            to="/"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              textDecoration: "none",
            }}
          >
            <div
              style={{
                width: 32,
                height: 32,
                borderRadius: 8,
                background: "linear-gradient(135deg, #6D28D9, #3B82F6)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <span
                style={{
                  color: "#fff",
                  fontFamily: "var(--font-display)",
                  fontWeight: 800,
                  fontSize: 14,
                }}
              >
                M
              </span>
            </div>
            <span
              className="font-display"
              style={{
                fontWeight: 800,
                fontSize: 15,
                color: hc,
                whiteSpace: "nowrap",
              }}
            >
              MARVEL<span style={{ color: "#8B5CF6" }}>-Tech</span>
            </span>
          </Link>
        )}
        {collapsed && (
          <div
            style={{
              width: 32,
              height: 32,
              borderRadius: 8,
              background: "linear-gradient(135deg, #6D28D9, #3B82F6)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span
              style={{
                color: "#fff",
                fontFamily: "var(--font-display)",
                fontWeight: 800,
                fontSize: 14,
              }}
            >
              M
            </span>
          </div>
        )}
        {!collapsed && (
          <button
            onClick={onToggle}
            style={{
              background: "none",
              border: `1px solid ${border}`,
              borderRadius: 8,
              width: 28,
              height: 28,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: muted,
              flexShrink: 0,
              transition: "all 0.2s",
            }}
          >
            <ChevronLeft size={14} />
          </button>
        )}
      </div>

      {/* Nav items */}
      <nav
        style={{
          flex: 1,
          padding: "12px 0",
          overflowY: "auto",
          overflowX: "hidden",
        }}
      >
        {navItems.map(({ id, label, icon: Icon, badge }) => {
          const isActive = activeSection === id
          return (
            <button
              key={id}
              onClick={() => onSection(id)}
              title={collapsed ? label : undefined}
              style={{
                width: "100%",
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: collapsed ? "11px 0" : "11px 16px",
                justifyContent: collapsed ? "center" : "flex-start",
                border: "none",
                background: isActive
                  ? darkMode
                    ? "rgba(139,92,246,0.15)"
                    : "rgba(109,40,217,0.08)"
                  : "transparent",
                borderLeft: isActive
                  ? "2px solid #8B5CF6"
                  : "2px solid transparent",
                cursor: "pointer",
                transition: "all 0.2s",
                position: "relative",
              }}
              onMouseEnter={(e) => {
                if (!isActive)
                  (e.currentTarget as HTMLButtonElement).style.background =
                    darkMode
                      ? "rgba(255,255,255,0.04)"
                      : "rgba(109,40,217,0.04)"
              }}
              onMouseLeave={(e) => {
                if (!isActive)
                  (e.currentTarget as HTMLButtonElement).style.background =
                    "transparent"
              }}
            >
              <Icon
                size={18}
                style={{
                  color: isActive ? "#8B5CF6" : muted,
                  flexShrink: 0,
                  transition: "color 0.2s",
                }}
              />
              {!collapsed && (
                <>
                  <span
                    style={{
                      fontSize: 13.5,
                      fontWeight: isActive ? 600 : 500,
                      color: isActive ? hc : muted,
                      whiteSpace: "nowrap",
                      transition: "color 0.2s",
                      fontFamily: "var(--font-body)",
                    }}
                  >
                    {label}
                  </span>
                  {badge && (
                    <span
                      style={{
                        marginLeft: "auto",
                        minWidth: 20,
                        height: 20,
                        borderRadius: 10,
                        background: "#8B5CF6",
                        color: "#fff",
                        fontSize: 11,
                        fontWeight: 700,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        padding: "0 6px",
                      }}
                    >
                      {badge}
                    </span>
                  )}
                </>
              )}
              {collapsed && badge && (
                <span
                  style={{
                    position: "absolute",
                    top: 8,
                    right: 12,
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    background: "#8B5CF6",
                  }}
                />
              )}
            </button>
          )
        })}
      </nav>

      {/* User & logout */}
      <div style={{ borderTop: `1px solid ${border}`, padding: "12px 0" }}>
        {/* Upgrade banner */}
        {!collapsed && (
          <div
            style={{
              margin: "0 12px 12px",
              padding: "12px",
              borderRadius: 12,
              background:
                "linear-gradient(135deg, rgba(109,40,217,0.2), rgba(59,130,246,0.15))",
              border: "1px solid rgba(139,92,246,0.25)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                marginBottom: 6,
              }}
            >
              <Zap size={13} style={{ color: "#D4AF37" }} />
              <span
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  color: "#D4AF37",
                  letterSpacing: "0.05em",
                }}
              >
                UPGRADE PRO
              </span>
            </div>
            <p
              style={{
                fontSize: 11.5,
                color: muted,
                lineHeight: 1.5,
                marginBottom: 10,
              }}
            >
              Unlock all courses, certificates, and priority support.
            </p>
            <button
              style={{
                width: "100%",
                padding: "7px",
                borderRadius: 8,
                background: "linear-gradient(135deg, #D4AF37, #F5D061)",
                color: "#07071A",
                fontSize: 11,
                fontWeight: 700,
                border: "none",
                cursor: "pointer",
                fontFamily: "var(--font-display)",
              }}
            >
              Upgrade Now
            </button>
          </div>
        )}

        {/* User row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: collapsed ? "10px 0" : "10px 16px",
            justifyContent: collapsed ? "center" : "flex-start",
          }}
        >
          <div
            style={{
              width: 34,
              height: 34,
              borderRadius: "50%",
              background: "linear-gradient(135deg, #6D28D9, #3B82F6)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
              fontSize: 13,
              fontWeight: 700,
              color: "#fff",
              fontFamily: "var(--font-display)",
            }}
          >
            {user?.name?.[0] ?? "M"}
          </div>
          {!collapsed && (
            <div style={{ flex: 1, minWidth: 0 }}>
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 700,
                  color: hc,
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
              >
                {user?.name}
              </div>
              <div
                style={{
                  fontSize: 11,
                  color: muted,
                  textTransform: "capitalize",
                }}
              >
                {user?.accountType}
              </div>
            </div>
          )}
        </div>

        {/* Logout */}
        <button
          onClick={logout}
          style={{
            width: "100%",
            display: "flex",
            alignItems: "center",
            gap: 12,
            padding: collapsed ? "10px 0" : "10px 16px",
            justifyContent: collapsed ? "center" : "flex-start",
            border: "none",
            background: "transparent",
            cursor: "pointer",
            transition: "all 0.2s",
          }}
          onMouseEnter={(e) => {
            ;(e.currentTarget as HTMLButtonElement).style.background =
              "rgba(239,68,68,0.08)"
          }}
          onMouseLeave={(e) => {
            ;(e.currentTarget as HTMLButtonElement).style.background =
              "transparent"
          }}
        >
          <LogOut
            size={16}
            style={{ color: "rgba(239,68,68,0.7)", flexShrink: 0 }}
          />
          {!collapsed && (
            <span
              style={{
                fontSize: 13,
                fontWeight: 500,
                color: "rgba(239,68,68,0.7)",
                fontFamily: "var(--font-body)",
              }}
            >
              Logout
            </span>
          )}
        </button>
      </div>

      {/* Collapsed toggle at bottom */}
      {collapsed && (
        <button
          onClick={onToggle}
          style={{
            width: "100%",
            padding: "10px 0",
            border: "none",
            borderTop: `1px solid ${border}`,
            background: "transparent",
            cursor: "pointer",
            display: "flex",
            justifyContent: "center",
            color: muted,
          }}
        >
          <ChevronRight size={16} />
        </button>
      )}
    </aside>
  )
}
