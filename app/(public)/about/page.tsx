import Image from "next/image";
import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { getStaff } from "@/lib/data";

export const metadata: Metadata = {
  title: "About & Staff",
  description: "Learn about Evergreen Academy history and meet our English demo staff team."
};

const timeline = [
  ["1998", "Evergreen Academy opens with 84 students and a commitment to rigorous, personal education."],
  ["2008", "The campus expands with a new library, arts studio, and outdoor learning courtyard."],
  ["2018", "A schoolwide advisory model launches to strengthen belonging, wellness, and student leadership."],
  ["2026", "The Innovation Lab opens, connecting design thinking, robotics, media, and community problem solving."]
];

export default async function AboutPage() {
  const staff = await getStaff();

  return (
    <>
      <section className="bg-slate-50">
        <div className="section grid gap-10 md:grid-cols-[1fr_0.8fr] md:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-gold">About Us</p>
            <h1 className="mt-3 text-4xl font-bold text-navy sm:text-5xl">A school built around ambition and care.</h1>
            <p className="mt-5 text-lg leading-8 text-slate-600">
              Evergreen Academy combines challenging academics with a warm advisory culture. Students learn in small
              classes, collaborate across disciplines, and practice leadership through service, arts, athletics, and
              public presentations.
            </p>
          </div>
          <Image
            src="https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=1200&auto=format&fit=crop"
            alt="Teacher guiding students in a bright classroom"
            width={900}
            height={680}
            className="rounded-lg object-cover shadow-lg"
            priority
          />
        </div>
      </section>

      <section className="section">
        <h2 className="text-3xl font-bold text-navy">School History</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-4">
          {timeline.map(([year, text]) => (
            <div key={year} className="border-t-4 border-gold pt-4">
              <div className="text-2xl font-bold text-navy">{year}</div>
              <p className="mt-3 text-sm leading-6 text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-slate-50">
        <div className="section">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-gold">Faculty & Leadership</p>
            <h2 className="mt-2 text-3xl font-bold text-navy">Meet the people who know every learner by name.</h2>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {staff.map((person) => (
              <Card key={person.id} className="overflow-hidden transition hover:-translate-y-1 hover:shadow-lg">
                <Image src={person.image_url} alt={person.name} width={700} height={760} className="h-72 w-full object-cover" />
                <CardContent className="p-5">
                  <Badge>{person.role}</Badge>
                  <h3 className="mt-3 text-xl font-bold text-navy">{person.name}</h3>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
