import { Play, Eye, CheckCircle } from "lucide-react"

interface Props {
  darkMode: boolean
  title: string
  category: string
  progress: number
  color: string
  modules: number
  completed: number
  status: "in-progress" | "completed" | "not-started"
  compact?: boolean
}

export default function CourseCard({
  darkMode,
  title,
  category,
  progress,
  color,
  modules,
  completed,
  status,
  compact,
}: Props) {
  const hc = darkMode ? "#F1F0FF" : "#0D0D2B"
  const muted = darkMode ? "rgba(241,240,255,0.5)" : "rgba(13,13,43,0.5)"
  const cardBg = darkMode ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.7)"
  const border = darkMode ? "rgba(255,255,255,0.07)" : "rgba(109,40,217,0.09)"

  const statusConfig = {
    "in-progress": {
      label: "In Progress",
      color: "#3B82F6",
      bg: "rgba(59,130,246,0.12)",
    },
    completed: {
      label: "Completed",
      color: "#10B981",
      bg: "rgba(16,185,129,0.12)",
    },
    "not-started": {
      label: "Not Started",
      color: muted,
      bg: darkMode ? "rgba(255,255,255,0.05)" : "rgba(109,40,217,0.05)",
    },
  }
  const sc = statusConfig[status]

  return (
    <div
      className="card-hover"
      style={{
        padding: compact ? "16px" : "22px",
        borderRadius: 16,
        background: cardBg,
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        border: `1px solid ${border}`,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Color top strip */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 2,
          background: `linear-gradient(90deg, ${color}, transparent)`,
          opacity: 0.6,
        }}
      />

      <div style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
        {/* Icon */}
        <div
          style={{
            width: compact ? 40 : 48,
            height: compact ? 40 : 48,
            borderRadius: 12,
            background: `${color}15`,
            border: `1px solid ${color}25`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
            fontSize: compact ? 18 : 22,
            color,
          }}
        >
          {status === "completed" ? (
            <CheckCircle size={compact ? 18 : 22} />
          ) : (
            "◈"
          )}
        </div>

        <div style={{ flex: 1, minWidth: 0 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              marginBottom: compact ? 4 : 6,
            }}
          >
            <h4
              className="font-display"
              style={{
                fontSize: compact ? 14 : 15,
                fontWeight: 700,
                color: hc,
                letterSpacing: "-0.2px",
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
            >
              {title}
            </h4>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              marginBottom: compact ? 10 : 12,
              flexWrap: "wrap",
            }}
          >
            <span
              style={{
                fontSize: 11,
                fontWeight: 600,
                color,
                background: `${color}12`,
                border: `1px solid ${color}25`,
                padding: "2px 8px",
                borderRadius: 100,
              }}
            >
              {category}
            </span>
            <span
              style={{
                fontSize: 11,
                color: sc.color,
                background: sc.bg,
                padding: "2px 8px",
                borderRadius: 100,
                fontWeight: 600,
                border: `1px solid ${sc.color}30`,
              }}
            >
              {sc.label}
            </span>
          </div>

          {/* Progress bar */}
          <div style={{ marginBottom: compact ? 0 : 12 }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: 6,
              }}
            >
              <span style={{ fontSize: 11.5, color: muted, fontWeight: 500 }}>
                {completed}/{modules} modules
              </span>
              <span style={{ fontSize: 11.5, color, fontWeight: 700 }}>
                {progress}%
              </span>
            </div>
            <div
              style={{
                height: 6,
                borderRadius: 3,
                background: darkMode
                  ? "rgba(255,255,255,0.07)"
                  : "rgba(109,40,217,0.08)",
              }}
            >
              <div
                style={{
                  width: `${progress}%`,
                  height: "100%",
                  borderRadius: 3,
                  background: `linear-gradient(90deg, ${color}, ${color}cc)`,
                  transition: "width 0.6s ease",
                }}
              />
            </div>
          </div>

          {!compact && (
            <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
              <button
                style={{
                  flex: 1,
                  padding: "8px",
                  borderRadius: 9,
                  background: `linear-gradient(135deg, ${color}, ${color}cc)`,
                  color: "#fff",
                  fontSize: 12,
                  fontWeight: 700,
                  border: "none",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 6,
                  fontFamily: "var(--font-body)",
                }}
              >
                <Play size={12} />
                {status === "completed" ? "Review" : "Continue"}
              </button>
              <button
                style={{
                  flex: 1,
                  padding: "8px",
                  borderRadius: 9,
                  background: "transparent",
                  color: muted,
                  fontSize: 12,
                  fontWeight: 600,
                  border: `1px solid ${border}`,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 6,
                  fontFamily: "var(--font-body)",
                }}
              >
                <Eye size={12} />
                View Course
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
