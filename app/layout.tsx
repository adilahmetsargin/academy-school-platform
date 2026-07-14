import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: {
    default: "Evergreen Academy | School Promotional & Management Website",
    template: "%s | Evergreen Academy"
  },
  description:
    "A modern English school website with announcements, staff profiles, gallery, contact forms, and a protected management dashboard.",
  openGraph: {
    title: "Evergreen Academy",
    description: "Confident learners, compassionate leaders, and a connected school community.",
    images: ["/opengraph-image"]
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
