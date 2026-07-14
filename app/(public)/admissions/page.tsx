import type { Metadata } from "next";
import Link from "next/link";
import { CalendarCheck, CheckCircle2, ClipboardList, School, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Admissions",
  description: "Apply, schedule a visit, and learn about the Evergreen Academy admissions process."
};

const steps = [
  ["1", "Inquire", "Tell us about your student and the grade level you are exploring."],
  ["2", "Visit", "Tour classrooms, meet admissions, and see student life during the school day."],
  ["3", "Apply", "Submit the online application and required family documents."],
  ["4", "Enroll", "Complete registration, technology forms, health forms, and orientation."]
];

const highlights: [LucideIcon, string][] = [
  [School, "Grades K-12"],
  [CalendarCheck, "Tours available weekly"],
  [ClipboardList, "Simple application checklist"],
  [CheckCircle2, "English demo content ready"]
];

export default function AdmissionsPage() {
  return (
    <>
      <section className="bg-navy text-white">
        <div className="section grid gap-8 py-20 lg:grid-cols-[1fr_0.8fr] lg:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-gold">Admissions</p>
            <h1 className="mt-3 text-4xl font-bold sm:text-5xl">Find the right next step for your family.</h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-200">
              Evergreen Academy welcomes families who want a challenging, caring, future-ready school experience.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild variant="gold" size="lg">
                <Link href="/contact">Schedule a Visit</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-white/30 bg-white/10 text-white hover:bg-white/20">
                <Link href="/resources">View Family Resources</Link>
              </Button>
            </div>
          </div>
          <div className="grid gap-4 rounded-lg bg-white/10 p-5">
            {highlights.map(([Icon, text]) => (
              <div key={String(text)} className="flex items-center gap-3 rounded-md bg-white/10 p-4">
                <Icon className="h-5 w-5 text-gold" />
                <span className="font-semibold">{String(text)}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <h2 className="text-3xl font-bold text-navy">Admissions Process</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-4">
          {steps.map(([number, title, description]) => (
            <Card key={title}>
              <CardContent className="p-5">
                <div className="grid h-10 w-10 place-items-center rounded-full bg-gold font-bold text-navy">{number}</div>
                <h3 className="mt-4 text-lg font-bold text-navy">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </>
  );
}
