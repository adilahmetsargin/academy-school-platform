"use client";

import { ImagePlus, Pencil, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  deleteAnnouncement,
  deleteGalleryItem,
  deleteStaff,
  saveAnnouncement,
  saveGalleryItem,
  saveStaff
} from "@/lib/actions/admin";
import type { Announcement, GalleryItem, StaffMember } from "@/lib/types";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-2">
      <Label>{label}</Label>
      {children}
    </div>
  );
}

export function AnnouncementDialog({ item }: { item?: Announcement }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button size={item ? "sm" : "default"} variant={item ? "outline" : "default"}>
          {item ? <Pencil className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
          {item ? "Edit" : "Create Announcement"}
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{item ? "Edit Announcement" : "Create Announcement"}</DialogTitle>
          <DialogDescription>
            Keep the message concise, add a strong image URL, and publish updates families can scan quickly.
          </DialogDescription>
        </DialogHeader>
        <form action={saveAnnouncement} className="grid gap-5">
          <input type="hidden" name="id" defaultValue={item?.id} />
          <Field label="Title">
            <Input name="title" defaultValue={item?.title} placeholder="New academic program launches" required />
          </Field>
          <Field label="Content">
            <Textarea
              name="content"
              defaultValue={item?.content}
              placeholder="Write the full announcement..."
              className="min-h-40"
              required
            />
          </Field>
          <Field label="Image URL">
            <Input name="image_url" defaultValue={item?.image_url || ""} placeholder="https://images.unsplash.com/..." />
          </Field>
          <div className="flex justify-end gap-3">
            <DialogClose asChild>
              <Button type="button" variant="outline">Cancel</Button>
            </DialogClose>
            <Button type="submit">{item ? "Save Changes" : "Publish Announcement"}</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export function StaffDialog({ item }: { item?: StaffMember }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button size={item ? "sm" : "default"} variant={item ? "outline" : "default"}>
          {item ? <Pencil className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
          {item ? "Edit" : "Add Staff"}
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{item ? "Edit Staff Member" : "Add Staff Member"}</DialogTitle>
          <DialogDescription>Manage leadership, teacher, and support staff profiles shown on the public site.</DialogDescription>
        </DialogHeader>
        <form action={saveStaff} className="grid gap-5">
          <input type="hidden" name="id" defaultValue={item?.id} />
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Name">
              <Input name="name" defaultValue={item?.name} placeholder="Jordan Ellis" required />
            </Field>
            <Field label="Role">
              <Input name="role" defaultValue={item?.role} placeholder="History Teacher" required />
            </Field>
          </div>
          <Field label="Image URL">
            <Input name="image_url" defaultValue={item?.image_url} placeholder="https://images.unsplash.com/..." required />
          </Field>
          <Field label="Display order">
            <Input name="order" type="number" defaultValue={item?.order ?? 0} required />
          </Field>
          <div className="flex justify-end gap-3">
            <DialogClose asChild>
              <Button type="button" variant="outline">Cancel</Button>
            </DialogClose>
            <Button type="submit">{item ? "Save Changes" : "Add Staff Member"}</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export function GalleryDialog({ item }: { item?: GalleryItem }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button size={item ? "sm" : "default"} variant={item ? "outline" : "default"}>
          {item ? <Pencil className="h-4 w-4" /> : <ImagePlus className="h-4 w-4" />}
          {item ? "Edit" : "Add Image"}
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{item ? "Edit Gallery Image" : "Add Gallery Image"}</DialogTitle>
          <DialogDescription>Add a campus-life image and a clear caption for the public gallery.</DialogDescription>
        </DialogHeader>
        <form action={saveGalleryItem} className="grid gap-5">
          <input type="hidden" name="id" defaultValue={item?.id} />
          <Field label="Image URL">
            <Input name="image_url" defaultValue={item?.image_url} placeholder="https://images.unsplash.com/..." required />
          </Field>
          <Field label="Caption">
            <Input name="caption" defaultValue={item?.caption} placeholder="Students collaborating in science lab" required />
          </Field>
          <div className="flex justify-end gap-3">
            <DialogClose asChild>
              <Button type="button" variant="outline">Cancel</Button>
            </DialogClose>
            <Button type="submit">{item ? "Save Changes" : "Add Image"}</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export function DeleteButton({ id, type }: { id: string; type: "announcement" | "staff" | "gallery" }) {
  const action = type === "announcement" ? deleteAnnouncement : type === "staff" ? deleteStaff : deleteGalleryItem;

  return (
    <form action={action}>
      <input type="hidden" name="id" value={id} />
      <Button variant="destructive" size="sm">
        <Trash2 className="h-4 w-4" />
        Delete
      </Button>
    </form>
  );
}
