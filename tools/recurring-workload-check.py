"""Free recurring cleaning workload check. No market-rate assumptions.
Run python tools/recurring-workload-check.py to execute self-tests.
Use annual scheduled visits (subtract known closures), crew size and elapsed
minutes per visit. Results are labor hours, not elapsed hours.
"""
from fractions import Fraction

def monthly_labor_hours(visits_per_year, crew_size, minutes_per_visit):
    for value in (visits_per_year, crew_size, minutes_per_visit):
        if type(value) is not int or value < 0:
            raise ValueError("Use nonnegative whole numbers")
    if crew_size == 0:
        raise ValueError("Crew size must be positive")
    return Fraction(visits_per_year * crew_size * minutes_per_visit, 720)

if __name__ == "__main__":
    import unittest
    class Tests(unittest.TestCase):
        def test_weekly(self):
            self.assertEqual(monthly_labor_hours(52, 2, 90), 13)
        def test_five_days(self):
            self.assertEqual(monthly_labor_hours(260, 1, 60), Fraction(65,3))
        def test_closures(self):
            self.assertEqual(monthly_labor_hours(250, 2, 72), 50)
        def test_zero(self):
            self.assertEqual(monthly_labor_hours(0, 1, 60), 0)
        def test_invalid(self):
            for args in [(-1,1,60),(52,0,60),(52,1,-1),(52,True,60),(52,1,1.5)]:
                with self.assertRaises(ValueError):
                    monthly_labor_hours(*args)
    unittest.main()
