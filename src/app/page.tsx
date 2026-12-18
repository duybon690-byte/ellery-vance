import { CaseStudy } from "@/components/CaseStudy";
import { Contact } from "@/components/Contact";
import { EquityIssues } from "@/components/EquityIssues";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { ImageBand } from "@/components/ImageBand";
import { Services } from "@/components/Services";
import { Team } from "@/components/Team";
import { VestTable } from "@/components/VestTable";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <VestTable />
        <EquityIssues />
        <ImageBand />
        <Services />
        <CaseStudy />
        <Team />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
