export type Confidence = "low" | "medium" | "high";

export type CareerAction = {
  title: string;
  description: string;
  estimated_time_weeks: number | null;
  skills_to_build: string[];
  roadmap: string[];
};

export type ResumeAnalysisResponse = {
  overall_summary: string;
  strengths: string[];
  gaps: string[];
  gap_clarification_questions: string[];
  actions_required_permission: boolean;
  career_actions: CareerAction[];
  confidence: Confidence;
};

