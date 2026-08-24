from __future__ import annotations

from datetime import datetime
from typing import Literal

from pydantic import BaseModel, Field


class ProctoringStatusResponse(BaseModel):
    is_blocked: bool
    blocked_until: datetime | None = None
    reason: str | None = None


class ProctoringFlagRequest(BaseModel):
    student_id: str = Field(..., min_length=1)
    reason: str = Field(..., min_length=1)
    # When omitted, we block for a random 2-3 month duration.
    duration_months: int | None = Field(
        None, ge=1, le=6, description="Optional override for lock duration in months."
    )
    severity: Literal["warning", "cheating"] = "cheating"

