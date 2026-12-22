import { Search } from "lucide-react";
import { Input } from "@/components/ui/Input";

type SearchProps = { label: string; value: string; onChange: (value: string) => void };

export function SearchBar({ label, value, onChange }: SearchProps) {
  return (
    <div className="relative grow max-w-md">
      <Search className="absolute top-1/2 -translate-y-1/2 left-3 text-muted" size={17} />
      <Input
        type="search"
        aria-label={label}
        placeholder={label}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="pl-10!"
      />
    </div>
  );
}
