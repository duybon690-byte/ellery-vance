import { Wrap } from "@/components/Wrap";

export function Footer() {
  return (
    <footer className="pt-[50px] pb-10 text-[12.5px] text-footer">
      <Wrap>
        <div className="mb-[26px] flex flex-wrap justify-between gap-5 border-b border-line pb-[26px] text-[14px] text-txt">
          <span>Ellery & Vance Wealth Advisors, LLC</span>
          <span>525 University Avenue · Palo Alto, CA 94301</span>
          <span>(650) 473-1908</span>
        </div>
        <p className="mb-2.5 max-w-[1000px]">
          Ellery & Vance Wealth Advisors, LLC is an SEC-registered investment
          adviser. Registration does not imply a certain level of skill or
          training. This page is for informational purposes only and does not
          constitute tax, legal or investment advice. Tax rules regarding
          equity compensation, AMT and Section 1202 are complex and subject to
          change; consult a qualified tax advisor.
        </p>
        <p className="mb-2.5 max-w-[1000px]">
          Case studies are hypothetical composites and are not representative
          of any specific client&apos;s experience. Investing involves risk,
          including possible loss of principal. Diversification does not ensure
          a profit or protect against loss.
        </p>
        <p className="mb-2.5 max-w-[1000px]">
          © 2026 Ellery & Vance Wealth Advisors, LLC · Privacy · Form CRS ·
          Form ADV Part 2A
        </p>
      </Wrap>
    </footer>
  );
}
