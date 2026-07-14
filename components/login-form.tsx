"use client";

import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { LockKeyhole } from "lucide-react";
import { z } from "zod";
import { loginAction } from "@/lib/actions/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(6)
});

type LoginValues = z.infer<typeof schema>;

export function LoginForm() {
  const [error, setError] = useState("");
  const [isPending, startTransition] = useTransition();
  const form = useForm<LoginValues>({
    resolver: zodResolver(schema),
    defaultValues: { email: "demo@evergreen.edu", password: "password123" }
  });

  function onSubmit(values: LoginValues) {
    setError("");
    const formData = new FormData();
    formData.set("email", values.email);
    formData.set("password", values.password);
    startTransition(async () => {
      const result = await loginAction(formData);
      if (result?.error) setError(result.error);
    });
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-5">
      <div className="grid gap-2">
        <Label htmlFor="email">Email address</Label>
        <Input id="email" type="email" {...form.register("email")} />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="password">Password</Label>
        <Input id="password" type="password" {...form.register("password")} />
      </div>
      <Button type="submit" disabled={isPending}>
        <LockKeyhole className="h-4 w-4" />
        {isPending ? "Signing in..." : "Sign In"}
      </Button>
      {error ? <p className="text-sm text-destructive">{error}</p> : null}
      <p className="text-xs leading-5 text-slate-500">
        Demo mode uses demo@evergreen.edu with password123. Supabase Auth is used automatically when credentials are configured.
      </p>
    </form>
  );
}
