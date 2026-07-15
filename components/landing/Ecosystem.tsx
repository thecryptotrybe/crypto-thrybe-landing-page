import { Reveal } from "./Reveal";

const cards = [
  {
    title: "Education",
    body: "Crypto Wealth Mastery Retreat (Beginner → Intermediate): Wallets, DeFi, airdrops, trading, risk management, and wealth strategies.",
    cta: "Enrol Now",
    icon: "/assets/icon-education.svg",
    wide: "lg:col-span-5",
  },
  {
    title: "Advanced",
    body: "CryptoTrybe Masters Course (Advanced): Deep market knowledge, technical analysis, DeFi, and building income in Web3.",
    cta: "Join the Master Program",
    icon: "/assets/icon-bitcoin.svg",
    wide: "lg:col-span-7",
  },
  {
    title: "Signals",
    body: "Hall of Alphas: Strategic market intelligence. Opportunities, narratives, airdrops, and investment setups in real time.",
    cta: "Enter Hall of Alphas",
    icon: "/assets/icon-trade.svg",
    wide: "lg:col-span-4",
  },
  {
    title: "Research",
    body: "State of the Market: Weekly insights into what's happening in crypto, emerging narratives, and where attention is moving.",
    cta: "Read Updates",
    icon: "/assets/icon-book.svg",
    wide: "lg:col-span-4",
  },
  {
    title: "Event",
    body: "Events & Meet ups: Online and physical experiences. Masterclasses, community hangouts, city meet-ups across Africa.",
    cta: "View Events",
    icon: "/assets/icon-party.svg",
    wide: "lg:col-span-4",
  },
];

export function Ecosystem() {
  return (
    <section id="ecosystem" className="relative overflow-hidden px-4 py-16 md:px-8 md:py-24">
      <div className="glow-orb absolute bottom-0 left-1/2 h-[420px] w-[720px] -translate-x-1/2 opacity-40 md:w-[1100px]" />

      <div className="relative mx-auto max-w-[1140px]">
        <Reveal className="flex flex-col items-center text-center">
          <div className="badge-pill mb-5">The CryptoTrybe Ecosystem</div>
          <h2 className="max-w-[814px] font-display text-[1.85rem] leading-tight font-bold tracking-tight text-gradient-heading md:text-5xl">
            Africa&apos;s Fastest Growing Web3 Ecosystem
          </h2>
          <p className="mt-3 font-body text-sm text-white md:text-base">
            Built on Education, Community, and Opportunity.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6">
          {cards.map((card, i) => (
            <Reveal
              key={card.title}
              delay={i * 90}
              variant="up"
              className={`${card.wide}`}
              as="article"
            >
              <div className="card-lift group relative min-h-[360px] overflow-hidden rounded-[19px] border border-transparent bg-card p-8 transition-[border-color] duration-300 hover:border-brand-bright/20 md:min-h-[385px] md:p-9">
                <img
                  src="/assets/card-glow.png"
                  alt=""
                  className="pointer-events-none absolute -left-40 -top-6 h-[440px] w-[789px] max-w-none opacity-[0.12] object-cover transition-opacity duration-500 group-hover:opacity-25"
                />
                <div className="relative flex h-full flex-col">
                  <div className="relative mb-8 size-[60px] transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-105 md:mb-10 md:size-20">
                    <div className="absolute inset-0 rounded-[10px] border border-black bg-gradient-to-b from-[#2a2a2a] to-black shadow-lg md:rounded-[13px]" />
                    <img
                      src={card.icon}
                      alt=""
                      className="absolute inset-[22%] size-[56%] object-contain"
                      width={43}
                      height={43}
                    />
                  </div>
                  <h3 className="font-display text-2xl font-semibold">{card.title}</h3>
                  <p className="mt-3 flex-1 font-body text-[13px] leading-[1.7] text-white/90 md:text-base md:leading-[26px]">
                    {card.body}
                  </p>
                  <a
                    href="#create-account"
                    className="mt-6 inline-flex items-center gap-1 self-end font-body text-[13px] text-brand-bright md:text-base"
                  >
                    {card.cta}
                    <img
                      src="/assets/arrow.svg"
                      alt=""
                      className="link-arrow h-6 w-3"
                      width={12}
                      height={24}
                    />
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
