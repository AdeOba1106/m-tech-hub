import { Download, Award, ExternalLink } from "lucide-react"

interface Props {
  darkMode: boolean
  title: string
  issueDate: string
  status: "earned" | "in-progress"
  id: string
  color?: string
}

export default function CertificateCard({
  darkMode,
  title,
  issueDate,
  status,
  id,
  color = "#D4AF37",
}: Props) {
  const hc = darkMode ? "#F1F0FF" : "#0D0D2B"
  const muted = darkMode ? "rgba(241,240,255,0.5)" : "rgba(13,13,43,0.5)"
  const border = darkMode ? "rgba(255,255,255,0.07)" : "rgba(109,40,217,0.09)"

  return (
    <div
      className="card-hover"
      style={{
        borderRadius: 18,
        overflow: "hidden",
        border: `1px solid ${
          status === "earned" ? "rgba(212,175,55,0.25)" : border
        }`,
        background: darkMode
          ? "rgba(255,255,255,0.04)"
          : "rgba(255,255,255,0.7)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        position: "relative",
      }}
    >
      {/* Certificate preview header */}
      <div
        style={{
          padding: "24px 24px 20px",
          background: `linear-gradient(135deg, ${
            status === "earned"
              ? "rgba(212,175,55,0.15)"
              : "rgba(139,92,246,0.1)"
          }, rgba(37,99,235,0.08))`,
          borderBottom: `1px solid ${
            status === "earned" ? "rgba(212,175,55,0.15)" : border
          }`,
          textAlign: "center",
          position: "relative",
        }}
      >
        {/* Decorative lines */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 2,
            background:
              status === "earned"
                ? "linear-gradient(90deg, transparent, #D4AF37, transparent)"
                : `linear-gradient(90deg, transparent, ${color}, transparent)`,
          }}
        />

        <div
          style={{
            width: 56,
            height: 56,
            borderRadius: "50%",
            background:
              status === "earned"
                ? "linear-gradient(135deg, #D4AF37, #F5D061)"
                : "rgba(139,92,246,0.2)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "0 auto 12px",
            boxShadow:
              status === "earned" ? "0 6px 24px rgba(212,175,55,0.3)" : "none",
          }}
        >
          <Award
            size={26}
            style={{ color: status === "earned" ? "#07071A" : "#8B5CF6" }}
          />
        </div>

        <div
          style={{
            fontSize: 10,
            fontWeight: 700,
            letterSpacing: "0.12em",
            color: status === "earned" ? "#D4AF37" : muted,
            marginBottom: 6,
            textTransform: "uppercase",
          }}
        >
          {status === "earned" ? "Certificate of Completion" : "In Progress"}
        </div>

        <h4
          className="font-display"
          style={{
            fontSize: 15,
            fontWeight: 700,
            color: hc,
            letterSpacing: "-0.2px",
            lineHeight: 1.3,
          }}
        >
          {title}
        </h4>
      </div>

      {/* Footer */}
      <div style={{ padding: "16px 20px" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 14,
          }}
        >
          <div>
            <div style={{ fontSize: 11, color: muted, marginBottom: 2 }}>
              {status === "earned" ? "Issued" : "Est. completion"}
            </div>
            <div style={{ fontSize: 13, fontWeight: 600, color: hc }}>
              {issueDate}
            </div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 11, color: muted, marginBottom: 2 }}>
              Certificate ID
            </div>
            <div
              style={{
                fontSize: 12,
                fontWeight: 600,
                color: "#8B5CF6",
                fontFamily: "monospace",
              }}
            >
              {id}
            </div>
          </div>
        </div>

        <div style={{ display: "flex", gap: 8 }}>
          {status === "earned" ? (
            <>
              <button
                style={{
                  flex: 1,
                  padding: "9px",
                  borderRadius: 10,
                  background: "linear-gradient(135deg, #D4AF37, #F5D061)",
                  color: "#07071A",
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
                <Download size={13} /> Download
              </button>
              <button
                style={{
                  flex: 1,
                  padding: "9px",
                  borderRadius: 10,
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
                <ExternalLink size={13} /> Share
              </button>
            </>
          ) : (
            <button
              style={{
                width: "100%",
                padding: "9px",
                borderRadius: 10,
                background: "rgba(139,92,246,0.12)",
                color: "#8B5CF6",
                fontSize: 12,
                fontWeight: 700,
                border: "1px solid rgba(139,92,246,0.25)",
                cursor: "pointer",
                fontFamily: "var(--font-body)",
              }}
            >
              Continue Course →
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
