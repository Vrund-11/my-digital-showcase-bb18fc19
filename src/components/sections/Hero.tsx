import { motion } from "framer-motion";
import avatar from "@/assets/avatar.jpg";

const shapes = [
  {
    className: "absolute z-[1] top-3 -left-16 h-[90px] w-[140px] lg:h-[120px] lg:w-[180px] rounded-2xl dk-gradient-bg opacity-90 animate-float-y",
    initial: { x: -100, opacity: 0 },
    animate: { x: 0, opacity: 1 },
    delay: 0.6,
    inner: null as any,
  },
  {
    className: "absolute z-[1] top-6 -right-12 h-[110px] w-[110px] lg:h-[140px] lg:w-[150px] rounded-full border-[10px] border-secondary animate-spin-slow",
    initial: { x: 100, opacity: 0 },
    animate: { x: 0, opacity: 1 },
    delay: 0.8,
    inner: null,
  },
  {
    className: "absolute z-[1] bottom-6 -left-14 h-[130px] w-[130px] lg:h-[170px] lg:w-[170px] rotate-12 rounded-3xl bg-primary/80 animate-float-y-slow",
    initial: { x: -100, opacity: 0 },
    animate: { x: 0, opacity: 1 },
    delay: 1,
    inner: null,
  },
  {
    className: "absolute z-[1] bottom-8 -right-16 h-[160px] w-[190px] lg:h-[200px] lg:w-[240px]",
    initial: { x: 100, opacity: 0 },
    animate: { x: 0, opacity: 1 },
    delay: 1.2,
    inner: (
      <svg viewBox="0 0 200 170" className="h-full w-full animate-float-y">
        <polygon points="100,10 190,160 10,160" fill="url(#g1)" />
        <defs>
          <linearGradient id="g1" x1="0" x2="1">
            <stop offset="0" stopColor="#a293ff" />
            <stop offset="1" stopColor="#00f0ff" />
          </linearGradient>
        </defs>
      </svg>
    ),
  },
];

export function Hero() {
  return (
    <section id="top" className="dk-safe-x-padding dk-safe-layout mt-10 mb-24 lg:mb-[172px]" aria-label="Hero">
      <div className="grid grid-flow-row gap-10 xl:grid-flow-col xl:grid-cols-2 xl:gap-0">
        <div className="order-2 flex flex-col items-center justify-center xl:order-1 xl:items-start">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-3 text-center font-montserrat text-2xl font-bold text-accent md:text-[28px] lg:text-[32px] xl:text-left"
          >
            Welcome to Vrund&apos;s Portfolio
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-6 text-center font-montserrat text-5xl font-extrabold leading-tight dk-gradient-text md:text-[64px] md:leading-[1.1] lg:text-[66px] lg:leading-[88px] xl:text-left"
          >
            Product Manager
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center text-base font-medium text-accent md:text-xl lg:text-2xl xl:text-left"
          >
            I&apos;m Vrund Upadhyay. An engineer-turned Product Manager based in Ahmedabad, IN — I
            write PRDs, design user flows, make build-vs-scope calls, and code the backend if
            needed.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-8 flex flex-wrap justify-center gap-4 xl:justify-start"
          >
            <a href="#projects" className="rounded-xl px-6 py-3 text-sm font-semibold text-white dk-gradient-btn">
              View Projects
            </a>
            <a
              href="https://github.com/Vrund-11"
              target="_blank"
              rel="noreferrer"
              className="rounded-xl border-2 border-[var(--gray)] bg-white px-6 py-3 text-sm font-semibold text-accent transition-colors hover:border-primary"
            >
              GitHub →
            </a>
          </motion.div>
        </div>

        <div className="order-1 xl:order-2">
          <div className="relative flex items-center justify-center xl:justify-end">
            <div className="relative">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                className="relative h-[280px] w-[280px] overflow-hidden rounded-3xl bg-[var(--gray)] md:h-[330px] md:w-[330px] lg:h-[480px] lg:w-[480px]"
              >
                <motion.img
                  src={avatar}
                  alt="Vrund Upadhyay"
                  initial={{ opacity: 0.5, y: 300 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, delay: 0.2 }}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </motion.div>
              {shapes.map((s, i) => (
                <motion.div
                  key={i}
                  className={s.className}
                  initial={s.initial}
                  animate={s.animate}
                  transition={{ duration: 0.8, delay: s.delay }}
                >
                  {s.inner}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
