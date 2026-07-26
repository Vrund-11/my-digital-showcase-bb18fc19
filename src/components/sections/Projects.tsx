import { motion } from "framer-motion";
import { useState } from "react";
import { Briefcase, Rocket } from "lucide-react";
import { SectionHeader } from "../SectionHeader";

const projects = [
  {
    name: "Postik Aahar",
    tag: "Restaurant SaaS OS",
    period: "2025 – 2026",
    tech: ["Turborepo", "Hono.js", "Next.js 14", "Gemini 2.0 Flash", "PostgreSQL", "SSE", "Cloudflare R2"],
    summary:
      "Authored full product doc suite (PRD, App Flow, Tech Spec, Implementation Plan, AI Rules) and scoped a 172-endpoint, 28-table multi-tenant SaaS across QR ordering, live KDS, queue engine, loyalty, and complaint AI.",
  },
  {
    name: "Canovet",
    tag: "Pet-Care Service Platform",
    period: "Jan 2026 – Present",
    tech: ["Node.js", "Express 5", "PostgreSQL", "Redis", "Expo RN", "Razorpay"],
    summary:
      "Defined end-to-end product across 3 user roles and 6 service types. Prioritized Razorpay and partner matchmaking as core MVP; deferred Socket.io real-time and GEORADIUS post-MVP.",
  },
  {
    name: "Hubbl",
    tag: "Tech Community Platform",
    period: "2025 – Present",
    tech: ["React 19", "Express 5", "PostgreSQL", "GSAP", "node-cron"],
    summary:
      "Identified the core matchmaking problem for Indian tech community organizers and designed bi-directional invitation as the central PM decision. 4-role journey with a full application lifecycle.",
  },
];

const tabs = [
  { name: "Project", Icon: Briefcase },
  { name: "More", Icon: Rocket },
];

export function Projects() {
  const [active, setActive] = useState(0);

  return (
    <section id="projects" className="dk-safe-x-padding dk-safe-layout dk-section-distance">
      <SectionHeader
        title="My Latest Project"
        description="Take a look at what I've defined, scoped, and shipped — case studies and real product work."
      />
      <div className="mt-12">
        <div className="flex flex-col items-center justify-center gap-9 md:flex-row md:items-start">
          <div className="flex flex-row gap-4 rounded-2xl bg-[var(--gray)] p-3 md:flex-col md:rounded-[25px] md:p-[26px]">
            {tabs.map((t, i) => (
              <motion.button
                key={t.name}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActive(i)}
                className={`flex size-[75px] items-center justify-center rounded-2xl shadow-lg md:size-[150px] md:rounded-[25px] ${
                  active === i ? "dk-gradient-bg text-white" : "bg-white text-accent"
                }`}
              >
                <t.Icon className="size-8 md:size-14" strokeWidth={1.5} />
              </motion.button>
            ))}
          </div>

          <div className="w-full flex-1">
            <div className="h-[600px] overflow-y-auto rounded-[36px] bg-[var(--gray)] p-[26px]">
              {active === 0 ? (
                <div className="grid grid-cols-1 gap-[26px] xl:grid-cols-2">
                  {projects.map((p, i) => (
                    <motion.article
                      key={p.name}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: i * 0.1 }}
                      className="group relative overflow-hidden rounded-3xl bg-white p-6"
                    >
                      <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-gradient-to-br from-primary to-secondary opacity-20 blur-3xl transition-opacity group-hover:opacity-40" />
                      <div className="relative">
                        <div className="text-xs font-semibold uppercase tracking-widest text-accent2">
                          {p.tag}
                        </div>
                        <h3 className="mt-2 font-montserrat text-2xl font-extrabold dk-gradient-text">
                          {p.name}
                        </h3>
                        <div className="mt-1 text-sm text-accent2">{p.period}</div>
                        <p className="mt-4 text-sm leading-relaxed text-accent">{p.summary}</p>
                        <div className="mt-5 flex flex-wrap gap-2">
                          {p.tech.map((t) => (
                            <span
                              key={t}
                              className="rounded-full bg-[var(--gray)] px-3 py-1 text-xs font-medium text-accent"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.article>
                  ))}
                </div>
              ) : (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <Rocket className="size-16 text-primary" strokeWidth={1.4} />
                  <p className="mt-4 font-montserrat text-2xl font-bold text-accent">
                    More coming soon
                  </p>
                  <p className="mt-2 max-w-sm text-sm text-accent2">
                    New case studies and side projects will land here. Follow along on GitHub in the
                    meantime.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
