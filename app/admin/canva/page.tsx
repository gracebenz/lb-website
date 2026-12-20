import { redirect } from "next/navigation";

// Old address: the Visual Projects admin page now lives at /admin/projects.
export default function OldCanvaAdminPage() {
  redirect("/admin/projects");
}
