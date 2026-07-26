import { motion } from "framer-motion";
import { SectionHeader } from "../SectionHeader";

const stats = [
  { value: "2", label: "Internships" },
  { value: "1", label: "Co-founded Studio" },
  { value: "5", label: "Interns Mentored" },
  { value: "172", label: "API Endpoints Scoped" },
];

export function About() {
  return (
    <section id="about" className="dk-safe-x-padding dk-safe-layout dk-section-distance">
      <SectionHeader
        title="About Me"
        description="An engineer who thinks like a product manager. Hands-on across two internships and one co-founded studio — I write production docs (PRD, App Flow, Tech Spec, Implementation Plan, AI Rules) before a single line of code, and can write the backend myself."
      />
      <div className="mt-14 grid grid-cols-2 gap-5 md:grid-cols-4">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
            className="rounded-3xl bg-[var(--gray)] p-6 text-center"
          >
            <div className="font-montserrat text-4xl font-extrabold dk-gradient-text">
              {s.value}
            </div>
            <div className="mt-2 text-sm font-medium text-accent2">{s.label}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
