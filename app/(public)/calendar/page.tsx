import type { Metadata } from "next";
import { CalendarDays, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "School Calendar",
  description: "Upcoming Evergreen Academy events, open houses, family nights, and academic dates."
};

const events = [
  ["July 24, 2026", "Open House for New Families", "1:00 PM - 5:00 PM", "Admissions"],
  ["August 19, 2026", "First Day of School", "8:00 AM", "Academic"],
  ["September 10, 2026", "Curriculum Night", "6:00 PM - 7:30 PM", "Families"],
  ["October 2, 2026", "Fall Service Day", "All day", "Student Life"],
  ["November 12, 2026", "College and Career Expo", "5:30 PM - 7:30 PM", "Upper School"]
];

export default function CalendarPage() {
  return (
    <section className="section">
      <div className="max-w-3xl">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-gold">Calendar</p>
        <h1 className="mt-3 text-4xl font-bold text-navy">Upcoming school events and important dates.</h1>
        <p className="mt-4 leading-7 text-slate-600">
          Keep families connected with admissions events, academic milestones, student life programs, and community
          celebrations.
        </p>
      </div>
      <div className="mt-10 grid gap-4">
        {events.map(([date, title, time, category]) => (
          <Card key={title}>
            <CardContent className="grid gap-4 p-5 md:grid-cols-[180px_1fr_auto] md:items-center">
              <div className="flex items-center gap-2 font-bold text-navy">
                <CalendarDays className="h-5 w-5 text-gold" />
                {date}
              </div>
              <div>
                <h2 className="font-bold text-navy">{title}</h2>
                <p className="mt-1 flex items-center gap-2 text-sm text-slate-600">
                  <Clock className="h-4 w-4" />
                  {time}
                </p>
              </div>
              <Badge>{category}</Badge>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
