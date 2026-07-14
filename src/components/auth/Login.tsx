import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { useAuth } from "../../context/AuthContext"

interface Props {
  darkMode: boolean
}

export default function Login({ darkMode }: Props) {
  const { login } = useAuth()
  const navigate = useNavigate()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [remember, setRemember] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [showPass, setShowPass] = useState(false)

  const hc = darkMode ? "#F1F0FF" : "#0D0D2B"
  const muted = darkMode ? "rgba(241,240,255,0.5)" : "rgba(13,13,43,0.5)"
  const cardBg = darkMode ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.85)"
  const inputBg = darkMode ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.9)"
  const border = darkMode ? "rgba(255,255,255,0.08)" : "rgba(109,40,217,0.12)"

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email || !password) {
      setError("Please fill in all fields.")
      return
    }
    setError("")
    setLoading(true)
    try {
      await login(email, password)
      navigate("/dashboard")
    } catch {
      setError("Invalid credentials. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Ambient orbs */}
      <div
        style={{
          position: "fixed",
          width: 600,
          height: 600,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(109,40,217,0.18) 0%, transparent 70%)",
          top: -200,
          left: -150,
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "fixed",
          width: 500,
          height: 500,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(37,99,235,0.12) 0%, transparent 70%)",
          bottom: -100,
          right: -100,
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "fixed",
          width: 300,
          height: 300,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(212,175,55,0.08) 0%, transparent 70%)",
          top: "60%",
          left: "60%",
          pointerEvents: "none",
        }}
      />

      {/* Card */}
      <div
        style={{
          width: "100%",
          maxWidth: 460,
          background: cardBg,
          backdropFilter: "blur(24px)",
          WebkitBackdropFilter: "blur(24px)",
          border: `1px solid ${border}`,
          borderRadius: 24,
          padding: "40px",
          position: "relative",
          zIndex: 1,
          boxShadow: darkMode
            ? "0 24px 80px rgba(0,0,0,0.4)"
            : "0 24px 80px rgba(109,40,217,0.1)",
        }}
      >
        {/* Logo */}
        <Link
          to="/"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            textDecoration: "none",
            marginBottom: 36,
          }}
        >
          <div
            style={{
              width: 38,
              height: 38,
              borderRadius: 10,
              background: "linear-gradient(135deg, #6D28D9, #3B82F6)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 4px 16px rgba(109,40,217,0.35)",
            }}
          >
            <span
              style={{
                color: "#fff",
                fontFamily: "var(--font-display)",
                fontWeight: 800,
                fontSize: 16,
              }}
            >
              M
            </span>
          </div>
          <span
            className="font-display"
            style={{ fontWeight: 800, fontSize: 17, color: hc }}
          >
            MARVEL<span style={{ color: "#8B5CF6" }}>-Tech</span>
          </span>
        </Link>

        {/* Heading */}
        <div style={{ marginBottom: 32 }}>
          <h1
            className="font-display"
            style={{
              fontSize: 28,
              fontWeight: 800,
              letterSpacing: "-0.8px",
              color: hc,
              marginBottom: 8,
            }}
          >
            Welcome back 👋
          </h1>
          <p style={{ fontSize: 14, color: muted, lineHeight: 1.6 }}>
            Sign in to your MARVEL-Tech account to continue.
          </p>
        </div>

        {/* Google SSO placeholder */}
        <button
          type="button"
          style={{
            width: "100%",
            padding: "13px",
            borderRadius: 12,
            border: `1px solid ${border}`,
            background: inputBg,
            color: hc,
            fontSize: 14,
            fontWeight: 600,
            fontFamily: "var(--font-body)",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 10,
            marginBottom: 24,
            transition: "all 0.2s",
          }}
          onMouseEnter={(e) => {
            ;(e.currentTarget as HTMLButtonElement).style.background =
              "rgba(139,92,246,0.08)"
            ;(e.currentTarget as HTMLButtonElement).style.borderColor =
              "rgba(139,92,246,0.3)"
          }}
          onMouseLeave={(e) => {
            ;(e.currentTarget as HTMLButtonElement).style.background = inputBg
            ;(e.currentTarget as HTMLButtonElement).style.borderColor = border
          }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24">
            <path
              fill="#4285F4"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
              fill="#34A853"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="#FBBC05"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
            />
            <path
              fill="#EA4335"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
            />
          </svg>
          Continue with Google
        </button>

        {/* Divider */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            marginBottom: 24,
          }}
        >
          <div
            style={{
              flex: 1,
              height: 1,
              background: darkMode
                ? "rgba(255,255,255,0.06)"
                : "rgba(109,40,217,0.08)",
            }}
          />
          <span style={{ fontSize: 12, color: muted, fontWeight: 500 }}>
            or sign in with email
          </span>
          <div
            style={{
              flex: 1,
              height: 1,
              background: darkMode
                ? "rgba(255,255,255,0.06)"
                : "rgba(109,40,217,0.08)",
            }}
          />
        </div>

        {/* Error */}
        {error && (
          <div
            style={{
              padding: "10px 14px",
              borderRadius: 10,
              background: "rgba(239,68,68,0.1)",
              border: "1px solid rgba(239,68,68,0.25)",
              color: "#EF4444",
              fontSize: 13,
              fontWeight: 500,
              marginBottom: 20,
            }}
          >
            {error}
          </div>
        )}

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          style={{ display: "flex", flexDirection: "column", gap: 18 }}
        >
          <AuthInput
            label="Email Address"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={setEmail}
            darkMode={darkMode}
            inputBg={inputBg}
            border={border}
            hc={hc}
          />
          <div>
            <AuthInput
              label="Password"
              type={showPass ? "text" : "password"}
              placeholder="••••••••"
              value={password}
              onChange={setPassword}
              darkMode={darkMode}
              inputBg={inputBg}
              border={border}
              hc={hc}
              suffix={
                <button
                  type="button"
                  onClick={() => setShowPass((s) => !s)}
                  style={{
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    color: muted,
                    fontSize: 12,
                    fontWeight: 600,
                    padding: 0,
                  }}
                >
                  {showPass ? "Hide" : "Show"}
                </button>
              }
            />
          </div>

          {/* Remember + Forgot */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <label
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                cursor: "pointer",
                fontSize: 13,
                color: muted,
                fontWeight: 500,
              }}
            >
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                style={{ accentColor: "#8B5CF6", width: 15, height: 15 }}
              />
              Remember me
            </label>
            <Link
              to="#"
              style={{
                fontSize: 13,
                color: "#8B5CF6",
                textDecoration: "none",
                fontWeight: 600,
              }}
            >
              Forgot password?
            </Link>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              padding: "15px",
              borderRadius: 12,
              background: loading
                ? "rgba(109,40,217,0.5)"
                : "linear-gradient(135deg, #6D28D9, #8B5CF6)",
              color: "#fff",
              fontSize: 15,
              fontWeight: 700,
              fontFamily: "var(--font-display)",
              border: "none",
              cursor: loading ? "not-allowed" : "pointer",
              transition: "all 0.3s",
              boxShadow: loading ? "none" : "0 6px 24px rgba(109,40,217,0.35)",
              marginTop: 4,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
            }}
            onMouseEnter={(e) => {
              if (!loading)
                (e.currentTarget as HTMLButtonElement).style.transform =
                  "translateY(-1px)"
            }}
            onMouseLeave={(e) => {
              ;(e.currentTarget as HTMLButtonElement).style.transform = "none"
            }}
          >
            {loading ? (
              <>
                <span
                  style={{
                    width: 16,
                    height: 16,
                    borderRadius: "50%",
                    border: "2px solid rgba(255,255,255,0.3)",
                    borderTopColor: "#fff",
                    animation: "spin 0.7s linear infinite",
                    display: "inline-block",
                  }}
                />
                Signing in…
              </>
            ) : (
              "Sign In →"
            )}
          </button>
        </form>

        {/* Footer link */}
        <p
          style={{
            textAlign: "center",
            marginTop: 24,
            fontSize: 13,
            color: muted,
          }}
        >
          Don't have an account?{" "}
          <Link
            to="/signup"
            style={{
              color: "#8B5CF6",
              textDecoration: "none",
              fontWeight: 700,
            }}
          >
            Create one
          </Link>
        </p>
      </div>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  )
}

