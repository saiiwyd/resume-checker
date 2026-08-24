from __future__ import annotations

import io
from typing import Optional

from pypdf import PdfReader
from docx import Document


def extract_text_from_pdf_bytes(data: bytes, *, char_limit: Optional[int] = None) -> str:
    reader = PdfReader(io.BytesIO(data))
    parts: list[str] = []
    for page in reader.pages:
        text = page.extract_text() or ""
        if text:
            parts.append(text)
        if char_limit is not None and sum(len(p) for p in parts) >= char_limit:
            break
    text = "\n".join(parts).strip()
    if char_limit is not None:
        text = text[:char_limit]
    return text


def extract_text_from_docx_bytes(data: bytes, *, char_limit: Optional[int] = None) -> str:
    doc = Document(io.BytesIO(data))
    parts: list[str] = []
    current_len = 0
    for p in doc.paragraphs:
        t = p.text.strip()
        if not t:
            continue
        parts.append(t)
        current_len += len(t)
        if char_limit is not None and current_len >= char_limit:
            break
    text = "\n".join(parts).strip()
    if char_limit is not None:
        text = text[:char_limit]
    return text


def extract_resume_text(
    data: bytes,
    content_type: str | None,
    *,
    char_limit: int,
    filename: str | None = None,
) -> str:
    content_type = (content_type or "").lower()
    filename_l = (filename or "").lower()

    if "pdf" in content_type:
        return extract_text_from_pdf_bytes(data, char_limit=char_limit)

    if "pdf" in filename_l:
        return extract_text_from_pdf_bytes(data, char_limit=char_limit)

    # Browser often reports the full docx mime type.
    if "wordprocessingml" in content_type or "docx" in content_type:
        return extract_text_from_docx_bytes(data, char_limit=char_limit)

    if "docx" in filename_l:
        return extract_text_from_docx_bytes(data, char_limit=char_limit)

    # Fallback: try both heuristically based on file magic is not implemented here.
    raise ValueError(
        f"Unsupported resume content type: {content_type or 'unknown'} (filename: {filename or 'unknown'})"
    )

