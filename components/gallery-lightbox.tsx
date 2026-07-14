"use client";

import { useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { GalleryItem } from "@/lib/types";

export function GalleryLightbox({ items }: { items: GalleryItem[] }) {
  const [active, setActive] = useState<GalleryItem | null>(null);

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <button key={item.id} onClick={() => setActive(item)} className="group overflow-hidden rounded-lg text-left shadow-sm">
            <Image
              src={item.image_url}
              alt={item.caption}
              width={800}
              height={600}
              className="h-72 w-full object-cover transition duration-300 group-hover:scale-105"
            />
            <div className="bg-white p-4 font-semibold text-navy">{item.caption}</div>
          </button>
        ))}
      </div>

      {active ? (
        <div className="fixed inset-0 z-50 grid place-items-center bg-navy/90 p-4" role="dialog" aria-modal="true">
          <Button className="absolute right-4 top-4" size="icon" variant="secondary" onClick={() => setActive(null)} aria-label="Close lightbox">
            <X className="h-5 w-5" />
          </Button>
          <div className="w-full max-w-5xl">
            <Image src={active.image_url} alt={active.caption} width={1400} height={950} className="max-h-[78vh] w-full rounded-lg object-contain" />
            <p className="mt-4 text-center text-lg font-semibold text-white">{active.caption}</p>
          </div>
        </div>
      ) : null}
    </>
  );
}
