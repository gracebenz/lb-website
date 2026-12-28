import AdminNavLink from "./AdminNavLink";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ background: "var(--background)", minHeight: "100vh" }}>
      <nav
        className="px-6 py-4 border-b flex items-center gap-6"
        style={{ borderColor: "var(--rule)", fontFamily: "var(--font-body)" }}
      >
        <span className="text-xs tracking-widest uppercase font-medium" style={{ color: "var(--ink-mid)" }}>
          Admin
        </span>
        <AdminNavLink href="/admin/works" label="Written Works" />
        <AdminNavLink href="/admin/projects" label="Visual Projects" also={["/admin/canva"]} />
        <AdminNavLink href="/admin/resume" label="Resume" />
        <AdminNavLink href="/admin/storage" label="Storage" />
        <form action="/api/admin/logout" method="POST" className="ml-auto">
          <button
            type="submit"
            className="text-xs tracking-widest uppercase hover:opacity-70"
            style={{ color: "var(--ink-mid)" }}
          >
            Log out
          </button>
        </form>
      </nav>
      <div className="px-6 py-10">{children}</div>
    </div>
  );
}
