import { useState, useEffect } from "react"
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
import { AuthProvider } from "./context/AuthContext"
import Nav from "./components/Nav"
import Hero from "./components/Hero"
import Services from "./components/Services"
import Portfolio from "./components/Portfolio"
import WhyUs from "./components/WhyUs"
import Academy from "./components/Academy"
import Testimonials from "./components/Testimonials"
import Stats from "./components/Stats"
import CTA from "./components/CTA"
import Footer from "./components/Footer"
import WorkWithUs from "./components/WorkWithUs"
import LoginPage from "./pages/LoginPage"
import SignupPage from "./pages/SignupPage"
import DashboardPage from "./pages/Dashboardpage"
import Projects from "./pages/Projects";
import ProjectDetails from "./pages/ProjectDetails";


function MainSite({
  darkMode,
  setDarkMode,
}: {
  darkMode: boolean
  setDarkMode: (v: boolean) => void
}) {
  const [page, setPage] = useState<"home" | "work-with-us">("home")

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }, [page])

  if (page === "work-with-us") {
    return (
      <div
        className={darkMode ? "mesh-bg" : "mesh-bg-light"}
        style={{ minHeight: "100vh" }}
      >
        <WorkWithUs darkMode={darkMode} onBack={() => setPage("home")} />
      </div>
    )
  }

  return (
    <div
      className={darkMode ? "mesh-bg" : "mesh-bg-light"}
      style={{ minHeight: "100vh" }}
    >
      <Nav
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        onWorkWithUs={() => setPage("work-with-us")}
      />
      <main>
        <Hero
          darkMode={darkMode}
        // onWorkWithUs={() => setPage("work-with-us")}
        />
        <Stats darkMode={darkMode} />
        <Services darkMode={darkMode} />
        <Portfolio darkMode={darkMode} />
        <WhyUs darkMode={darkMode} />
        <Academy darkMode={darkMode} />
        <Testimonials darkMode={darkMode} />
        <CTA darkMode={darkMode} />
      </main>
      <Footer darkMode={darkMode} />
    </div>
  )
}

export default function App() {
  const [darkMode, setDarkMode] = useState(true)

  useEffect(() => {
    if (darkMode) {
      document.body.classList.remove("light")
    } else {
      document.body.classList.add("light")
    }
  }, [darkMode])

  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>

          <Route
            path="/"
            element={<MainSite darkMode={darkMode} setDarkMode={setDarkMode} />}
          />
          <Route path="/login" element={<LoginPage darkMode={darkMode} />} />
          <Route path="/signup" element={<SignupPage darkMode={darkMode} />} />
          <Route
            path="/dashboard"
            element={
              <DashboardPage darkMode={darkMode} setDarkMode={setDarkMode} />
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />

          <Route
            path="/projects"
            element={<Projects darkMode={darkMode} />}
          />

          <Route
            path="/projects/:slug"
            element={<ProjectDetails darkMode={darkMode} />}
          />

        </Routes>

      </BrowserRouter>
    </AuthProvider>
  )
}
