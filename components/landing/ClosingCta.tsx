import { Reveal } from "./Reveal";

export function ClosingCta() {
  return (
    <section className="relative overflow-hidden px-4 py-20 md:px-8 md:py-28">
      <img
        src="/assets/world.png"
        alt=""
        className="world-spin pointer-events-none absolute top-1/2 left-1/2 w-[min(1400px,160%)] max-w-none opacity-70"
      />
      <div className="absolute inset-x-0 bottom-0 h-[70%] bg-gradient-to-b from-transparent via-[rgba(1,21,8,0.7)] to-[#004b1e]" />

      <div className="relative mx-auto flex max-w-[1000px] flex-col items-center text-center">
        <Reveal variant="up">
          <h2 className="font-display text-[1.75rem] leading-tight font-bold tracking-tight text-gradient-heading md:text-[3.5rem] md:leading-[1.15]">
            The future of the digital economy will not be built by individuals alone. It will be built
            by educated communities.
          </h2>
        </Reveal>
        <Reveal delay={120}>
          <p className="mt-4 font-body text-sm text-[rgba(239,237,253,0.7)] md:text-base">
            Become part of one.
          </p>
        </Reveal>
        <Reveal delay={220} className="mt-10 flex w-full max-w-[220px] flex-col gap-3 md:max-w-none md:flex-row md:justify-center md:gap-6">
          <a href="#create-account" className="btn-primary w-full md:w-auto">
            Create Account
            <img src="/assets/arrow-btn.svg" alt="" className="size-4" width={16} height={16} />
          </a>
          <a href="#create-account" className="btn-outline w-full border-white/80 md:w-[210px]">
            Sign In
          </a>
        </Reveal>
      </div>
    </section>
  );
}
