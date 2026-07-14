import Login from "../components/auth/Login"

interface Props {
  darkMode: boolean
}

export default function LoginPage({ darkMode }: Props) {
  return (
    <div
      className={darkMode ? "mesh-bg" : "mesh-bg-light"}
      style={{ minHeight: "100vh" }}
    >
      <Login darkMode={darkMode} />
    </div>
  )
}
