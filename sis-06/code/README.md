# SIS 06 - Booking Availability Checker

Code-based implementation of the Room A-101 availability feature.

## Structure

- `validation.py` - input validation
- `logic.py` - deterministic availability rules
- `output.py` - user-facing output
- `demo.py` - command-line demo
- `test_sis06_feature.py` - T1-T8 plus review regression tests
- `test_booking.py` - baseline regression tests

## Commands

```bash
python demo.py 690 750 540 false
python -m unittest -v test_sis06_feature
python -m unittest -v
python -m py_compile validation.py logic.py output.py demo.py test_sis06_feature.py
```

No third-party Python dependencies are required.
