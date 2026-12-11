"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks } from "./navLinks";

// نوار شناور پایین صفحه (فقط موبایل)
export default function FloatingNav() {
  const path = usePathname();
  return (
    <nav className="fixed inset-x-4 bottom-4 z-40 flex justify-around rounded-full border border-line bg-surface/95 px-2 py-2 shadow-xl backdrop-blur md:hidden">
      {navLinks.map(({ href, label, Icon }) => {
        const active = path === href;
        return (
          <Link key={href} href={href} className="flex flex-col items-center gap-0.5 text-[11px]">
            <span className={`hex grid h-9 w-9 place-items-center transition ${active ? "bg-honey text-ink scale-110 rounded-md" : "text-coffee"}`}><Icon size={18} /></span>
          </Link>
        );
      })}
    </nav>
  );
}
