import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, BookOpen, CalendarDays, ClipboardList, FileText, Users, type LucideIcon } from "lucide-react";
import { AnnouncementCard } from "@/components/announcement-card";
import { Button } from "@/components/ui/button";
import { getLatestAnnouncements } from "@/lib/data";

export default async function HomePage() {
  const announcements = await getLatestAnnouncements(3);
  const stats: [LucideIcon, string, string][] = [
    [Users, "720+", "Students enrolled"],
    [Award, "98%", "Graduation pathway success"],
    [BookOpen, "42", "Academic and enrichment programs"]
  ];
  const quickLinks: [LucideIcon, string, string, string][] = [
    [ClipboardList, "Admissions", "Apply, schedule a visit, and review the enrollment checklist.", "/admissions"],
    [CalendarDays, "School Calendar", "Open houses, family nights, academic dates, and student events.", "/calendar"],
    [FileText, "Documents & Policies", "Handbooks, forms, annual reports, safety records, and legal notices.", "/resources"]
  ];

  return (
    <>
      <section className="relative min-h-[620px] overflow-hidden bg-navy text-white">
        <Image
          src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=2200&auto=format&fit=crop"
          alt="Students walking on a bright school campus"
          fill
          priority
          className="object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/78 to-navy/20" />
        <div className="section relative flex min-h-[620px] items-center pb-24 pt-24">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-gold">Independent K-12 School</p>
            <h1 className="mt-5 text-balance text-5xl font-bold tracking-normal sm:text-6xl">
              Evergreen Academy
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-100">
              A modern learning community where academic excellence, character, creativity, and service prepare every
              student to thrive with purpose.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" variant="gold">
                <Link href="/contact">Schedule a Visit</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-white/30 bg-white/10 text-white hover:bg-white/20">
                <Link href="/about">Meet Our Staff</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="section grid gap-10 md:grid-cols-3">
        {[
          ["Vision", "Students who think critically, communicate clearly, and lead with integrity."],
          ["Mission", "We cultivate academic mastery, belonging, creativity, wellness, and civic responsibility."],
          ["Promise", "Every learner is known well, challenged deeply, and supported with care."]
        ].map(([title, text]) => (
          <div key={title} className="border-l-4 border-gold pl-5">
            <h2 className="text-2xl font-bold text-navy">{title}</h2>
            <p className="mt-3 leading-7 text-slate-600">{text}</p>
          </div>
        ))}
      </section>

      <section className="bg-slate-50">
        <div className="section grid gap-5 md:grid-cols-3">
          {stats.map(([Icon, value, label]) => (
            <div key={String(label)} className="rounded-lg bg-white p-6 shadow-sm">
              <Icon className="h-8 w-8 text-gold" />
              <div className="mt-4 text-4xl font-bold text-navy">{String(value)}</div>
              <div className="mt-1 text-sm font-medium text-slate-600">{String(label)}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-gold">Family Quick Links</p>
            <h2 className="mt-2 text-3xl font-bold text-navy">Everything families need in one place.</h2>
          </div>
          <Link href="/resources" className="inline-flex items-center gap-2 font-semibold text-navy">
            View resources <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {quickLinks.map(([Icon, title, text, href]) => (
            <Link key={title} href={href} className="rounded-lg border bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
              <Icon className="h-7 w-7 text-gold" />
              <h3 className="mt-4 text-lg font-bold text-navy">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-gold">Latest News</p>
            <h2 className="mt-2 text-3xl font-bold text-navy">Announcements</h2>
          </div>
          <Link href="/announcements" className="inline-flex items-center gap-2 font-semibold text-navy">
            View all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {announcements.map((announcement) => (
            <AnnouncementCard key={announcement.id} announcement={announcement} />
          ))}
        </div>
      </section>

      <section className="bg-navy text-white">
        <div className="section flex flex-col justify-between gap-6 py-12 md:flex-row md:items-center">
          <div>
            <h2 className="text-3xl font-bold">Ready to visit Evergreen Academy?</h2>
            <p className="mt-2 text-slate-300">Our admissions team will help your family explore the right next step.</p>
          </div>
          <Button asChild variant="gold" size="lg">
            <Link href="/contact">Contact Admissions</Link>
          </Button>
        </div>
      </section>
    </>
  );
}
