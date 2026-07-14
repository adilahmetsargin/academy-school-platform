import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { formatDate } from "@/lib/utils";
import type { Announcement } from "@/lib/types";

export function AnnouncementCard({ announcement }: { announcement: Announcement }) {
  return (
    <Card className="overflow-hidden">
      {announcement.image_url ? (
        <Image
          src={announcement.image_url}
          alt={announcement.title}
          width={720}
          height={430}
          className="h-56 w-full object-cover"
        />
      ) : null}
      <CardContent className="p-5">
        <p className="text-xs font-semibold uppercase tracking-wide text-gold">{formatDate(announcement.created_at)}</p>
        <h3 className="mt-2 text-xl font-bold text-navy">{announcement.title}</h3>
        <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-600">{announcement.content}</p>
        <Link href={`/announcements/${announcement.id}`} className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-navy">
          Read announcement <ArrowRight className="h-4 w-4" />
        </Link>
      </CardContent>
    </Card>
  );
}
