from logic import evaluate_availability
from output import render_decision

import unittest

from logic import FIXED_BOOKINGS, evaluate_availability


class SIS06FeatureTests(unittest.TestCase):

    def test_T1_normal_available(self):
        result = evaluate_availability(690, 750, 540, False)
        self.assertTrue(result.is_available)
        self.assertEqual(result.reason_code, "available")

    def test_T2_overlap(self):
        result = evaluate_availability(630, 690, 540, False)
        self.assertFalse(result.is_available)
        self.assertEqual(result.reason_code, "overlap")

    def test_T3_exactly_120_minutes(self):
        result = evaluate_availability(660, 780, 540, False)
        self.assertTrue(result.is_available)
        self.assertEqual(result.reason_code, "available")

    def test_T4_touching_B2_is_allowed(self):
        result = evaluate_availability(780, 840, 540, False)
        self.assertTrue(result.is_available)
        self.assertEqual(result.reason_code, "available")

    def test_T5_invalid_wrong_type(self):
        result = evaluate_availability("700", 760, 540, False)
        self.assertFalse(result.is_available)
        self.assertEqual(result.reason_code, "invalid_input")

    def test_T6_repeated_does_not_mutate_bookings(self):
        before = FIXED_BOOKINGS
        first = evaluate_availability(690, 750, 540, False)
        second = evaluate_availability(690, 750, 540, False)

        self.assertEqual(first.reason_code, "available")
        self.assertEqual(second.reason_code, "available")
        self.assertEqual(FIXED_BOOKINGS, before)

    def test_T7_blocked_room(self):
        result = evaluate_availability(690, 750, 540, True)
        self.assertFalse(result.is_available)
        self.assertEqual(result.reason_code, "room_blocked")

    def test_T8_starts_now(self):
        result = evaluate_availability(540, 600, 540, False)
        self.assertFalse(result.is_available)
        self.assertEqual(result.reason_code, "past_time")


if __name__ == "__main__":
    unittest.main()


# SIS06_REVIEW_FIX_TESTS
class TestReviewFixes(unittest.TestCase):
    # Tests added after the read-only AI review.

    def test_review_f4_invalid_blocked_type(self):
        decision = evaluate_availability(690, 750, 540, "false")
        rendered = render_decision(decision)
        self.assertIn("isAvailable=false", rendered)
        self.assertIn("reasonCode=invalid_input", rendered)

    def test_review_f4_now_out_of_range(self):
        decision = evaluate_availability(690, 750, 1441, False)
        rendered = render_decision(decision)
        self.assertIn("isAvailable=false", rendered)
        self.assertIn("reasonCode=invalid_input", rendered)

    def test_review_f7_output_contract(self):
        decision = evaluate_availability(690, 750, 540, False)
        rendered = render_decision(decision)
        self.assertIn("isAvailable=true", rendered)
        self.assertIn("reasonCode=available", rendered)
        self.assertIn("message=Room A-101 is available.", rendered)
