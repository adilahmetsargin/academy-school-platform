"use client";

import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Send } from "lucide-react";
import { z } from "zod";
import { submitContactMessage, contactSchema } from "@/lib/actions/contact";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type ContactValues = z.infer<typeof contactSchema>;

export function ContactForm() {
  const [message, setMessage] = useState("");
  const [isPending, startTransition] = useTransition();
  const form = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", message: "" }
  });

  function onSubmit(values: ContactValues) {
    startTransition(async () => {
      const result = await submitContactMessage(values);
      setMessage(result.ok ? "Thank you. Your message has been sent to our admissions team." : result.error || "Something went wrong.");
      if (result.ok) form.reset();
    });
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-5">
      <div className="grid gap-2">
        <Label htmlFor="name">Full name</Label>
        <Input id="name" {...form.register("name")} placeholder="Avery Johnson" />
        {form.formState.errors.name ? <p className="text-sm text-destructive">{form.formState.errors.name.message}</p> : null}
      </div>
      <div className="grid gap-2">
        <Label htmlFor="email">Email address</Label>
        <Input id="email" type="email" {...form.register("email")} placeholder="avery@example.com" />
        {form.formState.errors.email ? <p className="text-sm text-destructive">{form.formState.errors.email.message}</p> : null}
      </div>
      <div className="grid gap-2">
        <Label htmlFor="message">Message</Label>
        <Textarea id="message" {...form.register("message")} placeholder="Tell us what you would like to know..." />
        {form.formState.errors.message ? <p className="text-sm text-destructive">{form.formState.errors.message.message}</p> : null}
      </div>
      <Button type="submit" disabled={isPending}>
        <Send className="h-4 w-4" />
        {isPending ? "Sending..." : "Send Message"}
      </Button>
      {message ? <p className="text-sm font-medium text-navy">{message}</p> : null}
    </form>
  );
}
