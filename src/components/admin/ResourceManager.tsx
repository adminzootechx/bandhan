"use client";

import { withTaxMark } from "@/lib/priceLabel";
import React, { useMemo, useState } from "react";
import { store, useCollection } from "@/lib/admin/store";
import type { FieldConfig, ResourceConfig, WithId } from "@/lib/admin/types";
import PageHeader from "./PageHeader";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import MediaPicker from "./MediaPicker";
import BlogContentEditor from "./BlogContentEditor";
import DestinationPreview from "./DestinationPreview";
import type { DestinationExperience, DestinationRouteStop, DestinationSeason, ItineraryDay, PackageFaq } from "@/data/mockData";

function emptyDraft<T extends WithId>(config: ResourceConfig<T>): Record<string, unknown> {
  return { ...config.empty };
}

const repeatableInput = "w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-accent text-sm text-primary bg-white";

function ItineraryField({ value, onChange }: { value: unknown; onChange: (value: ItineraryDay[]) => void }) {
  const days = Array.isArray(value) ? value as ItineraryDay[] : [];
  const patch = (index: number, update: Partial<ItineraryDay>) => onChange(days.map((day, i) => i === index ? { ...day, ...update } : day));
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between"><span className="text-xs text-foreground-muted">Add each day with its route, meals, and overnight stay.</span><button type="button" onClick={() => onChange([...days, { day: days.length + 1, title: "", description: "", meals: "Breakfast", stay: "" }])} className="text-xs font-bold text-accent whitespace-nowrap">+ Add day</button></div>
      {days.map((day, index) => <div key={index} className="rounded-xl border border-slate-100 bg-sand/50 p-3 space-y-2"><div className="flex items-center justify-between"><span className="text-xs font-bold text-accent">Day {index + 1}</span><button type="button" onClick={() => onChange(days.filter((_, i) => i !== index).map((item, i) => ({ ...item, day: i + 1 })))} className="text-xs text-foreground-muted hover:text-accent">Remove</button></div><input value={day.title} onChange={(e) => patch(index, { title: e.target.value, day: index + 1 })} className={repeatableInput} placeholder="Day title" /><textarea rows={2} value={day.description} onChange={(e) => patch(index, { description: e.target.value, day: index + 1 })} className={repeatableInput} placeholder="What happens on this day?" /><div className="grid grid-cols-1 sm:grid-cols-2 gap-2"><input value={day.meals} onChange={(e) => patch(index, { meals: e.target.value, day: index + 1 })} className={repeatableInput} placeholder="Meals" /><input value={day.stay || ""} onChange={(e) => patch(index, { stay: e.target.value, day: index + 1 })} className={repeatableInput} placeholder="Overnight" /></div></div>)}
    </div>
  );
}

function FaqField({ value, onChange }: { value: unknown; onChange: (value: PackageFaq[]) => void }) {
  const faqs = Array.isArray(value) ? value as PackageFaq[] : [];
  const patch = (index: number, update: Partial<PackageFaq>) => onChange(faqs.map((faq, i) => i === index ? { ...faq, ...update } : faq));
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between"><span className="text-xs text-foreground-muted">Answer the questions travellers ask most.</span><button type="button" onClick={() => onChange([...faqs, { question: "", answer: "" }])} className="text-xs font-bold text-accent whitespace-nowrap">+ Add FAQ</button></div>
      {faqs.map((faq, index) => <div key={index} className="rounded-xl border border-slate-100 bg-sand/50 p-3 space-y-2"><div className="flex justify-end"><button type="button" onClick={() => onChange(faqs.filter((_, i) => i !== index))} className="text-xs text-foreground-muted hover:text-accent">Remove</button></div><input value={faq.question} onChange={(e) => patch(index, { question: e.target.value })} className={repeatableInput} placeholder="Question" /><textarea rows={2} value={faq.answer} onChange={(e) => patch(index, { answer: e.target.value })} className={repeatableInput} placeholder="Answer" /></div>)}
    </div>
  );
}

