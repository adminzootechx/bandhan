"use client";

import React, { useMemo, useState } from "react";
import { store, useCollection } from "@/lib/admin/store";
import { blankLike, mergePageContent, type PageValue } from "@/lib/pageContent/merge";
import { PAGE_CONTENT, type PageContentId } from "@/lib/pageContent/registry";
import type { PageContentRecord } from "@/lib/pageContent/client";
import PageHeader from "./PageHeader";
import MediaPicker from "./MediaPicker";
import { PrimaryButton } from "@/components/ui/PrimaryButton";

const inputClass = "w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-sm font-medium text-primary transition-colors focus:border-accent focus:outline-none";
const labelClass = "text-[11px] font-bold uppercase tracking-wider text-primary";
const smallButton = "rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-bold text-primary hover:border-accent hover:text-accent disabled:opacity-40";

type Path = Array<string | number>;
type Obj = { [key: string]: PageValue };

function humanize(key: string) {
  const words = key.replace(/([a-z])([A-Z])/g, "$1 $2").replace(/[-_]/g, " ").toLowerCase();
  if (words === "cta") return "Call to action";
  return (words.charAt(0).toUpperCase() + words.slice(1)).replace(/\bfaq/i, "FAQ");
}

function singular(label: string) {
  return label.replace(/ies$/, "y").replace(/s$/, "");
}

function setAt(root: PageValue, path: Path, value: PageValue): PageValue {
  if (!path.length) return value;
  const [head, ...rest] = path;
  if (Array.isArray(root)) {
    const copy = [...root];
    copy[head as number] = setAt(copy[head as number], rest, value);
    return copy;
  }
  const record = root as Obj;
  return { ...record, [head]: setAt(record[head as string], rest, value) };
}

interface NodeProps {
  name: string;
  value: PageValue;
  template: PageValue;
  path: Path;
  onChange: (path: Path, value: PageValue) => void;
}

function StringField({ name, value, template, path, onChange }: NodeProps) {
  const text = value as string;
  const fallback = typeof template === "string" ? template : "";
  if (/image$/i.test(name)) {
    return <div className="space-y-1.5 sm:col-span-2"><span className={labelClass}>{humanize(name)}</span><MediaPicker value={text} onChange={(next) => onChange(path, Array.isArray(next) ? next[0] || "" : next)} /></div>;
  }
  const long = fallback.length > 70 || text.length > 70;
  return (
    <label className={"space-y-1.5 " + (long ? "sm:col-span-2" : "")}>
      <span className={labelClass}>{humanize(name)}</span>
      {long ? (
        <textarea rows={Math.min(6, Math.max(2, Math.ceil(Math.max(text.length, fallback.length) / 90)))} value={text} placeholder={fallback} onChange={(event) => onChange(path, event.target.value)} className={inputClass} />
      ) : (
        <input value={text} placeholder={fallback} onChange={(event) => onChange(path, event.target.value)} className={inputClass} />
      )}
    </label>
  );
}

