import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getAnnouncementById, getAnnouncements } from "@/lib/data";
import { formatDate } from "@/lib/utils";

export const revalidate = 300;

export async function generateStaticParams() {
  const announcements = await getAnnouncements();
  return announcements.map((announcement) => ({ id: announcement.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const announcement = await getAnnouncementById(id);
  if (!announcement) return { title: "Announcement Not Found" };

  return {
    title: announcement.title,
    description: announcement.content.slice(0, 155),
    openGraph: {
      title: announcement.title,
      description: announcement.content.slice(0, 155),
      images: announcement.image_url ? [announcement.image_url] : []
    }
  };
}

export default async function AnnouncementDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const announcement = await getAnnouncementById(id);
  if (!announcement) notFound();

  return (
    <article>
      {announcement.image_url ? (
        <div className="relative h-[420px] bg-navy">
          <Image src={announcement.image_url} alt={announcement.title} fill priority className="object-cover opacity-70" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy/80 to-transparent" />
        </div>
      ) : null}
      <div className="section max-w-4xl">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-gold">{formatDate(announcement.created_at)}</p>
        <h1 className="mt-3 text-4xl font-bold text-navy sm:text-5xl">{announcement.title}</h1>
        <p className="mt-8 text-lg leading-9 text-slate-700">{announcement.content}</p>
      </div>
    </article>
  );
}