function GuideListField({ kind, value, onChange }: { kind: "experience" | "route" | "season"; value: unknown; onChange: (value: unknown[]) => void }) {
  const items = Array.isArray(value) ? value as unknown[] : [];
  const update = (index: number, patch: Record<string, string>) => onChange(items.map((item, i) => i === index ? { ...(item as Record<string, unknown>), ...patch } : item));
  const add = () => {
    if (kind === "experience") onChange([...items, { title: "", description: "" } satisfies DestinationExperience]);
    if (kind === "route") onChange([...items, { label: "Days", title: "", description: "" } satisfies DestinationRouteStop]);
    if (kind === "season") onChange([...items, { title: "", detail: "" } satisfies DestinationSeason]);
  };
  return <div className="space-y-3">
    <div className="flex items-center justify-between"><span className="text-xs text-foreground-muted">Add clear, traveller-facing content for the public guide.</span><button type="button" onClick={add} className="text-xs font-bold text-accent whitespace-nowrap">+ Add {kind === "experience" ? "experience" : kind === "route" ? "stop" : "season"}</button></div>
    {items.map((item, index) => {
      const row = item as Record<string, string>;
      return <div key={index} className="rounded-xl border border-slate-100 bg-sand/50 p-3 space-y-2"><div className="flex items-center justify-between"><span className="text-xs font-bold text-accent">{String(index + 1).padStart(2, "0")}</span><button type="button" onClick={() => onChange(items.filter((_, i) => i !== index))} className="text-xs text-foreground-muted hover:text-accent">Remove</button></div><div className="grid grid-cols-1 sm:grid-cols-2 gap-2">{kind === "route" && <input value={row.label || ""} onChange={(e) => update(index, { label: e.target.value })} className={repeatableInput} placeholder="Days 1 - 2" />}<input value={row.title || ""} onChange={(e) => update(index, { title: e.target.value })} className={`${repeatableInput} ${kind === "route" ? "sm:col-span-1" : "sm:col-span-2"}`} placeholder={kind === "season" ? "March to May" : kind === "experience" ? "Dal Lake mornings" : "Srinagar"} /></div><textarea rows={2} value={row.description || row.detail || ""} onChange={(e) => update(index, kind === "season" ? { detail: e.target.value } : { description: e.target.value })} className={repeatableInput} placeholder={kind === "season" ? "Describe the weather and travel experience." : "Describe what travellers can expect."} /></div>;
    })}
  </div>;
}

