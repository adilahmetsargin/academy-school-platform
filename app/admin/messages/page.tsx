import { CheckCircle2 } from "lucide-react";
import { AdminHeader } from "@/components/admin/admin-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { markMessageRead } from "@/lib/actions/admin";
import { getMessages } from "@/lib/data";
import { formatDate } from "@/lib/utils";

export default async function AdminMessagesPage() {
  const messages = await getMessages();

  return (
    <>
      <AdminHeader title="Message Center" description="Review incoming contact messages and mark family inquiries as read." />
      <div className="grid gap-4">
        {messages.map((message) => (
          <Card key={message.id} className={message.is_read ? "opacity-75" : ""}>
            <CardContent className="p-5">
              <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <h2 className="font-bold text-navy">{message.name}</h2>
                    <span className="text-sm text-slate-500">{message.email}</span>
                    <span className="rounded-md bg-slate-100 px-2 py-1 text-xs font-semibold text-slate-600">
                      {message.is_read ? "Read" : "Unread"}
                    </span>
                  </div>
                  <p className="mt-2 text-xs font-semibold text-gold">{formatDate(message.created_at)}</p>
                  <p className="mt-4 leading-7 text-slate-700">{message.message}</p>
                </div>
                {!message.is_read ? (
                  <form action={markMessageRead}>
                    <input type="hidden" name="id" value={message.id} />
                    <Button size="sm" variant="outline">
                      <CheckCircle2 className="h-4 w-4" />
                      Mark Read
                    </Button>
                  </form>
                ) : null}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </>
  );
}
