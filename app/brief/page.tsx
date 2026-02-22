import { redirect } from "next/navigation";

import { auth } from "@/auth";
import { BriefLayout } from "@/components/brief/BriefLayout";
import { DecisionCard } from "@/components/brief/DecisionCard";
import { getLatestBrief } from "@/lib/api";

function getGreeting(name: string | null) {
  const hour = new Date().getHours();
  const salutation = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
  const suffix = name ? `, ${name}.` : ".";
  return `${salutation}${suffix}`;
}

export default async function BriefPage() {
  const session = await auth();
  if (!session) {
    redirect("/");
  }

  const firstName = session.user?.name?.split(" ")[0] ?? null;
  const brief = await getLatestBrief();

  return (
    <BriefLayout greeting={getGreeting(firstName)} subtitle="Here’s what matters today.">
      <section className="space-y-3">
        <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7b7b71]">Recommended Actions</h2>
        {brief.decisions?.length ? (
          <div className="space-y-3">
            {brief.decisions.map((decision) => (
              <DecisionCard key={decision.id} decision={decision} />
            ))}
          </div>
        ) : (
          <p className="rounded-lg border border-dashed border-[#d8d8cf] bg-white px-4 py-3 text-sm text-[#66665f]">
            No action proposals available right now.
          </p>
        )}
      </section>

      <section className="rounded-xl border border-[#e8e8e2] bg-white p-6">
        <h2 className="text-lg font-semibold tracking-[-0.01em]">What Changed</h2>
        <p className="mt-2 text-sm leading-7 text-[#44443f]">{brief.brief_json?.what_changed ?? "No update generated yet."}</p>
      </section>

      <section className="rounded-xl border border-[#e8e8e2] bg-white p-6">
        <h2 className="text-lg font-semibold tracking-[-0.01em]">Top Priorities</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-7 text-[#44443f]">
          {(brief.brief_json?.top_priorities ?? []).map((item, idx) => (
            <li key={`${item}-${idx}`}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="rounded-xl border border-[#e8e8e2] bg-white p-6">
        <h2 className="text-lg font-semibold tracking-[-0.01em]">Followups At Risk</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-7 text-[#44443f]">
          {(brief.brief_json?.followups_at_risk ?? []).map((item, idx) => (
            <li key={`${item}-${idx}`}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="rounded-xl border border-[#e8e8e2] bg-white p-6">
        <h2 className="text-lg font-semibold tracking-[-0.01em]">Suggested Focus</h2>
        <p className="mt-2 text-sm leading-7 text-[#44443f]">{brief.brief_json?.suggested_focus ?? "No focus suggestion available."}</p>
      </section>

      <section className="rounded-xl border border-[#e8e8e2] bg-white p-6">
        <h2 className="text-lg font-semibold tracking-[-0.01em]">Draft Replies</h2>
        <div className="mt-3 space-y-4">
          {(brief.brief_json?.draft_replies ?? []).map((reply, idx) => (
            <article key={`${reply.context}-${idx}`} className="rounded-lg border border-[#efefe8] bg-[#fafaf7] p-4">
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#7a7a72]">{reply.context}</p>
              <p className="mt-2 text-sm leading-7 text-[#44443f]">{reply.draft}</p>
            </article>
          ))}
        </div>
      </section>
    </BriefLayout>
  );
}
