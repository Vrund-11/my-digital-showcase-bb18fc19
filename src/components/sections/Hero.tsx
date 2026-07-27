import { motion } from "framer-motion";
import { Sparkles, ArrowRight, Github } from "lucide-react";
import avatar from "@/assets/avatar.jpg";

export function Hero() {
  return (
    <section
      id="top"
      className="relative dk-safe-x-padding dk-safe-layout mt-10 mb-24 lg:mb-[172px] overflow-hidden"
      aria-label="Hero"
    >
      {/* Ambient background */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="dk-grid-bg absolute inset-0" />
        <div
          className="dk-blob"
          style={{ background: "#a293ff", width: 420, height: 420, top: -80, left: -100 }}
        />
        <div
          className="dk-blob"
          style={{ background: "#00f0ff", width: 380, height: 380, bottom: -100, right: -80 }}
        />
        <div
          className="dk-blob"
          style={{ background: "#ffb2f0", width: 260, height: 260, top: "40%", left: "45%" }}
        />
      </div>

      <div className="grid grid-flow-row gap-10 xl:grid-flow-col xl:grid-cols-2 xl:gap-0">
        {/* Left: copy */}
        <div className="order-2 flex flex-col items-center justify-center xl:order-1 xl:items-start">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-4 inline-flex items-center gap-2 rounded-full dk-glass px-4 py-2 text-xs font-semibold text-accent"
          >
            <Sparkles className="size-3.5 text-primary" />
            Available for product roles · Ahmedabad, IN
          </motion.span>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="mb-3 text-center font-montserrat text-2xl font-bold text-accent md:text-[28px] lg:text-[32px] xl:text-left"
          >
            Welcome to Vrund&apos;s Portfolio
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-6 text-center font-montserrat text-5xl font-extrabold leading-tight md:text-[64px] md:leading-[1.1] lg:text-[66px] lg:leading-[88px] xl:text-left"
          >
            <span className="dk-shimmer-text">Product Manager</span>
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
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white dk-gradient-btn"
            >
              View Projects
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="https://github.com/Vrund-11"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl dk-glass px-6 py-3 text-sm font-semibold text-accent transition-transform hover:-translate-y-0.5"
            >
              <Github className="size-4" />
              GitHub
            </a>
          </motion.div>

          {/* Mini stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-10 grid w-full max-w-md grid-cols-3 gap-3"
          >
            {[
              { k: "5+", v: "Products shipped" },
              { k: "5", v: "Interns mentored" },
              { k: "172+", v: "API endpoints scoped" },
            ].map((s) => (
              <div
                key={s.v}
                className="dk-glass rounded-2xl px-3 py-4 text-center"
              >
                <div className="font-montserrat text-2xl font-extrabold dk-gradient-text">
                  {s.k}
                </div>
                <div className="mt-1 text-[11px] font-medium text-accent2">{s.v}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right: 3D scene */}
        <div className="order-1 xl:order-2">
          <div className="dk-3d-scene relative flex items-center justify-center xl:justify-end">
            <div className="relative animate-tilt-3d" style={{ transformStyle: "preserve-3d" }}>
              {/* Rotating gradient ring */}
              <motion.div
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.9 }}
                className="absolute -inset-6 rounded-[2.2rem] opacity-70 blur-2xl"
                style={{
                  background:
                    "conic-gradient(from 0deg, #a293ff, #00f0ff, #ffb2f0, #a293ff)",
                }}
              />

              {/* Avatar card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9, rotateY: -20 }}
                animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                transition={{ duration: 0.9 }}
                className="relative h-[280px] w-[280px] overflow-hidden rounded-3xl bg-[var(--gray)] md:h-[330px] md:w-[330px] lg:h-[480px] lg:w-[480px] dk-shadow-3d"
                style={{ transform: "translateZ(40px)" }}
              >
                <motion.img
                  src={avatar}
                  alt="Vrund Upadhyay"
                  initial={{ opacity: 0.5, y: 300 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, delay: 0.2 }}
                  className="absolute inset-0 h-full w-full object-cover"
                />
                {/* Sheen */}
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(255,255,255,0.35) 0%, transparent 40%, transparent 60%, rgba(0,240,255,0.18) 100%)",
                  }}
                />
              </motion.div>

              {/* Floating 3D primitives */}
              {/* Cube (top-left) */}
              <motion.div
                initial={{ x: -80, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.9, delay: 0.6 }}
                className="absolute -left-16 -top-8 z-[2] animate-float-y"
                style={{ transformStyle: "preserve-3d" }}
              >
                <div
                  className="h-[110px] w-[110px] rounded-2xl lg:h-[140px] lg:w-[140px]"
                  style={{
                    background:
                      "linear-gradient(135deg, #a293ff 0%, #7f6dff 60%, #4a3fb8 100%)",
                    boxShadow:
                      "0 30px 50px -20px rgba(162,147,255,0.7), inset -8px -10px 0 rgba(0,0,0,0.15), inset 8px 10px 0 rgba(255,255,255,0.35)",
                    transform: "rotateX(18deg) rotateY(-22deg)",
                  }}
                />
              </motion.div>

              {/* Torus / ring (top-right) */}
              <motion.div
                initial={{ x: 80, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.9, delay: 0.75 }}
                className="absolute -right-14 top-4 z-[2] h-[120px] w-[120px] lg:h-[150px] lg:w-[150px] animate-spin-slow"
              >
                <div
                  className="h-full w-full rounded-full"
                  style={{
                    background:
                      "conic-gradient(from 90deg, #00f0ff, #a293ff, #00f0ff)",
                    mask: "radial-gradient(farthest-side, transparent calc(100% - 18px), #000 calc(100% - 18px))",
                    WebkitMask:
                      "radial-gradient(farthest-side, transparent calc(100% - 18px), #000 calc(100% - 18px))",
                    filter: "drop-shadow(0 20px 25px rgba(0,240,255,0.45))",
                  }}
                />
              </motion.div>

              {/* Sphere (bottom-left) */}
              <motion.div
                initial={{ x: -80, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.9, delay: 0.9 }}
                className="absolute -left-12 bottom-2 z-[2] h-[120px] w-[120px] lg:h-[160px] lg:w-[160px] animate-float-y-slow"
              >
                <div
                  className="h-full w-full rounded-full"
                  style={{
                    background:
                      "radial-gradient(circle at 30% 25%, #ffffff 0%, #ffc7f2 20%, #f472d0 55%, #7a2f66 100%)",
                    boxShadow:
                      "0 30px 45px -15px rgba(244,114,208,0.55), inset -10px -14px 30px rgba(0,0,0,0.25)",
                  }}
                />
              </motion.div>

              {/* Pyramid / triangle (bottom-right) */}
              <motion.div
                initial={{ x: 80, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.9, delay: 1.05 }}
                className="absolute -right-16 -bottom-6 z-[2] h-[150px] w-[170px] lg:h-[190px] lg:w-[210px] animate-float-y"
              >
                <svg viewBox="0 0 200 170" className="h-full w-full drop-shadow-[0_25px_25px_rgba(162,147,255,0.45)]">
                  <defs>
                    <linearGradient id="pyr" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#a293ff" />
                      <stop offset="55%" stopColor="#00f0ff" />
                      <stop offset="100%" stopColor="#00b8c8" />
                    </linearGradient>
                    <linearGradient id="pyrShade" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="rgba(0,0,0,0.35)" />
                      <stop offset="100%" stopColor="rgba(0,0,0,0)" />
                    </linearGradient>
                  </defs>
                  <polygon points="100,8 190,162 10,162" fill="url(#pyr)" />
                  <polygon points="100,8 100,162 10,162" fill="url(#pyrShade)" />
                </svg>
              </motion.div>

              {/* Small floating pill */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 1.2 }}
                className="absolute -bottom-6 left-1/2 z-[3] -translate-x-1/2 dk-glass rounded-full px-4 py-2 text-xs font-semibold text-accent"
              >
                <span className="dk-gradient-text">PM</span> · Engineer · Builder
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
