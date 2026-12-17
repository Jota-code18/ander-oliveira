import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Props = {
  id: string;
  eyebrow?: string;
  children: ReactNode;
  className?: string;
  tone?: "light" | "dark" | "green";
};

export function SectionHeading({ id, eyebrow, children, className, tone = "light" }: Props) {
  return (
    <div className={className}>
      {eyebrow ? (
        <p
          className={cn(
            "font-mono text-xs tracking-[0.25em] uppercase",
            tone === "dark" && "text-gold",
            tone === "green" && "text-cream/85",
            tone === "light" && "text-terra-ink",
          )}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2 id={id} className="mt-3 text-title">
        {children}
      </h2>
    </div>
  );
}
