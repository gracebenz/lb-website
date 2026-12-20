import type { Metadata } from "next";
import { loadCanvaProjects } from "@/lib/content";
import { CanvaGrid } from "../home-e";
import { PageHeading } from "../page-heading";

// Always load the latest content from the database instead of a copy frozen at deploy time.
export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Visual Projects — Lian Benz" };

export default async function ProjectsPage() {
  const canvaProjects = await loadCanvaProjects();
  return (
    <>
      <PageHeading title="Visual Projects" subtitle="Presentations, explainers & design" />
      <CanvaGrid canvaProjects={canvaProjects} />
    </>
  );
}
