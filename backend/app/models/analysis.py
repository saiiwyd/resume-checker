from typing import List, Literal, Optional

from pydantic import BaseModel, Field


class CareerAction(BaseModel):
    title: str = Field(..., description="Short name of the action.")
    description: str = Field(..., description="What the student should do, in plain language.")
    estimated_time_weeks: Optional[int] = Field(
        None, description="Rough time expectation to complete this action."
    )
    skills_to_build: List[str] = Field(
        default_factory=list,
        description="Concrete skills the action helps build.",
    )
    roadmap: List[str] = Field(
        default_factory=list,
        description="Ordered mini-steps for the student to follow.",
    )


class ResumeAnalysisResponse(BaseModel):
    overall_summary: str = Field(..., description="High-level summary of fit and gaps.")
    strengths: List[str] = Field(default_factory=list, description="Key strengths found in the resume.")
    gaps: List[str] = Field(default_factory=list, description="Missing skills/experience relevant to the target role.")
    gap_clarification_questions: List[str] = Field(
        default_factory=list,
        description="Questions to ask the student to clarify/confirm gaps.",
    )
    actions_required_permission: bool = Field(
        True,
        description="If true, the frontend should show actions only after the user opts in.",
    )
    career_actions: List[CareerAction] = Field(
        default_factory=list,
        description="Skill roadmap actions. May be shown after permission is granted.",
    )
    confidence: Literal["low", "medium", "high"] = Field(
        "medium",
        description="Rough confidence based on how much evidence the resume provides.",
    )

