export function AdminHeader({ title, description }: { title: string; description: string }) {
  return (
    <div className="mb-8">
      <p className="text-sm font-bold uppercase tracking-[0.18em] text-gold">Management Dashboard</p>
      <h1 className="mt-2 text-3xl font-bold text-navy">{title}</h1>
      <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">{description}</p>
    </div>
  );
}
