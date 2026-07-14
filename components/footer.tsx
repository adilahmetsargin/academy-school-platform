import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="section grid gap-10 py-12 md:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div>
          <h2 className="text-2xl font-bold">Evergreen Academy</h2>
          <p className="mt-3 max-w-md text-sm leading-6 text-slate-300">
            A future-ready independent school helping students become confident thinkers, generous collaborators, and
            principled leaders.
          </p>
        </div>
        <div>
          <h3 className="font-semibold text-gold">Explore</h3>
          <div className="mt-3 grid gap-2 text-sm text-slate-300">
            <Link href="/about">About & Staff</Link>
            <Link href="/admissions">Admissions</Link>
            <Link href="/announcements">Announcements</Link>
            <Link href="/calendar">Calendar</Link>
            <Link href="/gallery">Gallery</Link>
            <Link href="/contact">Contact</Link>
          </div>
        </div>
        <div>
          <h3 className="font-semibold text-gold">Resources</h3>
          <div className="mt-3 grid gap-2 text-sm text-slate-300">
            <Link href="/resources">Family Resources</Link>
            <Link href="/resources">Parent Student Handbook</Link>
            <Link href="/resources">Annual Report</Link>
            <Link href="/resources">Board Documents</Link>
            <Link href="/resources">Privacy & Legal</Link>
          </div>
        </div>
        <div>
          <h3 className="font-semibold text-gold">Contact</h3>
          <div className="mt-3 grid gap-3 text-sm text-slate-300">
            <span className="flex gap-2"><MapPin className="h-4 w-4" /> 1200 Scholar Way, Brookfield, NY</span>
            <span className="flex gap-2"><Phone className="h-4 w-4" /> (555) 014-2026</span>
            <span className="flex gap-2"><Mail className="h-4 w-4" /> admissions@evergreenacademy.edu</span>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-slate-400">
        © 2026 Evergreen Academy. All rights reserved.
      </div>
    </footer>
  );
}
