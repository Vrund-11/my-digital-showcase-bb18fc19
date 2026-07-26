import { motion } from "framer-motion";
import { FloatingShapes } from "../FloatingShapes";
import avatar from "@/assets/avatar.jpg";

export function Hero() {
  return (
    <section id="top" className="relative flex min-h-screen items-center overflow-hidden pt-24">
      <FloatingShapes />
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-6 md:grid-cols-[1.3fr_1fr]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-medium text-primary">
            <span className="h-2 w-2 animate-pulse-glow rounded-full bg-primary" />
            Available for Product Manager roles
          </div>
          <h1 className="font-display text-5xl font-bold leading-[1.05] md:text-7xl">
            Vrund <span className="text-gradient">Upadhyay</span>
          </h1>
          <p className="mt-4 font-display text-xl text-muted-foreground md:text-2xl">
            Product Manager · Engineer · Builder
          </p>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
            Engineer-turned-PM shipping software end-to-end. I write PRDs, design user flows,
            make build-vs-scope calls, and code the backend if needed.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="rounded-full bg-gradient-to-r from-primary to-accent px-6 py-3 text-sm font-semibold text-primary-foreground shadow-[0_0_30px_oklch(0.68_0.22_295_/_0.5)] transition-transform hover:scale-105"
            >
              View Projects
            </a>
            <a
              href="https://github.com/Vrund-11"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-border bg-card/50 px-6 py-3 text-sm font-semibold text-foreground backdrop-blur transition-colors hover:border-primary/50"
            >
              GitHub →
            </a>
          </div>
          <div className="mt-10 flex flex-wrap gap-6 text-sm text-muted-foreground">
            <span>📍 Ahmedabad, IN</span>
            <span>✉ vrundupadhyay1103@gmail.com</span>
            <span>📞 99788 03941</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative mx-auto"
        >
          <div className="absolute inset-0 -z-10 animate-pulse-glow rounded-full bg-gradient-to-br from-primary to-accent blur-3xl" />
          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="relative"
          >
            <div className="rounded-[2rem] border border-primary/30 bg-card p-2 shadow-[0_0_60px_oklch(0.68_0.22_295_/_0.4)]">
              <img
                src={avatar}
                alt="Vrund Upadhyay"
                width={400}
                height={400}
                className="h-[320px] w-[320px] rounded-[1.75rem] object-cover md:h-[400px] md:w-[400px]"
              />
            </div>
            <div className="absolute -bottom-4 -left-4 rounded-2xl border border-accent/30 bg-card/90 px-4 py-3 backdrop-blur">
              <div className="text-xs text-muted-foreground">Currently</div>
              <div className="text-sm font-semibold">Product Lead @ Canovet</div>
            </div>
            <div className="absolute -right-4 -top-4 rounded-2xl border border-primary/30 bg-card/90 px-4 py-3 backdrop-blur">
              <div className="text-xs text-muted-foreground">Studio</div>
              <div className="text-sm font-semibold">Co-Founder, EaseTech4</div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
