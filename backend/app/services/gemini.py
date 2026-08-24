from __future__ import annotations

import json
from typing import Any

import google.generativeai as genai

from app.models.analysis import ResumeAnalysisResponse


def _build_prompt(*, target_role: str | None, allow_actions: bool) -> str:
    role_context = (
        f"Target role: {target_role}." if target_role and target_role.strip() else "Target role: not specified."
    )

    return f"""
You are an expert career coach and hiring analyst.

Your task:
1) Parse the resume text.
2) Identify strengths and skill gaps relevant to the target role.
3) Respect the permission gate:
   - If allow_actions is false: generate gaps only and set career_actions to [].
   - If allow_actions is true: generate career_actions as a skill roadmap.

{role_context}

Permission gate:
- allow_actions = {str(allow_actions).lower()}

Output requirements:
- Return ONLY valid JSON (no markdown, no commentary).
- Use the following schema exactly:
{{
  "overall_summary": string,
  "strengths": string[],
  "gaps": string[],
  "gap_clarification_questions": string[],
  "actions_required_permission": true,
  "career_actions": [
    {{
      "title": string,
      "description": string,
      "estimated_time_weeks": integer|null,
      "skills_to_build": string[],
      "roadmap": string[]
    }}
  ],
  "confidence": "low"|"medium"|"high"
}}

Notes:
- Keep gaps concrete (skills, tools, and evidence missing).
- Career actions should be practical and measurable.
- If the resume is thin, set confidence to "low" and keep actions minimal.
- Always set "actions_required_permission" to true.
""".strip()


def analyze_resume_with_gemini(
    *,
    resume_text: str,
    target_role: str | None,
    allow_actions: bool,
    api_key: str,
    model_name: str,
) -> ResumeAnalysisResponse:
    genai.configure(api_key=api_key)
    prompt = _build_prompt(target_role=target_role, allow_actions=allow_actions)

    # Gemini can handle large contexts; still keep it as the core of the prompt.
    user_message = f"Resume text:\n{resume_text}"

    # Retry with known aliases if the requested model is not available
    # for the API key / API version (common with moving model names).
    model_candidates = [
        model_name,
        "gemini-flash-latest",
        "gemini-1.5-flash-latest",
        "gemini-2.0-flash",
        "gemini-2.0-flash-lite",
    ]

    last_error: Exception | None = None
    for candidate in model_candidates:
        if not candidate:
            continue
        try:
            model = genai.GenerativeModel(candidate)
            response = model.generate_content(
                [prompt, user_message],
                generation_config={"temperature": 0.4},
            )

            text = getattr(response, "text", None) or ""
            text = text.strip()

            # The model should output pure JSON, but we defensively parse the first JSON block.
            try:
                payload = json.loads(text)
            except json.JSONDecodeError:
                start = text.find("{")
                end = text.rfind("}")
                if start == -1 or end == -1 or end <= start:
                    raise
                payload = json.loads(text[start : end + 1])

            # Enforce permission gate server-side to prevent accidental leakage.
            if not allow_actions:
                payload["actions_required_permission"] = True
                payload["career_actions"] = []

            return ResumeAnalysisResponse.model_validate(payload)
        except Exception as e:
            last_error = e
            msg = str(e).lower()
            # Only retry for model-not-found style errors.
            if "not found" in msg or "404" in msg or "notfound" in msg:
                continue
            raise

    # If we exhausted candidates, surface the last error.
    assert last_error is not None
    raise last_error

