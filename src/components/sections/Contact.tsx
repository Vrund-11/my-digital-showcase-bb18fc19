import { motion } from "framer-motion";
import { Linkedin, Github, Mail, Phone } from "lucide-react";
import avatar from "@/assets/avatar.jpg";
import { SectionHeader } from "../SectionHeader";

const socials = [
  {
    href: "https://www.linkedin.com/in/vrund-upadhyay",
    Icon: Linkedin,
    label: "LinkedIn",
    pos: "top-6 left-6 xl:left-24 xl:top-14",
    init: { y: 50 },
    delay: 0.4,
  },
  {
    href: "https://github.com/Vrund-11",
    Icon: Github,
    label: "GitHub",
    pos: "bottom-24 right-6 xl:right-24 xl:bottom-14",
    init: { y: -50 },
    delay: 0.6,
  },
  {
    href: "tel:+919978803941",
    Icon: Phone,
    label: "Phone",
    pos: "bottom-24 left-6 xl:left-24 xl:bottom-14",
    init: { y: -50 },
    delay: 0.8,
  },
  {
    href: "mailto:vrundupadhyay1103@gmail.com",
    Icon: Mail,
    label: "Email",
    pos: "top-6 right-6 xl:right-24 xl:top-14",
    init: { y: 50 },
    delay: 0.5,
  },
];

export function Contact() {
  return (
    <section
      id="contact"
      className="relative dk-safe-x-padding dk-safe-layout overflow-hidden dk-section-distance lg:h-[900px]"
      aria-label="Let's Connect"
    >
      <SectionHeader
        title="Let's Connect"
        description="Do you have a product that needs shipping — or a PM role to fill? I'm open to Product Manager and Associate Product Manager positions, and I reply fast."
      />
      <div className="relative mt-16 flex flex-col items-center justify-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="absolute -z-10 hidden size-96 animate-ping rounded-full dk-gradient-bg opacity-40 lg:block"
        />
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="size-52 overflow-hidden rounded-full bg-[var(--gray)] md:size-[330px] lg:size-[440px]"
        >
          <img src={avatar} alt="Vrund Upadhyay" className="h-full w-full object-cover" />
        </motion.div>

        {socials.map((s) => (
          <motion.a
            key={s.label}
            href={s.href}
            target={s.href.startsWith("http") ? "_blank" : undefined}
            rel="noreferrer"
            initial={{ opacity: 0, ...s.init }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.5, delay: s.delay }}
            className={`absolute z-10 hidden size-24 items-center justify-center rounded-3xl bg-white shadow-xl ring-1 ring-[var(--gray)] lg:flex xl:size-[140px] ${s.pos}`}
            title={s.label}
          >
            <s.Icon className="size-8 text-primary xl:size-12" strokeWidth={1.6} />
          </motion.a>
        ))}

        <div className="mt-10 flex flex-row flex-wrap items-center justify-center gap-4 lg:hidden">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target={s.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className="flex size-[80px] items-center justify-center rounded-2xl bg-white shadow-lg ring-1 ring-[var(--gray)]"
              title={s.label}
            >
              <s.Icon className="size-8 text-primary" strokeWidth={1.6} />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
