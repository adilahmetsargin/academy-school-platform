import type { Metadata } from "next";
import { Mail, MapPin, Phone, type LucideIcon } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Evergreen Academy admissions, schedule a tour, or send a question."
};

export default function ContactPage() {
  const details: [LucideIcon, string, string][] = [
    [MapPin, "Campus", "1200 Scholar Way, Brookfield, NY 10024"],
    [Phone, "Phone", "(555) 014-2026"],
    [Mail, "Email", "admissions@evergreenacademy.edu"]
  ];

  return (
    <section className="section">
      <div className="max-w-2xl">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-gold">Contact</p>
        <h1 className="mt-3 text-4xl font-bold text-navy">Start a conversation with Evergreen Academy.</h1>
        <p className="mt-4 leading-7 text-slate-600">
          Send a message to admissions, request a tour, or ask about programs, tuition, transportation, and student life.
        </p>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="grid gap-4">
          {details.map(([Icon, label, value]) => (
            <Card key={String(label)}>
              <CardContent className="flex gap-4 p-5">
                <Icon className="mt-1 h-5 w-5 text-gold" />
                <div>
                  <h2 className="font-bold text-navy">{String(label)}</h2>
                  <p className="mt-1 text-sm text-slate-600">{String(value)}</p>
                </div>
              </CardContent>
            </Card>
          ))}
          <div className="grid h-72 place-items-center rounded-lg border bg-slate-100 text-center">
            <div>
              <MapPin className="mx-auto h-8 w-8 text-gold" />
              <p className="mt-3 font-semibold text-navy">Google Maps Placeholder</p>
              <p className="mt-1 text-sm text-slate-600">Embed your live campus map here for production.</p>
            </div>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Send a Message</CardTitle>
          </CardHeader>
          <CardContent>
            <ContactForm />
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
