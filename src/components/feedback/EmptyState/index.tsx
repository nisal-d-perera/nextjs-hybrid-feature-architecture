import type { ReactNode } from "react";

export function EmptyState({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <section className="text-center grid justify-items-center gap-4 p-12">
      <h2>{title}</h2>
      {children}
    </section>
  );
}
