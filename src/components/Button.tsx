import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "solid" | "outline";

const variants: Record<Variant, string> = {
  solid: "bg-amber text-[#111] hover:bg-amber-d",
  outline:
    "bg-transparent text-txt shadow-[inset_0_0_0_1px_#3a4246] hover:shadow-[inset_0_0_0_1px_#e9e6df]",
};

export function buttonClass(variant: Variant = "solid", className = "") {
  return [
    "inline-flex cursor-pointer items-center gap-2.5 border-0 px-[22px] py-[13px] font-sans text-[14.5px] font-medium no-underline",
    variants[variant],
    className,
  ]
    .filter(Boolean)
    .join(" ");
}

export function Button({
  href,
  variant = "solid",
  className = "",
  children,
}: {
  href: string;
  variant?: Variant;
  className?: string;
  children: ReactNode;
}) {
  return (
    <a href={href} className={buttonClass(variant, className)}>
      {children}
    </a>
  );
}

export function SubmitButton({
  className = "",
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button {...props} className={buttonClass("solid", className)}>
      {children}
    </button>
  );
}
