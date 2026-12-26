// Shown at the top of an admin section when the database didn't answer.
// Without it, the page would show an empty list, which looks like everything was deleted.
export default function DatabaseWarning({ error }: { error: string }) {
  return (
    <div
      role="alert"
      className="border-l-4 px-5 py-4 flex flex-col gap-2"
      style={{ borderColor: "var(--d-orange)", background: "var(--d-card)", fontFamily: "var(--font-body)" }}
    >
      <p className="text-sm font-semibold" style={{ color: "var(--ink)" }}>
        Can&apos;t reach the database right now.
      </p>
      <p className="text-sm leading-relaxed" style={{ color: "var(--ink-mid)" }}>
        Your work isn&apos;t deleted. It just can&apos;t be loaded at the moment. Adding, editing and reordering are
        turned off until the database answers again. Visitors still see your backup list on the public site.
        Try reloading this page in a few minutes. If it keeps happening, the Supabase project may be paused.
      </p>
      <p className="text-xs" style={{ color: "var(--ink-mid)" }}>
        Details: {error}
      </p>
    </div>
  );
}