function AuthInput({
  label,
  type,
  placeholder,
  value,
  onChange,
  darkMode,
  inputBg,
  border,
  hc,
  suffix,
}: {
  label: string
  type: string
  placeholder: string
  value: string
  onChange: (v: string) => void
  darkMode: boolean
  inputBg: string
  border: string
  hc: string
  suffix?: React.ReactNode
}) {
  const [focused, setFocused] = useState(false)
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
      <label
        style={{
          fontSize: 13,
          fontWeight: 600,
          color: darkMode ? "rgba(241,240,255,0.7)" : "rgba(13,13,43,0.7)",
          fontFamily: "var(--font-body)",
        }}
      >
        {label}
      </label>
      <div style={{ position: "relative" }}>
        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={{
            width: "100%",
            padding: suffix ? "13px 60px 13px 16px" : "13px 16px",
            borderRadius: 12,
            border: `1px solid ${focused ? "rgba(139,92,246,0.6)" : border}`,
            background: inputBg,
            color: hc,
            fontSize: 14,
            fontFamily: "var(--font-body)",
            outline: "none",
            transition: "all 0.25s",
            boxShadow: focused ? "0 0 0 3px rgba(139,92,246,0.1)" : "none",
          }}
        />
        {suffix && (
          <div
            style={{
              position: "absolute",
              right: 14,
              top: "50%",
              transform: "translateY(-50%)",
            }}
          >
            {suffix}
          </div>
        )}
      </div>
    </div>
  )
}
