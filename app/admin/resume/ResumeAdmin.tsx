"use client";

import { useRef, useState } from "react";
import type { ResumeInfo } from "@/lib/resume";
import { UpArrowIcon, RightArrowIcon, CheckIcon } from "@/app/icons";

function formatDate(iso: string | null) {
  if (!iso) return null;
  return new Date(iso).toLocaleString(undefined, { dateStyle: "long", timeStyle: "short" });
}

export default function ResumeAdmin({ initial }: { initial: ResumeInfo }) {
  const [info, setInfo] = useState(initial);
  const [status, setStatus] = useState<"idle" | "uploading" | "done" | "error">("idle");
  const [error, setError] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  async function handleFile(file: File) {
    setStatus("uploading");
    setError("");
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/admin/resume", { method: "POST", body: fd });
      const data = await res.json().catch(() => ({ ok: false, error: "Unexpected response from server" }));
      if (!res.ok || !data.ok) throw new Error(data.error || "Upload failed");
      setInfo({ url: data.url, updatedAt: data.updatedAt, uploaded: data.uploaded });
      setStatus("done");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Upload failed");
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  }

  const btnPrimary =
    "inline-flex items-center justify-center gap-2 pl-[calc(1.25rem+0.1em)] pr-5 py-2.5 text-xs font-semibold uppercase tracking-widest transition-opacity hover:opacity-70 disabled:opacity-40";
  const updated = formatDate(info.updatedAt);

  return (
    <div className="max-w-3xl mx-auto flex flex-col gap-8" style={{ fontFamily: "var(--font-body)" }}>
      <h1 className="text-[1.31rem] font-bold uppercase tracking-widest" style={{ fontFamily: "var(--font-display)" }}>
        Resume
      </h1>

      <div className="border p-6 flex flex-col gap-4" style={{ borderColor: "var(--rule)" }}>
        <p className="text-xs tracking-widest uppercase font-semibold" style={{ color: "var(--ink-mid)" }}>
          Current resume
        </p>
        <p className="text-sm">
          {info.uploaded && updated ? `Uploaded ${updated}` : "The original resume from the website's code"}
        </p>
        <a
          href={info.url}
          target="_blank"
          rel="noopener noreferrer"
          className="self-start inline-flex items-center gap-1.5 text-xs uppercase tracking-widest underline underline-offset-4 hover:opacity-70"
        >
          View current resume <RightArrowIcon />
        </a>
      </div>

      <div className="flex flex-col gap-3">
        <input
          ref={fileInputRef}
          type="file"
          accept="application/pdf"
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) handleFile(f);
          }}
        />
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          disabled={status === "uploading"}
          className={`self-start ${btnPrimary}`}
          style={{ background: "var(--d-gold)", color: "var(--coffee-bean)" }}
        >
          {status === "uploading" ? "Uploading..." : <><UpArrowIcon />Replace resume</>}
        </button>
        <p className="text-xs" style={{ color: "var(--ink-mid)" }}>
          Choose a PDF.
        </p>
        {status === "done" && (
          <p className="text-xs" style={{ color: "var(--d-gold)" }}><span className="inline-flex items-center gap-1.5"><CheckIcon />Resume replaced.</span></p>
        )}
        {status === "error" && (
          <p className="text-xs" style={{ color: "#e53e3e" }}>Couldn&apos;t upload: {error}</p>
        )}
      </div>
    </div>
  );
}
