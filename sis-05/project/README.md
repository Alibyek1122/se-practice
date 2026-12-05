# Booking Availability Checker

A small Python project that checks whether a booking request can be accepted under deterministic booking rules.

## Requirements

- Python 3
- No third-party dependencies

## Files

- booking.py - booking validation and availability logic
- test_booking.py - unit tests
- original/booking_v1.py - earlier reference version
- AGENTS.md - instructions for coding agents

## Run the tests

Command: python -m unittest -v

## Syntax check

Command: python -m py_compile booking.py test_booking.py

## Run the module

Command: python booking.py

No third-party package installation is required because the project uses only the Python standard library.

## Continuous integration

The repository workflow `.github/workflows/sis-05.yml` runs the unit tests and syntax check for SIS 05.
