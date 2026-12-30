import type { Metadata } from "next";
import { loadWorks } from "@/lib/content";
import { WorksList } from "../home-e";
import { PageHeading } from "../page-heading";

// Always load the latest content from the database instead of a copy frozen at deploy time.
export const dynamic = "force-dynamic";

// Tab title, and the title and description shown when someone shares a link to this page.
// (The preview picture is the same as the homepage's.)
export const metadata: Metadata = {
  title: "Written Works — Lian Benz",
  description: "Essays, research and policy papers by Lian Benz.",
  openGraph: {
    title: "Written Works — Lian Benz",
    description: "Essays, research and policy papers by Lian Benz.",
    url: "/works",
    siteName: "Lian Benz",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Written Works — Lian Benz",
    description: "Essays, research and policy papers by Lian Benz.",
  },
};

export default async function WorksPage() {
  const works = await loadWorks();
  return (
    <>
      <PageHeading title="Written Works" subtitle="Essays, research & policy papers" />
      <WorksList works={works} />
    </>
  );
}
