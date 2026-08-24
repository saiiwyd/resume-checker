export type ProctoringStatusResponse = {
  is_blocked: boolean;
  blocked_until: string | null;
  reason: string | null;
};

