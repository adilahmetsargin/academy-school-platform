import type { Metadata } from "next";
import { GalleryLightbox } from "@/components/gallery-lightbox";
import { getGallery } from "@/lib/data";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Explore Evergreen Academy classrooms, campus life, science spaces, arts, and athletics."
};

export default async function GalleryPage() {
  const gallery = await getGallery();

  return (
    <section className="section">
      <div className="max-w-2xl">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-gold">Campus Life</p>
        <h1 className="mt-3 text-4xl font-bold text-navy">Gallery</h1>
        <p className="mt-4 leading-7 text-slate-600">
          A glimpse into classrooms, collaboration, creative studios, athletics, and the daily rhythms of school life.
        </p>
      </div>
      <div className="mt-10">
        <GalleryLightbox items={gallery} />
      </div>
    </section>
  );
}
