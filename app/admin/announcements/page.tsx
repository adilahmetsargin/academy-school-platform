import Image from "next/image";
import { CalendarDays } from "lucide-react";
import { AdminHeader } from "@/components/admin/admin-header";
import { AnnouncementDialog, DeleteButton } from "@/components/admin/content-dialogs";
import { Card, CardContent } from "@/components/ui/card";
import { getAnnouncements } from "@/lib/data";
import { formatDate } from "@/lib/utils";

export default async function AdminAnnouncementsPage() {
  const announcements = await getAnnouncements();

  return (
    <>
      <AdminHeader title="Announcement Management" description="Create, update, and delete school announcements. Image uploads are simulated with image URLs for this demo." />
      <div className="mb-5 flex justify-end">
        <AnnouncementDialog />
      </div>
      <div className="grid gap-4">
        {announcements.map((item) => (
          <Card key={item.id}>
            <CardContent className="grid gap-4 p-4 md:grid-cols-[180px_1fr_auto] md:items-center">
              {item.image_url ? (
                <Image src={item.image_url} alt={item.title} width={360} height={240} className="h-28 w-full rounded-md object-cover" />
              ) : (
                <div className="grid h-28 place-items-center rounded-md bg-slate-100 text-sm text-slate-500">No image</div>
              )}
              <div className="min-w-0">
                <p className="flex items-center gap-2 text-xs font-semibold text-gold">
                  <CalendarDays className="h-3.5 w-3.5" />
                  {formatDate(item.created_at)}
                </p>
                <h2 className="mt-1 truncate font-bold text-navy">{item.title}</h2>
                <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-600">{item.content}</p>
              </div>
              <div className="flex gap-2 md:justify-end">
                <AnnouncementDialog item={item} />
                <DeleteButton id={item.id} type="announcement" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </>
  );
}
