"use client";

import { useActionState, useState } from "react";
import type { LearningEntry } from "@/lib/learning";
import JournalImage from "@/components/JournalImage";
import { Trash2 } from "lucide-react";
import { updateJournal } from "../actions";

export default function Editor({ entries, initialDate, deleted }: {
  entries: LearningEntry[];
  initialDate: string;
  deleted: boolean;
}) {
  const [date, setDate] = useState(initialDate);
  const [showDeleted, setShowDeleted] = useState(deleted);
  function selectDate(value: string) {
    setDate(value);
    setShowDeleted(false);
    window.history.replaceState(null, "", value ? "/learning/edit?date=" + value : "/learning/edit");
  }
  const current = entries.find(entry => entry.date === date);
  return (
    <>
      <label className="block font-medium">Entry date
        <input className="mt-1 block w-full rounded-lg border border-(--edge) bg-(--surface) p-3"
          type="date" required value={date} onChange={e => selectDate(e.target.value)} />
      </label>
      {entries.length > 0 && (
        <select aria-label="Edit a published entry" value={current?.date ?? ""}
          className="mt-3 w-full rounded-lg border border-(--edge) bg-(--surface) p-3"
          onChange={e => selectDate(e.target.value)}>
          <option value="" disabled>Choose a published entry</option>
          {entries.map(entry => (
            <option key={entry.date} value={entry.date}>{entry.date} · {entry.topic}</option>
          ))}
        </select>
      )}
      {showDeleted && !current && <p role="status" className="mt-3">Deleted the entry for {date}.</p>}
      <EntryForm key={date + (current ? "published" : "new")} date={date} current={current} />
    </>
  );
}

function EntryForm({ date, current }: { date: string; current?: LearningEntry }) {
  const [message, action, pending] = useActionState(updateJournal, "");
  const [confirming, setConfirming] = useState(false);
  const [topic, setTopic] = useState(current?.topic ?? "");
  const [note, setNote] = useState(current?.note ?? "");
  const [url, setUrl] = useState(current?.imageUrl ?? "");
  const [alt, setAlt] = useState(current?.imageAlt ?? "");
  const [preview, setPreview] = useState(url);
  const input = "mt-1 block w-full rounded-lg border border-(--edge) bg-(--surface) p-3 font-normal";
  return (
    <form action={action} className="mt-4 grid grid-cols-1 gap-4 font-medium wrap-anywhere">
      <input name="date" type="hidden" value={date} />
      <label>Title
        <input name="topic" className={input} required maxLength={120}
          value={topic} onChange={e => setTopic(e.target.value)} />
      </label>
      <label>What I learned
        <textarea name="note" className={input} required rows={5} maxLength={4000}
          value={note} onChange={e => setNote(e.target.value)} />
      </label>
      <label>Image URL (optional)
        <input name="imageUrl" className={input} type="url" maxLength={2048}
          placeholder="https://i.pinimg.com/…" value={url}
          onChange={e => { setUrl(e.target.value); setPreview(""); }}
          onBlur={() => setPreview(url.trim())} />
        <span className="text-sm font-normal text-(--light-gray)">Paste a direct image address. HTTPS works best on the live site.</span>
      </label>
      {url && (
        <label>Image description
          <input name="imageAlt" className={input} maxLength={250}
            value={alt} onChange={e => setAlt(e.target.value)} />
        </label>
      )}
      {/^https?:\/\//i.test(preview) && URL.canParse(preview) && (
        <JournalImage key={preview} src={preview} alt={alt || topic || "Image preview"} />
      )}
      <label>Private editor key (up to 20 characters)
        <input className={input} type="password" autoComplete="current-password" required maxLength={20} name="key" />
      </label>
      {message && <p role="alert">{message}</p>}
      <button disabled={pending || !date || confirming}
        className="cursor-pointer rounded-lg bg-(--ink) p-3 text-(--page) disabled:opacity-50"
      >
        {pending && !confirming ? "Saving…" : current ? "Update public entry" : "Publish entry"}
      </button>
      {current && (confirming ? (
        <div className="grid gap-3 rounded-lg border border-red-500/40 p-4">
          <p>Delete “{current.topic}” for {date}? This permanently removes the journal entry.</p>
          <div className="flex gap-3">
            <button type="button" disabled={pending} onClick={() => setConfirming(false)}
              className="flex-1 cursor-pointer rounded-lg border border-(--edge) p-2">Cancel</button>
            <button type="submit" name="intent" value="delete" formNoValidate disabled={pending}
              className="flex-1 cursor-pointer rounded-lg bg-red-700 p-2 text-white">
              {pending ? "Deleting…" : "Confirm delete"}
            </button>
          </div>
        </div>
      ) : (
        <button type="button" disabled={pending} onClick={() => setConfirming(true)}
          className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-red-500/40 p-3 text-red-400 daylight:text-red-700">
          <Trash2 size={16} aria-hidden /> Delete entry for {date}
        </button>
      ))}
    </form>
  );
}
