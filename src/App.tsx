import { useEffect, useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";

import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Portfolio from "./components/Portfolio";
import WhyUs from "./components/WhyUs";
import Academy from "./components/Academy";
import Testimonials from "./components/Testimonials";
import Stats from "./components/Stats";
import WorkWithUs from "./components/WorkWithUs"
import CTA from "./components/CTA";
import Footer from "./components/Footer";

function Home({ darkMode }: { darkMode: boolean }) {
  return (
    <>
      <main>
        <Hero darkMode={darkMode} />

        <Stats darkMode={darkMode} />

        <Services darkMode={darkMode} />

        <Portfolio darkMode={darkMode} />

        <WhyUs darkMode={darkMode} />

        <Testimonials darkMode={darkMode} />

        <CTA darkMode={darkMode} />
      </main>

      <Footer darkMode={darkMode} />
    </>
  );
}

export default function App() {
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    if (darkMode) {
      document.body.classList.remove("light");
    } else {
      document.body.classList.add("light");
    }
  }, [darkMode]);

  return (
    <BrowserRouter>
      <div
        className={darkMode ? "mesh-bg" : "mesh-bg-light"}
        style={{
          minHeight: "100vh",
        }}
      >
        <Nav darkMode={darkMode} setDarkMode={setDarkMode} />

        <Routes>
          <Route
            path="/"
            element={<Home darkMode={darkMode} />}
          />

          <Route
            path="/academy"
            element={
              <>
                <Academy darkMode={darkMode} />
                <Footer darkMode={darkMode} />
              </>
            }
          />

          <Route
            path="/work"
            element={
              <>
                <WorkWithUs darkMode={darkMode} />
                <Footer darkMode={darkMode} />
              </>
            }
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}