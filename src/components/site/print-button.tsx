"use client";

import { Download } from "lucide-react";

// Opens the browser's print dialog, where "Save as PDF" downloads the resume sheet.
export function PrintButton() {
  return (
    <button
      onClick={() => window.print()}
      className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 font-mono text-xs uppercase tracking-[0.15em] text-paper transition-opacity hover:opacity-85"
    >
      <Download className="size-4" />
      Save as PDF
    </button>
  );
}
