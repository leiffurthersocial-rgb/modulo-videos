import Link from "next/link";
import { NavLink } from "@/components/nav-link";
import { ThemeToggle } from "@/components/theme-toggle";

export function SiteHeader() {
  return (
    <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-6 sm:px-8 sm:py-8">
      <Link href="/" className="text-sm font-semibold tracking-tight">
        Modulo Videos
      </Link>
      <nav aria-label="Main" className="flex items-center gap-1 text-sm sm:gap-2">
        <NavLink href="/">Videos</NavLink>
        <NavLink href="/about">About</NavLink>
        <ThemeToggle />
      </nav>
    </header>
  );
}
