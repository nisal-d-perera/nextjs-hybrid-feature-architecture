import type { ReactNode } from "react";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return <main className="min-h-dvh grid place-items-center p-5">{children}</main>;
}
