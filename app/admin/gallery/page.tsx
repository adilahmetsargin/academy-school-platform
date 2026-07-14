import Image from "next/image";
import { AdminHeader } from "@/components/admin/admin-header";
import { DeleteButton, GalleryDialog } from "@/components/admin/content-dialogs";
import { Card, CardContent } from "@/components/ui/card";
import { getGallery } from "@/lib/data";

export default async function AdminGalleryPage() {
  const gallery = await getGallery();

  return (
    <>
      <AdminHeader title="Gallery Management" description="Upload new image URLs with captions or delete gallery items from the school life grid." />
      <div className="mb-5 flex justify-end">
        <GalleryDialog />
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {gallery.map((item) => (
          <Card key={item.id} className="overflow-hidden">
            <Image src={item.image_url} alt={item.caption} width={600} height={430} className="h-48 w-full object-cover" />
            <CardContent className="p-4">
              <h2 className="line-clamp-1 font-bold text-navy">{item.caption}</h2>
              <div className="mt-4 flex gap-2">
                <GalleryDialog item={item} />
                <DeleteButton id={item.id} type="gallery" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </>
  );
}
