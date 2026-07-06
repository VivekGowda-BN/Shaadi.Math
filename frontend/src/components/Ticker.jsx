import React from "react";
import { Diamond } from "lucide-react";

const items = [
  "FOR ENTERTAINMENT ONLY",
  "NOT LEGAL ADVICE",
  "SATIRE OF SOCIAL STEREOTYPES",
  "DOWRY IS ILLEGAL IN INDIA — SECTION 3, DOWRY PROHIBITION ACT 1961",
  "DO NOT TAKE THIS SERIOUSLY",
  "BUILT FOR LAUGHS",
];

export default function Ticker() {
  const doubled = [...items, ...items];
  return (
    <div
      className="w-full overflow-hidden border-y border-zinc-900 dark:border-zinc-100 bg-zinc-900 dark:bg-zinc-950 text-[#FACC15] no-scrollbar"
      data-testid="ticker"
    >
      <div className="ticker-track py-3 text-xs sm:text-sm uppercase tracking-[0.25em] font-semibold">
        {doubled.map((t, i) => (
          <span key={`${t}-${i < items.length ? "a" : "b"}`} className="mx-8 inline-flex items-center gap-4">
            {t}
            <Diamond className="w-3 h-3" strokeWidth={2} />
          </span>
        ))}
      </div>
    </div>
  );
}
