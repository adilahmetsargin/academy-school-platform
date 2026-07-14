import { cache } from "react";
import { getDemoStore } from "@/lib/demo-store";
import { createSupabaseServerClient, isSupabaseConfigured } from "@/lib/supabase/server";
import { mockAnnouncements, mockGallery, mockMessages, mockStaff } from "@/lib/mock-data";
import type { Announcement, ContactMessage, GalleryItem, StaffMember } from "@/lib/types";

async function queryOrFallback<T>(table: string, fallback: T[], orderColumn = "created_at", ascending = false) {
  if (!isSupabaseConfigured()) return fallback;

  try {
    const supabase = await createSupabaseServerClient();
    const { data, error } = await supabase.from(table).select("*").order(orderColumn, { ascending });
    if (error || !data) return fallback;
    return data as T[];
  } catch {
    return fallback;
  }
}

export const getAnnouncements = cache(async () =>
  queryOrFallback<Announcement>("announcements", getDemoStore().announcements, "created_at", false)
);

export const getLatestAnnouncements = cache(async (limit = 3) => {
  const items = await getAnnouncements();
  return items.slice(0, limit);
});

export const getAnnouncementById = cache(async (id: string) => {
  const items = await getAnnouncements();
  return items.find((item) => item.id === id) ?? null;
});

export const getStaff = cache(async () => queryOrFallback<StaffMember>("staff", getDemoStore().staff, "order", true));

export const getGallery = cache(async () => queryOrFallback<GalleryItem>("gallery", getDemoStore().gallery, "created_at", false));

export const getMessages = cache(async () =>
  queryOrFallback<ContactMessage>("contact_messages", getDemoStore().messages, "created_at", false)
);
