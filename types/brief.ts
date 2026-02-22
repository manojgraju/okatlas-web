export type DecisionExplanation = {
  trigger?: string;
  signals?: string[];
  biases?: Record<string, number>;
  era_factor?: number;
  final_confidence?: number;
};

export type DecisionProposal = {
  id: string;
  title: string;
  description: string;
  confidence_score: number;
  status: "proposed" | "accepted" | "dismissed";
  explanation?: DecisionExplanation | null;
};

export type MorningBriefPayload = {
  id: string;
  user_id: string;
  brief_date: string;
  status: "generating" | "ready" | "failed";
  created_at: string;
  brief_json: {
    what_changed?: string;
    top_priorities?: string[];
    followups_at_risk?: string[];
    suggested_focus?: string;
    draft_replies?: Array<{
      context: string;
      draft: string;
    }>;
  };
  decisions?: DecisionProposal[];
};
