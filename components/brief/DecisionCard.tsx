"use client";

import { useMemo, useState, useTransition } from "react";

import { ExplanationPanel } from "@/components/brief/ExplanationPanel";
import type { DecisionProposal } from "@/types/brief";

type DecisionCardProps = {
  decision: DecisionProposal;
};

export function DecisionCard({ decision }: DecisionCardProps) {
  const [pending, startTransition] = useTransition();
  const [status, setStatus] = useState<DecisionProposal["status"]>(decision.status);
  const [error, setError] = useState<string | null>(null);

  const confidence = useMemo(
    () => `${Math.round((decision.confidence_score ?? 0) * 100)}%`,
    [decision.confidence_score],
  );

  function updateDecision(nextAction: "accept" | "dismiss") {
    setError(null);
    startTransition(async () => {
      const response = await fetch(`/api/decision/${decision.id}/${nextAction}`, {
        method: "POST",
      });

      if (!response.ok) {
        setError("Could not update decision right now.");
        return;
      }

      const payload = (await response.json()) as { status?: DecisionProposal["status"] };
      setStatus(payload.status ?? status);
    });
  }

  return (
    <article className="rounded-xl border border-[#e8e8e2] bg-white p-5 shadow-[0_2px_10px_rgba(0,0,0,0.03)]">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold text-[#171715]">{decision.title}</h3>
          <p className="mt-1 text-sm leading-6 text-[#52524b]">{decision.description}</p>
        </div>
        <span className="shrink-0 rounded-full border border-[#e4e4dd] bg-[#fafaf6] px-3 py-1 text-xs font-medium text-[#474741]">
          {confidence}
        </span>
      </div>

      <div className="mt-4 flex items-center gap-2">
        <button
          type="button"
          disabled={pending}
          onClick={() => updateDecision("accept")}
          className="rounded-md border border-[#d9e7d2] bg-[#eef8e8] px-3 py-1.5 text-xs font-medium text-[#2f5d1f] transition hover:bg-[#e6f4df] disabled:opacity-50"
        >
          Accept
        </button>
        <button
          type="button"
          disabled={pending}
          onClick={() => updateDecision("dismiss")}
          className="rounded-md border border-[#ecd9d2] bg-[#fbefeb] px-3 py-1.5 text-xs font-medium text-[#7b3f30] transition hover:bg-[#f8e8e2] disabled:opacity-50"
        >
          Dismiss
        </button>
        <span className="text-xs text-[#73736b]">Status: {status}</span>
      </div>

      {error ? <p className="mt-2 text-xs text-[#8f3b2a]">{error}</p> : null}
      <ExplanationPanel explanation={decision.explanation} />
    </article>
  );
}
