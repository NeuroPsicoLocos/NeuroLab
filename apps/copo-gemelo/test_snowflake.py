import unittest
from datetime import datetime, timezone, timedelta
from snowflake import empty, advance, validate, closest
class TestSnowflake(unittest.TestCase):
    def test_first_hour_and_idempotence(self):
        state=empty(); t=datetime(2026,12,26,18,17,tzinfo=timezone.utc)
        self.assertTrue(advance(state,t,lambda n: 7))
        self.assertFalse(advance(state,t+timedelta(minutes=29),lambda n: self.fail("unexpected RNG")))
        self.assertIsNone(state["draws"][0]["distance"])
        validate(state)
    def test_nearest_and_continue_after_match(self):
        s=empty(); t=datetime(2026,12,26,18,17,tzinfo=timezone.utc)
        for i,v in enumerate([0, 3, 7, 3]):
            self.assertTrue(advance(s,t+timedelta(hours=i),lambda n:v))
        self.assertEqual([(r["nearest"],r["distance"]) for r in s["draws"]],[(None,None),(1,2),(2,1),(2,0)])
        self.assertTrue(advance(s,t+timedelta(hours=5),lambda n:3))
        self.assertEqual(s["draws"][-1]["distance"],0)
        self.assertEqual(len(s["draws"]),5)
        validate(s)
    def test_no_backfill(self):
        s=empty(); t=datetime(2026,12,26,18,17,tzinfo=timezone.utc)
        advance(s,t,lambda n:0);advance(s,t+timedelta(hours=4),lambda n:255)
        self.assertEqual(len(s["draws"]),2);validate(s)
    def test_reject_inconsistent(self):
        s=empty(); t=datetime(2026,12,26,18,17,tzinfo=timezone.utc)
        advance(s,t,lambda n:0);s["draws"][0]["distance"]=0
        with self.assertRaises(AssertionError): validate(s)
if __name__=="__main__":unittest.main()
