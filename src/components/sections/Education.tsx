import { motion } from "framer-motion";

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
    <section id="education" className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-3 text-sm font-medium uppercase tracking-widest text-primary">
          05 — Education & Certifications
        </div>
        <h2 className="font-display text-4xl font-bold md:text-5xl">
          The <span className="text-gradient">foundation</span>.
        </h2>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {items.map((it, i) => (
            <motion.div
              key={it.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="glass-card glow-hover rounded-2xl p-6"
            >
              <div className="text-xs uppercase tracking-widest text-primary">{it.period}</div>
              <h3 className="mt-2 font-display text-lg font-semibold">{it.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{it.org}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
