import { Reveal } from "./Reveal";

const pillars = [
  { label: "Education", left: "-0.06%" },
  { label: "Community", left: "-91.3%" },
  { label: "Wealth", left: "-182.54%" },
];

export function Why() {
  return (
    <section className="relative overflow-hidden px-4 py-16 md:px-8 md:py-24 lg:px-[147px]">
      <div className="glow-orb absolute left-[-10%] top-0 h-[380px] w-[380px] opacity-50 md:left-0 md:h-[540px] md:w-[540px]" />

      <div className="relative mx-auto max-w-[1140px]">
        <Reveal>
          <div className="badge-pill mb-5">Why CryptoTrybe</div>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="max-w-[814px] font-display text-[1.85rem] leading-tight font-bold tracking-tight text-gradient-heading md:text-5xl md:tracking-[-0.02em]">
            The Future Belongs to Communities Who Build Together.
          </h2>
        </Reveal>
        <Reveal delay={160}>
          <p className="mt-4 max-w-[659px] font-body text-sm leading-relaxed text-white/90 md:text-base md:leading-[26px]">
            CryptoTrybe simplifies crypto for everyday people — helping them understand Web3, gain
            real skills, and build sustainable wealth. Growth is faster when it&apos;s shared. You
            don&apos;t walk alone here.
          </p>
        </Reveal>

        <div className="mt-12 flex flex-col items-center gap-5 md:mt-16 md:flex-row md:items-stretch md:justify-center md:gap-6">
          {pillars.map((pillar, i) => (
            <Reveal key={pillar.label} delay={120 + i * 120} variant="scale" className="w-full max-w-[336px] md:max-w-none md:flex-1">
              <article className="card-lift h-full overflow-hidden rounded-[27px] border border-black bg-gradient-to-b from-[#101010] to-[#131212] md:rounded-[30px]">
                <div className="relative mx-auto mt-6 h-[182px] w-[173px] overflow-hidden md:mt-7 md:h-[205px] md:w-[194px]">
                  <img
                    src="/assets/pillars.png"
                    alt=""
                    className="pointer-events-none absolute top-[-21.46%] h-[149.27%] w-[282.6%] max-w-none transition-transform duration-700 ease-out group-hover:scale-105"
                    style={{ left: pillar.left }}
                  />
                </div>
                <p className="pb-10 pt-6 text-center font-display text-xl text-white md:pb-12 md:text-3xl">
                  {pillar.label}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200} className="mt-10 flex justify-center md:mt-12">
          <a href="#create-account" className="btn-primary">
            Join the Community
          </a>
        </Reveal>
      </div>
    </section>
  );
}
