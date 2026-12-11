import sys

from logic import FIXED_BOOKINGS, evaluate_availability
from output import render_decision


def parse_integer(value):
    try:
        return int(value)
    except ValueError:
        return value


def parse_boolean(value):
    lowered = value.lower()
    if lowered == "true":
        return True
    if lowered == "false":
        return False
    return value


def main():
    if len(sys.argv) != 5:
        print("Usage: python demo.py START END NOW BLOCKED")
        raise SystemExit(1)

    start = parse_integer(sys.argv[1])
    end = parse_integer(sys.argv[2])
    now = parse_integer(sys.argv[3])
    blocked = parse_boolean(sys.argv[4])

    print("Room A-101")
    print("Fixed bookings:", FIXED_BOOKINGS)
    print(render_decision(evaluate_availability(start, end, now, blocked)))


if __name__ == "__main__":
    main()
