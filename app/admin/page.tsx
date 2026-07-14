import { Inbox, Megaphone, Users, type LucideIcon } from "lucide-react";
import { AdminHeader } from "@/components/admin/admin-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getAnnouncements, getMessages, getStaff } from "@/lib/data";
import { formatDate } from "@/lib/utils";

export default async function AdminDashboardPage() {
  const [announcements, messages, staff] = await Promise.all([getAnnouncements(), getMessages(), getStaff()]);
  const unread = messages.filter((message) => !message.is_read);
  const metrics: [LucideIcon, number, string][] = [
    [Megaphone, announcements.length, "Total announcements"],
    [Inbox, messages.length, "Total messages"],
    [Users, staff.length, "Staff profiles"]
  ];

  return (
    <>
      <AdminHeader title="Dashboard Overview" description="Monitor school content, staff records, and family inquiries from one secure workspace." />
      <div className="grid gap-4 md:grid-cols-3">
        {metrics.map(([Icon, value, label]) => (
          <Card key={String(label)}>
            <CardContent className="flex items-center justify-between p-6">
              <div>
                <p className="text-sm text-slate-500">{String(label)}</p>
                <p className="mt-2 text-3xl font-bold text-navy">{String(value)}</p>
              </div>
              <Icon className="h-8 w-8 text-gold" />
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="mt-8">
        <CardHeader>
          <CardTitle>Latest Unread Contact Messages</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b text-slate-500">
                <tr>
                  <th className="py-3 pr-4">Name</th>
                  <th className="py-3 pr-4">Email</th>
                  <th className="py-3 pr-4">Message</th>
                  <th className="py-3">Received</th>
                </tr>
              </thead>
              <tbody>
                {unread.map((message) => (
                  <tr key={message.id} className="border-b last:border-0">
                    <td className="py-3 pr-4 font-medium text-navy">{message.name}</td>
                    <td className="py-3 pr-4">{message.email}</td>
                    <td className="max-w-md py-3 pr-4 text-slate-600">{message.message}</td>
                    <td className="py-3">{formatDate(message.created_at)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </>
  );
}
