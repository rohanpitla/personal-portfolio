"use client";

import { useState, useEffect, useRef, type ReactNode } from "react";

const ORANGE = "#E57559";
const DARK = "#0a0a0a";
const CARD_BG = "#111111";
const BORDER = "#1a1a1a";
const TEXT = "#e0e0e0";
const MUTED = "#777777";

const FONT_MONO = "var(--font-jetbrains), monospace";
const FONT_SANS = "var(--font-ibm-plex), sans-serif";
const FONT_HEADING = "var(--font-space-grotesk), sans-serif";

const projects = [
  {
    id: 1,
    tag: "PRODUCTION SYSTEM",
    title: "AI Lead Recovery System",
    description:
      "End-to-end missed call recovery pipeline for home service businesses. Captures missed calls via Twilio, triggers AI-powered SMS conversations through OpenAI, qualifies leads in real-time, and logs everything to Google Sheets — fully automated, zero human intervention.",
    tech: ["n8n", "Twilio", "OpenAI API", "Google Sheets", "Docker"],
    metrics: [
      { label: "Recovery Rate", value: "40%" },
      { label: "Response Time", value: "<30s" },
      { label: "Workflows", value: "5" },
    ],
    github: "#",
    demo: "#",
    status: "Live" as const,
  },
  {
    id: 2,
    tag: "AI BACKEND",
    title: "AI Operations Agent",
    description:
      "Production-grade REST API that classifies, prioritizes, and routes internal business requests using structured LLM decision pipelines. Every AI decision is logged with full audit trails — inputs, confidence scores, and routing actions queryable via /audit endpoint.",
    tech: ["Python", "FastAPI", "OpenAI", "SQLite", "Docker"],
    metrics: [
      { label: "Accuracy", value: "94%" },
      { label: "Latency", value: "<2s" },
      { label: "Audit Trail", value: "100%" },
    ],
    github: "#",
    demo: "#",
    status: "Deployed" as const,
  },
  {
    id: 3,
    tag: "FULL-STACK TOOL",
    title: "Workflow Monitor Dashboard",
    description:
      "Real-time dashboard for monitoring n8n automation health. Tracks workflow execution status, error rates, and throughput with live WebSocket updates. Built to solve my own problem — knowing instantly when a client's automation breaks at 2am.",
    tech: ["React", "Node.js", "WebSocket", "Chart.js", "Tailwind"],
    metrics: [
      { label: "Live Updates", value: "<1s" },
      { label: "Workflows Tracked", value: "12" },
      { label: "Uptime", value: "99.9%" },
    ],
    github: "#",
    demo: "#",
    status: "In Progress" as const,
  },
];

const skills = [
  {
    category: "Primary",
    items: [
      "Python",
      "n8n",
      "OpenAI API",
      "FastAPI",
      "Docker",
      "Git",
      "Twilio",
      "JavaScript",
    ],
  },
  {
    category: "Working Knowledge",
    items: [
      "LangChain",
      "Pinecone",
      "React",
      "Node.js",
      "Java",
      "C++",
      "SQL",
      "LlamaIndex",
    ],
  },
];

const experience = [
  {
    role: "AI Automation Intern",
    company: "Anagha TechnoSoft Inc.",
    period: "May 2025 – Aug 2025",
    bullets: [
      "Built lead intelligence pipeline processing 500+ leads/week — scraping through qualification to outreach",
      "Deployed semantic search knowledge base with OpenAI embeddings + Pinecone for non-technical staff",
      "Presented weekly technical demos directly to CEO, translating AI performance into business decisions",
      "Reduced internal content creation time by 85% through LLM-powered automation pipelines",
    ],
  },
];

