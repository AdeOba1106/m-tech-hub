import { Link } from "react-router-dom";

interface Props {
  darkMode: boolean;
}

export default function Hero({ darkMode }: Props) {
  const muted = darkMode
    ? "text-[rgba(241,240,255,.55)]"
    : "text-[rgba(13,13,43,.55)]";

  return (
    <section
      id="home"
      className="
        relative flex min-h-screen items-center overflow-hidden
        px-4 pb-14 pt-[100px]
        sm:px-6 sm:pb-16 sm:pt-[110px]
        md:px-8 md:pt-[120px]
        lg:px-10 lg:pb-20
      "
    >
      {/* Ambient Orbs */}

      <div
        className="
          pointer-events-none absolute
          left-[-180px] top-[-80px]
          h-[380px] w-[380px] rounded-full
          bg-[radial-gradient(circle,rgba(109,40,217,.18),transparent_70%)]
          sm:left-[-200px] sm:top-[-100px]
          sm:h-[500px] sm:w-[500px]
          lg:h-[600px] lg:w-[600px]
        "
      />

      <div
        className="
          pointer-events-none absolute
          right-[-180px] top-[80px]
          h-[350px] w-[350px] rounded-full
          bg-[radial-gradient(circle,rgba(37,99,235,.15),transparent_70%)]
          sm:right-[-170px] sm:top-[60px]
          sm:h-[420px] sm:w-[420px]
          lg:right-[-150px] lg:top-[50px]
          lg:h-[500px] lg:w-[500px]
        "
      />

      <div
        className="
          pointer-events-none absolute
          bottom-[-100px] left-1/2
          h-[300px] w-[300px]
          -translate-x-1/2 rounded-full
          bg-[radial-gradient(circle,rgba(212,175,55,.08),transparent_70%)]
          sm:h-[350px] sm:w-[350px]
          lg:h-[400px] lg:w-[400px]
        "
      />

      <div className="relative z-10 mx-auto w-full max-w-[1280px]">
        <div
          className="
            grid grid-cols-1 items-center
            gap-12
            md:gap-14
            lg:grid-cols-2 lg:gap-[60px]
          "
        >
          {/* CONTENT */}

          <div className="text-center lg:text-left">
            <div
              className="
                mb-5 flex items-center justify-center
                gap-2 text-xs
                sm:mb-6 sm:text-sm
                lg:justify-start
              "
            >
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#D4AF37]" />

              <span className={muted}>
                Creative Graphics &amp; Branding Studio
              </span>
            </div>

            <h1
              className="
                mb-5
                text-[clamp(36px,10vw,76px)]
                font-extrabold
                leading-[1.05]
                tracking-[-1.5px]
                sm:mb-6 sm:tracking-[-2px]
                lg:text-[clamp(50px,5.5vw,76px)]
              "
            >
              Designs That
              <br />

              <span
                className="
                  bg-gradient-to-r
                  from-[#6D28D9]
                  to-[#3B82F6]
                  bg-clip-text
                  text-transparent
                "
              >
                Build Brands.
              </span>
            </h1>

            <p
              className={`
                mx-auto mb-8
                max-w-[480px]
                text-base leading-relaxed
                sm:mb-10 sm:text-lg
                lg:mx-0
                ${muted}
              `}
            >
              We create premium graphics, branding, and digital experiences
              that help businesses, entrepreneurs, and students stand out in a
              crowded world.
            </p>

            <div
              className="
                flex flex-col flex-wrap justify-center
                gap-3
                xs:flex-row
                sm:gap-4
                lg:justify-start
              "
            >
              <button
                className="
                  w-full rounded-xl
                  bg-[#8B5CF6]
                  px-6 py-3.5
                  text-white
                  xs:w-auto
                "
              >
                Work With Us →
              </button>

              <a
                href="https://www.behance.net/gallery/252334047/Marvelous-Portfolio?platform=direct"
                target="_blank"
                rel="noopener noreferrer"
                className="
                  w-full rounded-xl
                  border border-[#8B5CF6]
                  px-6 py-3.5
                  text-[#8B5CF6]
                  xs:w-auto
                "
              >
                View Portfolio
              </a>
            </div>

            {/* SOCIAL PROOF */}

            <div
              className="
                mt-10 flex flex-col
                items-center justify-center
                gap-4
                min-[400px]:flex-row
                sm:mt-12 sm:gap-5
                lg:justify-start
              "
            >
              <div className="flex shrink-0">
                {[1, 2, 3, 4].map((i) => (
                  <img
                    key={i}
                    src={`https://i.pravatar.cc/40?img=${i}`}
                    alt="client"
                    className={`
                      h-9 w-9 rounded-full border-2
                      ${
                        darkMode
                          ? "border-[#07071A]"
                          : "border-[#F8F7FF]"
                      }
                      ${i !== 1 ? "-ml-3" : ""}
                    `}
                  />
                ))}
              </div>

              <div className="text-center min-[400px]:text-left">
                <div className="text-[#D4AF37]">★★★★★</div>

                <p className={`text-sm ${muted}`}>
                  Trusted by{" "}
                  <strong
                    className={darkMode ? "text-white" : "text-[#0D0D2B]"}
                  >
                    500+
                  </strong>{" "}
                  happy clients
                </p>
              </div>
            </div>
          </div>

          {/* VISUAL */}

          <div
            className="
              relative flex
              h-[390px]
              items-center justify-center
              sm:h-[440px]
              md:h-[470px]
              lg:h-[500px]
            "
          >
            <div
              className={`
                h-[350px]
                w-[min(290px,82vw)]
                rounded-3xl border
                border-[#8B5CF6]/30
                p-5
                sm:h-[380px]
                sm:w-[320px]
                sm:p-6
                ${
                  darkMode
                    ? "bg-gradient-to-br from-purple-900/30 to-blue-900/20"
                    : "bg-gradient-to-br from-purple-200/40 to-blue-200/30"
                }
              `}
            >
              <div>
                <span className="mr-1.5 inline-block h-2.5 w-2.5 rounded-full bg-red-500" />

                <span className="mr-1.5 inline-block h-2.5 w-2.5 rounded-full bg-yellow-400" />

                <span className="inline-block h-2.5 w-2.5 rounded-full bg-green-500" />
              </div>

              <div className="my-4 flex gap-2 sm:my-5">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div
                    key={i}
                    className="
                      h-6 flex-1 rounded-md
                      bg-[#8B5CF6]
                      sm:h-7 sm:w-7 sm:flex-none
                    "
                  />
                ))}
              </div>

              <div
                className="
                  flex h-[90px] flex-col
                  items-center justify-center
                  rounded-xl
                  bg-gradient-to-br
                  from-[#6D28D9]
                  to-[#3B82F6]
                  text-white
                  sm:h-[100px]
                "
              >
                <h3 className="text-xl font-bold">BRAND</h3>

                <small>IDENTITY</small>
              </div>

              <div className="mt-5 space-y-3">
                <div className="h-2 w-full rounded bg-white/20" />

                <div className="h-2 w-3/4 rounded bg-white/20" />

                <div className="h-2 w-1/2 rounded bg-white/20" />
              </div>
            </div>

            {/* Floating Cards */}

            <div
              className="
                absolute right-0 top-6
                hidden rounded-xl
                bg-white/10 p-3
                shadow-xl backdrop-blur-xl
                sm:block
                md:right-[5%] md:top-10 md:p-4
                lg:right-0
              "
            >
              <b className="text-xs text-yellow-400">BRAND COLORS</b>
            </div>

            <div
              className="
                absolute bottom-5 left-0
                hidden rounded-xl
                bg-white/10 p-3
                shadow-xl backdrop-blur-xl
                sm:block
                md:bottom-10 md:left-[5%] md:p-4
                lg:left-0
              "
            >
              <b className="text-xs">TYPOGRAPHY</b>

              <h3 className="text-xl font-bold">Aa</h3>
            </div>

            <div
              className="
                absolute right-[-20px] top-1/2
                hidden rounded-xl
                bg-white/10 p-4
                shadow-xl backdrop-blur-xl
                lg:block
              "
            >
              <p className="text-xs">Project Progress</p>

              <h2 className="text-2xl font-bold text-purple-500">87%</h2>

              <div className="h-1.5 w-[120px] rounded bg-gray-300">
                <div className="h-full w-[87%] rounded bg-purple-500" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}