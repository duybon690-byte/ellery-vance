import type { ReactNode } from "react";

export function SectionHead({
  index,
  title,
  titleId,
  children,
}: {
  index: string;
  title: string;
  titleId: string;
  children?: ReactNode;
}) {
  return (
    <div className="mb-[60px] grid grid-cols-12 gap-6">
      <span className="col-span-12 pt-3 font-mono text-[12px] tracking-[0.04em] text-amber uppercase min-[1001px]:col-span-2">
        {index}
      </span>
      <h2
        id={titleId}
        className="col-span-12 font-light text-[clamp(36px,4vw,58px)] min-[1001px]:col-span-7 min-[1001px]:col-start-3"
      >
        {title}
      </h2>
      {children ? (
        <p className="col-span-12 mt-[18px] text-dim min-[1001px]:col-span-6 min-[1001px]:col-start-3">
          {children}
        </p>
      ) : null}
    </div>
  );
}
