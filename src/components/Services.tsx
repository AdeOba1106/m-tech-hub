interface Props {
  darkMode: boolean;
}

const services = [
  {
    icon: "◈",
    title: "Brand Identity Design",
    desc: "Complete visual identity systems — logo, typography, color palettes, and brand guidelines that tell your story.",
    color: "#6D28D9",
    glow: "rgba(109,40,217,0.2)",
  },
  {
    icon: "⬡",
    title: "Social Media Designs",
    desc: "Scroll-stopping content and templates for Instagram, Facebook, LinkedIn, and every platform your audience lives on.",
    color: "#3B82F6",
    glow: "rgba(59,130,246,0.2)",
  },
  {
    icon: "▣",
    title: "Flyer & Poster Design",
    desc: "Eye-catching print and digital collateral that communicates your message and drives action.",
    color: "#8B5CF6",
    glow: "rgba(139,92,246,0.2)",
  },
  {
    icon: "◎",
    title: "Logo Design",
    desc: "Distinctive, memorable marks crafted to represent your brand with precision and purpose across every medium.",
    color: "#D4AF37",
    glow: "rgba(212,175,55,0.2)",
  },
  {
    icon: "◫",
    title: "Printing Solutions",
    desc: "Premium print production: business cards, banners, merchandise, and packaging — from design to delivery.",
    color: "#10B981",
    glow: "rgba(16,185,129,0.2)",
  },
  // {
  //   icon: "⬕",
  //   title: "UI/UX Design",
  //   desc: "Intuitive interfaces and seamless user experiences for web and mobile products that users love.",
  //   color: "#EC4899",
  //   glow: "rgba(236,72,153,0.2)",
  // },
  {
    icon: "◇",
    title: "Graphic Design Training",
    desc: "Hands-on, practical training programs for aspiring designers — learn industry tools and real-world workflows.",
    color: "#F59E0B",
    glow: "rgba(245,158,11,0.2)",
  },
  {
    icon: "◈",
    title: "Creative Consultation",
    desc: "Strategic creative direction and brand consulting to align your visual identity with your business goals.",
    color: "#6366F1",
    glow: "rgba(99,102,241,0.2)",
  },
];

export default function Services({ darkMode }: Props) {
  const muted = darkMode
    ? "text-[rgba(241,240,255,0.55)]"
    : "text-[rgba(13,13,43,0.55)]";

  const headingColor = darkMode ? "text-[#F1F0FF]" : "text-[#0D0D2B]";

  return (
    <section
      id="services"
      className="
        relative overflow-hidden
        px-3 py-16
        min-[341px]:px-3.5
        min-[421px]:px-4 min-[421px]:py-[72px]
        md:px-5 md:py-20
        lg:px-6 lg:py-[90px]
        xl:py-[100px]
        min-[1440px]:px-8
      "
    >
      {/* Background decoration */}

      <div
        className="
          pointer-events-none absolute
          left-1/2 top-1/2
          h-[420px] w-[420px]
          -translate-x-1/2 -translate-y-1/2
          rounded-full
          bg-[radial-gradient(circle,rgba(109,40,217,0.04)_0%,transparent_70%)]
          min-[421px]:h-[500px] min-[421px]:w-[500px]
          md:h-[600px] md:w-[600px]
          lg:h-[700px] lg:w-[700px]
          xl:h-[800px] xl:w-[800px]
        "
      />

      <div className="relative mx-auto w-full max-w-[1280px]">
        {/* Header */}

        <div
          className="
            mb-10 text-center
            min-[421px]:mb-11
            md:mb-[52px]
            lg:mb-[60px]
            xl:mb-[72px]
          "
        >
          <div className="section-label flex items-center justify-center gap-2">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#D4AF37]" />

            <span>What We Do</span>
          </div>

          <h2
            className={`
              font-display
              mb-4
              text-[29px]
              font-extrabold
              leading-tight
              tracking-[-0.8px]
              min-[341px]:text-[clamp(30px,10vw,38px)]
              min-[421px]:text-[clamp(32px,10vw,42px)]
              min-[421px]:tracking-[-1px]
              md:mb-5
              md:text-[clamp(34px,4vw,56px)]
              md:tracking-[-1.2px]
              lg:tracking-[-1.5px]
              ${headingColor}
            `}
          >
            Premium Creative{" "}
            <span className="gradient-text">Services</span>
          </h2>

          <p
            className={`
              mx-auto max-w-[520px]
              text-sm leading-[1.65]
              min-[421px]:text-[15px]
              md:max-w-[500px] md:text-base
              lg:max-w-[520px] lg:text-[17px] lg:leading-[1.7]
              ${muted}
            `}
          >
            From concept to completion — every service delivered with
            precision, passion, and creative excellence.
          </p>
        </div>

        {/* Grid */}

        <div
          className="
            grid grid-cols-1
            gap-4
            md:grid-cols-2
            lg:gap-5
            xl:grid-cols-[repeat(auto-fill,minmax(280px,1fr))]
          "
        >
          {services.map((svc) => (
            <div
              key={svc.title}
              className="
                glass card-hover
                relative min-w-0
                cursor-default overflow-hidden
                rounded-[18px]
                border border-white/[0.07]
                px-[18px] py-[22px]
                min-[341px]:px-5 min-[341px]:py-6
                min-[421px]:rounded-[20px]
                min-[421px]:px-[22px] min-[421px]:py-[26px]
                md:px-[22px] md:py-[25px]
                lg:px-[26px] lg:py-7
              "
            >
              {/* Top glow */}

              <div
                className="absolute inset-x-0 top-0 h-0.5 opacity-50"
                style={{
                  background: `linear-gradient(90deg, transparent, ${svc.color}, transparent)`,
                }}
              />

              {/* Icon */}

              <div
                className="
                  mb-[18px]
                  flex h-[52px] w-[52px]
                  shrink-0 items-center justify-center
                  rounded-[14px]
                  text-[22px]
                "
                style={{
                  background: svc.glow,
                  border: `1px solid ${svc.color}30`,
                  color: svc.color,
                  boxShadow: `0 4px 20px ${svc.glow}`,
                }}
              >
                {svc.icon}
              </div>

              <h3
                className={`
                  font-display
                  mb-2.5
                  text-lg font-bold
                  tracking-[-0.3px]
                  ${headingColor}
                `}
              >
                {svc.title}
              </h3>

              <p
                className={`
                  text-sm
                  font-normal
                  leading-[1.65]
                  ${muted}
                `}
              >
                {svc.desc}
              </p>

              {/* CTA */}

              <div
                className="
                  mt-5
                  flex items-center
                  gap-1.5
                  text-[13px]
                  font-semibold
                "
                style={{ color: svc.color }}
              >
                Learn more <span>→</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}