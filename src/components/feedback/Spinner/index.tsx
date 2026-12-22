import { LoaderCircle } from "lucide-react";

export function Spinner() {
  return <LoaderCircle className="motion-safe:animate-spin" size={20} aria-hidden />;
}
