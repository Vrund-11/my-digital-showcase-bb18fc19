import { motion } from "framer-motion";
import {
  FileText,
  GitBranch,
  Database,
  Server,
  Cpu,
  Users,
  Figma,
  Terminal,
  Layers,
  Zap,
  MessagesSquare,
  Rocket,
} from "lucide-react";
import { SectionHeader } from "../SectionHeader";

const techs = [
  { name: "Product Docs", Icon: FileText, color: "text-primary" },
  { name: "System Design", Icon: Layers, color: "text-secondary" },
  { name: "Node.js", Icon: Server, color: "text-primary" },
  { name: "React", Icon: Cpu, color: "text-secondary" },
  { name: "PostgreSQL", Icon: Database, color: "text-primary" },
  { name: "Redis", Icon: Zap, color: "text-secondary" },
  { name: "Git", Icon: GitBranch, color: "text-primary" },
  { name: "Figma", Icon: Figma, color: "text-secondary" },
  { name: "Postman", Icon: Terminal, color: "text-primary" },
  { name: "LLM Products", Icon: MessagesSquare, color: "text-secondary" },
  { name: "Mentorship", Icon: Users, color: "text-primary" },
  { name: "Delivery", Icon: Rocket, color: "text-secondary" },
];

export function Skills() {
  return (
    <section id="skills" className="dk-safe-x-padding dk-safe-layout dk-section-distance">
      <SectionHeader
        title="Technology Stack"
        description="I care about shipping quality software fast. Here are the tools, frameworks, and disciplines I lean on to move a product from PRD to production."
      />
      <div className="mt-12 flex items-center justify-center">
        <div className="flex max-w-4xl flex-row flex-wrap items-center justify-center gap-[50px]">
          {techs.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              whileHover={{ scale: 1.08 }}
              className="flex flex-col items-center gap-2"
              title={t.name}
            >
              <div className={`flex size-[100px] items-center justify-center ${t.color}`}>
                <t.Icon className="size-20 lg:size-[90px]" strokeWidth={1.4} />
              </div>
              <span className="text-xs font-semibold text-accent2">{t.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
