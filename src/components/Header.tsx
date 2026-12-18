import { Button } from "@/components/Button";
import { Wrap } from "@/components/Wrap";

const links = [
  { href: "#issues", label: "Equity Comp" },
  { href: "#services", label: "Services" },
  { href: "#case", label: "Case Study" },
  { href: "#team", label: "Team" },
];

export function Header() {
  return (
    <header id="top" className="border-b border-line">
      <nav aria-label="Primary">
        <Wrap className="grid h-[72px] grid-cols-[1fr_auto] items-center min-[1001px]:grid-cols-[1fr_auto_1fr]">
          <a
            href="#top"
            className="text-[18px] font-medium tracking-[-0.01em] whitespace-nowrap no-underline"
          >
            Ellery <span className="text-amber">&</span> Vance
          </a>
          <ul className="hidden list-none gap-8 text-[14px] text-dim min-[1001px]:flex">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="no-underline hover:text-txt">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="justify-self-end">
            <Button
              href="#contact"
              className="whitespace-nowrap max-[560px]:px-3.5 max-[560px]:py-2.5 max-[560px]:text-[13px]"
            >
              Book an Intro Call
            </Button>
          </div>
        </Wrap>
      </nav>
    </header>
  );
}
