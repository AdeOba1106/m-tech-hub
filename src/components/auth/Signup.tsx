import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { useAuth, type AccountType } from "../../context/AuthContext"

interface Props {
  darkMode: boolean
}

const accountTypes: {
  value: AccountType
  label: string
  icon: string
  desc: string
}[] = [
  {
    value: "student",
    label: "Student",
    icon: "🎓",
    desc: "Learning & training",
  },
  { value: "partner", label: "Partner", icon: "🤝", desc: "Agency / company" },
  { value: "client", label: "Client", icon: "◈", desc: "Hire for projects" },
  {
    value: "freelancer",
    label: "Freelancer",
    icon: "⚡",
    desc: "Work on projects",
  },
]

export default function Signup({ darkMode }: Props) {
  const { signup } = useAuth()
  const navigate = useNavigate()

  const [step, setStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [showPass, setShowPass] = useState(false)

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [accountType, setAccountType] = useState<AccountType>("student")
  const [password, setPassword] = useState("")
  const [confirm, setConfirm] = useState("")

  const hc = darkMode ? "#F1F0FF" : "#0D0D2B"
  const muted = darkMode ? "rgba(241,240,255,0.5)" : "rgba(13,13,43,0.5)"
  const cardBg = darkMode ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.85)"
  const inputBg = darkMode ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.9)"
  const border = darkMode ? "rgba(255,255,255,0.08)" : "rgba(109,40,217,0.12)"

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (password !== confirm) {
      setError("Passwords do not match.")
      return
    }
    if (password.length < 8) {
      setError("Password must be at least 8 characters.")
      return
    }
    setError("")
    setLoading(true)
    try {
      await signup({ name, email, phone, accountType, password })
      navigate("/dashboard")
    } catch {
      setError("Something went wrong. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  const strength =
    password.length === 0
      ? 0
      : password.length < 6
        ? 1
        : password.length < 10
          ? 2
          : 3
  const strengthColors = ["", "#EF4444", "#F59E0B", "#10B981"]
  const strengthLabels = ["", "Weak", "Fair", "Strong"]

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
      {/* Orbs */}
      <div
        style={{
          position: "fixed",
          width: 600,
          height: 600,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(109,40,217,0.16) 0%, transparent 70%)",
          top: -200,
          right: -150,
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
            "radial-gradient(circle, rgba(37,99,235,0.1) 0%, transparent 70%)",
          bottom: -100,
          left: -100,
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          width: "100%",
          maxWidth: 520,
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
            marginBottom: 32,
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

        {/* Progress indicator */}
        <div style={{ display: "flex", gap: 6, marginBottom: 28 }}>
          {[1, 2].map((s) => (
            <div
              key={s}
              style={{
                flex: 1,
                height: 3,
                borderRadius: 2,
                background:
                  s <= step
                    ? "linear-gradient(90deg, #6D28D9, #8B5CF6)"
                    : darkMode
                      ? "rgba(255,255,255,0.08)"
                      : "rgba(109,40,217,0.1)",
                transition: "all 0.4s ease",
              }}
            />
          ))}
        </div>

        <div style={{ marginBottom: 28 }}>
          <h1
            className="font-display"
            style={{
              fontSize: 26,
              fontWeight: 800,
              letterSpacing: "-0.8px",
              color: hc,
              marginBottom: 6,
            }}
          >
            {step === 1 ? "Create your account" : "Set your password"}
          </h1>
          <p style={{ fontSize: 13.5, color: muted, lineHeight: 1.6 }}>
            {step === 1
              ? "Join MARVEL-Tech — it takes under 2 minutes."
              : "One last step. Choose a strong password."}
          </p>
        </div>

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

        <form
          onSubmit={
            step === 1
              ? (e) => {
                  e.preventDefault()
                  setStep(2)
                }
              : handleSubmit
          }
        >
          {step === 1 ? (
            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              <SInput
                label="Full Name"
                placeholder="Marvelous Okafor"
                value={name}
                onChange={setName}
                darkMode={darkMode}
                inputBg={inputBg}
                border={border}
                hc={hc}
                required
              />
              <SInput
                label="Email Address"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={setEmail}
                darkMode={darkMode}
                inputBg={inputBg}
                border={border}
                hc={hc}
                required
              />
              <SInput
                label="Phone Number"
                type="tel"
                placeholder="+234 800 000 0000"
                value={phone}
                onChange={setPhone}
                darkMode={darkMode}
                inputBg={inputBg}
                border={border}
                hc={hc}
              />

              {/* Account type */}
              <div>
                <label
                  style={{
                    fontSize: 13,
                    fontWeight: 600,
                    color: darkMode
                      ? "rgba(241,240,255,0.7)"
                      : "rgba(13,13,43,0.7)",
                    fontFamily: "var(--font-body)",
                    display: "block",
                    marginBottom: 10,
                  }}
                >
                  I am a…
                </label>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: 10,
                  }}
                >
                  {accountTypes.map((at) => (
                    <button
                      key={at.value}
                      type="button"
                      onClick={() => setAccountType(at.value)}
                      style={{
                        padding: "12px 14px",
                        borderRadius: 12,
                        border:
                          accountType === at.value
                            ? "1px solid rgba(139,92,246,0.5)"
                            : `1px solid ${border}`,
                        background:
                          accountType === at.value
                            ? "rgba(139,92,246,0.12)"
                            : inputBg,
                        cursor: "pointer",
                        textAlign: "left",
                        transition: "all 0.2s",
                        display: "flex",
                        alignItems: "center",
                        gap: 10,
                        boxShadow:
                          accountType === at.value
                            ? "0 0 16px rgba(139,92,246,0.15)"
                            : "none",
                      }}
                    >
                      <span style={{ fontSize: 20 }}>{at.icon}</span>
                      <div>
                        <div
                          style={{
                            fontSize: 13,
                            fontWeight: 700,
                            color: hc,
                            fontFamily: "var(--font-display)",
                          }}
                        >
                          {at.label}
                        </div>
                        <div style={{ fontSize: 11, color: muted }}>
                          {at.desc}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                disabled={!name || !email}
                style={{
                  width: "100%",
                  padding: "15px",
                  borderRadius: 12,
                  background:
                    !name || !email
                      ? "rgba(109,40,217,0.3)"
                      : "linear-gradient(135deg, #6D28D9, #8B5CF6)",
                  color: "#fff",
                  fontSize: 15,
                  fontWeight: 700,
                  fontFamily: "var(--font-display)",
                  border: "none",
                  cursor: !name || !email ? "not-allowed" : "pointer",
                  boxShadow:
                    !name || !email
                      ? "none"
                      : "0 6px 24px rgba(109,40,217,0.35)",
                  marginTop: 4,
                }}
              >
                Continue →
              </button>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              <SInput
                label="Password"
                type={showPass ? "text" : "password"}
                placeholder="Min. 8 characters"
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

              {/* Strength meter */}
              {password.length > 0 && (
                <div>
                  <div style={{ display: "flex", gap: 5, marginBottom: 6 }}>
                    {[1, 2, 3].map((lvl) => (
                      <div
                        key={lvl}
                        style={{
                          flex: 1,
                          height: 3,
                          borderRadius: 2,
                          background:
                            strength >= lvl
                              ? strengthColors[strength]
                              : darkMode
                                ? "rgba(255,255,255,0.08)"
                                : "rgba(109,40,217,0.1)",
                          transition: "all 0.3s",
                        }}
                      />
                    ))}
                  </div>
                  <span
                    style={{
                      fontSize: 12,
                      color: strengthColors[strength],
                      fontWeight: 600,
                    }}
                  >
                    {strengthLabels[strength]}
                  </span>
                </div>
              )}

              <SInput
                label="Confirm Password"
                type="password"
                placeholder="Repeat your password"
                value={confirm}
                onChange={setConfirm}
                darkMode={darkMode}
                inputBg={inputBg}
                border={border}
                hc={hc}
              />

              <div style={{ display: "flex", gap: 10, marginTop: 4 }}>
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  style={{
                    flex: 1,
                    padding: "15px",
                    borderRadius: 12,
                    background: "transparent",
                    color: darkMode ? "#C4B5FD" : "#6D28D9",
                    fontSize: 14,
                    fontWeight: 600,
                    fontFamily: "var(--font-display)",
                    border: `1px solid ${
                      darkMode
                        ? "rgba(196,181,253,0.3)"
                        : "rgba(109,40,217,0.2)"
                    }`,
                    cursor: "pointer",
                  }}
                >
                  ← Back
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  style={{
                    flex: 2,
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
                    boxShadow: loading
                      ? "none"
                      : "0 6px 24px rgba(109,40,217,0.35)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 8,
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
                      Creating…
                    </>
                  ) : (
                    "Create Account →"
                  )}
                </button>
              </div>
            </div>
          )}
        </form>

        <p
          style={{
            textAlign: "center",
            marginTop: 24,
            fontSize: 13,
            color: muted,
          }}
        >
          Already have an account?{" "}
          <Link
            to="/login"
            style={{
              color: "#8B5CF6",
              textDecoration: "none",
              fontWeight: 700,
            }}
          >
            Sign in
          </Link>
        </p>
      </div>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  )
}

function SInput({
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  darkMode,
  inputBg,
  border,
  hc,
  required,
  suffix,
}: {
  label: string
  type?: string
  placeholder: string
  value: string
  onChange: (v: string) => void
  darkMode: boolean
  inputBg: string
  border: string
  hc: string
  required?: boolean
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
        {required && <span style={{ color: "#EC4899", marginLeft: 3 }}>*</span>}
      </label>
      <div style={{ position: "relative" }}>
        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          required={required}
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
