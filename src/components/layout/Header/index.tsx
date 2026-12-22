"use client";

import { Layers, ChevronDown } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "@/components/common/ThemeToggle";
import { APP_NAME } from "@/config/app.config";
import { navigation } from "@/config/navigation.config";
import { ROUTES } from "@/constants/routes.constants";
import { useProfile } from "@/providers/AuthProvider";
import { initials } from "@/utils/string.utils";
import { Sidebar } from "../Sidebar";

export function Header() {
  const path = usePathname();
  const { name } = useProfile();
  return (
    <header className="border-b border-line bg-panel">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 flex items-center gap-x-2 sm:gap-x-10">
        <Sidebar />
        <Link
          href={ROUTES.dashboard}
          className="inline-flex items-center gap-2 h-17 text-[22px] tracking-tight font-semibold"
        >
          <Layers size={30} className="text-primary" strokeWidth={2.4} />
          {APP_NAME}
        </Link>
        <nav aria-label="Main" className="hidden sm:flex gap-6">
          {navigation.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              aria-current={path === href ? "page" : undefined}
              className="h-12 sm:h-17 flex items-center gap-2 text-sm font-medium border-b-2 border-transparent text-muted hover:text-primary aria-[current=page]:text-primary aria-[current=page]:border-primary"
            >
              <Icon size={17} />
              {label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2 sm:gap-5">
          <ThemeToggle />
          <span className="w-px h-6 bg-line" />
          <Link
            href={ROUTES.login}
            aria-label={"Change profile, " + name}
            className="flex items-center gap-2 text-sm font-medium hover:text-primary"
          >
            <span className="size-8 grid place-items-center rounded-full text-xs bg-tint text-primary">
              {initials(name)}
            </span>
            <span className="hidden md:inline">{name}</span>
            <ChevronDown size={15} className="text-muted" />
          </Link>
        </div>
      </div>
    </header>
  );
}
