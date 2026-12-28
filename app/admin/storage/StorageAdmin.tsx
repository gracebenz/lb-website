"use client";

import { useState } from "react";
import DatabaseWarning from "@/app/admin/DatabaseWarning";
import { BtnLabel, CheckIcon } from "@/app/icons";
import type { StoredFile } from "@/lib/storage";

type Props = { initialFiles: StoredFile[]; dbError?: string | null };

function niceSize(bytes: number | null) {
  if (bytes == null) return "";
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function niceDate(iso: string | null) {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
}

// Uploaded files get a timestamp in front of their name, e.g. "1798363227782-Research_Paper.pdf".
function niceName(path: string) {
  const name = path.split("/").pop() ?? path;
  return name.replace(/^\d{10,}-/, "").replace(/_/g, " ");
}

export default function StorageAdmin({ initialFiles, dbError = null }: Props) {
  const [files, setFiles] = useState(initialFiles);
  const [busy, setBusy] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function handleDelete(file: StoredFile) {
    const ok = confirm(
      `Permanently delete "${niceName(file.path)}"?\n\nThis can't be undone. The site doesn't use this file, so nothing on the site will change.`
    );
    if (!ok) return;
    setBusy(file.path);
    setError("");
    setMessage("");
    try {
      const res = await fetch("/api/admin/storage", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ path: file.path }),
      });
      const data = await res.json().catch(() => ({ ok: false }));
      if (!res.ok || !data.ok) throw new Error(data.error || "Couldn't delete the file");
      setFiles((f) => f.filter((x) => x.path !== file.path));
      setMessage(`Deleted "${niceName(file.path)}".`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Couldn't delete the file");
    } finally {
      setBusy(null);
    }
  }

  const body = { fontFamily: "var(--font-body)" };
  const mid = { color: "var(--ink-mid)", ...body };

  return (
    <div className="max-w-3xl mx-auto flex flex-col gap-8">
      {dbError && <DatabaseWarning error={dbError} />}
      <div className="flex flex-col gap-3">
        <h1 className="text-[1.31rem] font-bold uppercase tracking-widest" style={{ fontFamily: "var(--font-display)" }}>
          Storage
        </h1>
        <p className="text-sm leading-relaxed" style={mid}>
          These are files saved in the site&apos;s storage that no written work, visual project or the resume uses any
          more, for example an older copy of a paper you replaced. Deleting them frees up space and doesn&apos;t change
          anything on the site. Files in use never appear here, and anything uploaded in the last hour is left out.
        </p>
      </div>

      {message && (
        <p className="text-sm inline-flex items-center gap-2" style={mid}>
          <CheckIcon />
          {message}
        </p>
      )}
      {error && (
        <p className="text-sm" style={{ color: "#e53e3e", ...body }}>
          {error}
        </p>
      )}

      {!dbError && files.length === 0 && (
        <p className="text-sm border p-6" style={{ borderColor: "var(--rule)", ...mid }}>
          Nothing to clean up. Every stored file is in use.
        </p>
      )}

      {files.length > 0 && (
        <div className="flex flex-col gap-2">
          {files.map((file) => (
            <div
              key={file.path}
              className="border p-4 flex items-start justify-between gap-4"
              style={{ borderColor: "var(--rule)", ...body }}
            >
              <div className="min-w-0">
                <p className="font-semibold text-sm break-words">{niceName(file.path)}</p>
                <p className="text-xs mt-1" style={{ color: "var(--ink-mid)" }}>
                  {[niceSize(file.size), niceDate(file.updatedAt) && `uploaded ${niceDate(file.updatedAt)}`]
                    .filter(Boolean)
                    .join(" · ")}
                </p>
              </div>
              <div className="flex gap-4 shrink-0 items-center">
                <a
                  href={file.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs uppercase tracking-widest hover:opacity-70"
                >
                  View
                </a>
                <button
                  onClick={() => handleDelete(file)}
                  disabled={busy !== null}
                  className="inline-flex items-center justify-center text-xs uppercase tracking-widest hover:opacity-70 disabled:opacity-40"
                  style={{ color: "#e53e3e" }}
                >
                  <BtnLabel tracking="0.1em">{busy === file.path ? "Deleting..." : "Delete"}</BtnLabel>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
