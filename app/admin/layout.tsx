import Link from "next/link";
import { BarChart3, GalleryHorizontalEnd, LogOut, Megaphone, Users, Inbox } from "lucide-react";
import { logoutAction } from "@/lib/actions/auth";
import { Button } from "@/components/ui/button";

const adminLinks = [
  { href: "/admin", label: "Overview", icon: BarChart3 },
  { href: "/admin/announcements", label: "Announcements", icon: Megaphone },
  { href: "/admin/staff", label: "Staff", icon: Users },
  { href: "/admin/gallery", label: "Gallery", icon: GalleryHorizontalEnd },
  { href: "/admin/messages", label: "Messages", icon: Inbox }
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-50">
      <aside className="fixed inset-y-0 left-0 hidden w-64 border-r bg-white p-5 lg:block">
        <Link href="/" className="text-xl font-bold text-navy">Evergreen Admin</Link>
        <nav className="mt-8 grid gap-2">
          {adminLinks.map((item) => (
            <Link key={item.href} href={item.href} className="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 hover:text-navy">
              <item.icon className="h-4 w-4 text-gold" />
              {item.label}
            </Link>
          ))}
        </nav>
        <form action={logoutAction} className="absolute bottom-5 left-5 right-5">
          <Button variant="outline" className="w-full">
            <LogOut className="h-4 w-4" />
            Sign Out
          </Button>
        </form>
      </aside>
      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 border-b bg-white px-4 py-3 lg:hidden">
          <div className="flex items-center justify-between">
            <Link href="/admin" className="font-bold text-navy">Evergreen Admin</Link>
            <form action={logoutAction}>
              <Button size="sm" variant="outline">Sign Out</Button>
            </form>
          </div>
          <nav className="mt-3 flex gap-3 overflow-x-auto pb-1 text-sm">
            {adminLinks.map((item) => (
              <Link key={item.href} href={item.href} className="shrink-0 font-medium text-slate-700">{item.label}</Link>
            ))}
          </nav>
        </header>
        <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">{children}</main>
      </div>
    </div>
  );
}
