import type { NextConfig } from "next";

// PDFs kept in the site's own public folder, and the name each one gets when downloaded,
// instead of "ghost-daughters.pdf". (Papers uploaded through the admin page are named
// "Title - Lian Benz.pdf" automatically; see lib/pdf-names.ts.)
const DOWNLOAD_NAMES: Record<string, string> = {
  "/ghost-daughters.pdf": "Ghost Daughters and Bar Girls - Lian Benz.pdf",
  "/ubi-america.pdf": "Universal Basic Income - Lian Benz.pdf",
  "/moving-to-opportunity.pdf": "Pathways to Opportunity - Lian Benz.pdf",
  "/sat-demographics.pdf": "The Demographics Behind SAT Performance - Lian Benz.pdf",
  "/imposed-borders.pdf": "Imposed Borders and Their Consequences - Lian Benz.pdf",
  "/resume.pdf": "Lian Benz Resume.pdf", // the backup copy of the resume
};

const nextConfig: NextConfig = {
  async headers() {
    // "inline" keeps the PDF opening in the browser; the filename is used if someone saves it.
    return Object.entries(DOWNLOAD_NAMES).map(([source, name]) => ({
      source,
      headers: [{ key: "Content-Disposition", value: `inline; filename="${name}"` }],
    }));
  },
};

export default nextConfig;
