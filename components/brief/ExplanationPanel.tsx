"use client";

import { useState } from "react";

import type { DecisionExplanation } from "@/types/brief";

type ExplanationPanelProps = {
  explanation?: DecisionExplanation | null;
};

export function ExplanationPanel({ explanation }: ExplanationPanelProps) {
  const [open, setOpen] = useState(false);

  if (!explanation) {
    return null;
  }

  return (
    <div className="mt-4 rounded-lg border border-[#ecece6] bg-[#fafaf7]">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="flex w-full items-center justify-between px-4 py-3 text-left text-sm font-medium text-[#4a4a44]"
      >
        <span>Why this recommendation</span>
        <span className="text-xs text-[#73736b]">{open ? "Hide" : "Show"}</span>
      </button>

      {open ? (
        <div className="space-y-3 border-t border-[#ecece6] px-4 py-3 text-sm text-[#4f4f49]">
          <p>
            <span className="font-medium text-[#3a3a35]">Trigger:</span>{" "}
            {explanation.trigger ?? "deterministic scoring fallback"}
          </p>
          {explanation.signals?.length ? (
            <ul className="list-disc space-y-1 pl-5">
              {explanation.signals.map((signal) => (
                <li key={signal}>{signal}</li>
              ))}
            </ul>
          ) : null}
          {explanation.biases ? (
            <div className="grid grid-cols-2 gap-2 text-xs text-[#64645f] sm:grid-cols-3">
              {Object.entries(explanation.biases).map(([label, value]) => (
                <div key={label} className="rounded border border-[#e9e9e2] bg-white px-2 py-1">
                  <p className="truncate">{label}</p>
                  <p className="font-medium">{value.toFixed(2)}x</p>
                </div>
              ))}
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
