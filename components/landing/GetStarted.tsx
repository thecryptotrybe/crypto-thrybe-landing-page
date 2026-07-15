import { Reveal } from "./Reveal";

const steps = [
  "Create a free account.",
  "Choose your learning path.",
  "Join the community.",
  "Start learning and building.",
];

export function GetStarted() {
  return (
    <section id="onboarding" className="relative overflow-hidden px-4 py-16 md:px-8 md:py-24">
      <div className="glow-orb absolute right-[-15%] top-10 h-[360px] w-[420px] opacity-35" />

      <div className="relative mx-auto max-w-[1140px] text-center">
        <Reveal>
          <h2 className="font-display text-[1.85rem] font-bold tracking-tight text-gradient-heading md:text-5xl">
            How to Get Started
          </h2>
          <p className="mt-2 font-body text-sm text-white md:text-base">New to Crypto? Start Here.</p>
        </Reveal>

        <div className="relative mx-auto mt-12 max-w-[1216px]">
          <Reveal className="pointer-events-none absolute top-6 right-8 left-8 hidden h-px lg:block" variant="fade" delay={80}>
            <div className="h-px w-full bg-gradient-to-r from-transparent via-brand-bright/40 to-transparent" />
          </Reveal>
          <ol className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
            {steps.map((step, i) => (
              <Reveal key={step} delay={120 + i * 140} as="li" className="step-item">
                <div className="relative flex flex-col items-center gap-3">
                  <div className="step-ring grid size-12 place-items-center rounded-full border-[1.5px] border-brand-bright bg-[#131313] font-heading text-xs text-brand-bright shadow-[0_0_12px_rgba(34,197,94,0.15)]">
                    {i + 1}
                  </div>
                  <p className="max-w-[200px] font-heading text-xs text-white md:text-sm">{step}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>

        <Reveal delay={200}>
          <p className="mt-14 font-body text-xl text-white md:text-3xl">
            No prior crypto experience required
          </p>
          <div className="mt-8 flex justify-center">
            <a href="#create-account" className="btn-primary">
              Create Account
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
