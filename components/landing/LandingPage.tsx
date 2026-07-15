import { Header } from "./Header";
import { Hero } from "./Hero";
import { Why } from "./Why";
import { Ecosystem } from "./Ecosystem";
import { Citizens } from "./Citizens";
import { GetStarted } from "./GetStarted";
import { Partners } from "./Partners";
import { ClosingCta } from "./ClosingCta";
import { Footer } from "./Footer";

export function LandingPage() {
  return (
    <main>
      <Header />
      <Hero />
      <Why />
      <Ecosystem />
      <Citizens />
      <GetStarted />
      <Partners />
      <ClosingCta />
      <Footer />
    </main>
  );
}
