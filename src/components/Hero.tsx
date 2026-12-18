import { Button } from "@/components/Button";
import { Wrap } from "@/components/Wrap";

export function Hero() {
  return (
    <section className="border-b border-line" aria-labelledby="hero-heading">
      <Wrap className="grid grid-cols-12 gap-x-6 gap-y-0 py-[90px]">
        <p className="col-span-12 mb-[46px] flex gap-10 font-mono text-[12px] tracking-[0.04em] text-amber uppercase max-[600px]:flex-col max-[600px]:gap-1.5">
          <span>Palo Alto, CA</span>
          <span>Fee-only fiduciary</span>
          <span>Est. 2013</span>
        </p>
        <h1
          id="hero-heading"
          className="col-span-12 font-light text-[clamp(44px,6.2vw,92px)] min-[1001px]:col-span-8"
        >
          Most of your net worth vests on a schedule.{" "}
          <em className="text-amber not-italic">Your plan should too.</em>
        </h1>
        <div className="col-span-12 text-dim max-[1000px]:mt-[30px] min-[1001px]:col-span-4 min-[1001px]:self-end">
          <p>
            Ellery & Vance advises founders, executives and early employees at
            venture-backed and public tech companies. We model every grant,
            every vest and every tax year — so liquidity events become
            decisions, not surprises.
          </p>
          <div className="mt-[26px] flex flex-wrap gap-2.5">
            <Button href="#contact">Book an Intro Call →</Button>
            <Button href="#case" variant="outline">
              See a Case Study
            </Button>
          </div>
        </div>
      </Wrap>
    </section>
  );
}
