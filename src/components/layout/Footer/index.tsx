import { ARCHITECTURE_NAME } from "@/config/app.config";

export function Footer() {
  return (
    <footer className="text-muted text-center text-xs mt-auto px-5 pb-6">
      {ARCHITECTURE_NAME}
    </footer>
  );
}
