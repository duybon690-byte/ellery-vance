import { SectionHead } from "@/components/SectionHead";
import { Wrap } from "@/components/Wrap";

const issues = [
  {
    tag: "RSU",
    title: "Restricted stock units",
    body: "Taxed as ordinary income at vest whether you sell or not. Holding is effectively a decision to buy your employer's stock with a bonus.",
  },
  {
    tag: "ISO",
    title: "Incentive stock options",
    body: "Potential long-term capital gains treatment — and a potential AMT bill on gains you haven't realized. Timing the exercise is everything.",
  },
  {
    tag: "NSO",
    title: "Non-qualified options",
    body: "Ordinary income on the spread at exercise. Early exercise and 83(b) elections can change the math dramatically.",
  },
  {
    tag: "ESPP",
    title: "Employee stock purchase",
    body: "Often the best guaranteed return in your benefits package, if you understand qualifying vs. disqualifying dispositions.",
  },
  {
    tag: "QSBS",
    title: "Section 1202 stock",
    body: "Up to $15M of gain potentially excluded from federal tax for qualifying startup shares. Stacking and gifting strategies can multiply it.",
  },
  {
    tag: "10b5-1",
    title: "Trading plans",
    body: "For insiders subject to blackout windows: a pre-scheduled selling plan that lets you diversify without timing the market.",
  },
  {
    tag: "IPO",
    title: "Lock-up & liquidity",
    body: "A plan written before the S-1 for what you'll sell, when, and what the proceeds are for — so the 181st day isn't driven by headlines.",
  },
  {
    tag: "CONC.",
    title: "Concentrated stock",
    body: "Exchange funds, collars, charitable trusts and staged sales to reduce single-stock risk without a single massive tax bill.",
  },
];

export function EquityIssues() {
  return (
    <section
      id="issues"
      aria-labelledby="issues-heading"
      className="border-b border-line py-20 min-[1001px]:py-[110px]"
    >
      <Wrap>
        <SectionHead
          index="01 / Equity compensation"
          title="Every grant type has its own trap."
          titleId="issues-heading"
        >
          Your company&apos;s stock plan administrator tells you what you have.
          Nobody tells you what to do with it. That&apos;s our job.
        </SectionHead>
        <ul className="m-0 grid list-none grid-cols-1 border-t border-l border-line p-0 min-[601px]:grid-cols-2 min-[1001px]:grid-cols-4">
          {issues.map((issue) => (
            <li
              key={issue.tag}
              className="flex min-h-[270px] flex-col border-r border-b border-line px-[26px] pt-[30px] pb-9 hover:bg-bg-2"
            >
              <span className="mb-auto font-mono text-[12px] text-dim">
                {issue.tag}
              </span>
              <h3 className="mt-10 mb-3 text-[24px]">{issue.title}</h3>
              <p className="text-[14.5px] text-dim">{issue.body}</p>
            </li>
          ))}
        </ul>
      </Wrap>
    </section>
  );
}
