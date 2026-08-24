from __future__ import annotations

from fastapi import APIRouter, HTTPException, Query

from app.models.proctoring import (
    ProctoringFlagRequest,
    ProctoringStatusResponse,
)
from app.services.proctoring_store import flag_student, get_status

router = APIRouter()


@router.get("/proctoring/status", response_model=ProctoringStatusResponse)
def proctoring_status(student_id: str = Query(..., min_length=1)) -> ProctoringStatusResponse:
    is_blocked, blocked_until, reason = get_status(student_id)
    return ProctoringStatusResponse(
        is_blocked=is_blocked,
        blocked_until=blocked_until,
        reason=reason,
    )


@router.post("/proctoring/flag", response_model=ProctoringStatusResponse)
def proctoring_flag(payload: ProctoringFlagRequest) -> ProctoringStatusResponse:
    if payload.student_id.strip() == "":
        raise HTTPException(status_code=400, detail="student_id is required.")

    if payload.reason.strip() == "":
        raise HTTPException(status_code=400, detail="reason is required.")

    is_blocked, blocked_until, reason = flag_student(
        payload.student_id, reason=payload.reason, duration_months=payload.duration_months
    )

    return ProctoringStatusResponse(
        is_blocked=is_blocked,
        blocked_until=blocked_until,
        reason=reason,
    )

