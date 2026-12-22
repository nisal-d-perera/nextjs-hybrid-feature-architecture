import type { ComponentProps } from "react";

export function Table({ children, ...props }: ComponentProps<"table">) {
  return (
    <div className="overflow-x-auto">
      <table
        className="w-full text-left text-sm [&_th]:bg-canvas [&_th]:font-medium [&_th]:text-muted [&_th]:py-3 [&_td]:py-4 [&_tr]:border-b [&_tr]:border-line [&_td]:px-2 [&_th]:px-2 sm:[&_td]:px-5 sm:[&_th]:px-5"
        {...props}
      >
        {children}
      </table>
    </div>
  );
}
