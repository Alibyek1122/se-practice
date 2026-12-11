from dataclasses import dataclass


@dataclass(frozen=True)
class ValidatedRequest:
    start: int
    end: int
    now: int
    blocked: bool


def validate_request(start, end, now, blocked):
    """Validate the public feature inputs."""

    if any(type(value) is not int for value in (start, end, now)):
        return None, "Start, end and now must be integer minutes."

    if type(blocked) is not bool:
        return None, "Blocked must be true or false."

    if not (0 <= start < end <= 1440):
        return None, "Use a valid same-day interval: 0 <= start < end <= 1440."

    if not (0 <= now <= 1440):
        return None, "Current time must be between 0 and 1440."

    return ValidatedRequest(start, end, now, blocked), None
