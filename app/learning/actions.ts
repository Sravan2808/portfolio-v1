"use server";

import { timingSafeEqual } from "node:crypto";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { journalDatabase, journalKey } from "@/lib/learning";

export async function updateJournal(_: string, form: FormData) {
  const field = (name: string) => String(form.get(name) ?? "").trim();
  const key = process.env.LEARNING_EDITOR_KEY?.trim();
  if (!key) return "Set LEARNING_EDITOR_KEY in the server environment to enable editing.";
  if (key.length > 20) return "LEARNING_EDITOR_KEY must be 20 characters or fewer.";
  const supplied = Buffer.from(field("key"));
  const expected = Buffer.from(key);
  if (expected.length !== supplied.length || !timingSafeEqual(expected, supplied)) {
    return "The editor key is incorrect.";
  }

  const date = field("date");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !Number.isFinite(Date.parse(date)) ||
      new Date(date).toISOString().slice(0, 10) !== date) return "Choose a valid date.";

  if (field("intent") === "delete") {
    try {
      const removed = await journalDatabase().hdel(journalKey, date);
      if (!removed) return "No published entry exists for this date.";
    } catch {
      return "Couldn’t delete this entry. Please try again.";
    }
    revalidatePath("/learning");
    revalidatePath("/learning/edit");
    redirect("/learning/edit?date=" + date + "&deleted=1");
  }

  const topic = field("topic");
  const note = field("note");
  const imageUrl = field("imageUrl");
  const imageAlt = field("imageAlt");
  if (!topic || topic.length > 120 || !note || note.length > 4000) {
    return "Enter a title up to 120 characters and a note up to 4,000 characters.";
  }
  if (imageUrl) {
    try {
      const url = new URL(imageUrl);
      if (!["http:", "https:"].includes(url.protocol) || url.username || url.password ||
          imageUrl.length > 2048 || /^(?:pin\.it|(?:\w+\.)?pinterest\.\w+)$/i.test(url.hostname)) {
        return "Use a direct HTTP or HTTPS image link, not a Pinterest page.";
      }
    } catch {
      return "Enter a valid image URL.";
    }
    if (imageAlt.length > 250) return "Shorten the image description to 250 characters.";
  }

  try {
    await journalDatabase().hset(journalKey, {
      [date]: { date, topic, note, ...(imageUrl && { imageUrl, imageAlt }) },
    });
  } catch {
    return "Couldn’t save this entry. Check the journal database and try again.";
  }
  revalidatePath("/learning");
  revalidatePath("/learning/edit");
  redirect("/learning?date=" + date);
}
