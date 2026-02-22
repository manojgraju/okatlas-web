import { getApiBaseUrl, getConfiguredUserId } from "@/lib/config";
import type { MorningBriefPayload } from "@/types/brief";

async function backendFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${getApiBaseUrl()}${path}`, {
    ...init,
    cache: "no-store",
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers ?? {}),
    },
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Backend request failed (${response.status}): ${text}`);
  }

  return (await response.json()) as T;
}

export async function getLatestBrief(): Promise<MorningBriefPayload> {
  const userId = encodeURIComponent(getConfiguredUserId());
  return backendFetch<MorningBriefPayload>(`/brief/latest?user_id=${userId}`);
}

export async function acceptDecision(decisionId: string): Promise<{ id: string; status: string }> {
  return backendFetch<{ id: string; status: string }>(`/decision/${decisionId}/accept`, {
    method: "POST",
    body: JSON.stringify({}),
  });
}

export async function dismissDecision(decisionId: string): Promise<{ id: string; status: string }> {
  return backendFetch<{ id: string; status: string }>(`/decision/${decisionId}/dismiss`, {
    method: "POST",
    body: JSON.stringify({}),
  });
}
