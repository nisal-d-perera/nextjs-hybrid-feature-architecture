import type { Metadata } from "next";
import type { ReactNode } from "react";
import { APP_NAME, ARCHITECTURE_NAME } from "@/config/app.config";
import { AppProvider } from "@/providers/AppProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: APP_NAME, template: "%s · " + APP_NAME },
  description: ARCHITECTURE_NAME,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
