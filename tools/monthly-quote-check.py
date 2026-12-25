from fractions import Fraction

def quote(visits, crew, minutes, hourly_cents, other_monthly_cents, margin_bps):
    """Return minimum monthly quote in cents; all inputs are whole numbers."""
    vals=(visits,crew,minutes,hourly_cents,other_monthly_cents,margin_bps)
    if any(type(v) is not int or v<0 for v in vals) or crew==0 or margin_bps>=10000:
        raise ValueError('Invalid inputs')
    cost=Fraction(visits*crew*minutes*hourly_cents,720)+other_monthly_cents
    price=cost*10000/(10000-margin_bps)
    return -(-price.numerator//price.denominator)

if __name__=='__main__':
    import unittest
    class Tests(unittest.TestCase):
        def test_weekly(self): self.assertEqual(quote(52,2,90,2000,4000,2500),40000)
        def test_fraction(self): self.assertEqual(quote(1,1,1,1,0,0),1)
        def test_zero(self): self.assertEqual(quote(0,1,60,2000,0,0),0)
        def test_invalid(self):
            for args in [(1,0,1,1,1,0),(1,1,1,1,1,10000),(True,1,1,1,1,0)]:
                with self.assertRaises(ValueError): quote(*args)
        def test_rounding(self):
            for visits in range(1,261):
                for margin in (0,2000,3333,9999):
                    p=quote(visits,2,37,2345,1000,margin)
                    cost=Fraction(visits*2*37*2345,720)+1000
                    self.assertGreaterEqual(p*(10000-margin),cost*10000)
                    self.assertLess((p-1)*(10000-margin),cost*10000)
    unittest.main()
