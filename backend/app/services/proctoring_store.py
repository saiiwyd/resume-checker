from __future__ import annotations

import random
from dataclasses import dataclass
from datetime import datetime, timedelta, timezone


@dataclass(frozen=True)
class BlockInfo:
    blocked_until: datetime
    reason: str


_blocks: dict[str, BlockInfo] = {}


def _now_utc() -> datetime:
    return datetime.now(timezone.utc)


def _add_months_approx(dt: datetime, months: int) -> datetime:
    # Simple approximation: 1 month ~= 30 days.
    return dt + timedelta(days=months * 30)


def get_status(student_id: str) -> tuple[bool, datetime | None, str | None]:
    info = _blocks.get(student_id)
    if not info:
        return False, None, None

    if info.blocked_until <= _now_utc():
        _blocks.pop(student_id, None)
        return False, None, None

    return True, info.blocked_until, info.reason


def flag_student(student_id: str, *, reason: str, duration_months: int | None) -> tuple[bool, datetime, str]:
    if not duration_months:
        duration_months = random.choice([2, 3])

    if duration_months < 1:
        duration_months = 2

    blocked_until = _add_months_approx(_now_utc(), duration_months)
    _blocks[student_id] = BlockInfo(blocked_until=blocked_until, reason=reason)
    return True, blocked_until, reason

