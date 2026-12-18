import Image from "next/image";
import { SectionHead } from "@/components/SectionHead";
import { Wrap } from "@/components/Wrap";

const people = [
  {
    src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=700&q=80",
    alt: "Nathan Ellery",
    name: "Nathan Ellery, CFP®",
    role: "Co-Founder",
    bio: "Eight years in corporate development at two Bay Area software companies before crossing over to advise the people who sat in the room.",
  },
  {
    src: "https://images.unsplash.com/photo-1573497019236-17f8177b81e8?auto=format&fit=crop&w=700&q=80",
    alt: "Sophia Vance",
    name: "Sophia Vance, CPA, CFP®",
    role: "Co-Founder",
    bio: "Former equity compensation tax specialist. Has modeled AMT exposure for more than 600 option holders.",
  },
  {
    src: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=700&q=80",
    alt: "Ravi Chandrasekar",
    name: "Ravi Chandrasekar, CFA",
    role: "Portfolio Manager",
    bio: "Runs our direct indexing and concentrated-position strategies. Previously at a Menlo Park multi-family office.",
  },
];

export function Team() {
  return (
    <section
      id="team"
      aria-labelledby="team-heading"
      className="border-b border-line py-20 min-[1001px]:py-[110px]"
    >
      <Wrap>
        <SectionHead
          index="04 / Team"
          title="Former operators. Current fiduciaries."
          titleId="team-heading"
        />
        <div className="grid grid-cols-1 gap-6 min-[601px]:grid-cols-2 min-[1001px]:grid-cols-3">
          {people.map((person) => (
            <figure key={person.name} className="group">
              <div className="relative aspect-[4/5] w-full overflow-hidden">
                <Image
                  src={person.src}
                  alt={person.alt}
                  fill
                  sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 400px"
                  className="object-cover grayscale group-hover:grayscale-0"
                />
              </div>
              <figcaption className="mt-3.5 flex items-baseline justify-between gap-3 border-t border-line pt-3.5">
                <h3 className="text-[20px] font-medium tracking-[-0.01em]">
                  {person.name}
                </h3>
                <small className="shrink-0 font-mono text-[12px] text-dim">
                  {person.role}
                </small>
              </figcaption>
              <p className="mt-2 text-[14.5px] text-dim">{person.bio}</p>
            </figure>
          ))}
        </div>
      </Wrap>
    </section>
  );
}
