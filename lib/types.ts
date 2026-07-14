export type Announcement = {
  id: string;
  title: string;
  content: string;
  image_url: string | null;
  created_at: string;
};

export type StaffMember = {
  id: string;
  name: string;
  role: string;
  image_url: string;
  order: number;
};

export type GalleryItem = {
  id: string;
  image_url: string;
  caption: string;
  created_at: string;
};

export type ContactMessage = {
  id: string;
  name: string;
  email: string;
  message: string;
  is_read: boolean;
  created_at: string;
};
