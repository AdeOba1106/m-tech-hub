import { useState } from "react"
import { Camera, Save, Plus, X } from "lucide-react"
import { useAuth } from "../../context/AuthContext"

interface Props {
  darkMode: boolean
}

export default function Profile({ darkMode }: Props) {
  const { user } = useAuth()
  const [saved, setSaved] = useState(false)

  const [name, setName] = useState(user?.name ?? "")
  const [email, setEmail] = useState(user?.email ?? "")
  const [phone, setPhone] = useState(user?.phone ?? "")
  const [bio, setBio] = useState(user?.bio ?? "")
  const [portfolio, setPortfolio] = useState(user?.portfolio ?? "")
  const [skills, setSkills] = useState<string[]>(user?.skills ?? [])
  const [newSkill, setNewSkill] = useState("")

  const hc = darkMode ? "#F1F0FF" : "#0D0D2B"
  const muted = darkMode ? "rgba(241,240,255,0.5)" : "rgba(13,13,43,0.5)"
  const cardBg = darkMode ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.7)"
  const border = darkMode ? "rgba(255,255,255,0.07)" : "rgba(109,40,217,0.09)"
  const inputBg = darkMode ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.9)"
  const inputBorder = darkMode
    ? "rgba(255,255,255,0.08)"
    : "rgba(109,40,217,0.12)"

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  const addSkill = () => {
    if (newSkill.trim() && !skills.includes(newSkill.trim())) {
      setSkills((s) => [...s, newSkill.trim()])
      setNewSkill("")
    }
  }

  const removeSkill = (sk: string) =>
    setSkills((s) => s.filter((x) => x !== sk))

  const socialLinks = [
    { label: "Instagram", placeholder: "@yourhandle" },
    { label: "LinkedIn", placeholder: "linkedin.com/in/yourname" },
    { label: "Twitter / X", placeholder: "@yourhandle" },
    { label: "Behance", placeholder: "behance.net/yourname" },
  ]
  const [socials, setSocials] = useState<Record<string, string>>({})

  const inputStyle = (focused?: boolean) => ({
    width: "100%",
    padding: "12px 16px",
    borderRadius: 11,
    border: `1px solid ${focused ? "rgba(139,92,246,0.6)" : inputBorder}`,
    background: inputBg,
    color: hc,
    fontSize: 13.5,
    fontFamily: "var(--font-body)",
    outline: "none",
    transition: "all 0.25s",
  })

  const [focusedField, setFocusedField] = useState("")

  const Field = ({
    id,
    label,
    type = "text",
    placeholder,
    value,
    onChange,
  }: {
    id: string
    label: string
    type?: string
    placeholder: string
    value: string
    onChange: (v: string) => void
  }) => (
    <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
      <label
        style={{
          fontSize: 12.5,
          fontWeight: 600,
          color: muted,
          fontFamily: "var(--font-body)",
          letterSpacing: "0.02em",
        }}
      >
        {label}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocusedField(id)}
        onBlur={() => setFocusedField("")}
        style={{
          ...inputStyle(focusedField === id),
          boxShadow:
            focusedField === id ? "0 0 0 3px rgba(139,92,246,0.1)" : "none",
        }}
      />
    </div>
  )

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h2
          className="font-display"
          style={{
            fontSize: 22,
            fontWeight: 800,
            color: hc,
            letterSpacing: "-0.5px",
            marginBottom: 6,
          }}
        >
          Profile Settings
        </h2>
        <p style={{ fontSize: 14, color: muted }}>
          Manage your personal information and public profile.
        </p>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "280px 1fr",
          gap: 20,
          alignItems: "start",
        }}
        className="profile-grid"
      >
        {/* Avatar card */}
        <div
          style={{
            padding: "28px 24px",
            borderRadius: 18,
            background: cardBg,
            backdropFilter: "blur(12px)",
            WebkitBackdropFilter: "blur(12px)",
            border: `1px solid ${border}`,
            textAlign: "center",
          }}
        >
          <div
            style={{
              position: "relative",
              display: "inline-block",
              marginBottom: 18,
            }}
          >
            <div
              style={{
                width: 96,
                height: 96,
                borderRadius: "50%",
                background: "linear-gradient(135deg, #6D28D9, #3B82F6)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 36,
                fontWeight: 800,
                color: "#fff",
                fontFamily: "var(--font-display)",
                boxShadow: "0 8px 28px rgba(109,40,217,0.3)",
              }}
            >
              {user?.name?.[0] ?? "M"}
            </div>
            <button
              style={{
                position: "absolute",
                bottom: 0,
                right: 0,
                width: 30,
                height: 30,
                borderRadius: "50%",
                background: "linear-gradient(135deg, #D4AF37, #F5D061)",
                border: "2px solid " + (darkMode ? "#07071A" : "#F8F7FF"),
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
              }}
            >
              <Camera size={13} style={{ color: "#07071A" }} />
            </button>
          </div>

          <div
            className="font-display"
            style={{
              fontSize: 17,
              fontWeight: 700,
              color: hc,
              marginBottom: 4,
            }}
          >
            {user?.name}
          </div>
          <div
            style={{
              fontSize: 12,
              color: "#8B5CF6",
              fontWeight: 600,
              textTransform: "capitalize",
              marginBottom: 16,
            }}
          >
            {user?.accountType}
          </div>

          <div
            style={{
              padding: "12px",
              borderRadius: 12,
              background: darkMode
                ? "rgba(255,255,255,0.03)"
                : "rgba(109,40,217,0.04)",
              border: `1px solid ${border}`,
            }}
          >
            <div style={{ fontSize: 11, color: muted, marginBottom: 6 }}>
              Profile Completeness
            </div>
            <div
              style={{
                height: 6,
                borderRadius: 3,
                background: darkMode
                  ? "rgba(255,255,255,0.07)"
                  : "rgba(109,40,217,0.08)",
                marginBottom: 6,
              }}
            >
              <div
                style={{
                  width: "72%",
                  height: "100%",
                  borderRadius: 3,
                  background: "linear-gradient(90deg, #6D28D9, #8B5CF6)",
                }}
              />
            </div>
            <div style={{ fontSize: 12, color: "#8B5CF6", fontWeight: 700 }}>
              72% Complete
            </div>
          </div>

          <div
            style={{
              marginTop: 16,
              display: "flex",
              flexDirection: "column",
              gap: 8,
            }}
          >
            {[
              {
                label: "Account type",
                value: user?.accountType ?? "",
                cap: true,
              },
              { label: "Member since", value: "July 2025" },
            ].map((r) => (
              <div
                key={r.label}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: 12,
                }}
              >
                <span style={{ color: muted }}>{r.label}</span>
                <span
                  style={{
                    color: hc,
                    fontWeight: 600,
                    textTransform: r.cap ? "capitalize" : "none" as any,
                  }}
                >
                  {r.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Main form */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {/* Personal info */}
          <div
            style={{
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
                marginBottom: 18,
                letterSpacing: "-0.2px",
              }}
            >
              Personal Information
            </h3>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 16,
              }}
              className="form-row"
            >
              <Field
                id="name"
                label="Full Name"
                placeholder="Marvelous Okafor"
                value={name}
                onChange={setName}
              />
              <Field
                id="email"
                label="Email Address"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={setEmail}
              />
              <Field
                id="phone"
                label="Phone Number"
                type="tel"
                placeholder="+234 800 000 0000"
                value={phone}
                onChange={setPhone}
              />
              <Field
                id="portfolio"
                label="Portfolio Link"
                placeholder="https://yourportfolio.com"
                value={portfolio}
                onChange={setPortfolio}
              />
            </div>
            <div
              style={{
                marginTop: 16,
                display: "flex",
                flexDirection: "column",
                gap: 7,
              }}
            >
              <label
                style={{
                  fontSize: 12.5,
                  fontWeight: 600,
                  color: muted,
                  fontFamily: "var(--font-body)",
                }}
              >
                Bio
              </label>
              <textarea
                placeholder="Tell us about yourself, your experience, and what you're passionate about..."
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                rows={4}
                onFocus={() => setFocusedField("bio")}
                onBlur={() => setFocusedField("")}
                style={{
                  ...inputStyle(focusedField === "bio"),
                  resize: "vertical",
                  lineHeight: 1.6,
                  boxShadow:
                    focusedField === "bio"
                      ? "0 0 0 3px rgba(139,92,246,0.1)"
                      : "none",
                }}
              />
            </div>
          </div>

          {/* Skills */}
          <div
            style={{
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
                marginBottom: 16,
              }}
            >
              Skills
            </h3>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: 8,
                marginBottom: 14,
              }}
            >
              {skills.map((sk) => (
                <div
                  key={sk}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    padding: "6px 12px",
                    borderRadius: 100,
                    background: "rgba(139,92,246,0.12)",
                    border: "1px solid rgba(139,92,246,0.25)",
                    fontSize: 12.5,
                    fontWeight: 600,
                    color: "#8B5CF6",
                  }}
                >
                  {sk}
                  <button
                    onClick={() => removeSkill(sk)}
                    style={{
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      padding: 0,
                      color: "rgba(139,92,246,0.6)",
                      display: "flex",
                    }}
                  >
                    <X size={12} />
                  </button>
                </div>
              ))}
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              <input
                placeholder="Add a skill…"
                value={newSkill}
                onChange={(e) => setNewSkill(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault()
                    addSkill()
                  }
                }}
                style={{
                  flex: 1,
                  padding: "10px 14px",
                  borderRadius: 10,
                  border: `1px solid ${inputBorder}`,
                  background: inputBg,
                  color: hc,
                  fontSize: 13,
                  fontFamily: "var(--font-body)",
                  outline: "none",
                }}
              />
              <button
                onClick={addSkill}
                style={{
                  padding: "10px 16px",
                  borderRadius: 10,
                  background: "rgba(139,92,246,0.15)",
                  border: "1px solid rgba(139,92,246,0.3)",
                  color: "#8B5CF6",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  fontSize: 13,
                  fontWeight: 600,
                  fontFamily: "var(--font-body)",
                }}
              >
                <Plus size={14} /> Add
              </button>
            </div>
          </div>

          {/* Social links */}
          <div
            style={{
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
                marginBottom: 18,
              }}
            >
              Social Links
            </h3>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 16,
              }}
              className="form-row"
            >
              {socialLinks.map((sl) => (
                <div
                  key={sl.label}
                  style={{ display: "flex", flexDirection: "column", gap: 7 }}
                >
                  <label
                    style={{
                      fontSize: 12.5,
                      fontWeight: 600,
                      color: muted,
                      fontFamily: "var(--font-body)",
                    }}
                  >
                    {sl.label}
                  </label>
                  <input
                    placeholder={sl.placeholder}
                    value={socials[sl.label] ?? ""}
                    onChange={(e) =>
                      setSocials((s) => ({ ...s, [sl.label]: e.target.value }))
                    }
                    onFocus={() => setFocusedField(sl.label)}
                    onBlur={() => setFocusedField("")}
                    style={{
                      ...inputStyle(focusedField === sl.label),
                      boxShadow:
                        focusedField === sl.label
                          ? "0 0 0 3px rgba(139,92,246,0.1)"
                          : "none",
                    }}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Save button */}
          <button
            onClick={handleSave}
            style={{
              padding: "14px 32px",
              borderRadius: 12,
              alignSelf: "flex-start",
              background: saved
                ? "rgba(16,185,129,0.2)"
                : "linear-gradient(135deg, #6D28D9, #8B5CF6)",
              border: saved ? "1px solid rgba(16,185,129,0.4)" : "none",
              color: saved ? "#10B981" : "#fff",
              fontSize: 14,
              fontWeight: 700,
              fontFamily: "var(--font-display)",
              cursor: "pointer",
              transition: "all 0.3s",
              display: "flex",
              alignItems: "center",
              gap: 8,
              boxShadow: saved ? "none" : "0 6px 20px rgba(109,40,217,0.3)",
            }}
          >
            <Save size={15} />
            {saved ? "Saved!" : "Save Changes"}
          </button>
        </div>
      </div>

      <style>{`
        .profile-grid { @media (max-width: 900px) { grid-template-columns: 1fr !important; } }
        .form-row { @media (max-width: 600px) { grid-template-columns: 1fr !important; } }
      `}</style>
    </div>
  )
}
