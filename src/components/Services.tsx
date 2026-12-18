import { SectionHead } from "@/components/SectionHead";
import { Wrap } from "@/components/Wrap";

const services = [
  {
    num: "2.1",
    title: "Equity modeling",
    body: "A living model of every grant you hold, refreshed each quarter with vest schedules, strike prices, 409A values and tax scenarios.",
  },
  {
    num: "2.2",
    title: "Tax planning",
    body: "Quarterly estimated payment calculations, AMT crossover analysis and coordination with your CPA before December, not after April.",
  },
  {
    num: "2.3",
    title: "Investment management",
    body: "A diversified portfolio built to offset your company exposure, with direct indexing that excludes your employer and its sector peers.",
  },
  {
    num: "2.4",
    title: "Cash flow & housing",
    body: "Bay Area home purchases, pledged-asset lines, and how much of your liquid net worth can safely go toward a down payment.",
  },
  {
    num: "2.5",
    title: "Estate & giving",
    body: "Pre-IPO gifting to trusts, donor-advised funds funded with appreciated shares and beneficiary planning for young families.",
  },
];

export function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="border-b border-line py-20 min-[1001px]:py-[110px]"
    >
      <Wrap>
        <SectionHead
          index="02 / Services"
          title="One team for the whole balance sheet."
          titleId="services-heading"
        />
        <div className="grid grid-cols-12 gap-6">
          {services.map((service) => (
            <div
              key={service.num}
              className="col-span-12 grid grid-cols-[50px_1fr] gap-6 border-t border-line py-7 min-[1001px]:col-span-10 min-[1001px]:col-start-3 min-[1001px]:grid-cols-[80px_1fr_1.2fr] last:border-b"
            >
              <span className="pt-1.5 font-mono text-[13px] text-amber">
                {service.num}
              </span>
              <h3 className="text-[26px]">{service.title}</h3>
              <p className="col-start-2 text-[15px] text-dim min-[1001px]:col-start-3">
                {service.body}
              </p>
            </div>
          ))}
        </div>
      </Wrap>
    </section>
  );
}
