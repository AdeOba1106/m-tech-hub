import Signup from "../components/auth/Signup"

interface Props {
  darkMode: boolean
}

export default function SignupPage({ darkMode }: Props) {
  return (
    <div
    
      className={darkMode ? "mesh-bg" : "mesh-bg-light"}
      style={{ minHeight: "100vh" }}
    >
      <Signup darkMode={darkMode} />
    </div>
  )
}
