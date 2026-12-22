"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigation } from "@/config/navigation.config";
import { useAppStore } from "@/store/app.store";
import { useClickOutside } from "@/hooks/useClickOutside";
import { useRef } from "react";

export function Sidebar() {
  const open = useAppStore((state) => state.sidebarOpen);
  const setOpen = useAppStore((state) => state.setSidebarOpen);
  const path = usePathname();
  const container = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  useClickOutside(container, () => {
    if (open) setOpen(false);
  });

  return (
    <div
      ref={container}
      className="sm:hidden"
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <button
        ref={toggle}
        className="icon-button"
        aria-expanded={open}
        aria-label="Navigation menu"
        aria-controls="mobile-nav"
        onClick={() => setOpen(!open)}
      >
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>
      <nav
        aria-label="Mobile"
        id="mobile-nav"
        hidden={!open}
        className="absolute top-16 left-3 z-10 surface p-2 w-56"
      >
        {navigation.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            aria-current={path === href ? "page" : undefined}
            onClick={() => setOpen(false)}
            className="flex items-center gap-3 p-3 rounded-lg text-sm hover:bg-hover aria-[current=page]:text-primary aria-[current=page]:bg-tint"
          >
            <Icon size={16} />
            {label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
