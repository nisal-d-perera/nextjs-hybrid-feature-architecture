import type { ReactNode } from "react";
import { Header } from "../Header";
import { Footer } from "../Footer";

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-col min-h-dvh">
      <Header />
      <main className="mx-auto max-w-6xl w-full px-5 sm:px-8 py-8 sm:py-11">{children}</main>
      <Footer />
    </div>
  );
}
