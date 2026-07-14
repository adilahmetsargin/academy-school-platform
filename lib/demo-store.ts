import { mockAnnouncements, mockGallery, mockMessages, mockStaff } from "@/lib/mock-data";
import type { Announcement, ContactMessage, GalleryItem, StaffMember } from "@/lib/types";

type DemoStore = {
  announcements: Announcement[];
  staff: StaffMember[];
  gallery: GalleryItem[];
  messages: ContactMessage[];
};

const globalForDemo = globalThis as typeof globalThis & { evergreenDemoStore?: DemoStore };

export function getDemoStore() {
  if (!globalForDemo.evergreenDemoStore) {
    globalForDemo.evergreenDemoStore = {
      announcements: [...mockAnnouncements],
      staff: [...mockStaff],
      gallery: [...mockGallery],
      messages: [...mockMessages]
    };
  }
  return globalForDemo.evergreenDemoStore;
}

export function createDemoId(prefix: string) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}
