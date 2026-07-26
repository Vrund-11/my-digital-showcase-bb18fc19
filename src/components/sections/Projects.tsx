import { motion } from "framer-motion";

const projects = [
  {
    name: "Postik Aahar",
    tag: "Restaurant SaaS OS",
    period: "2025 – 2026",
    tech: ["Turborepo", "Hono.js", "Next.js 14", "Gemini 2.0 Flash", "PostgreSQL", "SSE", "Cloudflare R2"],
    points: [
      "Authored full product doc suite before dev: PRD, App Flow, Tech Spec, Phase-wise Implementation Plan, AI Rules.",
      "Scoped 172-endpoint, 28-table multi-tenant SaaS across QR ordering, live KDS (SSE), queue engine, loyalty, complaint AI, and super-admin portal.",
      "Defined AI complaint intelligence: 8-domain categorization, 4-tier urgency, multilingual translation — spec'd for Gemini before engineering.",
    ],
    accent: "from-primary to-accent",
  },
  {
    name: "Canovet",
    tag: "Pet-Care Service Platform",
    period: "Jan 2026 – Present",
    tech: ["Node.js", "Express 5", "PostgreSQL", "Redis", "Expo React Native", "Razorpay"],
    points: [
      "Defined end-to-end product: 3 user roles, 6 service types, booking lifecycle with 6+ states, cancellation policy, promo system, review/complaint layer.",
      "Prioritized Razorpay integration and partner matchmaking as core MVP — deferred Socket.io real-time and Redis GEORADIUS to post-MVP based on complexity/impact.",
    ],
    accent: "from-accent to-primary",
  },
  {
    name: "Hubbl",
    tag: "Tech Community Platform",
    period: "2025 – Present",
    tech: ["React 19", "Express 5", "PostgreSQL", "GSAP", "node-cron"],
    points: [
      "Identified core problem: no unified platform for Indian tech community organizers to find speakers. Designed bi-directional matchmaking as the core PM decision.",
      "Defined 4-role user journey and application lifecycle (PENDING → UNDER_REVIEW → APPROVED/REJECTED); prioritized automated event ingestion as a growth lever.",
    ],
    accent: "from-primary via-accent to-primary",
  },
];

export function Projects() {
  return (
    <section id="projects" className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-3 text-sm font-medium uppercase tracking-widest text-primary">
          04 — Selected Projects
        </div>
        <h2 className="font-display text-4xl font-bold md:text-5xl">
          Products I've <span className="text-gradient">scoped & shipped</span>.
        </h2>

        <div className="mt-14 space-y-6">
          {projects.map((p, i) => (
            <motion.article
              key={p.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-card glow-hover group relative overflow-hidden rounded-3xl p-8 md:p-10"
            >
              <div
                className={`absolute -right-20 -top-20 h-64 w-64 rounded-full bg-gradient-to-br ${p.accent} opacity-20 blur-3xl transition-opacity group-hover:opacity-40`}
              />
              <div className="relative grid gap-6 md:grid-cols-[1fr_2fr]">
                <div>
                  <div className="text-sm uppercase tracking-widest text-muted-foreground">
                    {p.tag}
                  </div>
                  <h3 className="mt-2 font-display text-3xl font-bold text-gradient">
                    {p.name}
                  </h3>
                  <div className="mt-2 text-sm text-muted-foreground">{p.period}</div>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {p.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-primary/30 bg-primary/10 px-2.5 py-1 text-xs text-foreground"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <ul className="space-y-3">
                  {p.points.map((pt, idx) => (
                    <li key={idx} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                      <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-accent" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
