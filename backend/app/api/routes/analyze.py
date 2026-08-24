from __future__ import annotations

from fastapi import APIRouter, File, Form, HTTPException, UploadFile

from app.core.config import settings
from app.models.analysis import ResumeAnalysisResponse
from app.services.gemini import analyze_resume_with_gemini
from app.services.resume_text import extract_resume_text


router = APIRouter()


@router.post("/analyze", response_model=ResumeAnalysisResponse)
async def analyze_resume(
    file: UploadFile = File(..., description="Resume file (PDF or DOCX)."),
    target_role: str | None = Form(
        None, description="Optional target role to tailor the gap analysis."
    ),
    allow_actions: bool = Form(
        False,
        description="If true, generate and return career_actions. If false, return gaps only.",
    ),
):
    if not file:
        raise HTTPException(status_code=400, detail="Missing resume file.")

    if not file.content_type:
        raise HTTPException(status_code=400, detail="Could not detect resume content type.")

    data = await file.read()
    if not data:
        raise HTTPException(status_code=400, detail="Uploaded file is empty.")

    try:
        resume_text = extract_resume_text(
            data,
            file.content_type,
            char_limit=settings.resume_text_char_limit,
            filename=file.filename,
        )
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except Exception:
        raise HTTPException(status_code=400, detail="Failed to extract text from the uploaded resume.")

    if not resume_text.strip():
        raise HTTPException(status_code=400, detail="No readable text found in the uploaded resume.")

    if not settings.gemini_api_key:
        raise HTTPException(
            status_code=500,
            detail="Gemini API key is missing. Set GEMINI_API_KEY in your environment.",
        )

    try:
        result = analyze_resume_with_gemini(
            resume_text=resume_text,
            target_role=target_role,
            allow_actions=allow_actions,
            api_key=settings.gemini_api_key,
            model_name=settings.gemini_model,
        )
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Gemini analysis failed: {e}")

    return result

