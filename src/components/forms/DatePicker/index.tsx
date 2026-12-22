import type { ComponentProps } from "react";
import { Input } from "@/components/ui/Input";

export function DatePicker(props: Omit<ComponentProps<"input">, "type">) {
  return <Input {...props} type="date" />;
}
