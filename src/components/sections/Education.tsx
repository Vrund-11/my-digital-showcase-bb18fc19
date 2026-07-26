import { motion } from "framer-motion";
import { SectionHeader } from "../SectionHeader";

const items = [
  {
    title: "B.Tech — Artificial Intelligence & Machine Learning",
    org: "Silver Oak University, Ahmedabad",
    period: "2022 – 2026",
  },
  {
    title: "Job Ready Full-Stack Development Cohort",
    org: "Sheryians Coding School",
    period: "Sep 2025",
  },
];

export function Education() {
  return (
    <section id="education" className="dk-safe-x-padding dk-safe-layout dk-section-distance">
      <SectionHeader title="Education" description="The foundation." />
      <div className="mt-12 grid gap-5 md:grid-cols-2">
        {items.map((it, i) => (
          <motion.div
            key={it.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
            className="rounded-3xl bg-[var(--gray)] p-6"
          >
            <div className="text-xs font-bold uppercase tracking-widest dk-gradient-text">
              {it.period}
            </div>
            <h3 className="mt-2 font-montserrat text-lg font-extrabold text-accent">{it.title}</h3>
            <p className="mt-1 text-sm text-accent2">{it.org}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
