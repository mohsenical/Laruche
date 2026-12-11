"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";
import { navLinks } from "./navLinks";

export default function Header() {
  const path = usePathname();
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-base/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Logo />
        <nav className="hidden gap-6 md:flex">
          {navLinks.map(({ href, label }) => (
            <Link key={href} href={href} className={`font-bold text-[18px] transition hover:text-honey ${path === href ? "text-honey" : ""}`}>{label}</Link>
          ))}
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}
