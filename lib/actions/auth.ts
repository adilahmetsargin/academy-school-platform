"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";
import { createSupabaseServerClient, isSupabaseConfigured } from "@/lib/supabase/server";

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6)
});

export async function loginAction(formData: FormData) {
  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password")
  });

  if (!parsed.success) return { error: "Please enter a valid email address and password." };

  if (!isSupabaseConfigured()) {
    if (parsed.data.email === "demo@evergreen.edu" && parsed.data.password === "password123") {
      const cookieStore = await cookies();
      cookieStore.set("demo-admin", "true", { httpOnly: true, sameSite: "lax", path: "/" });
      redirect("/admin");
    }
    return { error: "Use demo@evergreen.edu and password123 for the local demo." };
  }

  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.auth.signInWithPassword(parsed.data);
  if (error) return { error: error.message };
  redirect("/admin");
}

export async function logoutAction() {
  if (isSupabaseConfigured()) {
    const supabase = await createSupabaseServerClient();
    await supabase.auth.signOut();
  }
  const cookieStore = await cookies();
  cookieStore.delete("demo-admin");
  redirect("/login");
}
