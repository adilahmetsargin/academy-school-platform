"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createDemoId, getDemoStore } from "@/lib/demo-store";
import { createSupabaseServerClient, isSupabaseConfigured } from "@/lib/supabase/server";

const announcementSchema = z.object({
  id: z.string().optional(),
  title: z.string().min(3),
  content: z.string().min(10),
  image_url: z.string().url().optional().or(z.literal(""))
});

const staffSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(2),
  role: z.string().min(2),
  image_url: z.string().url(),
  order: z.coerce.number().int().default(0)
});

const gallerySchema = z.object({
  id: z.string().optional(),
  image_url: z.string().url(),
  caption: z.string().min(2)
});

async function supabaseOrDemo() {
  if (!isSupabaseConfigured()) return null;
  return createSupabaseServerClient();
}

export async function saveAnnouncement(formData: FormData) {
  const parsed = announcementSchema.parse(Object.fromEntries(formData));
  const supabase = await supabaseOrDemo();

  if (supabase) {
    const payload = { title: parsed.title, content: parsed.content, image_url: parsed.image_url || null };
    if (parsed.id) {
      await supabase.from("announcements").update(payload).eq("id", parsed.id);
    } else {
      await supabase.from("announcements").insert(payload);
    }
  } else {
    const store = getDemoStore();
    const payload = { title: parsed.title, content: parsed.content, image_url: parsed.image_url || null };
    if (parsed.id) {
      store.announcements = store.announcements.map((item) => (item.id === parsed.id ? { ...item, ...payload } : item));
    } else {
      store.announcements.unshift({ id: createDemoId("announcement"), ...payload, created_at: new Date().toISOString() });
    }
  }
  revalidatePath("/");
  revalidatePath("/announcements");
}

export async function deleteAnnouncement(formData: FormData) {
  const id = String(formData.get("id") || "");
  const supabase = await supabaseOrDemo();
  if (supabase && id) await supabase.from("announcements").delete().eq("id", id);
  if (!supabase && id) getDemoStore().announcements = getDemoStore().announcements.filter((item) => item.id !== id);
  revalidatePath("/announcements");
}

export async function saveStaff(formData: FormData) {
  const parsed = staffSchema.parse(Object.fromEntries(formData));
  const supabase = await supabaseOrDemo();
  if (supabase) {
    const payload = { name: parsed.name, role: parsed.role, image_url: parsed.image_url, order: parsed.order };
    if (parsed.id) {
      await supabase.from("staff").update(payload).eq("id", parsed.id);
    } else {
      await supabase.from("staff").insert(payload);
    }
  } else {
    const store = getDemoStore();
    const payload = { name: parsed.name, role: parsed.role, image_url: parsed.image_url, order: parsed.order };
    if (parsed.id) {
      store.staff = store.staff.map((item) => (item.id === parsed.id ? { ...item, ...payload } : item));
    } else {
      store.staff.push({ id: createDemoId("staff"), ...payload });
    }
  }
  revalidatePath("/about");
  revalidatePath("/admin/staff");
}

export async function deleteStaff(formData: FormData) {
  const id = String(formData.get("id") || "");
  const supabase = await supabaseOrDemo();
  if (supabase && id) await supabase.from("staff").delete().eq("id", id);
  if (!supabase && id) getDemoStore().staff = getDemoStore().staff.filter((item) => item.id !== id);
  revalidatePath("/about");
  revalidatePath("/admin/staff");
}

export async function saveGalleryItem(formData: FormData) {
  const parsed = gallerySchema.parse(Object.fromEntries(formData));
  const supabase = await supabaseOrDemo();
  if (supabase) {
    const payload = { image_url: parsed.image_url, caption: parsed.caption };
    if (parsed.id) {
      await supabase.from("gallery").update(payload).eq("id", parsed.id);
    } else {
      await supabase.from("gallery").insert(payload);
    }
  } else {
    const store = getDemoStore();
    const payload = { image_url: parsed.image_url, caption: parsed.caption };
    if (parsed.id) {
      store.gallery = store.gallery.map((item) => (item.id === parsed.id ? { ...item, ...payload } : item));
    } else {
      store.gallery.unshift({ id: createDemoId("gallery"), ...payload, created_at: new Date().toISOString() });
    }
  }
  revalidatePath("/gallery");
  revalidatePath("/admin/gallery");
}

export async function deleteGalleryItem(formData: FormData) {
  const id = String(formData.get("id") || "");
  const supabase = await supabaseOrDemo();
  if (supabase && id) await supabase.from("gallery").delete().eq("id", id);
  if (!supabase && id) getDemoStore().gallery = getDemoStore().gallery.filter((item) => item.id !== id);
  revalidatePath("/gallery");
  revalidatePath("/admin/gallery");
}

export async function markMessageRead(formData: FormData) {
  const id = String(formData.get("id") || "");
  const supabase = await supabaseOrDemo();
  if (supabase && id) await supabase.from("contact_messages").update({ is_read: true }).eq("id", id);
  if (!supabase && id) {
    getDemoStore().messages = getDemoStore().messages.map((item) => (item.id === id ? { ...item, is_read: true } : item));
  }
  revalidatePath("/admin");
  revalidatePath("/admin/messages");
}
