import { motion } from "framer-motion";

const stats = [
  { value: "2", label: "Internships" },
  { value: "1", label: "Co-founded Studio" },
  { value: "5", label: "Interns Mentored" },
  { value: "172", label: "API Endpoints Scoped" },
];

export function About() {
  return (
    <section id="about" className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-3 text-sm font-medium uppercase tracking-widest text-primary">
            01 — About
          </div>
          <h2 className="max-w-3xl font-display text-4xl font-bold md:text-5xl">
            An engineer who thinks like a <span className="text-gradient">product manager</span>.
          </h2>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground">
            Hands-on experience defining product requirements, designing user flows, making
            build-vs-scope decisions, and shipping software end-to-end across two internships and
            one co-founded studio. I build production docs — PRD, App Flow, Tech Spec,
            Implementation Plan, AI Rules — before a single line of code. Deeply technical: I
            write backend code, design databases, and evaluate engineering trade-offs
            independently.
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="glass-card glow-hover rounded-2xl p-6"
            >
              <div className="font-display text-4xl font-bold text-gradient">{s.value}</div>
              <div className="mt-1 text-sm text-muted-foreground">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
