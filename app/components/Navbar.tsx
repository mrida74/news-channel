"use client";

import Link from "next/link";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Incidents", href: "/incidents" },
  { label: "Mob Incidents", href: "/mob-incidents" },
  { label: "Admin", href: "/admin" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#E2E8F0] bg-white/95 backdrop-blur">
      <div className="mx-auto flex w-full max-w-300 items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="text-base font-bold tracking-tight text-[#0F172A] sm:text-lg">
          Civic Incident Archive
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-sm font-medium text-slate-600 transition-colors hover:text-[#0F172A]"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/submit"
            className="rounded-lg bg-[#0F172A] px-4 py-2 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#1E293B]"
          >
            Submit Report
          </Link>
        </nav>

        <Link
          href="/submit"
          className="rounded-lg bg-[#0F172A] px-3 py-2 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#1E293B] md:hidden"
        >
          Submit
        </Link>
      </div>
    </header>
  );
}
