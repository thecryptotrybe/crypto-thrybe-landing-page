import { Reveal } from "./Reveal";

const partners = [
  { src: "/assets/partner-invigorate.png", alt: "Invigorate DAO", className: "h-10 w-auto md:h-[54px]" },
  { src: "/assets/partner-luminos.png", alt: "Luminos", className: "h-28 w-auto md:h-[180px]" },
  { src: "/assets/partner-roothub.png", alt: "Roothub", className: "h-12 w-auto md:h-[65px]" },
];

export function Partners() {
  return (
    <section id="partners" className="bg-[#0b0b0b] px-4 py-16 md:px-8 md:py-20">
      <div className="mx-auto max-w-[1140px] text-center">
        <Reveal>
          <h2 className="font-display text-[1.85rem] font-bold tracking-tight text-gradient-heading md:text-5xl">
            Partners
          </h2>
        </Reveal>
        <div className="mt-10 flex flex-col items-center justify-center gap-10 md:mt-8 md:flex-row md:gap-24">
          {partners.map((p, i) => (
            <Reveal key={p.alt} delay={i * 120} variant="scale">
              <img
                src={p.src}
                alt={p.alt}
                className={`object-contain opacity-80 transition duration-300 hover:scale-105 hover:opacity-100 ${p.className}`}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
