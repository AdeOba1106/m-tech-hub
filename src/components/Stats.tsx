import { useEffect, useRef, useState } from "react";

interface Props {
  darkMode: boolean;
}

interface Stat {
  value: number;
  suffix: string;
  label: string;
  icon: string;
  accent: string;
  background: string;
}

const stats: Stat[] = [
  {
    value: 100,
    suffix: "+",
    label: "Projects Completed",
    icon: "🎨",
    accent: "#8B5CF6",
    background: "rgba(139,92,246,0.12)",
  },
  {
    value: 30,
    suffix: "+",
    label: "Happy Clients",
    icon: "😊",
    accent: "#3B82F6",
    background: "rgba(59,130,246,0.12)",
  },
  {
    value: 100,
    suffix: "+",
    label: "Students Trained",
    icon: "🎓",
    accent: "#D4AF37",
    background: "rgba(212,175,55,0.12)",
  },
  {
    value: 5,
    suffix: "+",
    label: "Years of Experience",
    icon: "⭐",
    accent: "#10B981",
    background: "rgba(16,185,129,0.12)",
  },
];

function useCountUp(
  target: number,
  duration: number,
  active: boolean,
) {
  const [count, setCount] = useState(0);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!active || hasAnimated.current) return;

    hasAnimated.current = true;

    let animationFrame: number;
    let startTime: number | null = null;

    const animate = (timestamp: number) => {
      if (startTime === null) {
        startTime = timestamp;
      }

      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Smooth easing
      const easedProgress = 1 - Math.pow(1 - progress, 3);

      setCount(Math.floor(target * easedProgress));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      } else {
        setCount(target);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationFrame);
    };
  }, [active, duration, target]);

  return count;
}

interface StatCardProps {
  stat: Stat;
  darkMode: boolean;
  active: boolean;
}

function StatCard({
  stat,
  darkMode,
  active,
}: StatCardProps) {
  const count = useCountUp(stat.value, 1600, active);

  const headingColor = darkMode ? "#F1F0FF" : "#0D0D2B";

  const mutedColor = darkMode
    ? "rgba(241,240,255,0.58)"
    : "rgba(13,13,43,0.58)";

  return (
    <article
      className="glass card-hover stat-card"
      style={{
        padding: "26px 22px",
        borderRadius: 18,
        border: darkMode
          ? "1px solid rgba(255,255,255,0.08)"
          : "1px solid rgba(109,40,217,0.09)",
        position: "relative",
        overflow: "hidden",
        minWidth: 0,
      }}
    >
      {/* Decorative glow */}
      <div
        style={{
          position: "absolute",
          top: -45,
          right: -45,
          width: 110,
          height: 110,
          borderRadius: "50%",
          background: stat.background,
          filter: "blur(10px)",
          pointerEvents: "none",
        }}
      />

      <div
        className="stat-content"
        style={{
          display: "flex",
          alignItems: "center",
          gap: 18,
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Icon */}
        <div
          className="stat-icon"
          style={{
            width: 54,
            height: 54,
            borderRadius: 16,
            flexShrink: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: stat.background,
            border: `1px solid ${stat.accent}33`,
            fontSize: 25,
            boxShadow: `0 8px 24px ${stat.accent}18`,
          }}
        >
          {stat.icon}
        </div>

        <div style={{ minWidth: 0 }}>
          {/* Number */}
          <div
            className="font-display stat-number"
            style={{
              fontSize: 42,
              fontWeight: 800,
              lineHeight: 1,
              letterSpacing: "-1.5px",
              marginBottom: 7,
              color: headingColor,
            }}
          >
            <span style={{ color: stat.accent }}>
              {count}
              {stat.suffix}
            </span>
          </div>

          {/* Label */}
          <div
            className="stat-label"
            style={{
              fontSize: 13,
              color: mutedColor,
              fontWeight: 600,
              lineHeight: 1.4,
            }}
          >
            {stat.label}
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Stats({ darkMode }: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const element = sectionRef.current;

    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
          observer.unobserve(entry.target);
        }
      },
      {
        threshold: 0.2,
      },
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="stats-section"
      style={{
        padding: "72px 24px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background decoration */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          width: 600,
          height: 260,
          transform: "translate(-50%, -50%)",
          background:
            "radial-gradient(ellipse, rgba(109,40,217,0.07) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          position: "relative",
        }}
      >
        <div
          className="stats-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
            gap: 18,
          }}
        >
          {stats.map((stat) => (
            <StatCard
              key={stat.label}
              stat={stat}
              darkMode={darkMode}
              active={active}
            />
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 1050px) {
          .stats-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
          }
        }

        @media (max-width: 650px) {
          .stats-section {
            padding: 52px 16px !important;
          }

          .stats-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
            gap: 12px !important;
          }

          .stat-card {
            padding: 18px 14px !important;
            border-radius: 15px !important;
            min-height: 142px;
          }

          .stat-content {
            flex-direction: column !important;
            align-items: flex-start !important;
            gap: 14px !important;
          }

          .stat-icon {
            width: 42px !important;
            height: 42px !important;
            border-radius: 12px !important;
            font-size: 20px !important;
          }

          .stat-number {
            font-size: 32px !important;
            letter-spacing: -1px !important;
            margin-bottom: 5px !important;
          }

          .stat-label {
            font-size: 12px !important;
            line-height: 1.35 !important;
          }
        }

        @media (max-width: 390px) {
          .stats-section {
            padding: 46px 12px !important;
          }

          .stats-grid {
            gap: 10px !important;
          }

          .stat-card {
            padding: 16px 12px !important;
            min-height: 132px;
          }

          .stat-icon {
            width: 38px !important;
            height: 38px !important;
            font-size: 18px !important;
          }

          .stat-number {
            font-size: 29px !important;
          }

          .stat-label {
            font-size: 11px !important;
          }
        }

        @media (max-width: 320px) {
          .stats-grid {
            grid-template-columns: 1fr !important;
          }

          .stat-card {
            min-height: auto;
          }

          .stat-content {
            flex-direction: row !important;
            align-items: center !important;
          }
        }
      `}</style>
    </section>
  );
}