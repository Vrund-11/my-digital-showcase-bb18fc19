import { motion } from "framer-motion";

export function Contact() {
  return (
    <section id="contact" className="relative py-24">
      <div className="mx-auto max-w-4xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-card relative overflow-hidden rounded-3xl p-10 text-center md:p-16"
        >
          <div className="absolute inset-0 -z-10 bg-gradient-to-br from-primary/20 via-transparent to-accent/20" />
          <div className="mb-3 text-sm font-medium uppercase tracking-widest text-primary">
            06 — Let's build
          </div>
          <h2 className="font-display text-4xl font-bold md:text-5xl">
            Have a product that needs <span className="text-gradient">shipping</span>?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            I'm open to Product Manager and Associate Product Manager roles. Reach out — I reply
            fast.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href="mailto:vrundupadhyay1103@gmail.com"
              className="rounded-full bg-gradient-to-r from-primary to-accent px-6 py-3 text-sm font-semibold text-primary-foreground shadow-[0_0_30px_oklch(0.68_0.22_295_/_0.5)] transition-transform hover:scale-105"
            >
              vrundupadhyay1103@gmail.com
            </a>
            <a
              href="https://www.linkedin.com/in/vrund-upadhyay"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-border bg-card/50 px-6 py-3 text-sm font-semibold backdrop-blur transition-colors hover:border-primary/50"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/Vrund-11"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-border bg-card/50 px-6 py-3 text-sm font-semibold backdrop-blur transition-colors hover:border-primary/50"
            >
              GitHub
            </a>
          </div>
        </motion.div>
        <footer className="mt-12 text-center text-sm text-muted-foreground">
          © 2026 Vrund Upadhyay · Built with care in Ahmedabad
        </footer>
      </div>
    </section>
  );
}
