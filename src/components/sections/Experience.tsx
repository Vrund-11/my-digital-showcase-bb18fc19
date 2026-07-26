import { motion } from "framer-motion";

const experiences = [
  {
    role: "Full-Stack Intern & Product Lead",
    company: "Canovet",
    period: "Jan 2026 – Present",
    location: "Ahmedabad, IN",
    points: [
      "Defined product requirements and feature roadmap for Canovet from 0→1 — prioritized core booking flow, partner matchmaking, and payment integration as MVP phases before analytics layer.",
      "Designed multi-role user journeys (Pet Owner, Service Partner, Admin) and translated them into 34 REST API contracts across 10 feature domains.",
      "Made key architectural trade-off decisions: Redis for sub-millisecond auth vs PostgreSQL, SSE-style polling vs Socket.io for booking updates, Expo RN vs native for mobile.",
      "Mentoring 3 junior developers — defining tasks, reviewing PRs, and setting code quality standards across the monorepo.",
    ],
  },
  {
    role: "Full-Stack Lead & Product Architect",
    company: "Hubbl",
    period: "2025 – Present",
    location: "Remote",
    points: [
      "Led product architecture and feature definition as sole Full-Stack Engineer — wrote technical requirements, defined user role flows (Admin/Enabler/Leader/Speaker), and prioritized delivery across MVP phases.",
      "Identified and solved core matchmaking UX problem: designed bi-directional speaker invitation system (Leader→Speaker direct invite + Speaker→Event open application) based on community organizer workflow research.",
      "Owned end-to-end delivery: backend (Express 5, PostgreSQL, Prisma), frontend (React 19, GSAP, Three.js), automated scraper pipeline (Bevy RSS/REST, SHA-256 dedup, node-cron).",
      "Coordinated multi-role dashboard experiences with tailored information architecture per user type.",
    ],
  },
  {
    role: "Co-Founder & Product Owner",
    company: "EaseTech4 — Freelance Studio",
    period: "Jun – Nov 2025",
    location: "Ahmedabad, IN",
    points: [
      "Co-founded EaseTech4 — defined product scope, prioritized features, and coordinated delivery of 3 subscription AI apps and multiple client website engagements.",
      "Acquired clients, gathered requirements directly from real estate and gymnasium business owners, and translated them into deliverables — generating consistent studio revenue.",
      "Managed 2 interns: assigned tasks, reviewed work, and maintained delivery timelines across parallel projects.",
    ],
  },
];

export function Experience() {
  return (
    <section id="experience" className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-3 text-sm font-medium uppercase tracking-widest text-primary">
          03 — Experience
        </div>
        <h2 className="font-display text-4xl font-bold md:text-5xl">
          Where I've <span className="text-gradient">shipped</span>.
        </h2>

        <div className="relative mt-14">
          <div className="absolute left-4 top-0 hidden h-full w-px bg-gradient-to-b from-primary via-accent to-transparent md:block" />
          <div className="space-y-8">
            {experiences.map((e, i) => (
              <motion.div
                key={e.company}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative md:pl-16"
              >
                <div className="absolute left-2 top-6 hidden h-4 w-4 rounded-full bg-gradient-to-br from-primary to-accent shadow-[0_0_20px_oklch(0.68_0.22_295_/_0.6)] md:block" />
                <div className="glass-card glow-hover rounded-2xl p-6 md:p-8">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-xl font-semibold">
                      {e.role} —{" "}
                      <span className="text-gradient">{e.company}</span>
                    </h3>
                    <span className="text-sm text-muted-foreground">
                      {e.period} · {e.location}
                    </span>
                  </div>
                  <ul className="mt-4 space-y-3">
                    {e.points.map((p, idx) => (
                      <li key={idx} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                        <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
