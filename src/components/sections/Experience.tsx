import { motion } from "framer-motion";
import { SectionHeader } from "../SectionHeader";

const experiences = [
  {
    role: "Full-Stack Intern & Product Lead",
    company: "Canovet",
    period: "Jan 2026 – Present",
    location: "Ahmedabad, IN",
    points: [
      "Defined product requirements and feature roadmap from 0→1 — prioritized core booking flow, partner matchmaking, and payment integration as MVP phases before analytics.",
      "Designed multi-role user journeys (Pet Owner, Service Partner, Admin) and translated them into 34 REST API contracts across 10 feature domains.",
      "Made key architectural trade-offs: Redis for sub-ms auth vs PostgreSQL, SSE-style polling vs Socket.io, Expo RN vs native.",
      "Mentoring 3 junior developers — defining tasks, reviewing PRs, setting code quality standards.",
    ],
  },
  {
    role: "Full-Stack Lead & Product Architect",
    company: "Hubbl",
    period: "2025 – Present",
    location: "Remote",
    points: [
      "Led product architecture as sole Full-Stack Engineer — wrote technical requirements, defined role flows, prioritized delivery across MVP phases.",
      "Designed bi-directional speaker invitation system based on community organizer workflow research.",
      "Owned delivery: Express 5, PostgreSQL, Prisma, React 19, GSAP, Three.js, automated scraper pipeline.",
    ],
  },
  {
    role: "Co-Founder & Product Owner",
    company: "EaseTech4 — Freelance Studio",
    period: "Jun – Nov 2025",
    location: "Ahmedabad, IN",
    points: [
      "Co-founded the studio — defined product scope, prioritized features, coordinated delivery of 3 subscription AI apps and multiple client websites.",
      "Acquired clients, gathered requirements from real estate and gymnasium owners, generated consistent studio revenue.",
      "Managed 2 interns across parallel projects.",
    ],
  },
];

export function Experience() {
  return (
    <section id="experience" className="dk-safe-x-padding dk-safe-layout dk-section-distance">
      <SectionHeader
        title="Experience"
        description="Roles where I've defined the product, made the calls, and shipped the code."
      />
      <div className="mt-14 space-y-6">
        {experiences.map((e, i) => (
          <motion.article
            key={e.company}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="rounded-3xl bg-[var(--gray)] p-6 md:p-10"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-montserrat text-xl font-extrabold text-accent md:text-2xl">
                {e.role} <span className="dk-gradient-text">— {e.company}</span>
              </h3>
              <span className="text-sm font-medium text-accent2">
                {e.period} · {e.location}
              </span>
            </div>
            <ul className="mt-5 space-y-3">
              {e.points.map((p, idx) => (
                <li key={idx} className="flex gap-3 text-sm leading-relaxed text-accent md:text-base">
                  <span className="mt-2 h-2 w-2 flex-shrink-0 rounded-full dk-gradient-bg" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
