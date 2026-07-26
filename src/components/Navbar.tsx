import { useEffect, useState } from "react";

const links = [
  { href: "#top", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#projects", label: "Project" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      <nav className="sticky top-0 z-50 w-full bg-white dk-safe-layout">
        <div className="flex flex-row items-center justify-between border-b-2 border-b-[var(--gray)] py-5 dk-safe-x-padding">
          <a href="#top" className="z-50 flex items-center gap-2" onClick={() => setOpen(false)}>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl dk-gradient-bg font-montserrat text-lg font-extrabold text-white">
              V
            </div>
            <span className="hidden font-montserrat text-lg font-extrabold text-accent md:inline">
              Vrund.
            </span>
          </a>

          <div className="hidden flex-row items-center gap-6 text-base font-semibold md:flex lg:gap-8">
            <ul className="flex flex-row justify-evenly gap-6 lg:gap-8">
              {links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="p-2 text-accent2 transition-colors hover:text-accent">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href="mailto:vrundupadhyay1103@gmail.com"
              className="rounded-xl px-6 py-2 font-semibold text-white dk-gradient-btn"
            >
              Hire Me
            </a>
          </div>

          <button
            className="z-50 flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            <span className={`h-0.5 w-6 bg-accent transition-transform ${open ? "translate-y-2 rotate-45" : ""}`} />
            <span className={`h-0.5 w-6 bg-accent transition-opacity ${open ? "opacity-0" : ""}`} />
            <span className={`h-0.5 w-6 bg-accent transition-transform ${open ? "-translate-y-2 -rotate-45" : ""}`} />
          </button>
        </div>
      </nav>

      <div
        className={`fixed inset-0 z-40 bg-white pt-24 transition-transform duration-500 md:hidden ${
          open ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <ul className="flex flex-col gap-2 dk-safe-x-padding">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="block border-b border-[var(--gray)] py-5 font-montserrat text-2xl font-semibold text-accent"
              >
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="mailto:vrundupadhyay1103@gmail.com"
              onClick={() => setOpen(false)}
              className="mt-4 block rounded-xl py-4 text-center text-2xl font-semibold text-white dk-gradient-bg"
            >
              Hire Me
            </a>
          </li>
        </ul>
      </div>
    </>
  );
}
