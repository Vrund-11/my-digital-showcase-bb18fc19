import { motion } from "framer-motion";
import { Quote as QuoteIcon, Lightbulb, Heart, Palette, Coffee } from "lucide-react";

const floats = [
  { Icon: Coffee, className: "-top-20 left-6 md:left-36 lg:left-48 lg:-top-24 text-primary", init: { x: -50, y: 50 } },
  { Icon: Lightbulb, className: "-top-20 right-6 md:right-36 lg:right-48 lg:-top-24 text-secondary", init: { x: 50, y: 50 } },
  { Icon: Palette, className: "-bottom-24 left-6 md:left-32 lg:-bottom-24 xl:left-72 text-primary", init: { x: -50, y: -50 } },
  { Icon: Heart, className: "-bottom-24 right-6 md:right-28 xl:right-72 text-secondary", init: { x: 50, y: -50 } },
];

export function Quote() {
  return (
    <section className="dk-safe-x-padding dk-safe-layout dk-section-distance">
      <div className="relative">
        {floats.map((f, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, ...f.init }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 + i * 0.15 }}
            className={`absolute -z-10 flex size-[70px] items-center justify-center rounded-2xl bg-[var(--gray)] lg:size-[100px] ${f.className}`}
          >
            <f.Icon className="size-8 lg:size-12" strokeWidth={1.6} />
          </motion.div>
        ))}
        <motion.div
          initial={{ y: 60, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-4xl text-center"
        >
          <QuoteIcon className="mx-auto mb-6 size-10 text-primary" />
          <p className="font-montserrat text-2xl font-bold leading-snug text-accent md:text-4xl lg:text-5xl">
            &ldquo;Ship the smallest thing that proves the biggest bet. Write the doc.{" "}
            <span className="dk-gradient-text">Then write the code.</span>&rdquo;
          </p>
          <p className="mt-6 text-base font-medium text-accent2 md:text-lg">— Vrund Upadhyay</p>
        </motion.div>
      </div>
    </section>
  );
}
