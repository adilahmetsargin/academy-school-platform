import Link from "next/link";
import { GraduationCap, LockKeyhole } from "lucide-react";
import { Button } from "@/components/ui/button";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About & Staff" },
  { href: "/admissions", label: "Admissions" },
  { href: "/announcements", label: "Announcements" },
  { href: "/calendar", label: "Calendar" },
  { href: "/gallery", label: "Gallery" },
  { href: "/resources", label: "Resources" },
  { href: "/contact", label: "Contact" }
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2 font-bold text-navy">
          <GraduationCap className="h-7 w-7 text-gold" aria-hidden />
          <span>Evergreen Academy</span>
        </Link>
        <nav className="hidden items-center gap-4 lg:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="text-sm font-medium text-slate-700 hover:text-navy">
              {link.label}
            </Link>
          ))}
        </nav>
        <Button asChild size="sm" variant="outline">
          <Link href="/login">
            <LockKeyhole className="h-4 w-4" aria-hidden />
            Admin
          </Link>
        </Button>
      </div>
      <nav className="flex gap-4 overflow-x-auto border-t px-4 py-3 text-sm md:hidden">
        {links.map((link) => (
          <Link key={link.href} href={link.href} className="shrink-0 font-medium text-slate-700">
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
