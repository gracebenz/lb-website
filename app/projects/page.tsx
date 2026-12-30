import type { Metadata } from "next";
import { loadCanvaProjects } from "@/lib/content";
import { CanvaGrid } from "../home-e";
import { PageHeading } from "../page-heading";

// Always load the latest content from the database instead of a copy frozen at deploy time.
export const dynamic = "force-dynamic";

// Tab title, and the title and description shown when someone shares a link to this page.
// (The preview picture is the same as the homepage's.)
export const metadata: Metadata = {
  title: "Visual Projects — Lian Benz",
  description: "Presentations and visual work by Lian Benz.",
  openGraph: {
    title: "Visual Projects — Lian Benz",
    description: "Presentations and visual work by Lian Benz.",
    url: "/projects",
    siteName: "Lian Benz",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Visual Projects — Lian Benz",
    description: "Presentations and visual work by Lian Benz.",
  },
};

export default async function ProjectsPage() {
  const canvaProjects = await loadCanvaProjects();
  return (
    <>
      <PageHeading title="Visual Projects" subtitle="Presentations & visual work" />
      <CanvaGrid canvaProjects={canvaProjects} />
    </>
  );
}
