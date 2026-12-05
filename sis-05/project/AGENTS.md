# Purpose

This project is a small deterministic booking availability checker.

# Architecture

- booking.py contains booking validation and availability logic.
- test_booking.py contains automated unit tests.
- original/booking_v1.py is an earlier reference version.
- README.md explains setup and commands.

# Setup

Use Python 3. No third-party dependencies are required.

# Safe commands

- python -m unittest -v
- python -m py_compile booking.py test_booking.py
- python booking.py
- git diff -- sis-05/project

# Coding conventions

- Use clear Python names and small functions.
- Keep booking rules deterministic.
- Avoid hidden side effects.
- Prefer standard-library solutions.
- Keep changes focused.
- Do not edit original/booking_v1.py unless explicitly required.

# Test expectations

Before completing a change:

1. Run python -m unittest -v.
2. All existing tests must pass.
3. Add a targeted test when fixing a correctness risk.
4. Run python -m py_compile booking.py test_booking.py.
5. Review the diff.

The baseline contains 21 passing tests.

# Forbidden actions

- Never commit secrets, passwords, API keys, tokens, .env files, or personal data.
- Never deploy to production without explicit human approval.
- Never run destructive commands such as rm -rf, git reset --hard, or force-push.
- Never add, remove, or upgrade dependencies without human review.
