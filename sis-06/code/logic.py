from dataclasses import dataclass

from validation import validate_request


ROOM = "Room A-101"
FIXED_BOOKINGS = ((600, 660), (840, 900))


@dataclass(frozen=True)
class Decision:
    is_available: bool
    reason_code: str
    message: str


def evaluate_availability(start, end, now, blocked):
    request, validation_error = validate_request(start, end, now, blocked)

    if validation_error:
        return Decision(False, "invalid_input", validation_error)

    if request.start <= request.now:
        return Decision(
            False,
            "past_time",
            "The booking must start later than the current time.",
        )

    if request.end - request.start > 120:
        return Decision(
            False,
            "too_long",
            "A booking may last at most 120 minutes.",
        )

    if request.blocked:
        return Decision(
            False,
            "room_blocked",
            f"{ROOM} is blocked.",
        )

    for booked_start, booked_end in FIXED_BOOKINGS:
        if request.start < booked_end and request.end > booked_start:
            return Decision(
                False,
                "overlap",
                "The requested interval overlaps an existing booking.",
            )

    return Decision(
        True,
        "available",
        f"{ROOM} is available.",
    )
