import { Reveal } from "./Reveal";

export function Citizens() {
  return (
    <section id="citizens" className="relative overflow-hidden px-4 py-16 md:px-8 md:py-24">
      <div className="glow-orb absolute left-[-20%] top-0 h-[360px] w-[420px] opacity-40" />
      <img
        src="/assets/citizens-logo.svg"
        alt=""
        className="pointer-events-none absolute -right-20 top-10 w-[min(70vw,520px)] opacity-[0.12] float-soft md:-right-10 md:top-20"
      />

      <div className="relative mx-auto max-w-[900px]">
        <Reveal>
          <h2 className="font-display text-[1.85rem] font-bold tracking-tight text-gradient-heading md:text-5xl">
            CryptoTrybe Citizens
          </h2>
        </Reveal>
        <Reveal delay={100}>
          <p className="mt-3 max-w-[660px] font-body text-sm leading-relaxed text-white md:text-base md:leading-[26px]">
            Your digital membership and identity inside the CryptoTrybe ecosystem. Think of it as your
            access pass — not just a member card, but your place in the community.
          </p>
        </Reveal>

        <Reveal delay={180} variant="scale">
          <div className="relative mt-10 overflow-hidden rounded-[14px] border border-white/5 bg-gradient-to-br from-white/[0.08] to-transparent px-5 py-12 transition-shadow duration-500 hover:shadow-[0_0_50px_rgba(34,197,94,0.12)] md:mt-14 md:rounded-[29px] md:px-10 md:py-20">
            <img
              src="/assets/accent-shape.svg"
              alt=""
              className="absolute right-4 bottom-4 h-16 w-16 float-soft md:right-10 md:bottom-8 md:h-[140px] md:w-[146px]"
            />
            <p className="text-center font-display text-[2rem] font-bold tracking-tight text-gradient-heading brand-glow md:text-7xl md:tracking-[-0.02em]">
              Coming Soon!
            </p>
            <form
              className="mx-auto mt-8 flex max-w-[515px] overflow-hidden rounded-xl border border-[#1d1d1d] bg-[#101010] transition-colors duration-300 focus-within:border-brand-bright/40 md:mt-10"
              onSubmit={(e) => e.preventDefault()}
            >
              <label className="sr-only" htmlFor="waitlist-email">
                Email
              </label>
              <input
                id="waitlist-email"
                type="email"
                required
                placeholder="Enter your Email"
                className="min-w-0 flex-1 bg-transparent px-4 py-3 font-body text-sm text-white outline-none placeholder:text-white/50 md:px-6 md:py-4 md:text-base"
              />
              <button
                type="submit"
                className="shrink-0 bg-brand px-4 py-3 font-heading text-xs font-bold text-brand-deep shadow-[inset_0_9px_20px_rgba(72,255,69,0.45)] transition duration-300 hover:brightness-110 md:px-8 md:text-base"
              >
                Join the Waitlist
              </button>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
