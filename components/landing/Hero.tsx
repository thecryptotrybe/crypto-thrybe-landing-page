import { CountUp } from "./CountUp";

export function Hero() {
  return (
    <section className="relative overflow-hidden px-4 pb-16 pt-28 md:px-8 md:pb-24 md:pt-40">
      <div className="glow-orb absolute left-1/2 top-[-10%] h-[520px] w-[720px] -translate-x-1/2 opacity-80 md:h-[700px] md:w-[900px]" />

      <div className="relative mx-auto flex max-w-[1024px] flex-col items-center text-center">
        <div className="badge-pill fade-up mb-6 text-[10px] md:mb-8 md:text-base md:tracking-[0.2em]">
          V0.1 Ecosystem Launch
        </div>

        <h1 className="font-heading text-[2.35rem] leading-[0.95] font-extrabold tracking-[-0.04em] uppercase md:text-[6.4rem] md:leading-[0.95] md:tracking-[-0.05em]">
          <span className="hero-line hero-line-1 text-white">The Future of</span>
          <span className="hero-line hero-line-2 text-gradient-soft">Web3 Governance</span>
          <span className="hero-line hero-line-3 text-gradient-brand brand-glow">Is Human.</span>
        </h1>

        <p className="fade-up fade-up-delay-2 mt-5 max-w-[247px] font-body text-xs leading-relaxed text-muted md:mt-8 md:max-w-[660px] md:text-base md:leading-[26px]">
          A community-driven Web3 ecosystem helping everyday people learn crypto, build real skills,
          and create sustainable wealth.
        </p>

        <div
          id="create-account"
          className="fade-up fade-up-delay-3 mt-8 flex w-full max-w-[220px] flex-col gap-3 md:mt-10 md:max-w-none md:flex-row md:items-center md:justify-center md:gap-6"
        >
          <a href="#onboarding" className="btn-primary w-full md:w-auto">
            Create Account
            <img
              src="/assets/arrow-btn.svg"
              alt=""
              className="size-4 transition-transform duration-300 group-hover:translate-x-1"
              width={16}
              height={16}
            />
          </a>
          <a href="#ecosystem" className="btn-outline w-full md:hidden">
            Sign In
          </a>
          <a href="#ecosystem" className="btn-outline hidden w-auto md:inline-flex">
            Explore Community
          </a>
        </div>

        <div className="fade-up fade-up-delay-4 mt-10 flex items-center gap-6 opacity-60 md:mt-14 md:gap-10">
          <div className="h-8 w-px bg-white/10 md:h-10" />
          <div>
            <CountUp end={2000} className="font-heading text-lg font-bold md:text-2xl" />
            <p className="mt-1 font-heading text-[10px] tracking-widest text-white/40 uppercase md:text-[10px]">
              Trained people and growing.
            </p>
          </div>
          <div className="h-8 w-px bg-white/10 md:h-10" />
        </div>
      </div>
    </section>
  );
}
