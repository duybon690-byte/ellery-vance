import { Wrap } from "@/components/Wrap";

const outcomes = [
  { value: "$412K", label: "Est. federal tax avoided" },
  { value: "38%", label: "Single-stock weight after 24 mo." },
  { value: "$1.2M", label: "Funded to trusts pre-IPO" },
];

const steps = [
  {
    title: "Staged ISO exercises across two tax years",
    body: "Exercising 28,000 options each December, sized to stay just under the AMT crossover point.",
  },
  {
    title: "Filed 83(b)-eligible early exercise on new grant",
    body: "Starting the long-term holding period at a $4.10 409A value instead of at vest.",
  },
  {
    title: "Gifted shares to a non-grantor trust",
    body: "Before the S-1, potentially multiplying her family's QSBS exclusion.",
  },
  {
    title: "Pre-wrote the lock-up expiry plan",
    body: "Sell 25% at day 181, 10% per quarter after, governed by a 10b5-1 plan.",
  },
  {
    title: "Redirected proceeds by goal",
    body: "Mortgage paydown, a 529 for each child, and a diversified portfolio excluding the semiconductor sector.",
  },
];

export function CaseStudy() {
  return (
    <section
      id="case"
      aria-labelledby="case-heading"
      className="bg-txt py-20 text-ink min-[1001px]:py-[110px]"
    >
      <Wrap className="grid grid-cols-1 gap-10 min-[1001px]:grid-cols-2 min-[1001px]:gap-20">
        <div>
          <span className="font-mono text-[12px] tracking-[0.04em] text-case-accent uppercase">
            03 / Case study
          </span>
          <h2
            id="case-heading"
            className="mt-3.5 font-light text-[clamp(32px,3.4vw,48px)]"
          >
            A VP of Engineering, eighteen months before an IPO.
          </h2>
          <p className="mt-4 text-case-body">
            She joined a Series B infrastructure company in 2019 with 120,000
            ISOs at a $1.85 strike. By 2025 the preferred price implied a paper
            value above $5 million — almost 80% of her household net worth. She
            came to us asking a single question: “Should I exercise?”
          </p>
          <div className="mt-9 grid grid-cols-1 border border-case-line min-[601px]:grid-cols-3">
            {outcomes.map((item, index) => (
              <div
                key={item.label}
                className={`border-b border-case-line p-5 min-[601px]:border-b-0 ${index < outcomes.length - 1 ? "min-[601px]:border-r" : ""}`}
              >
                <b className="block text-[32px] font-light tracking-[-0.03em]">
                  {item.value}
                </b>
                <small className="font-mono text-[11.5px] tracking-[0.04em] text-fine uppercase">
                  {item.label}
                </small>
              </div>
            ))}
          </div>
          <p className="mt-4 text-[12px] text-fine">
            Composite, hypothetical case study for illustrative purposes, based
            on common client situations. Names and details are not those of an
            actual client. Results will vary.
          </p>
        </div>
        <ol className="case-steps m-0 list-none border-t border-case-line p-0">
          {steps.map((step) => (
            <li
              key={step.title}
              className="relative border-b border-case-line py-5 pl-[54px] text-[15.5px]"
            >
              <b className="mb-0.5 block font-semibold">{step.title}</b>
              {step.body}
            </li>
          ))}
        </ol>
      </Wrap>
    </section>
  );
}