function ListField({ name, value, template, path, onChange }: NodeProps) {
  const items = value as PageValue[];
  const first = (template as PageValue[])[0] ?? "";
  const move = (from: number, to: number) => {
    const copy = [...items];
    const [item] = copy.splice(from, 1);
    copy.splice(to, 0, item);
    onChange(path, copy);
  };
  return (
    <div className="space-y-3 sm:col-span-2">
      <div className="flex items-center justify-between">
        <span className={labelClass}>{humanize(name)}</span>
        <button type="button" onClick={() => onChange(path, [...items, blankLike(first)])} className="text-xs font-bold text-accent">+ Add {singular(humanize(name)).toLowerCase()}</button>
      </div>
      {items.map((item, index) => (
        <div key={index} className="rounded-2xl border border-slate-200 bg-sand/40 p-4">
          <div className="mb-3 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-foreground-muted">{singular(humanize(name))} {index + 1}</span>
            <div className="flex gap-1.5">
              <button type="button" className={smallButton} disabled={index === 0} onClick={() => move(index, index - 1)} aria-label="Move up">↑</button>
              <button type="button" className={smallButton} disabled={index === items.length - 1} onClick={() => move(index, index + 1)} aria-label="Move down">↓</button>
              <button type="button" className={smallButton} onClick={() => onChange(path, items.filter((_, i) => i !== index))}>Remove</button>
            </div>
          </div>
          {typeof item === "string" ? (
            <textarea rows={2} value={item} onChange={(event) => onChange([...path, index], event.target.value)} className={inputClass} />
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Fields value={item as Obj} template={(template as PageValue[])[index] ?? first} path={[...path, index]} onChange={onChange} />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

function Fields({ value, template, path, onChange }: { value: Obj; template: PageValue; path: Path; onChange: NodeProps["onChange"] }) {
  const shape = template as Obj;
  return (
    <>
      {Object.keys(shape).map((key) => {
        const props: NodeProps = { name: key, value: value[key] ?? blankLike(shape[key]), template: shape[key], path: [...path, key], onChange };
        if (typeof shape[key] === "string") return <StringField key={key} {...props} />;
        if (Array.isArray(shape[key])) return <ListField key={key} {...props} />;
        return (
          <fieldset key={key} className="space-y-4 rounded-2xl border border-slate-200 p-4 sm:col-span-2">
            <legend className="px-1 text-xs font-bold text-foreground-muted">{humanize(key)}</legend>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2"><Fields value={props.value as Obj} template={shape[key]} path={props.path} onChange={onChange} /></div>
          </fieldset>
        );
      })}
    </>
  );
}

export function PageContentManager() {
  const ids = Object.keys(PAGE_CONTENT) as PageContentId[];
  const [pageId, setPageId] = useState<PageContentId>(ids[0]);
  const { items, ready } = useCollection<PageContentRecord>("pages");
  const defaults = PAGE_CONTENT[pageId].defaults as unknown as Obj;
  const saved = items.find((item) => item.id === pageId)?.content;
  const merged = useMemo(() => mergePageContent(defaults, saved) as Obj, [defaults, saved]);
  const [drafts, setDrafts] = useState<Partial<Record<PageContentId, Obj>>>({});
  const draft = drafts[pageId] ?? merged;
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  const change = (path: Path, value: PageValue) => setDrafts((current) => ({ ...current, [pageId]: setAt(current[pageId] ?? merged, path, value) as Obj }));
  const save = async () => {
    setSaving(true);
    setMessage("");
    try {
      await store.add("pages", { id: pageId, content: draft });
      setDrafts((current) => { const next = { ...current }; delete next[pageId]; return next; });
      setMessage(`Saved. ${PAGE_CONTENT[pageId].label} is updated on the website.`);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not save.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <PageHeader
        title="Page Content"
        description="Edit the text and pictures on the website's pages. A blank field shows the original text."
        action={<div className="flex flex-wrap gap-2">
          <a href={PAGE_CONTENT[pageId].path} target="_blank" rel="noreferrer" className="inline-flex items-center rounded-full border border-slate-200 px-4 py-2 text-xs font-bold text-primary hover:border-primary">View page ↗</a>
          <button type="button" onClick={() => setDrafts((current) => ({ ...current, [pageId]: structuredClone(defaults) }))} className="inline-flex items-center rounded-full border border-slate-200 px-4 py-2 text-xs font-bold text-primary hover:border-primary">Reset to original</button>
          <PrimaryButton variant="navy" size="sm" disabled={saving || !ready || !drafts[pageId]} onClick={save}>{saving ? "Saving…" : "Save changes"}</PrimaryButton>
        </div>}
      />
      <div className="mb-6 flex flex-wrap gap-2">
        {ids.map((id) => (
          <button key={id} type="button" onClick={() => { setPageId(id); setMessage(""); }} className={`rounded-full border px-4 py-2 text-xs font-bold ${id === pageId ? "border-accent bg-accent/10 text-accent" : "border-slate-200 bg-white text-foreground-muted"}`}>
            {PAGE_CONTENT[id].label}{drafts[id] ? " •" : ""}
          </button>
        ))}
      </div>
      {message && <p className="mb-5 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-primary">{message}</p>}
      <div className="space-y-6">
        {Object.keys(defaults).map((key) => (
          <section key={key} className="rounded-3xl border border-slate-100 bg-white p-5 shadow-soft sm:p-7">
            <h2 className="mb-5 font-heading text-lg font-bold text-primary">{humanize(key)}</h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {typeof defaults[key] === "string" ? (
                <StringField name={key} value={draft[key]} template={defaults[key]} path={[key]} onChange={change} />
              ) : Array.isArray(defaults[key]) ? (
                <ListField name={key} value={draft[key]} template={defaults[key]} path={[key]} onChange={change} />
              ) : (
                <Fields value={draft[key] as Obj} template={defaults[key]} path={[key]} onChange={change} />
              )}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

export default PageContentManager;
