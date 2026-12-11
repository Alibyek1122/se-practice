from logic import Decision


def render_decision(decision: Decision) -> str:
    """Convert the deterministic decision into user-facing output."""
    return (
        f"isAvailable={str(decision.is_available).lower()}\n"
        f"reasonCode={decision.reason_code}\n"
        f"message={decision.message}"
    )
