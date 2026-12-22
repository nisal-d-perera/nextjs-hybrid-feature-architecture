import type { ReactNode } from "react";

type FieldProps = { id: string; label: string; error?: string; children: ReactNode };

export function FormField({ id, label, error, children }: FieldProps) {
  return (
    <div className="grid gap-2">
      <label className="text-sm font-medium" htmlFor={id}>
        {label}
      </label>
      {children}
      {error && (
        <p role="alert" id={id + "-error"} className="text-sm text-alert">
          {error}
        </p>
      )}
    </div>
  );
}
