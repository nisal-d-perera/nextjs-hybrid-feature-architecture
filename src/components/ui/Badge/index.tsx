import type { ReactNode } from "react";

const tones = {
  success: "text-[var(--good)] bg-[var(--good-bg)]",
  pending: "text-[var(--pending)] bg-[var(--pending-bg)]",
};

export function Badge({ tone, children }: { tone: keyof typeof tones; children: ReactNode }) {
  return (
    <span
      className={
        "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium " +
        tones[tone]
      }
    >
      <span className="size-1.5 rounded-full bg-current" />
      {children}
    </span>
  );
}
