import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Bus, FileText, HeartPulse, Scale, ShieldCheck, Utensils } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Family Resources & Documents",
  description: "Access Evergreen Academy family resources, policies, reports, handbooks, forms, and school services."
};

const documents = [
  {
    icon: FileText,
    title: "Parent Student Handbook",
    description: "Attendance, conduct, grading, technology, and family partnership expectations.",
    label: "Download PDF"
  },
  {
    icon: Scale,
    title: "Privacy & Legal",
    description: "Website privacy, student data practices, accessibility, and legal notices.",
    label: "Review Policies"
  },
  {
    icon: ShieldCheck,
    title: "School Safety & Drill Records",
    description: "Emergency preparedness, annual safety notices, and required drill documentation.",
    label: "View Records"
  },
  {
    icon: FileText,
    title: "Annual Report",
    description: "Academic goals, enrollment snapshot, governance notes, and community progress.",
    label: "Open Report"
  },
  {
    icon: FileText,
    title: "Board Documents",
    description: "Board meeting schedules, approved minutes, public notices, and governance documents.",
    label: "View Archive"
  },
  {
    icon: FileText,
    title: "School Forms",
    description: "Field trip, medication, transcript, technology, and family update forms.",
    label: "Browse Forms"
  }
];

const services = [
  {
    icon: Bus,
    title: "Transportation",
    description: "Bus routes, arrival windows, drop-off routines, and pick-up expectations."
  },
  {
    icon: Utensils,
    title: "Food Services",
    description: "Breakfast, lunch, nutrition notices, allergy support, and monthly menu access."
  },
  {
    icon: HeartPulse,
    title: "Wellness & Student Support",
    description: "Counseling, health office guidance, social-emotional support, and community referrals."
  }
];

export default function ResourcesPage() {
  return (
    <section className="section">
      <div className="max-w-3xl">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-gold">Family Resources</p>
        <h1 className="mt-3 text-4xl font-bold text-navy">Documents, policies, and services families use most.</h1>
        <p className="mt-4 leading-7 text-slate-600">
          A production school site usually needs more than news and photos. This demo includes a complete resource hub
          for policies, handbooks, annual reports, board documents, safety records, food service, and transportation.
        </p>
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {documents.map((item) => (
          <Card key={item.title} className="transition hover:-translate-y-1 hover:shadow-lg">
            <CardContent className="p-5">
              <item.icon className="h-7 w-7 text-gold" />
              <h2 className="mt-4 text-lg font-bold text-navy">{item.title}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">{item.description}</p>
              <Link href="/contact" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-navy">
                {item.label} <ArrowUpRight className="h-4 w-4" />
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="mt-14">
        <h2 className="text-2xl font-bold text-navy">Student Life Services</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {services.map((item) => (
            <div key={item.title} className="rounded-lg border bg-slate-50 p-5">
              <item.icon className="h-7 w-7 text-gold" />
              <h3 className="mt-4 font-bold text-navy">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