const FormField: React.FC<{
  field: FieldConfig;
  value: unknown;
  onChange: (name: string, value: unknown) => void;
  onUploadingChange: (name: string, uploading: boolean) => void;
}> = ({ field, value, onChange, onUploadingChange }) => {
  const base =
    "w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-accent font-medium text-sm transition-colors text-primary bg-slate-50/50";

  if (field.type === "blogContent") {
    return <BlogContentEditor value={typeof value === "string" ? value : ""} onChange={(next) => onChange(field.name, next)} required={field.required} />;
  }

  if (field.type === "textarea") {
    return (
      <textarea
        rows={3}
        value={(value as string) ?? ""}
        onChange={(e) => onChange(field.name, e.target.value)}
        placeholder={field.placeholder}
        className={base}
      />
    );
  }

  if (field.type === "select") {
    return (
      <select
        value={(value as string) ?? ""}
        onChange={(e) => onChange(field.name, e.target.value)}
        className={base}
      >
        <option value="">Select…</option>
        {field.options?.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    );
  }

  if (field.type === "boolean") {
    return (
      <label className="inline-flex items-center gap-2.5 cursor-pointer select-none">
        <input
          type="checkbox"
          checked={Boolean(value)}
          onChange={(e) => onChange(field.name, e.target.checked)}
          className="w-4 h-4 accent-accent"
        />
        <span className="text-sm text-foreground-muted">{field.help || "Enabled"}</span>
      </label>
    );
  }

  if (field.type === "media") {
    return (
      <MediaPicker
        value={value as string | string[] | undefined}
        onChange={(next) => onChange(field.name, next)}
        multiple={field.multiple}
        onUploadingChange={(uploading) => onUploadingChange(field.name, uploading)}
      />
    );
  }

  if (field.type === "itinerary") {
    return <ItineraryField value={value} onChange={(next) => onChange(field.name, next)} />;
  }

  if (field.type === "faqs") {
    return <FaqField value={value} onChange={(next) => onChange(field.name, next)} />;
  }

  if (field.type === "guideExperiences" || field.type === "guideRoute" || field.type === "guideSeasons") {
    const kind = field.type === "guideExperiences" ? "experience" : field.type === "guideRoute" ? "route" : "season";
    return <GuideListField kind={kind} value={value} onChange={(next) => onChange(field.name, next)} />;
  }

  if (field.type === "number") {
    return (
      <input
        type="number"
        value={value === undefined || value === null ? "" : (value as number)}
        onChange={(e) => onChange(field.name, e.target.value === "" ? "" : Number(e.target.value))}
        placeholder={field.placeholder}
        className={base}
      />
    );
  }

  if (field.type === "tags") {
    const arr = Array.isArray(value) ? (value as string[]) : [];
    return (
      <>
        <input
          type="text"
          value={arr.join(", ")}
          onChange={(e) =>
            onChange(
              field.name,
              e.target.value
                .split(",")
                .map((s) => s.trim())
                .filter(Boolean)
            )
          }
          placeholder={field.placeholder}
          className={base}
        />
        <p className="text-[11px] text-foreground-light mt-1">Separate items with commas.</p>
      </>
    );
  }

  // text + image
  return (
    <>
      <input
        type="text"
        value={(value as string) ?? ""}
        onChange={(e) => onChange(field.name, e.target.value)}
        placeholder={field.placeholder}
        className={base}
      />
      {field.type === "image" && typeof value === "string" && value && (
        <div className="mt-2 relative w-full h-28 rounded-xl overflow-hidden border border-slate-200 bg-slate-50">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={value} alt="preview" className="w-full h-full object-cover" />
        </div>
      )}
    </>
  );
};

export function ResourceManager<T extends WithId>({ config }: { config: ResourceConfig<T> }) {
  const { items, ready } = useCollection<T>(config.key);
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState<T | null>(null);
  const [draft, setDraft] = useState<Record<string, unknown> | null>(null);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");
  const [uploadingFields, setUploadingFields] = useState<string[]>([]);
  const [listBusy, setListBusy] = useState(false);
  const [listError, setListError] = useState("");
  const toggle = config.listToggle;
  const searching = search.trim().length > 0;
  const extraColumns = (config.reorderable ? 1 : 0) + (toggle ? 1 : 0);
  const formFields = config.visibleFields
    ? config.fields.filter((field) => config.visibleFields?.includes(field.name))
    : config.fields;
  const isStructuredDestination = config.key === "destinations" && formFields.some((field) => field.name === "itinerary");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return items;
    return items.filter((item) =>
      config.searchKeys.some((k) =>
        String((item as Record<string, unknown>)[k] ?? "").toLowerCase().includes(q)
      )
    );
  }, [items, search, config.searchKeys]);

  const isToggledOn = (item: T) => (item as Record<string, unknown>)[toggle?.field ?? ""] !== false;
  const isDraft = (item: T) => (item as Record<string, unknown>).status === "draft";
  // Rank among items the website will actually show, so the admin can see which ones fall past the limit.
  const toggleRank = useMemo(() => {
    const rank = new Map<string, number>();
    if (!toggle) return rank;
    items
      .filter((item) => (item as Record<string, unknown>).status !== "draft" && (item as Record<string, unknown>)[toggle.field] !== false)
      .forEach((item, index) => rank.set(item.id, index));
    return rank;
  }, [items, toggle]);

  const move = async (item: T, direction: -1 | 1) => {
    const index = items.findIndex((value) => value.id === item.id);
    const target = index + direction;
    if (index < 0 || target < 0 || target >= items.length || listBusy) return;
    const ids = items.map((value) => value.id);
    [ids[index], ids[target]] = [ids[target], ids[index]];
    setListBusy(true);
    setListError("");
    try {
      await store.reorder(config.key, ids);
    } catch (error) {
      setListError(error instanceof Error ? error.message : "Could not save the new order.");
    } finally {
      setListBusy(false);
    }
  };

  const flipToggle = async (item: T) => {
    if (!toggle || listBusy) return;
    setListBusy(true);
    setListError("");
    try {
      await store.update<T>(config.key, item.id, { [toggle.field]: !isToggledOn(item) } as Partial<T>);
    } catch (error) {
      setListError(error instanceof Error ? error.message : "Could not save this change.");
    } finally {
      setListBusy(false);
    }
  };

  const openNew = () => {
    setSaveError("");
    setEditing(null);
    setPreviewOpen(false);
    const nextDraft = emptyDraft(config);
    if (config.key === "destinations" && !nextDraft.status) nextDraft.status = "active";
    setDraft(nextDraft);
  };

  const openEdit = (item: T) => {
    setSaveError("");
    setEditing(item);
    setPreviewOpen(false);
    setDraft({ ...item } as Record<string, unknown>);
  };

  const close = () => {
    if (uploadingFields.length) return;
    setEditing(null);
    setDraft(null);
    setPreviewOpen(false);
  };

  const setField = (name: string, value: unknown) =>
    setDraft((d) => (d ? { ...d, [name]: value } : d));

  const setUploading = (name: string, uploading: boolean) =>
    setUploadingFields((current) => uploading ? [...current.filter((field) => field !== name), name] : current.filter((field) => field !== name));

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft || uploadingFields.length) return;
    setSaving(true);
    setSaveError("");
    try {
      if (editing) await store.update(config.key, editing.id, draft);
      else await store.add(config.key, draft);
      close();
    } catch (error) {
      setSaveError(error instanceof Error ? error.message : "Could not save this content.");
    } finally {
      setSaving(false);
    }
  };

  const remove = async (item: T) => {
    if (window.confirm(`Delete this ${config.singular.toLowerCase()}? This cannot be undone.`)) {
      try {
        await store.remove(config.key, item.id);
      } catch (error) {
        window.alert(error instanceof Error ? error.message : "Could not delete this content.");
      }
    }
  };

  const renderField = (field: FieldConfig) => (
    <div key={field.name} className={`space-y-1.5 ${field.fullWidth ? "sm:col-span-2" : ""}`}>
      <label className="text-xs font-semibold text-primary uppercase tracking-wide">
        {field.label}
        {field.required && <span className="text-accent"> *</span>}
      </label>
      <FormField field={field} value={draft?.[field.name]} onChange={setField} onUploadingChange={setUploading} />
    </div>
  );

  const destinationSections = [
    { eyebrow: "Start here", title: "Destination basics", description: "The information used on cards, filters, pricing, and the itinerary header.", fields: ["name", "country", "region", "tag", "price", "duration", "bestTime"] },
    { eyebrow: "Tell the story", title: "Experience & positioning", description: "Give travellers a clear reason to choose this destination.", fields: ["description", "tagline", "overview", "themes", "characterTitle", "highlights"] },
    { eyebrow: "Shape the trip", title: "Planning promise", description: "Explain how your travel designer turns the guide into a bookable trip.", fields: ["planningTitle", "planningDescription", "planningPoints"] },
    { eyebrow: "Visual identity", title: "Media gallery", description: "Choose a cover and supporting images from the library or UploadThing.", fields: ["image", "gallery"] },
    { eyebrow: "Build the route", title: "Travel details & itinerary", description: "Add the information the public itinerary page needs to sell the journey.", fields: ["startingPoint", "groupSize", "experiences", "route", "seasons", "designerNotes", "itinerary"] },
    { eyebrow: "Build confidence", title: "Included, excluded & FAQs", description: "Set expectations before someone submits an enquiry.", fields: ["inclusions", "exclusions", "faqs"] },
    { eyebrow: "Publish", title: "Visibility", description: "Save as a draft while you work, then switch to Active when the destination is ready.", fields: ["status", "isFeatured"] },
  ];

  return (
    <div>
      <PageHeader
        title={config.title}
        description={config.description}
        action={
          <PrimaryButton variant="coral" size="sm" onClick={openNew}>
            + Add {config.singular}
          </PrimaryButton>
        }
      />

      {/* Search */}
      <div className="mb-4">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={`Search ${config.title.toLowerCase()}…`}
          className="w-full sm:max-w-xs px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-accent text-sm text-primary bg-white"
        />
      </div>

      {(config.reorderable || toggle) && (
        <div className="mb-4 rounded-xl border border-slate-100 bg-sand/40 px-4 py-3 text-xs text-foreground-muted space-y-1">
          {config.reorderable && <p>Use the arrows to set the order {config.title.toLowerCase()} appear on the website. Changes save straight away.{searching && <span className="font-semibold text-accent"> Clear the search to reorder.</span>}</p>}
          {toggle?.help && <p>{toggle.help}</p>}
        </div>
      )}
      {listError && <p className="mb-3 text-sm font-semibold text-red-600">{listError}</p>}

      {/* Table */}
      <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-sand/60 border-b border-slate-100 text-left">
                {config.reorderable && (
                  <th className="px-3 py-3 font-semibold text-xs uppercase tracking-wider text-foreground-muted whitespace-nowrap">Order</th>
                )}
                {config.columns.map((c) => (
                  <th
                    key={c.key}
                    className="px-4 py-3 font-semibold text-xs uppercase tracking-wider text-foreground-muted whitespace-nowrap"
                  >
                    {c.label}
                  </th>
                ))}
                {toggle && (
                  <th className="px-4 py-3 font-semibold text-xs uppercase tracking-wider text-foreground-muted whitespace-nowrap">{toggle.label}</th>
                )}
                <th className="px-4 py-3 text-right font-semibold text-xs uppercase tracking-wider text-foreground-muted">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {!ready ? (
                <tr>
                  <td colSpan={config.columns.length + 1 + extraColumns} className="px-4 py-10 text-center text-foreground-muted">
                    Loading…
                  </td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={config.columns.length + 1 + extraColumns} className="px-4 py-10 text-center text-foreground-muted">
                    No {config.title.toLowerCase()} found.
                  </td>
                </tr>
              ) : (
                filtered.map((item) => (
                  <tr key={item.id} className="hover:bg-sand/40 transition-colors">
                    {config.reorderable && (() => {
                      const index = items.findIndex((value) => value.id === item.id);
                      const arrow = "flex h-7 w-7 items-center justify-center rounded-md border border-slate-200 text-primary hover:border-accent hover:text-accent disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-slate-200 disabled:hover:text-primary";
                      return (
                        <td className="px-3 py-3 align-middle whitespace-nowrap">
                          <div className="flex items-center gap-1.5">
                            <span className="w-5 text-right text-xs font-bold text-foreground-light">{index + 1}</span>
                            <button type="button" onClick={() => move(item, -1)} disabled={listBusy || searching || index === 0} className={arrow} aria-label={`Move ${String((item as Record<string, unknown>).name ?? "item")} up`}>↑</button>
                            <button type="button" onClick={() => move(item, 1)} disabled={listBusy || searching || index === items.length - 1} className={arrow} aria-label={`Move ${String((item as Record<string, unknown>).name ?? "item")} down`}>↓</button>
                          </div>
                        </td>
                      );
                    })()}
                    {config.columns.map((c) => (
                      <td key={c.key} className={`px-4 py-3 align-middle ${c.className || "text-foreground"}`}>
                        {c.render ? c.render(item) : c.key === "price" ? withTaxMark(String((item as Record<string, unknown>)[c.key] ?? "—")) : String((item as Record<string, unknown>)[c.key] ?? "—")}
                      </td>
                    ))}
                    {toggle && (() => {
                      const on = isToggledOn(item);
                      const rank = toggleRank.get(item.id);
                      const note = isDraft(item) ? "Draft — hidden" : on && toggle.limit && rank !== undefined && rank >= toggle.limit ? `Not shown (limit ${toggle.limit})` : "";
                      return (
                        <td className="px-4 py-3 align-middle whitespace-nowrap">
                          <button
                            type="button"
                            role="switch"
                            aria-checked={on}
                            aria-label={`${toggle.label}: ${String((item as Record<string, unknown>).name ?? "item")}`}
                            onClick={() => flipToggle(item)}
                            disabled={listBusy}
                            className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors disabled:opacity-50 ${on ? "bg-emerald-500" : "bg-slate-300"}`}
                          >
                            <span className={`inline-block h-5 w-5 rounded-full bg-white shadow transition-transform ${on ? "translate-x-5" : "translate-x-0.5"}`} />
                          </button>
                          {note && <span className="mt-1 block text-[10px] font-semibold text-foreground-light">{note}</span>}
                        </td>
                      );
                    })()}
                    <td className="px-4 py-3 text-right whitespace-nowrap">
                      <button
                        onClick={() => openEdit(item)}
                        className="text-xs font-semibold text-primary hover:text-accent px-2 py-1"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => remove(item)}
                        className="text-xs font-semibold text-accent hover:text-accent-dark px-2 py-1"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <p className="text-xs text-foreground-light mt-3">
        Showing {filtered.length} of {items.length} {config.title.toLowerCase()}.
      </p>

      {/* Form modal */}
      {draft && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-primary/45 backdrop-blur-sm">
          <div className={`relative w-full ${isStructuredDestination ? "max-w-5xl" : "max-w-2xl"} bg-white rounded-3xl shadow-2xl border border-slate-100 max-h-[94vh] min-h-0 flex flex-col`}>
            <div className="flex items-center justify-between gap-4 px-6 py-5 border-b border-slate-100 shrink-0">
              <div>
                <div className="flex items-center gap-2"><span className="px-2 py-1 rounded-full bg-accent/10 text-accent text-[10px] font-bold uppercase tracking-wider">{isStructuredDestination ? "Content template" : "Quick content editor"}</span><span className="text-[11px] text-foreground-light">{editing ? "Editing existing content" : "New content"}</span></div>
                <h3 className="mt-2 text-xl font-bold font-heading text-primary">{editing ? `Edit ${config.singular}` : `Create ${config.singular}`}</h3>
              </div>
              <button onClick={close} className="p-2 text-foreground-muted hover:text-primary rounded-full hover:bg-slate-100" aria-label="Close">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            <form onSubmit={save} className="p-6 overflow-y-auto min-h-0">
              {isStructuredDestination ? (
                <div className="space-y-6">
                  <div className="rounded-2xl bg-primary px-5 py-4 text-white"><p className="text-[10px] uppercase tracking-widest text-gold font-bold">Destination publishing checklist</p><p className="mt-1 text-sm text-slate-200">Complete the sections that make this destination useful as both a discovery card and a full itinerary page.</p></div>
                  {destinationSections.map((section) => {
                    const fields = section.fields.map((name) => formFields.find((field) => field.name === name)).filter((field): field is FieldConfig => Boolean(field));
                    return <section key={section.title} className="rounded-2xl border border-slate-100 bg-sand/25 p-5"><div className="mb-4"><p className="text-[10px] uppercase tracking-widest text-accent font-bold">{section.eyebrow}</p><h4 className="mt-1 text-lg font-heading font-bold text-primary">{section.title}</h4><p className="mt-1 text-xs text-foreground-muted">{section.description}</p></div><div className="grid grid-cols-1 sm:grid-cols-2 gap-4">{fields.map(renderField)}</div></section>;
                  })}
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">{formFields.map(renderField)}</div>
              )}

              <div className="flex justify-end gap-3 mt-6 pt-5 border-t border-slate-100 sticky bottom-0 bg-white/95 backdrop-blur-sm">
                {saveError && <p className="mr-auto self-center text-sm font-semibold text-red-600">{saveError}</p>}
                {config.key === "destinations" && <button type="button" onClick={() => setPreviewOpen(true)} className="mr-auto px-5 py-2.5 rounded-full text-sm font-semibold text-primary border border-primary/20 hover:border-primary hover:bg-primary hover:text-white transition-colors">Preview</button>}
                <button
                  type="button"
                  onClick={close}
                  disabled={uploadingFields.length > 0}
                  className="px-5 py-2.5 rounded-full text-sm font-semibold text-primary border border-slate-200 hover:bg-slate-50 transition-colors"
                >
                  Cancel
                </button>
                <PrimaryButton type="submit" variant="navy" size="md" isLoading={saving} disabled={uploadingFields.length > 0}>
                  {uploadingFields.length ? "Uploading image…" : editing ? "Save Changes" : `Create ${config.singular}`}
                </PrimaryButton>
              </div>
            </form>
          </div>
        </div>
      )}
      {draft && previewOpen && config.key === "destinations" && <DestinationPreview draft={draft} onClose={() => setPreviewOpen(false)} />}
    </div>
  );
};

/** Small helper to render a thumbnail inside a table cell.
 *  Uses a plain <img> so older records with pasted links on any host still show. */
export function Thumb({ src, alt }: { src?: string; alt: string }) {
  if (!src) return <span className="text-foreground-light">—</span>;
  return (
    <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-slate-100 border border-slate-200">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} className="w-full h-full object-cover" />
    </div>
  );
}

export default ResourceManager;
