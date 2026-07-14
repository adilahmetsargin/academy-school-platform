"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createDemoId, getDemoStore } from "@/lib/demo-store";
import { createSupabaseServerClient, isSupabaseConfigured } from "@/lib/supabase/server";

export const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Enter a valid email address."),
  message: z.string().min(10, "Message must be at least 10 characters.")
});

export async function submitContactMessage(input: z.infer<typeof contactSchema>) {
  const parsed = contactSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "Please check the contact form and try again." };

  if (isSupabaseConfigured()) {
    const supabase = await createSupabaseServerClient();
    const { error } = await supabase.from("contact_messages").insert(parsed.data);
    if (error) return { ok: false, error: error.message };
  } else {
    getDemoStore().messages.unshift({
      id: createDemoId("message"),
      ...parsed.data,
      is_read: false,
      created_at: new Date().toISOString()
    });
  }

  revalidatePath("/admin");
  revalidatePath("/admin/messages");
  return { ok: true, error: null };
}
