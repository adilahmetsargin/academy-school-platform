import type { Metadata } from "next";
import { AnnouncementCard } from "@/components/announcement-card";
import { getAnnouncements } from "@/lib/data";

export const metadata: Metadata = {
  title: "Announcements",
  description: "Read the latest Evergreen Academy news, events, and community updates."
};

export const revalidate = 300;

export default async function AnnouncementsPage() {
  const announcements = await getAnnouncements();

  return (
    <section className="section">
      <div className="max-w-2xl">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-gold">Newsroom</p>
        <h1 className="mt-3 text-4xl font-bold text-navy">Announcements</h1>
        <p className="mt-4 leading-7 text-slate-600">
          Stay connected with school news, program highlights, family updates, and community celebrations.
        </p>
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {announcements.map((announcement) => (
          <AnnouncementCard key={announcement.id} announcement={announcement} />
        ))}
      </div>
    </section>
  );
}
