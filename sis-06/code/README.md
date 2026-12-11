# SIS 06 - Booking Availability Checker

This is the code-based implementation of the Room A-101 availability feature.

## Structure

- validation.py - validates feature inputs
- logic.py - applies deterministic booking rules
- output.py - creates user-facing output
- demo.py - command-line demonstration
- test_sis06_feature.py - SIS 06 T1-T8 tests
- test_booking.py - baseline regression tests

## Run

python demo.py 690 750 540 false

## Run all tests

python -m unittest -v

## Run SIS 06 feature tests only

python -m unittest -v test_sis06_feature

## Syntax check

python -m py_compile validation.py logic.py output.py demo.py test_sis06_feature.py

No third-party Python dependencies are required.
