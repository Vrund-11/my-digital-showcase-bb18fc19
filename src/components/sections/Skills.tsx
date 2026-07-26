import { motion } from "framer-motion";

const groups = [
  {
    title: "Product",
    items: [
      "PRD Writing",
      "App Flow Design",
      "Tech Spec Documentation",
      "Roadmap Planning",
      "Feature Prioritization (MoSCoW)",
      "User Story Mapping",
      "Phase-wise Implementation",
    ],
  },
  {
    title: "User Research",
    items: [
      "Stakeholder interviews",
      "Business owner requirements",
      "Community organizer research",
      "Pain point identification",
    ],
  },
  {
    title: "Technical",
    items: [
      "Node.js",
      "React",
      "PostgreSQL",
      "Redis",
      "System Design",
      "API Design",
      "DB Schema Design",
    ],
  },
  {
    title: "AI / LLM Products",
    items: [
      "Prompt Engineering",
      "Gemini",
      "OpenRouter",
      "VAPI",
      "LLM product scoping",
    ],
  },
  {
    title: "Collaboration",
    items: [
      "Intern mentorship (5 total)",
      "Cross-functional coordination",
      "Async documentation",
      "Delivery management",
    ],
  },
  {
    title: "Tools",
    items: ["Git", "GitHub", "Postman", "Prisma Studio", "Figma", "Vercel", "Render"],
  },
];

export function Skills() {
  return (
    <section id="skills" className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-3 text-sm font-medium uppercase tracking-widest text-primary">
          02 — Skills
        </div>
        <h2 className="font-display text-4xl font-bold md:text-5xl">
          A <span className="text-gradient">full-stack</span> product toolkit.
        </h2>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {groups.map((g, i) => (
            <motion.div
              key={g.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="glass-card glow-hover rounded-2xl p-6"
            >
              <h3 className="mb-4 font-display text-lg font-semibold text-gradient">
                {g.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {g.items.map((it) => (
                  <span
                    key={it}
                    className="rounded-full border border-border bg-muted/40 px-3 py-1 text-xs text-muted-foreground"
                  >
                    {it}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
