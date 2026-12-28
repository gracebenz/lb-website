"use client";

import DatabaseWarning from "@/app/admin/DatabaseWarning";
import { useState, useRef, useEffect } from "react";
import type { CanvaProject } from "@/lib/canva";
import { PlusIcon, UpArrowIcon, CheckIcon } from "@/app/icons";

type Props = { initialProjects: CanvaProject[]; dbError?: string | null };

const emptyForm = { title: "", href: "", subtitle: "", author: "", venue: "", date: "", description: "" };

export default function CanvaAdmin({ initialProjects, dbError = null }: Props) {
  const [projects, setProjects] = useState(initialProjects);
  const [form, setForm] = useState(emptyForm);
  const [adding, setAdding] = useState(false);
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [editPdfFile, setEditPdfFile] = useState<File | null>(null);
  const [formError, setFormError] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const editFileInputRef = useRef<HTMLInputElement>(null);
  const [editId, setEditId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [orderDirty, setOrderDirty] = useState(false);
  const [orderStatus, setOrderStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [orderError, setOrderError] = useState("");
  const dragItem = useRef<number | null>(null);
  const dragOver = useRef<number | null>(null);

  async function uploadPdf(file: File, title: string, author: string): Promise<string> {
    const fd = new FormData();
    fd.append("file", file);
    fd.append("title", title);
    fd.append("author", author);
    const res = await fetch("/api/admin/pdfs/upload", { method: "POST", body: fd });
    const data = await res.json();
    if (!data.ok) throw new Error(data.error || "PDF upload failed");
    return data.url;
  }

  function handleFileSelect(file: File) {
    setPdfFile(file);
    if (!form.title) {
      const name = file.name.replace(/\.pdf$/i, "").replace(/[-_]/g, " ");
      setForm((f) => ({ ...f, title: name }));
    }
  }

  function cancelAdd() {
    setAdding(false);
    setForm(emptyForm);
    setPdfFile(null);
    setFormError("");
  }

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    setFormError("");
    if (!pdfFile && !form.href.trim()) {
      setFormError("Upload a PDF or paste a URL.");
      return;
    }
    setSaving(true);
    try {
      let href = form.href.trim();
      if (pdfFile) href = await uploadPdf(pdfFile, form.title, form.author);
      const res = await fetch("/api/admin/canva", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, href }),
      });
      const data = await res.json().catch(() => ({ ok: false }));
      if (!res.ok || !data.ok) throw new Error(data.error || "Couldn't save");
      const list = await fetch("/api/admin/canva/list", { cache: "no-store" });
      const freshData = await list.json();
      const fresh: CanvaProject[] = Array.isArray(freshData) ? freshData : [];
      // Keep any unsaved order on screen and add the new project at the end.
      setProjects((prev) => [...prev, ...fresh.filter((f) => !prev.some((p) => p.id === f.id))]);
      cancelAdd();
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Couldn't save");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this visual project?")) return;
    await fetch(`/api/admin/canva/${id}`, { method: "DELETE" });
    setProjects((p) => p.filter((x) => x.id !== id));
  }

  async function handleEdit(id: string) {
    setSaving(true);
    try {
      let href = editForm.href;
      if (editPdfFile) href = await uploadPdf(editPdfFile, editForm.title, editForm.author);
      const res = await fetch(`/api/admin/canva/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...editForm, href }),
      });
      const data = await res.json().catch(() => ({ ok: false }));
      if (!res.ok || !data.ok) throw new Error(data.error || "Couldn't save");
      setProjects((p) => p.map((x) => (x.id === id ? { ...x, ...editForm, href } : x)));
      setEditId(null);
      setEditPdfFile(null);
    } catch (err) {
      alert(err instanceof Error ? err.message : "Couldn't save");
    } finally {
      setSaving(false);
    }
  }

  // Dragging only changes the order on this screen. Nothing is saved until "Save changes" is clicked.
  function handleDrop() {
    if (dragItem.current === null || dragOver.current === null) return;
    if (dragItem.current === dragOver.current) {
      dragItem.current = null;
      dragOver.current = null;
      return;
    }
    const reordered = [...projects];
    const [moved] = reordered.splice(dragItem.current, 1);
    reordered.splice(dragOver.current, 0, moved);
    setProjects(reordered);
    dragItem.current = null;
    dragOver.current = null;
    setOrderDirty(true);
    setOrderStatus("idle");
  }

  async function saveOrder() {
    setOrderStatus("saving");
    setOrderError("");
    try {
      const res = await fetch("/api/admin/canva/reorder", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ids: projects.map((x) => x.id) }),
      });
      const data = await res.json().catch(() => ({ ok: false, error: "Unexpected response from server" }));
      if (!res.ok || !data.ok) throw new Error(data.error || "Save failed");
      setOrderDirty(false);
      setOrderStatus("saved");
    } catch (err) {
      setOrderStatus("error");
      setOrderError(err instanceof Error ? err.message : "Save failed");
    }
  }

  async function discardOrder() {
    const res = await fetch("/api/admin/canva/list", { cache: "no-store" });
    const list = await res.json();
    if (Array.isArray(list)) setProjects(list);
    setOrderDirty(false);
    setOrderStatus("idle");
  }

  // Warn before leaving the page with an unsaved order.
  useEffect(() => {
    if (!orderDirty) return;
    const warn = (e: BeforeUnloadEvent) => { e.preventDefault(); e.returnValue = ""; };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [orderDirty]);

  const fieldClass = "border px-3 py-2 text-sm outline-none w-full";
  const fieldStyle = { borderColor: "var(--rule)", background: "transparent", color: "var(--ink)", fontFamily: "var(--font-body)" };

  return (
    <div className="max-w-3xl mx-auto flex flex-col gap-8">
      {dbError && <DatabaseWarning error={dbError} />}
      {/* While the database can't be reached, every button and field below is switched off */}
      <fieldset disabled={!!dbError} style={{ display: "contents", border: 0, padding: 0, margin: 0, minWidth: 0 }}>
      <div className="flex items-center justify-between">
        <h1 className="text-[1.31rem] font-bold uppercase tracking-widest" style={{ fontFamily: "var(--font-display)" }}>
          Visual Projects
        </h1>
        {!adding && (
          <button onClick={() => setAdding(true)} className="inline-flex items-center justify-center gap-2 pl-[calc(1.25rem+0.1em)] pr-5 py-2.5 text-xs font-semibold uppercase tracking-widest transition-opacity hover:opacity-70 disabled:opacity-40" style={{ background: "var(--d-gold)", color: "var(--coffee-bean)", fontFamily: "var(--font-body)" }}>
            <PlusIcon />
            Add Visual Project
          </button>
        )}
      </div>

      {/* Add form — only shown after clicking "+ Add Visual Project" */}
      {adding && (
        <form onSubmit={handleAdd} className="flex flex-col gap-4 border p-6" style={{ borderColor: "var(--rule)" }}>
          <p className="text-xs tracking-widest uppercase font-semibold" style={{ color: "var(--ink-mid)", fontFamily: "var(--font-body)" }}>
            New Visual Project
          </p>

          {/* PDF upload */}
          <div>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/pdf"
              className="hidden"
              onChange={(e) => { const f = e.target.files?.[0]; if (f) handleFileSelect(f); }}
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center justify-center gap-2 pl-[calc(1.25rem+0.1em)] pr-5 py-2.5 text-xs font-semibold uppercase tracking-widest border transition-opacity hover:opacity-70"
              style={{ borderColor: "var(--rule)", fontFamily: "var(--font-body)" }}
            >
              <UpArrowIcon />
              {pdfFile ? pdfFile.name : "Upload PDF"}
            </button>
            {pdfFile && (
              <p className="text-xs mt-1" style={{ color: "var(--ink-mid)", fontFamily: "var(--font-body)" }}>
                <span className="inline-flex items-center gap-1.5"><CheckIcon />{pdfFile.name}</span>
              </p>
            )}
          </div>
          <input placeholder="Or paste a URL instead of uploading a PDF" className={fieldClass} style={fieldStyle} value={form.href} onChange={(e) => setForm({ ...form, href: e.target.value })} />

          <div className="h-px" style={{ background: "var(--rule)" }} />

          <input required placeholder="Title" className={fieldClass} style={fieldStyle} value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          <input placeholder="Subtitle (optional)" className={fieldClass} style={fieldStyle} value={form.subtitle} onChange={(e) => setForm({ ...form, subtitle: e.target.value })} />
          <div className="grid grid-cols-2 gap-3">
            <input placeholder="Author (optional)" className={fieldClass} style={fieldStyle} value={form.author} onChange={(e) => setForm({ ...form, author: e.target.value })} />
            <input placeholder="Venue (optional)" className={fieldClass} style={fieldStyle} value={form.venue} onChange={(e) => setForm({ ...form, venue: e.target.value })} />
          </div>
          <input placeholder="Date (optional, e.g. May 2025)" className={fieldClass} style={fieldStyle} value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
          <textarea placeholder="Description (optional)" rows={3} className={fieldClass} style={fieldStyle} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />

          {formError && (
            <p className="text-xs" style={{ color: "#e53e3e", fontFamily: "var(--font-body)" }}>{formError}</p>
          )}

          <div className="flex gap-3 pt-2">
            <button type="submit" disabled={saving || !form.title} className="inline-flex items-center justify-center gap-2 pl-[calc(1.25rem+0.1em)] pr-5 py-2.5 text-xs font-semibold uppercase tracking-widest transition-opacity hover:opacity-70 disabled:opacity-40" style={{ background: "var(--d-gold)", color: "var(--coffee-bean)", fontFamily: "var(--font-body)" }}>
              {saving ? "Saving..." : "Save Visual Project"}
            </button>
            <button type="button" onClick={cancelAdd} className="inline-flex items-center justify-center gap-2 pl-[calc(1.25rem+0.1em)] pr-5 py-2.5 text-xs font-semibold uppercase tracking-widest border transition-opacity hover:opacity-70" style={{ borderColor: "var(--rule)", fontFamily: "var(--font-body)" }}>
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="flex flex-col gap-2">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-1">
          <p className="text-xs tracking-widest uppercase" style={{ color: "var(--ink-mid)", fontFamily: "var(--font-body)" }}>
            {orderDirty ? "Order changed — not saved yet" : "Drag to reorder"}
          </p>
          <div className="flex items-center gap-3">
            {orderStatus === "saved" && !orderDirty && (
              <span className="text-xs uppercase tracking-widest" style={{ color: "var(--ink-mid)", fontFamily: "var(--font-body)" }}><span className="inline-flex items-center gap-1.5">Saved <CheckIcon /></span></span>
            )}
            {orderDirty && (
              <button
                type="button"
                onClick={discardOrder}
                disabled={orderStatus === "saving"}
                className="inline-flex items-center justify-center gap-2 pl-[calc(1rem+0.1em)] pr-4 py-2 text-xs font-semibold uppercase tracking-widest border transition-opacity hover:opacity-70 disabled:opacity-40"
                style={{ borderColor: "var(--rule)", fontFamily: "var(--font-body)" }}
              >
                Undo
              </button>
            )}
            <button
              type="button"
              onClick={saveOrder}
              disabled={!orderDirty || orderStatus === "saving"}
              className="inline-flex items-center justify-center gap-2 pl-[calc(1rem+0.1em)] pr-4 py-2 text-xs font-semibold uppercase tracking-widest transition-opacity hover:opacity-70 disabled:opacity-40"
              style={{ background: "var(--d-gold)", color: "var(--coffee-bean)", fontFamily: "var(--font-body)" }}
            >
              {orderStatus === "saving" ? "Saving..." : "Save changes"}
            </button>
          </div>
        </div>
        {orderStatus === "error" && (
          <p className="text-xs" style={{ color: "#e53e3e", fontFamily: "var(--font-body)" }}>
            Couldn&apos;t save the new order: {orderError}. Your changes are still on screen — try again.
          </p>
        )}
        {projects.map((project, i) => (
          <div
            key={project.id}
            draggable
            onDragStart={() => { dragItem.current = i; }}
            onDragEnter={() => { dragOver.current = i; }}
            onDragEnd={handleDrop}
            onDragOver={(e) => e.preventDefault()}
            className="border p-4 cursor-grab active:cursor-grabbing"
            style={{ borderColor: "var(--rule)", fontFamily: "var(--font-body)" }}
          >
            {editId === project.id ? (
              <div className="flex flex-col gap-2">
                <div>
                  <input
                    ref={editFileInputRef}
                    type="file"
                    accept="application/pdf"
                    className="hidden"
                    onChange={(e) => setEditPdfFile(e.target.files?.[0] ?? null)}
                  />
                  <button
                    type="button"
                    onClick={() => editFileInputRef.current?.click()}
                    className="inline-flex items-center justify-center gap-2 pl-[calc(1.25rem+0.1em)] pr-5 py-2.5 text-xs font-semibold uppercase tracking-widest border transition-opacity hover:opacity-70"
                    style={{ borderColor: "var(--rule)", fontFamily: "var(--font-body)" }}
                  >
                    <UpArrowIcon />
                    {editPdfFile ? editPdfFile.name : "Replace with PDF"}
                  </button>
                </div>
                <input placeholder="Or paste a URL" className={fieldClass} style={fieldStyle} value={editForm.href} onChange={(e) => setEditForm({ ...editForm, href: e.target.value })} />
                <div className="h-px my-1" style={{ background: "var(--rule)" }} />
                <input placeholder="Title" className={fieldClass} style={fieldStyle} value={editForm.title} onChange={(e) => setEditForm({ ...editForm, title: e.target.value })} />
                <input placeholder="Subtitle" className={fieldClass} style={fieldStyle} value={editForm.subtitle} onChange={(e) => setEditForm({ ...editForm, subtitle: e.target.value })} />
                <div className="grid grid-cols-2 gap-3">
                  <input placeholder="Author" className={fieldClass} style={fieldStyle} value={editForm.author} onChange={(e) => setEditForm({ ...editForm, author: e.target.value })} />
                  <input placeholder="Venue" className={fieldClass} style={fieldStyle} value={editForm.venue} onChange={(e) => setEditForm({ ...editForm, venue: e.target.value })} />
                </div>
                <input placeholder="Date" className={fieldClass} style={fieldStyle} value={editForm.date} onChange={(e) => setEditForm({ ...editForm, date: e.target.value })} />
                <textarea placeholder="Description" rows={3} className={fieldClass} style={fieldStyle} value={editForm.description} onChange={(e) => setEditForm({ ...editForm, description: e.target.value })} />
                <div className="flex gap-3 mt-1">
                  <button onClick={() => handleEdit(project.id)} disabled={saving} className="inline-flex items-center justify-center gap-2 text-xs uppercase tracking-widest pl-[calc(1rem+0.1em)] pr-4 py-1.5 hover:opacity-70 disabled:opacity-40" style={{ background: "var(--d-gold)", color: "var(--coffee-bean)" }}>Save</button>
                  <button onClick={() => { setEditId(null); setEditPdfFile(null); }} className="inline-flex items-center justify-center gap-2 text-xs uppercase tracking-widest pl-[calc(1rem+0.1em)] pr-4 py-1.5 hover:opacity-70" style={{ border: "1px solid var(--rule)" }}>Cancel</button>
                </div>
              </div>
            ) : (
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-semibold text-sm">{project.title || <span style={{ color: "var(--ink-mid)" }}>Untitled</span>}</p>
                  {project.subtitle && <p className="text-xs mt-0.5" style={{ color: "var(--ink-mid)" }}>{project.subtitle}</p>}
                  <p className="text-xs mt-1" style={{ color: "var(--ink-mid)" }}>{[project.venue, project.date].filter(Boolean).join(" · ")}</p>
                </div>
                <div className="flex gap-4 shrink-0">
                  <button onClick={() => { setEditId(project.id); setEditForm({ title: project.title, href: project.href, subtitle: project.subtitle ?? "", author: project.author ?? "", venue: project.venue ?? "", date: project.date ?? "", description: project.description ?? "" }); }} className="text-xs uppercase tracking-widest hover:opacity-70">Edit</button>
                  <button onClick={() => handleDelete(project.id)} className="text-xs uppercase tracking-widest hover:opacity-70" style={{ color: "#e53e3e" }}>Delete</button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
      </fieldset>
    </div>
  );
}
