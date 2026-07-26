import { motion } from "framer-motion";
import type { ReactNode } from "react";

export function SectionHeader({
  title,
  description,
  className = "text-center",
}: {
  title: ReactNode;
  description?: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-6 font-montserrat text-4xl font-extrabold leading-tight dk-gradient-text md:text-5xl lg:text-6xl"
      >
        {title}
      </motion.h2>
      {description ? (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mx-auto max-w-3xl text-base font-medium text-accent md:text-xl lg:text-2xl"
        >
          {description}
        </motion.p>
      ) : null}
    </div>
  );
}
