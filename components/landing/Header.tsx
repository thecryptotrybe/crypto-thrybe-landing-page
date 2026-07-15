import { useState } from "react";

const navLinks = [
  { href: "#ecosystem", label: "Ecosystem" },
  { href: "#citizens", label: "Citizens" },
  { href: "#onboarding", label: "Onboarding" },
  { href: "#partners", label: "Partners" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="absolute inset-x-0 top-0 z-50 px-4 pt-4 md:px-8 md:pt-10 lg:px-[175px]">
      <div className="nav-shell mx-auto flex h-14 max-w-[1104px] items-center justify-between rounded-[14px] border border-white/20 bg-white/[0.08] px-4 backdrop-blur-md transition-[box-shadow,border-color] duration-300 hover:border-brand-bright/25 hover:shadow-[0_0_30px_rgba(34,197,94,0.12)] md:h-24 md:rounded-[20px] md:px-10">
        <a href="/" className="flex items-center gap-3 transition-transform duration-300 hover:scale-[1.02]">
          <img
            src="/assets/logo.svg"
            alt=""
            className="size-9 md:size-12"
            width={48}
            height={48}
          />
          <span className="font-display text-lg font-bold md:text-2xl">CryptoTrybe</span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              className={`relative font-heading text-sm tracking-wide transition-colors duration-200 after:absolute after:bottom-[-4px] after:left-0 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:bg-brand after:transition-transform after:duration-300 hover:text-[#4ade80] hover:after:scale-x-100 ${
                i === 0
                  ? "border-b-2 border-brand pb-1.5 font-bold text-[#4ade80] after:scale-x-100"
                  : "text-white/90"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href="#create-account"
            className="rounded-full px-6 py-2 font-heading text-base uppercase text-white/80 transition-colors duration-200 hover:text-white"
          >
            Login
          </a>
          <a
            href="#create-account"
            className="rounded-lg bg-brand px-6 py-2 font-heading text-base font-bold text-brand-deep uppercase shadow-[inset_0_1px_0_rgba(255,255,255,0.3)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(34,197,94,0.35)]"
          >
            Join Now
          </a>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <a
            href="#create-account"
            className="rounded-md bg-brand px-3 py-1.5 font-heading text-xs font-bold text-brand-deep uppercase"
          >
            Join Now
          </a>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="grid size-10 place-items-center rounded-md border border-white/15 transition-colors duration-200 hover:border-brand-bright/40"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="relative block h-3.5 w-5">
              <span
                className={`absolute left-0 h-0.5 w-full bg-white transition-all duration-300 ${open ? "top-1.5 rotate-45" : "top-0"}`}
              />
              <span
                className={`absolute left-0 top-1.5 h-0.5 w-full bg-white transition-all duration-300 ${open ? "opacity-0" : ""}`}
              />
              <span
                className={`absolute left-0 h-0.5 w-full bg-white transition-all duration-300 ${open ? "top-1.5 -rotate-45" : "top-3"}`}
              />
            </span>
          </button>
        </div>
      </div>

      <div
        className={`mx-auto mt-2 max-w-[1104px] overflow-hidden transition-all duration-300 ease-out md:hidden ${
          open ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav className="flex flex-col gap-1 rounded-xl border border-white/10 bg-black/95 p-4 backdrop-blur-xl">
          {navLinks.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-3 font-heading text-sm text-white/90 transition-colors duration-200 hover:bg-white/5 hover:text-brand-bright"
              style={{ transitionDelay: open ? `${i * 40}ms` : "0ms" }}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#create-account"
            className="mt-2 rounded-lg border border-white/20 px-3 py-3 text-center font-heading text-sm transition-colors duration-200 hover:border-brand-bright/40"
            onClick={() => setOpen(false)}
          >
            Login
          </a>
        </nav>
      </div>
    </header>
  );
}
