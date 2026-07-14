import type { Announcement, ContactMessage, GalleryItem, StaffMember } from "@/lib/types";

export const mockAnnouncements: Announcement[] = [
  {
    id: "campus-innovation-lab",
    title: "New Innovation Lab Opens for Middle and Upper School Students",
    content:
      "Our new Innovation Lab gives students access to robotics kits, 3D design stations, podcast equipment, and collaborative project spaces. The lab will support science, technology, engineering, arts, and mathematics experiences across every grade level.",
    image_url: "https://images.unsplash.com/photo-1581092795360-fd1ca04f0952?q=80&w=1600&auto=format&fit=crop",
    created_at: "2026-06-24T09:00:00.000Z"
  },
  {
    id: "reading-week",
    title: "Community Reading Week Celebrates Curiosity and Confidence",
    content:
      "Students, families, and guest authors joined us for a full week of classroom read-alouds, book fairs, writing workshops, and cross-grade reading partnerships designed to build joyful lifelong readers.",
    image_url: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?q=80&w=1600&auto=format&fit=crop",
    created_at: "2026-06-15T09:00:00.000Z"
  },
  {
    id: "arts-showcase",
    title: "Spring Arts Showcase Highlights Student Voice",
    content:
      "The annual Spring Arts Showcase featured choir, visual arts, digital media, theater scenes, and student-led gallery talks. Every performance reflected the confidence and creativity we nurture each day.",
    image_url: "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1600&auto=format&fit=crop",
    created_at: "2026-05-29T09:00:00.000Z"
  },
  {
    id: "service-day",
    title: "Students Complete 1,200 Hours of Community Service",
    content:
      "This semester our students partnered with local organizations on food drives, park cleanups, senior technology coaching, and literacy tutoring. Service learning remains a core part of our graduate profile.",
    image_url: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?q=80&w=1600&auto=format&fit=crop",
    created_at: "2026-05-08T09:00:00.000Z"
  }
];

export const mockStaff: StaffMember[] = [
  {
    id: "elizabeth-hart",
    name: "Dr. Elizabeth Hart",
    role: "Headmaster",
    image_url: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=900&auto=format&fit=crop",
    order: 1
  },
  {
    id: "marcus-reed",
    name: "Marcus Reed",
    role: "Assistant Principal",
    image_url: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=900&auto=format&fit=crop",
    order: 2
  },
  {
    id: "sophia-bennett",
    name: "Sophia Bennett",
    role: "Math Teacher",
    image_url: "https://images.unsplash.com/photo-1580894732444-8ecded7900cd?q=80&w=900&auto=format&fit=crop",
    order: 3
  },
  {
    id: "daniel-kim",
    name: "Daniel Kim",
    role: "Science Teacher",
    image_url: "https://images.unsplash.com/photo-1544717305-2782549b5136?q=80&w=900&auto=format&fit=crop",
    order: 4
  },
  {
    id: "amelia-parker",
    name: "Amelia Parker",
    role: "English Literature Teacher",
    image_url: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=900&auto=format&fit=crop",
    order: 5
  },
  {
    id: "jonathan-miles",
    name: "Jonathan Miles",
    role: "Athletics Director",
    image_url: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=900&auto=format&fit=crop",
    order: 6
  }
];

export const mockGallery: GalleryItem[] = [
  {
    id: "classroom-collaboration",
    image_url: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=1400&auto=format&fit=crop",
    caption: "Collaborative classroom learning",
    created_at: "2026-06-01T09:00:00.000Z"
  },
  {
    id: "library-study",
    image_url: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?q=80&w=1400&auto=format&fit=crop",
    caption: "Quiet study in the library",
    created_at: "2026-06-02T09:00:00.000Z"
  },
  {
    id: "science-lab",
    image_url: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=1400&auto=format&fit=crop",
    caption: "Hands-on science exploration",
    created_at: "2026-06-03T09:00:00.000Z"
  },
  {
    id: "campus-green",
    image_url: "https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=1400&auto=format&fit=crop",
    caption: "A welcoming campus environment",
    created_at: "2026-06-04T09:00:00.000Z"
  },
  {
    id: "student-arts",
    image_url: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?q=80&w=1400&auto=format&fit=crop",
    caption: "Creative arts studio",
    created_at: "2026-06-05T09:00:00.000Z"
  },
  {
    id: "athletics",
    image_url: "https://images.unsplash.com/photo-1526676037777-05a232554f77?q=80&w=1400&auto=format&fit=crop",
    caption: "Athletics and wellness programs",
    created_at: "2026-06-06T09:00:00.000Z"
  }
];

export const mockMessages: ContactMessage[] = [
  {
    id: "message-1",
    name: "Olivia Carter",
    email: "olivia.carter@example.com",
    message: "I would like to schedule a tour for my fifth-grade student next week.",
    is_read: false,
    created_at: "2026-06-26T10:15:00.000Z"
  },
  {
    id: "message-2",
    name: "James Wilson",
    email: "james.wilson@example.com",
    message: "Please send information about your middle school admissions process.",
    is_read: false,
    created_at: "2026-06-25T14:45:00.000Z"
  }
];
