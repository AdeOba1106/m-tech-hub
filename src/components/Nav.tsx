import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";


interface Props {
  darkMode: boolean;
  setDarkMode: (value: boolean) => void;
}

const links = [
  { name: "Home", path: "/" },
  { name: "Services", path: "#services" },
  { name: "Portfolio", path: "#portfolio" },
  { name: "Training Academy", path: "/academy" },
  { name: "Testimonials", path: "#testimonials" },
  { name: "About", path: "#about" },
  { name: "Contact", path: "#contact" },
  
];

export default function Nav({ darkMode, setDarkMode }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isActive = (path: string) => {
    if (path.startsWith("#")) {
      return location.pathname === "/" && location.hash === path;
    }

    return location.pathname === path;
  };

  useEffect(() => {
    if (location.pathname !== "/") return;

    const sections = links
      .filter((link) => link.path.startsWith("#"))
      .map((link) => document.querySelector(link.path))
      .filter((section): section is Element => section !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            window.history.replaceState(
              null,
              "",
              `${window.location.pathname}#${entry.target.id}`,
            );
          }
        });
      },
      {
        threshold: 0.5,
      },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, [location.pathname]);

  const scrollToSection = (path: string) => {
    const section = document.querySelector(path);

    if (!section) return;

    section.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const handleNavigation = (path: string) => {
    setMenuOpen(false);

    if (path === "/") {
      navigate("/");

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });

      return;
    }

    if (path.startsWith("#")) {
      if (location.pathname !== "/") {
        navigate(`/${path}`);

        setTimeout(() => {
          scrollToSection(path);
        }, 400);

        return;
      }

      scrollToSection(path);
      return;
    }

    navigate(path);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <nav
      className={`
        fixed left-0 right-0 top-0 z-[100]
        px-4
        transition-all duration-300
        sm:px-6

        ${
          scrolled
            ? darkMode
              ? "border-b border-white/[0.06] bg-[#07071A]/90 backdrop-blur-xl"
              : "border-b border-[#0D0D2B]/[0.06] bg-[#F8F7FF]/90 backdrop-blur-xl"
            : "bg-transparent"
        }
      `}
    >
      <div
        className="
          mx-auto flex h-[72px]
          max-w-[1280px]
          items-center justify-between
          gap-5
        "
      >
        {/* Logo */}

        <Link
          to="/"
          onClick={() => {
            setMenuOpen(false);

            window.scrollTo({
              top: 0,
              behavior: "smooth",
            });
          }}
          className="
            flex shrink-0
            items-center gap-3
            no-underline
          "
        >
          <div
            className="
              h-[38px] w-[38px]
              rounded-xl
              bg-gradient-to-br
              from-[#6D28D9]
              to-[#3B82F6]
            "
          />

          <span
            className={`
              text-lg font-extrabold
              ${darkMode ? "text-[#F1F0FF]" : "text-[#0D0D2B]"}
            `}
          >
            MARVEL

            <span className="text-[#8B5CF6]">-Tech</span>
          </span>
        </Link>

        {/* Desktop links */}

        <div className="hidden items-center gap-1 xl:flex">
          {links.map((link) => (
            <button
              key={link.name}
              type="button"
              onClick={() => handleNavigation(link.path)}
              className={`
                whitespace-nowrap
                border-none bg-transparent
                px-3 py-2
                text-sm no-underline
                transition-all duration-300

                ${
                  isActive(link.path)
                    ? "font-bold text-[#8B5CF6]"
                    : darkMode
                      ? "text-white/80"
                      : "text-[#0D0D2B]/80"
                }

                hover:text-[#8B5CF6]
              `}
            >
              {link.name}
            </button>
          ))}
        </div>

        {/* Actions */}

        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={() => setDarkMode(!darkMode)}
            aria-label={
              darkMode ? "Switch to light mode" : "Switch to dark mode"
            }
            className={`
              flex h-[38px] w-[38px]
              cursor-pointer items-center
              justify-center rounded-xl border

              ${
                darkMode
                  ? "border-white/10 bg-white/[0.06]"
                  : "border-[#0D0D2B]/10 bg-[#0D0D2B]/[0.05]"
              }
            `}
          >
            {darkMode ? "☀️" : "🌙"}
          </button>

          <Link
            to="/work"
            onClick={() => {
              setMenuOpen(false);

              window.scrollTo({
                top: 0,
                behavior: "smooth",
              });
            }}
            className="
              hidden whitespace-nowrap
              rounded-xl bg-[#8B5CF6]
              px-5 py-2.5
              text-sm font-semibold
              text-white no-underline
              transition-all duration-300
              hover:-translate-y-0.5
              hover:bg-[#7C3AED]
              xl:block
            "
          >
            Work With Us
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((current) => !current)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className={`
              flex h-[38px] w-[38px]
              cursor-pointer items-center
              justify-center rounded-xl border
              text-xl
              xl:hidden

              ${
                darkMode
                  ? "border-white/10 bg-white/[0.06] text-white"
                  : "border-[#0D0D2B]/10 bg-[#0D0D2B]/[0.05] text-[#0D0D2B]"
              }
            `}
          >
            {menuOpen ? "×" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile menu */}

      {menuOpen && (
        <div
          className={`
            absolute left-0 right-0 top-[72px]
            border-t px-4 py-5
            shadow-xl backdrop-blur-xl
            sm:px-6
            xl:hidden

            ${
              darkMode
                ? "border-white/[0.06] bg-[#07071A]/95"
                : "border-[#0D0D2B]/[0.06] bg-[#F8F7FF]/95"
            }
          `}
        >
          <div className="mx-auto max-w-[1280px]">
            {links.map((link) => (
              <button
                key={link.name}
                type="button"
                onClick={() => handleNavigation(link.path)}
                className={`
                  block w-full
                  border-x-0 border-t-0
                  border-b border-gray-500/20
                  bg-transparent py-3.5
                  text-left no-underline
                  transition-all

                  ${
                    isActive(link.path)
                      ? "font-bold text-[#8B5CF6]"
                      : darkMode
                        ? "text-[#F1F0FF]"
                        : "text-[#0D0D2B]"
                  }

                  hover:text-[#8B5CF6]
                `}
              >
                {link.name}
              </button>
            ))}

            <Link
              to="/work"
              onClick={() => {
                setMenuOpen(false);

                window.scrollTo({
                  top: 0,
                  behavior: "smooth",
                });
              }}
              className="
                mt-5 flex w-full
                items-center justify-center
                rounded-xl bg-[#8B5CF6]
                px-5 py-3.5
                text-sm font-semibold
                text-white no-underline
              "
            >
              Work With Us
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}