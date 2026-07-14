import { Calendar, ExternalLink } from "lucide-react"

interface Props {
  darkMode: boolean
  title: string
  role: string
  status: "under-review" | "approved" | "in-progress" | "completed" | "rejected"
  progress: number
  deadline: string
  category: string
  color: string
  compact?: boolean
}

export default function ProjectCard({
  darkMode,
  title,
  role,
  status,
  progress,
  deadline,
  category,
  color,
  compact,
}: Props) {
  const hc = darkMode ? "#F1F0FF" : "#0D0D2B"
  const muted = darkMode ? "rgba(241,240,255,0.5)" : "rgba(13,13,43,0.5)"
  const cardBg = darkMode ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.7)"
  const border = darkMode ? "rgba(255,255,255,0.07)" : "rgba(109,40,217,0.09)"

  const statusConfig = {
    "under-review": {
      label: "Under Review",
      color: "#F59E0B",
      bg: "rgba(245,158,11,0.12)",
    },
    approved: {
      label: "Approved",
      color: "#10B981",
      bg: "rgba(16,185,129,0.12)",
    },
    "in-progress": {
      label: "In Progress",
      color: "#3B82F6",
      bg: "rgba(59,130,246,0.12)",
    },
    completed: {
      label: "Completed",
      color: "#8B5CF6",
      bg: "rgba(139,92,246,0.12)",
    },
    rejected: {
      label: "Rejected",
      color: "#EF4444",
      bg: "rgba(239,68,68,0.12)",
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

      <div
        style={{
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
          gap: 12,
          marginBottom: 12,
        }}
      >
        <div style={{ minWidth: 0 }}>
          <h4
            className="font-display"
            style={{
              fontSize: compact ? 14 : 15,
              fontWeight: 700,
              color: hc,
              letterSpacing: "-0.2px",
              marginBottom: 4,
            }}
          >
            {title}
          </h4>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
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
            <span style={{ fontSize: 11, color: muted, fontWeight: 500 }}>
              Role:{" "}
              <strong
                style={{
                  color: darkMode
                    ? "rgba(241,240,255,0.7)"
                    : "rgba(13,13,43,0.7)",
                }}
              >
                {role}
              </strong>
            </span>
          </div>
        </div>
        <span
          style={{
            fontSize: 11,
            fontWeight: 700,
            color: sc.color,
            background: sc.bg,
            padding: "4px 10px",
            borderRadius: 100,
            border: `1px solid ${sc.color}30`,
            whiteSpace: "nowrap",
            flexShrink: 0,
          }}
        >
          {sc.label}
        </span>
      </div>

      <div style={{ marginBottom: 12 }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: 5,
          }}
        >
          <span style={{ fontSize: 11.5, color: muted }}>Progress</span>
          <span style={{ fontSize: 11.5, color, fontWeight: 700 }}>
            {progress}%
          </span>
        </div>
        <div
          style={{
            height: 5,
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
              background: `linear-gradient(90deg, ${color}, ${color}aa)`,
            }}
          />
        </div>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
          <Calendar size={12} style={{ color: muted }} />
          <span style={{ fontSize: 11.5, color: muted, fontWeight: 500 }}>
            Due {deadline}
          </span>
        </div>
        {!compact && (
          <button
            style={{
              display: "flex",
              alignItems: "center",
              gap: 5,
              background: "none",
              border: "none",
              cursor: "pointer",
              color: "#8B5CF6",
              fontSize: 12,
              fontWeight: 600,
            }}
          >
            <ExternalLink size={12} /> View Details
          </button>
        )}
      </div>
    </div>
  )
}
