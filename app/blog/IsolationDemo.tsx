"use client";

import { useState } from "react";

const levels = ["Read uncommitted", "Read committed", "Repeatable read", "Serializable"] as const;

export default function IsolationDemo() {
  const [level, setLevel] = useState<typeof levels[number]>("Read committed");
  const [commit, setCommit] = useState(true);
  const finalSeat = commit ? "Booked" : "Free";
  const first = level === "Serializable" ? "Waits" : level === "Read uncommitted" ? "Booked" : "Free";
  const second = level === "Repeatable read" ? "Free" : finalSeat;
  const explanation = {
    "Read uncommitted": commit
      ? "B saw the booking before it was final. Try rolling it back."
      : "B saw a booking that never became permanent. That’s a dirty read.",
    "Read committed": commit
      ? "The same query returned two answers in one transaction. That’s a non-repeatable read."
      : "Neither query saw A’s temporary change.",
    "Repeatable read": commit
      ? "B keeps its first snapshot. A new transaction will see the booking."
      : "Both reads use the same snapshot, which still matches the final seat.",
    "Serializable": "B’s first query waits for A’s lock. Once A finishes, both queries return “" + finalSeat + "”.",
  };

  return (
    <figure className="rounded-xl border border-(--edge) p-4 text-base sm:p-6">
      <fieldset>
        <legend className="mb-2 font-bold">Choose B’s isolation level</legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {levels.map(item => (
            <button key={item} type="button" aria-pressed={level === item} onClick={() => setLevel(item)}
              className="min-h-11 cursor-pointer rounded-lg border border-(--edge) px-2 aria-pressed:bg-(--ink) aria-pressed:text-(--page)">
              {item}
            </button>
          ))}
        </div>
      </fieldset>
      <div className="my-4 flex flex-wrap gap-x-5 gap-y-2">
        {["Commit", "Roll back"].map((label, i) => (
          <label key={label} className="flex cursor-pointer items-center gap-2">
            <input type="radio" name="booking-outcome" checked={commit === (i === 0)}
              onChange={() => setCommit(i === 0)} />{label}
          </label>
        ))}
      </div>
      <div aria-live="polite" aria-atomic="true">
        <dl className="divide-y divide-(--edge) border-y border-(--edge)">
          {[
            ["A changes A1", "Booked"],
            ["B reads A1", first],
            [commit ? "A commits" : "A rolls back", finalSeat],
            ["B reads A1 again", second],
          ].map(([step, result]) => (
            <div key={step} className="flex justify-between gap-3 py-2">
              <dt>{step}</dt><dd className="font-bold">{result}</dd>
            </div>
          ))}
        </dl>
        <p>{explanation[level]}</p>
      </div>
    </figure>
  );
}
