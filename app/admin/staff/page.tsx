import Image from "next/image";
import { AdminHeader } from "@/components/admin/admin-header";
import { DeleteButton, StaffDialog } from "@/components/admin/content-dialogs";
import { Card, CardContent } from "@/components/ui/card";
import { getStaff } from "@/lib/data";

export default async function AdminStaffPage() {
  const staff = await getStaff();

  return (
    <>
      <AdminHeader title="Staff Management" description="Add, update, or remove teacher and administration profiles displayed on the public About page." />
      <div className="mb-5 flex justify-end">
        <StaffDialog />
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {staff.map((person) => (
          <Card key={person.id}>
            <CardContent className="flex gap-4 p-4">
              <Image src={person.image_url} alt={person.name} width={160} height={170} className="h-24 w-24 rounded-md object-cover" />
              <div className="min-w-0 flex-1">
                <h2 className="truncate font-bold text-navy">{person.name}</h2>
                <p className="text-sm text-slate-600">{person.role}</p>
                <p className="mt-1 text-xs text-slate-500">Order {person.order}</p>
                <div className="mt-4 flex gap-2">
                  <StaffDialog item={person} />
                  <DeleteButton id={person.id} type="staff" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </>
  );
}
