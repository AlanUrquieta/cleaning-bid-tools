"""Free independent bid sanity check; amounts in cents, margin in basis points.
Run: python bid-margin-check.py
Include all job costs before applying target margin. This is not a market price.
"""
def minimum_price(cost_cents, margin_bps):
    if type(cost_cents) is not int or cost_cents < 0 or type(margin_bps) is not int or not 0 <= margin_bps < 10000:
        raise ValueError('Use nonnegative integer cents and margin basis points below 10000')
    return (cost_cents * 10000 + (10000-margin_bps)-1)//(10000-margin_bps)

if __name__ == '__main__':
    import unittest
    class Tests(unittest.TestCase):
        def test_examples(self):
            for cost, margin, expected in [(8000,2000,10000),(100,3333,150),(0,5000,0),(123,0,123)]:
                self.assertEqual(minimum_price(cost,margin),expected)
        def test_invalid(self):
            for cost,margin in [(-1,0),(1,10000),(1,-1),(1.5,0),(True,0)]:
                with self.assertRaises(ValueError): minimum_price(cost,margin)
        def test_rounding(self):
            for cost in range(1,200):
                for margin in (0,1,2000,3333,9999):
                    p=minimum_price(cost,margin)
                    self.assertGreaterEqual(p*(10000-margin),cost*10000)
                    self.assertLess((p-1)*(10000-margin),cost*10000)
    unittest.main()
