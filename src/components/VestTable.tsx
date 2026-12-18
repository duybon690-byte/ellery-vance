import { Wrap } from "@/components/Wrap";

type VestRow = {
  date: string;
  shares: string;
  fmv: string;
  income: string;
  withheld: string;
  owed: string;
  gap: string;
  negative?: boolean;
  total?: boolean;
};

const rows: VestRow[] = [
  {
    date: "2027-02-15",
    shares: "412",
    fmv: "$186.40",
    income: "$76,797",
    withheld: "$16,895",
    owed: "$26,879",
    gap: "−$9,984",
    negative: true,
  },
  {
    date: "2027-05-15",
    shares: "412",
    fmv: "$201.15",
    income: "$82,874",
    withheld: "$18,232",
    owed: "$29,006",
    gap: "−$10,774",
    negative: true,
  },
  {
    date: "2027-08-15",
    shares: "618",
    fmv: "$194.80",
    income: "$120,386",
    withheld: "$26,485",
    owed: "$42,135",
    gap: "−$15,650",
    negative: true,
  },
  {
    date: "2027-11-15",
    shares: "618",
    fmv: "$212.30",
    income: "$131,201",
    withheld: "$28,864",
    owed: "$45,920",
    gap: "−$17,056",
    negative: true,
  },
  {
    date: "FY 2027",
    shares: "2,060",
    fmv: "—",
    income: "$411,258",
    withheld: "$90,476",
    owed: "$143,940",
    gap: "−$53,464",
    total: true,
  },
];

const headers = [
  "Vest date",
  "Shares",
  "FMV",
  "Income",
  "Withheld (22%)",
  "Owed (35%)",
  "Gap",
];

function cellClass(total: boolean, alignRight: boolean, negative = false) {
  return [
    "pr-3 pl-0",
    alignRight ? "text-right" : "",
    total
      ? "border-b-0 pt-4 pb-[13px] text-amber"
      : "border-b border-line py-[13px]",
    negative ? "text-neg" : "",
  ]
    .filter(Boolean)
    .join(" ");
}

export function VestTable() {
  return (
    <section
      className="border-b border-line bg-bg-2"
      aria-labelledby="vest-heading"
    >
      <Wrap className="grid grid-cols-1 gap-10 py-[70px] min-[1001px]:grid-cols-[1fr_2fr] min-[1001px]:gap-[60px]">
        <div>
          <span className="font-mono text-[12px] tracking-[0.04em] text-amber uppercase">
            Why it matters
          </span>
          <h2 id="vest-heading" className="mt-3 text-[30px]">
            The withholding gap
          </h2>
          <p className="mt-3.5 text-[15px] text-dim">
            Employers withhold federal tax on supplemental wages like RSUs at a
            flat 22% (37% above $1M). For a California executive in the top
            bracket, that leaves a real bill in April. Here is one quarter for
            a hypothetical Director-level employee.
          </p>
        </div>
        <div className="min-w-0 max-[600px]:overflow-x-auto">
          <table className="w-full border-collapse font-mono text-[13.5px] max-[600px]:min-w-[720px] max-[1000px]:text-[12px]">
            <caption className="sr-only">
              Hypothetical quarterly RSU withholding gap for a Director-level
              employee, fiscal year 2027. Federal tax only.
            </caption>
            <thead>
              <tr>
                {headers.map((header, index) => (
                  <th
                    key={header}
                    scope="col"
                    className={`border-b border-rule pt-2.5 pr-3 pb-2.5 pl-0 text-[11.5px] font-normal tracking-[0.06em] text-dim uppercase ${index === 0 ? "text-left" : "text-right"}`}
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.date}>
                  <td className={cellClass(Boolean(row.total), false)}>
                    {row.date}
                  </td>
                  <td className={cellClass(Boolean(row.total), true)}>
                    {row.shares}
                  </td>
                  <td className={cellClass(Boolean(row.total), true)}>
                    {row.fmv}
                  </td>
                  <td className={cellClass(Boolean(row.total), true)}>
                    {row.income}
                  </td>
                  <td className={cellClass(Boolean(row.total), true)}>
                    {row.withheld}
                  </td>
                  <td className={cellClass(Boolean(row.total), true)}>
                    {row.owed}
                  </td>
                  <td
                    className={cellClass(
                      Boolean(row.total),
                      true,
                      Boolean(row.negative),
                    )}
                  >
                    {row.gap}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-3.5 text-[12px] text-dim">
            Hypothetical example. Federal tax only; excludes California state
            tax (up to 13.3%), FICA and the 0.9% Additional Medicare Tax.
          </p>
        </div>
      </Wrap>
    </section>
  );
}