function TypeWriter({
  text,
  speed = 40,
  delay = 0,
  onComplete,
}: {
  text: string;
  speed?: number;
  delay?: number;
  onComplete?: () => void;
}) {
  const [displayed, setDisplayed] = useState("");
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const startTimer = setTimeout(() => setStarted(true), delay);
    return () => clearTimeout(startTimer);
  }, [delay]);

  useEffect(() => {
    if (!started) return;
    if (displayed.length < text.length) {
      const timer = setTimeout(() => {
        setDisplayed(text.slice(0, displayed.length + 1));
      }, speed);
      return () => clearTimeout(timer);
    } else if (onComplete) {
      onComplete();
    }
  }, [displayed, started, text, speed, onComplete]);

  return (
    <span>
      {displayed}
      {displayed.length < text.length && started && (
        <span style={{ animation: "blink 1s step-end infinite", color: ORANGE }}>
          ▊
        </span>
      )}
    </span>
  );
}

function FadeIn({
  children,
  delay = 0,
}: {
  children: ReactNode;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(30px)",
        transition: `all 0.7s cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const colors: Record<string, string> = {
    Live: "#22c55e",
    Deployed: "#3b82f6",
    "In Progress": ORANGE,
  };
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "6px",
        fontSize: "11px",
        fontFamily: FONT_MONO,
        textTransform: "uppercase",
        letterSpacing: "1.5px",
        color: colors[status] || MUTED,
      }}
    >
      <span
        style={{
          width: "6px",
          height: "6px",
          borderRadius: "50%",
          backgroundColor: colors[status] || MUTED,
          boxShadow: `0 0 8px ${colors[status] || MUTED}`,
          animation:
            status === "Live" ? "pulse 2s ease-in-out infinite" : "none",
        }}
      />
      {status}
    </span>
  );
}

function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[number];
  index: number;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <FadeIn delay={index * 150}>
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          background: CARD_BG,
          border: `1px solid ${hovered ? ORANGE + "40" : BORDER}`,
          borderRadius: "8px",
          padding: "32px",
          transition: "all 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
          transform: hovered ? "translateY(-4px)" : "translateY(0)",
          boxShadow: hovered ? `0 20px 60px ${ORANGE}10` : "none",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "1px",
            background: hovered
              ? `linear-gradient(90deg, transparent, ${ORANGE}, transparent)`
              : "transparent",
            transition: "all 0.4s ease",
          }}
        />
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "16px",
          }}
        >
          <span
            style={{
              fontSize: "10px",
              fontFamily: FONT_MONO,
              letterSpacing: "2.5px",
              color: ORANGE,
              textTransform: "uppercase",
            }}
          >
            {project.tag}
          </span>
          <StatusBadge status={project.status} />
        </div>
        <h3
          style={{
            fontSize: "22px",
            fontWeight: 700,
            color: "#fff",
            marginBottom: "12px",
            fontFamily: FONT_HEADING,
            letterSpacing: "-0.5px",
          }}
        >
          {project.title}
        </h3>
        <p
          style={{
            fontSize: "14px",
            lineHeight: "1.7",
            color: MUTED,
            marginBottom: "24px",
            fontFamily: FONT_SANS,
          }}
        >
          {project.description}
        </p>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "12px",
            marginBottom: "24px",
            padding: "16px",
            background: "#0a0a0a",
            borderRadius: "6px",
            border: `1px solid ${BORDER}`,
          }}
        >
          {project.metrics.map((m, i) => (
            <div key={i} style={{ textAlign: "center" }}>
              <div
                style={{
                  fontSize: "20px",
                  fontWeight: 700,
                  color: "#fff",
                  fontFamily: FONT_MONO,
                }}
              >
                {m.value}
              </div>
              <div
                style={{
                  fontSize: "10px",
                  color: MUTED,
                  textTransform: "uppercase",
                  letterSpacing: "1.5px",
                  marginTop: "4px",
                  fontFamily: FONT_MONO,
                }}
              >
                {m.label}
              </div>
            </div>
          ))}
        </div>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "6px",
            marginBottom: "20px",
          }}
        >
          {project.tech.map((t) => (
            <span
              key={t}
              style={{
                fontSize: "11px",
                padding: "4px 10px",
                borderRadius: "4px",
                background: ORANGE + "12",
                color: ORANGE,
                fontFamily: FONT_MONO,
                border: `1px solid ${ORANGE}20`,
              }}
            >
              {t}
            </span>
          ))}
        </div>
        <div style={{ display: "flex", gap: "12px" }}>
          <a
            href={project.github}
            style={{
              fontSize: "12px",
              fontFamily: FONT_MONO,
              color: TEXT,
              textDecoration: "none",
              padding: "8px 16px",
              border: `1px solid ${BORDER}`,
              borderRadius: "6px",
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
            }}
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
            </svg>
            Source
          </a>
          <a
            href={project.demo}
            style={{
              fontSize: "12px",
              fontFamily: FONT_MONO,
              color: "#fff",
              textDecoration: "none",
              padding: "8px 16px",
              background: ORANGE + "18",
              border: `1px solid ${ORANGE}40`,
              borderRadius: "6px",
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
            }}
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
              <polyline points="15 3 21 3 21 9" />
              <line x1="10" y1="14" x2="21" y2="3" />
            </svg>
            Live Demo
          </a>
        </div>
      </div>
    </FadeIn>
  );
}

export default function Home() {
  const [heroReady, setHeroReady] = useState(false);
  const [subtitleReady, setSubtitleReady] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setHeroReady(true), 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: DARK,
        color: TEXT,
        fontFamily: FONT_SANS,
        overflowX: "hidden",
      }}
    >
      {/* Noise overlay */}
      <div
        style={{
          position: "fixed",
          top: "-50%",
          left: "-50%",
          width: "200%",
          height: "200%",
          background: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.03'/%3E%3C/svg%3E")`,
          pointerEvents: "none",
          zIndex: 1000,
          animation: "grain 4s steps(6) infinite",
        }}
      />

      {/* Nav */}
      <nav
        style={{
          position: "fixed",
          top: 0,
          width: "100%",
          padding: "20px 40px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          background: `${DARK}ee`,
          backdropFilter: "blur(20px)",
          borderBottom: `1px solid ${BORDER}`,
          zIndex: 100,
        }}
      >
        <div
          style={{
            fontFamily: FONT_MONO,
            fontWeight: 700,
            fontSize: "16px",
            color: "#fff",
            display: "flex",
            alignItems: "center",
            gap: "8px",
          }}
        >
          <span style={{ color: ORANGE }}>~</span> rohan.pitla
        </div>
        <div style={{ display: "flex", gap: "32px", alignItems: "center" }}>
          {["About", "Projects", "Experience", "Skills", "Contact"].map(
            (item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: "12px",
                  color: MUTED,
                  textDecoration: "none",
                  letterSpacing: "1px",
                  textTransform: "uppercase",
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) =>
                  ((e.target as HTMLElement).style.color = ORANGE)
                }
                onMouseLeave={(e) =>
                  ((e.target as HTMLElement).style.color = MUTED)
                }
              >
                {item}
              </a>
            )
          )}
          <a
            href="mailto:rohanpitla@gmail.com"
            style={{
              fontFamily: FONT_MONO,
              fontSize: "12px",
              padding: "8px 20px",
              background: ORANGE,
              color: "#fff",
              textDecoration: "none",
              borderRadius: "6px",
              fontWeight: 500,
            }}
          >
            {"Let's Talk →"}
          </a>
        </div>
      </nav>

      {/* ═══ HERO WITH PHOTO ═══ */}
      <section
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          padding: "120px 40px 80px",
          maxWidth: "1100px",
          margin: "0 auto",
          position: "relative",
        }}
      >
        <div style={{ flex: "1 1 55%", paddingRight: "48px" }}>
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: "12px",
              color: ORANGE,
              letterSpacing: "3px",
              textTransform: "uppercase",
              marginBottom: "24px",
              opacity: heroReady ? 1 : 0,
              transition: "opacity 0.5s ease 0.2s",
            }}
          >
            AI Engineer · Automation Builder · Systems Thinker
          </div>
          <h1
            style={{
              fontFamily: FONT_HEADING,
              fontSize: "clamp(36px, 5vw, 58px)",
              fontWeight: 700,
              color: "#fff",
              lineHeight: 1.05,
              letterSpacing: "-2px",
              marginBottom: "24px",
            }}
          >
            {heroReady && (
              <TypeWriter
                text="I build AI systems that run in production."
                speed={35}
                onComplete={() => setSubtitleReady(true)}
              />
            )}
          </h1>
          <p
            style={{
              fontSize: "17px",
              lineHeight: 1.7,
              color: MUTED,
              maxWidth: "520px",
              marginBottom: "40px",
              fontWeight: 300,
              opacity: subtitleReady ? 1 : 0,
              transform: subtitleReady ? "translateY(0)" : "translateY(10px)",
              transition: "all 0.6s cubic-bezier(0.16, 1, 0.3, 1)",
            }}
          >
            CS student at UT Dallas. I build LLM-powered automation pipelines
            that process 500+ leads/week, recover missed revenue, and eliminate
            manual work for real businesses. Not theory — production systems
            with measurable ROI.
          </p>
          <div
            style={{
              display: "flex",
              gap: "12px",
              alignItems: "center",
              opacity: subtitleReady ? 1 : 0,
              transition: "opacity 0.6s ease 0.3s",
              flexWrap: "wrap",
            }}
          >
            {[
              {
                label: "GitHub",
                href: "https://github.com/rohanpitla",
              },
              {
                label: "LinkedIn",
                href: "https://linkedin.com/in/rohanpitla",
              },
              {
                label: "Email",
                href: "mailto:rohanpitla@gmail.com",
              },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: "13px",
                  color: TEXT,
                  textDecoration: "none",
                  padding: "10px 18px",
                  border: `1px solid ${BORDER}`,
                  borderRadius: "6px",
                  transition: "all 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = ORANGE + "60";
                  e.currentTarget.style.background = ORANGE + "08";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = BORDER;
                  e.currentTarget.style.background = "transparent";
                }}
              >
                {link.label} ↗
              </a>
            ))}
          </div>
        </div>

        {/* Photo */}
        <div
          style={{
            flex: "1 1 40%",
            display: "flex",
            justifyContent: "flex-end",
            alignItems: "center",
          }}
        >
          <div
            style={{
              position: "relative",
              width: "340px",
              height: "440px",
              animation: heroReady
                ? "photoReveal 1.2s cubic-bezier(0.16, 1, 0.3, 1) 0.5s both"
                : "none",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: "12px",
                left: "12px",
                right: "-12px",
                bottom: "-12px",
                border: `2px solid ${ORANGE}30`,
                borderRadius: "10px",
                animation: "borderGlow 4s ease-in-out infinite",
              }}
            />
            <div
              style={{
                width: "100%",
                height: "100%",
                borderRadius: "8px",
                overflow: "hidden",
                position: "relative",
                zIndex: 2,
                boxShadow: `0 30px 80px rgba(0,0,0,0.5), 0 0 40px ${ORANGE}08`,
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/IMG_1915.JPEG"
                alt="Rohan Pitla"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "center 20%",
                  filter: "contrast(1.08) brightness(0.95)",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  right: 0,
                  height: "40%",
                  background: `linear-gradient(to top, ${DARK}cc, transparent)`,
                }}
              />
            </div>
            <div
              style={{
                position: "absolute",
                bottom: "16px",
                left: "16px",
                zIndex: 3,
                fontFamily: FONT_MONO,
                fontSize: "11px",
                color: ORANGE,
                letterSpacing: "2px",
                textTransform: "uppercase",
                background: `${DARK}dd`,
                padding: "6px 12px",
                borderRadius: "4px",
                backdropFilter: "blur(10px)",
                border: `1px solid ${ORANGE}20`,
              }}
            >
              Frisco, TX
            </div>
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            bottom: "40px",
            left: "50%",
            transform: "translateX(-50%)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "8px",
            opacity: subtitleReady ? 0.4 : 0,
            transition: "opacity 1s ease 0.5s",
          }}
        >
          <span
            style={{
              fontFamily: FONT_MONO,
              fontSize: "10px",
              letterSpacing: "2px",
              textTransform: "uppercase",
              color: MUTED,
            }}
          >
            Scroll
          </span>
          <div
            style={{
              width: "1px",
              height: "30px",
              background: `linear-gradient(to bottom, ${MUTED}, transparent)`,
            }}
          />
        </div>
      </section>

      {/* ═══ ABOUT ME ═══ */}
      <section
        id="about"
        style={{
          padding: "80px 40px",
          maxWidth: "1100px",
          margin: "0 auto",
        }}
      >
        <FadeIn>
          <div style={{ marginBottom: "48px" }}>
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: "11px",
                letterSpacing: "3px",
                textTransform: "uppercase",
                color: ORANGE,
              }}
            >
              00 — About
            </span>
            <h2
              style={{
                fontFamily: FONT_HEADING,
                fontSize: "36px",
                fontWeight: 700,
                color: "#fff",
                marginTop: "12px",
                letterSpacing: "-1px",
              }}
            >
              The Short Version
            </h2>
          </div>
        </FadeIn>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "40px",
          }}
        >
          <FadeIn delay={100}>
            <div
              style={{
                background: CARD_BG,
                border: `1px solid ${BORDER}`,
                borderRadius: "8px",
                padding: "32px",
              }}
            >
              <div
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: "10px",
                  letterSpacing: "2px",
                  textTransform: "uppercase",
                  color: ORANGE,
                  marginBottom: "16px",
                }}
              >
                Who I Am
              </div>
              <p
                style={{
                  fontSize: "15px",
                  lineHeight: 1.8,
                  color: TEXT,
                  marginBottom: "16px",
                }}
              >
                {"I'm a 21-year-old CS student at UT Dallas who got obsessed with making AI actually useful — not in a research paper, but in a business that needs more leads, fewer missed calls, and less manual work."}
              </p>
              <p style={{ fontSize: "15px", lineHeight: 1.8, color: MUTED }}>
                {"While most students are writing code for assignments, I've been building production systems for real companies. My internship had me presenting directly to the CEO every week — not because I asked to, but because the systems I built were driving real numbers."}
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={250}>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "20px",
              }}
            >
              <div
                style={{
                  background: CARD_BG,
                  border: `1px solid ${BORDER}`,
                  borderRadius: "8px",
                  padding: "28px",
                  flex: 1,
                }}
              >
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: "10px",
                    letterSpacing: "2px",
                    textTransform: "uppercase",
                    color: ORANGE,
                    marginBottom: "16px",
                  }}
                >
                  What I Believe
                </div>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "12px",
                  }}
                >
                  {[
                    "Ship first, optimize later.",
                    "The best AI system is the one your non-technical team can rely on at 2am.",
                    "Every automation should have an audit trail.",
                    "If you can't measure the impact, you didn't build anything useful.",
                  ].map((belief, i) => (
                    <div
                      key={i}
                      style={{
                        display: "flex",
                        gap: "12px",
                        alignItems: "flex-start",
                      }}
                    >
                      <span
                        style={{
                          color: ORANGE,
                          fontFamily: FONT_MONO,
                          fontSize: "12px",
                          marginTop: "2px",
                        }}
                      >
                        →
                      </span>
                      <p
                        style={{
                          fontSize: "14px",
                          lineHeight: 1.6,
                          color: TEXT,
                        }}
                      >
                        {belief}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr 1fr",
                  gap: "12px",
                }}
              >
                {[
                  { value: "500+", label: "Leads/week processed" },
                  { value: "85%", label: "Time saved via AI" },
                  { value: "3", label: "Production systems" },
                ].map((stat, i) => (
                  <div
                    key={i}
                    style={{
                      background: CARD_BG,
                      border: `1px solid ${BORDER}`,
                      borderRadius: "8px",
                      padding: "20px",
                      textAlign: "center",
                    }}
                  >
                    <div
                      style={{
                        fontSize: "24px",
                        fontWeight: 700,
                        color: "#fff",
                        fontFamily: FONT_MONO,
                      }}
                    >
                      {stat.value}
                    </div>
                    <div
                      style={{
                        fontSize: "10px",
                        color: MUTED,
                        textTransform: "uppercase",
                        letterSpacing: "1px",
                        marginTop: "6px",
                        fontFamily: FONT_MONO,
                      }}
                    >
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>

        <FadeIn delay={400}>
          <div
            style={{
              marginTop: "32px",
              padding: "20px 28px",
              background: ORANGE + "08",
              border: `1px solid ${ORANGE}20`,
              borderRadius: "8px",
              display: "flex",
              alignItems: "center",
              gap: "16px",
            }}
          >
            <span
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                background: ORANGE,
                boxShadow: `0 0 12px ${ORANGE}`,
                animation: "pulse 2s ease-in-out infinite",
                flexShrink: 0,
              }}
            />
            <p
              style={{
                fontSize: "14px",
                color: TEXT,
                fontFamily: FONT_SANS,
              }}
            >
              <strong style={{ color: "#fff" }}>Currently building:</strong> An
              AI automation agency for home service businesses — HVAC, plumbing,
              and electrical contractors who are losing revenue from missed
              calls. My system recovers those leads automatically.
            </p>
          </div>
        </FadeIn>
      </section>

      {/* ═══ PROJECTS ═══ */}
      <section
        id="projects"
        style={{
          padding: "80px 40px",
          maxWidth: "1100px",
          margin: "0 auto",
        }}
      >
        <FadeIn>
          <div style={{ marginBottom: "48px" }}>
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: "11px",
                letterSpacing: "3px",
                textTransform: "uppercase",
                color: ORANGE,
              }}
            >
              01 — Projects
            </span>
            <h2
              style={{
                fontFamily: FONT_HEADING,
                fontSize: "36px",
                fontWeight: 700,
                color: "#fff",
                marginTop: "12px",
                letterSpacing: "-1px",
              }}
            >
              {"What I've Built"}
            </h2>
          </div>
        </FadeIn>
        <div
          style={{ display: "flex", flexDirection: "column", gap: "24px" }}
        >
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </section>

      {/* ═══ EXPERIENCE ═══ */}
      <section
        id="experience"
        style={{
          padding: "80px 40px",
          maxWidth: "1100px",
          margin: "0 auto",
        }}
      >
        <FadeIn>
          <div style={{ marginBottom: "48px" }}>
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: "11px",
                letterSpacing: "3px",
                textTransform: "uppercase",
                color: ORANGE,
              }}
            >
              02 — Experience
            </span>
            <h2
              style={{
                fontFamily: FONT_HEADING,
                fontSize: "36px",
                fontWeight: 700,
                color: "#fff",
                marginTop: "12px",
                letterSpacing: "-1px",
              }}
            >
              {"Where I've Worked"}
            </h2>
          </div>
        </FadeIn>
        {experience.map((exp, i) => (
          <FadeIn key={i} delay={100}>
            <div
              style={{
                background: CARD_BG,
                border: `1px solid ${BORDER}`,
                borderRadius: "8px",
                padding: "32px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  marginBottom: "8px",
                  flexWrap: "wrap",
                  gap: "8px",
                }}
              >
                <h3
                  style={{
                    fontSize: "20px",
                    fontWeight: 700,
                    color: "#fff",
                    fontFamily: FONT_HEADING,
                  }}
                >
                  {exp.role}
                </h3>
                <span
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: "12px",
                    color: MUTED,
                  }}
                >
                  {exp.period}
                </span>
              </div>
              <p
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: "13px",
                  color: ORANGE,
                  marginBottom: "20px",
                }}
              >
                {exp.company}
              </p>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                }}
              >
                {exp.bullets.map((bullet, j) => (
                  <div
                    key={j}
                    style={{
                      display: "flex",
                      gap: "12px",
                      alignItems: "flex-start",
                    }}
                  >
                    <span
                      style={{
                        color: ORANGE,
                        marginTop: "6px",
                        fontSize: "6px",
                      }}
                    >
                      ●
                    </span>
                    <p
                      style={{
                        fontSize: "14px",
                        lineHeight: 1.7,
                        color: MUTED,
                      }}
                    >
                      {bullet}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        ))}
      </section>

      {/* ═══ SKILLS ═══ */}
      <section
        id="skills"
        style={{
          padding: "80px 40px",
          maxWidth: "1100px",
          margin: "0 auto",
        }}
      >
        <FadeIn>
          <div style={{ marginBottom: "48px" }}>
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: "11px",
                letterSpacing: "3px",
                textTransform: "uppercase",
                color: ORANGE,
              }}
            >
              03 — Skills
            </span>
            <h2
              style={{
                fontFamily: FONT_HEADING,
                fontSize: "36px",
                fontWeight: 700,
                color: "#fff",
                marginTop: "12px",
                letterSpacing: "-1px",
              }}
            >
              What I Work With
            </h2>
          </div>
        </FadeIn>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "24px",
          }}
        >
          {skills.map((group, i) => (
            <FadeIn key={i} delay={i * 150}>
              <div
                style={{
                  background: CARD_BG,
                  border: `1px solid ${BORDER}`,
                  borderRadius: "8px",
                  padding: "28px",
                }}
              >
                <h3
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: "11px",
                    letterSpacing: "2px",
                    textTransform: "uppercase",
                    color: i === 0 ? ORANGE : MUTED,
                    marginBottom: "20px",
                  }}
                >
                  {group.category}
                </h3>
                <div
                  style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}
                >
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      style={{
                        fontSize: "13px",
                        padding: "6px 14px",
                        borderRadius: "6px",
                        background: i === 0 ? ORANGE + "12" : "#ffffff06",
                        color: i === 0 ? ORANGE : MUTED,
                        fontFamily: FONT_MONO,
                        border: `1px solid ${i === 0 ? ORANGE + "20" : BORDER}`,
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* ═══ CONTACT ═══ */}
      <section
        id="contact"
        style={{
          padding: "80px 40px 120px",
          maxWidth: "1100px",
          margin: "0 auto",
          textAlign: "center",
        }}
      >
        <FadeIn>
          <span
            style={{
              fontFamily: FONT_MONO,
              fontSize: "11px",
              letterSpacing: "3px",
              textTransform: "uppercase",
              color: ORANGE,
            }}
          >
            04 — Contact
          </span>
          <h2
            style={{
              fontFamily: FONT_HEADING,
              fontSize: "42px",
              fontWeight: 700,
              color: "#fff",
              marginTop: "16px",
              marginBottom: "16px",
              letterSpacing: "-1.5px",
            }}
          >
            {"Let's build something."}
          </h2>
          <p
            style={{
              fontSize: "16px",
              color: MUTED,
              marginBottom: "40px",
              maxWidth: "500px",
              margin: "0 auto 40px",
              lineHeight: 1.7,
            }}
          >
            Looking for internships, part-time AI engineering roles, or
            freelance automation work. Based in Frisco, TX — open to remote.
          </p>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "16px",
              flexWrap: "wrap",
            }}
          >
            <a
              href="mailto:rohanpitla@gmail.com"
              style={{
                fontFamily: FONT_MONO,
                fontSize: "14px",
                padding: "14px 32px",
                background: ORANGE,
                color: "#fff",
                textDecoration: "none",
                borderRadius: "8px",
                fontWeight: 600,
              }}
            >
              rohanpitla@gmail.com
            </a>
            <a
              href="tel:6823062589"
              style={{
                fontFamily: FONT_MONO,
                fontSize: "14px",
                padding: "14px 32px",
                border: `1px solid ${BORDER}`,
                color: TEXT,
                textDecoration: "none",
                borderRadius: "8px",
              }}
            >
              (682) 306-2589
            </a>
          </div>
        </FadeIn>
      </section>

      <footer
        style={{
          padding: "24px 40px",
          borderTop: `1px solid ${BORDER}`,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <span
          style={{ fontFamily: FONT_MONO, fontSize: "11px", color: MUTED }}
        >
          © 2026 Rohan Pitla
        </span>
        <span
          style={{ fontFamily: FONT_MONO, fontSize: "11px", color: MUTED }}
        >
          Built with intention, shipped with urgency.
        </span>
      </footer>
    </div>
  );
}
