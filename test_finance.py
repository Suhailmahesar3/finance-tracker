import csv
import io
import os
import tempfile
import time
import unittest
from pathlib import Path
from unittest.mock import patch

import jwt
from streamlit.testing.v1 import AppTest

from auth import Auth, hash_password
from backend import Tracker
from database import Database
from finance import Finance, minor, summarize
from seed_demo import seed

SECRET = os.environ.get("VAULT_JWT_SECRET", "test-only-finance-vault-key-never-for-production").encode()
START, END = "2026-12-01", "2026-12-31"
PASSWORD = "Fictional-test-2026"

class FinanceTest(unittest.TestCase):
    def setUp(self):
        self.folder = tempfile.TemporaryDirectory()
        self.addCleanup(self.folder.cleanup)
        self.path = Path(self.folder.name) / "isolated.sqlite3"
        self.db = Database(self.path)
        self.auth = Auth(self.db, SECRET)
        self.finance = Finance(self.db, self.auth)
        self.alice = self.account("alice")
        self.bilal = self.account("bilal")

    def account(self, username):
        self.auth.register(username, PASSWORD)
        token = self.auth.login(username, PASSWORD)
        category = next(key for key, name in self.finance.categories(token).items() if name == "Groceries")
        return token, category

    def entry(self, account, amount, day=START, kind="Expense", description="Shop"):
        token, category = account
        return self.finance.save_entry(token, kind, amount, day, category, description)

    def test_amount_and_empty_boundary(self):
        for value in ("0", "-1", "NaN", "Infinity", "1.001", "", "1000000000.01"):
            with self.subTest(value=value), self.assertRaises(ValueError):
                minor(value)
        self.assertEqual(minor("0.01"), 1)
        self.assertEqual(minor("0", allow_zero=True), 0)
        self.assertEqual(summarize([])["net"], 0)

    def test_exact_totals_persistence_dates_and_categories(self):
        token, _ = self.alice
        self.entry(self.alice, "0.10")
        self.entry(self.alice, "0.20", END)
        self.entry(self.alice, "1.00", END, "Income")
        self.entry(self.alice, "200", "2027-01-01")
        saved = Finance(Database(self.path), self.auth).entries(token, START, END)
        result = summarize(saved)
        self.assertEqual((result["income"], result["expenses"], result["net"], result["savings"]), (100, 30, 70, 70))
        self.assertEqual(result["categories"], {"Groceries": 30})
        self.assertEqual(len(result["days"]), 2)
        with self.assertRaises(ValueError):
            self.entry(self.alice, 10, "2026-02-29")
        with self.assertRaises(ValueError):
            self.finance.entries(token, END, START)

    def test_budget_boundaries_and_update(self):
        token, category = self.alice
        for scope in (None, category):
            self.finance.save_budget(token, START, END, 10000, scope, 20)
        with self.assertRaises(ValueError):
            self.finance.save_budget(token, START, END, 0)
        item = self.entry(self.alice, 9999)
        for amount, expected in ((9999, "Within budget"), (10000, "At limit"), (10001, "Over budget")):
            self.finance.save_entry(token, "Expense", amount, START, category, entry_id=item)
            self.assertEqual([b["status"] for b in self.finance.budgets(token)], [expected, expected])
        self.finance.save_budget(token, START, END, 15000)
        rows = self.finance.budgets(token)
        self.assertEqual(len(rows), 2)
        self.assertEqual(next(b for b in rows if b["scope"] == "overall")["remaining"], 499900)

    def test_crud_and_category_integrity(self):
        token, category = self.alice
        added = self.finance.add_category(token, "Medical")
        with self.assertRaises(ValueError):
            self.finance.add_category(token, "medical")
        item = self.entry(self.alice, "8.88")
        self.finance.save_entry(token, "Income", "9.99", END, added, "Edit", item)
        updated = self.finance.entries(token, START, END)[0]
        self.assertEqual((updated["cents"], updated["category"], updated["kind"]), (999, added, "Income"))
        self.finance.delete_entry(token, item)
        self.assertFalse(self.finance.entries(token, START, END))

    def test_cross_account_reads_writes_and_exports(self):
        alice, alice_category = self.alice
        bilal, bilal_category = self.bilal
        item = self.entry(self.bilal, "123.45", description="Bilal only")
        self.finance.save_budget(bilal, START, END, 500, bilal_category)
        self.assertEqual(self.finance.entries(alice, START, END), [])
        self.assertEqual(self.finance.budgets(alice), [])
        self.assertNotIn("Bilal only", self.finance.export(alice, START, END))
        for operation in (
            lambda: self.finance.delete_entry(alice, item),
            lambda: self.finance.save_entry(alice, "Expense", 20, START, alice_category, entry_id=item),
            lambda: self.finance.save_entry(alice, "Expense", 20, START, bilal_category),
            lambda: self.finance.save_budget(alice, START, END, 20, bilal_category),
            lambda: self.finance.delete_budget(alice, str(bilal_category), START, END),
        ):
            with self.assertRaises(ValueError):
                operation()
        self.assertEqual(len(self.finance.entries(bilal, START, END)), 1)
        self.assertEqual(len(self.finance.budgets(bilal)), 1)

    def test_csv_period_and_cells(self):
        self.entry(self.alice, "10.25", description="=2+2")
        self.entry(self.alice, "15", "2027-01-01")
        report = list(csv.DictReader(io.StringIO(self.finance.export(self.alice[0], START, END))))
        self.assertEqual(len(report), 1)
        self.assertEqual(report[0]["Description"], "'=2+2")
        self.assertEqual(report[0]["Amount (PKR)"], "10.25")

    def test_auth_claims_passwords_logout_and_invalid_tokens(self):
        token, _ = self.alice
        claims = jwt.decode(token, SECRET, algorithms=["HS256"], issuer="finance-vault")
        self.assertGreater(claims["exp"], claims["iat"])
        self.assertIn("sub", claims)
        with self.db.connect() as conn:
            stored = conn.execute("SELECT password FROM users WHERE username='alice'").fetchone()[0]
        self.assertNotEqual(stored, PASSWORD)
        self.assertEqual(hash_password(PASSWORD, stored.split(":")[0]), stored)
        with self.assertRaises(ValueError):
            self.auth.login("alice", "wrong-password")
        with self.assertRaises(ValueError):
            self.auth.register(" ALICE ", PASSWORD)
        expired = jwt.encode(dict(claims, exp=int(time.time()) - 1), SECRET, algorithm="HS256")
        wrong = jwt.encode(claims, b"x" * 32, algorithm="HS256")
        missing = jwt.encode({"sub": claims["sub"], "iss": claims["iss"]}, SECRET, algorithm="HS256")
        self.auth.logout(token)
        for invalid in (None, "garbage", expired, wrong, missing, token):
            with self.subTest(invalid=bool(invalid)), self.assertRaises(PermissionError):
                self.finance.entries(invalid, START, END)

    def test_demo_has_two_users_and_cannot_overwrite(self):
        demo = Path(self.folder.name) / "demo.sqlite3"
        seed(demo)
        with self.assertRaises(FileExistsError):
            seed(demo)
        with Database(demo).connect() as conn:
            counts = conn.execute("""SELECT count(DISTINCT substr(day,1,7)), count(DISTINCT category)
                                     FROM entries GROUP BY owner""").fetchall()
        self.assertEqual([tuple(row) for row in counts], [(3, 4), (3, 4)])

    def test_tracker_bridge_and_conflicting_edits(self):
        tracker = Tracker(self.auth)
        token, _ = self.alice
        snapshot, version = tracker.load(token)
        snapshot["transactions"].append(dict(id="purchase", date=START, category="Groceries",
            description="Test", storageType="cash", type="expense", amount=15.25))
        tracker.save(token, version, snapshot)
        self.assertEqual(self.finance.entries(token, START, END)[0]["cents"], 1525)
        self.assertEqual(tracker.load(self.bilal[0])[0]["transactions"], [])
        with self.assertRaises(ValueError):
            tracker.save(token, version, snapshot)
        snapshot, version = tracker.load(token)
        self.assertEqual(snapshot["transactions"][0]["storageType"], "cash")
        snapshot["transactions"].clear()
        tracker.save(token, version, snapshot)
        self.assertEqual(self.finance.entries(token, START, END), [])

    def test_tracker_accounts_and_schedules(self):
        tracker = Tracker(self.auth)
        token = self.alice[0]
        snapshot, version = tracker.load(token)
        snapshot["buckets"] = [dict(id="loan", name="Fees", type="debt", target=90, startDate=START)]
        snapshot["recurring"] = [dict(id="monthly", name="Fees", nature="loan_repayment",
            bucketId="loan", amount=10, targetDateTime="2026-12-09T10:00")]
        tracker.save(token, version, snapshot)
        data, version = tracker.load(token)
        self.assertEqual(data["recurring"][0]["amount"], 10)
        data["buckets"].clear()
        with self.assertRaises(ValueError):
            tracker.save(token, version, data)
        self.assertEqual(tracker.load(token)[0]["buckets"][0]["name"], "Fees")
        self.auth.logout(token)
        with self.assertRaises(PermissionError):
            tracker.load(token)

    def test_streamlit_signed_in_views(self):
        with patch.dict(os.environ, {"VAULT_DB": str(self.path), "VAULT_JWT_SECRET": SECRET.decode()}):
            from runtime import services
            services.cache_clear()
            self.addCleanup(services.cache_clear)
            app = AppTest.from_file(str(Path(__file__).with_name("app.py"))).run()
            self.assertFalse(app.exception)
            app.text_input[0].set_value("alice")
            app.text_input[1].set_value(PASSWORD)
            app.button[0].click().run()
            self.assertFalse(app.exception)
            self.assertEqual(app.session_state["page"], "dashboard")
            self.assertFalse(app.radio)
            from datetime import date
            today = date.today()
            for category in (None, self.alice[1]):
                self.finance.save_budget(self.alice[0], today, today, 5000, category)
            app.run()
            self.assertFalse(app.exception)
            self.assertIn("Active Budgets", [h.value for h in app.subheader])
            app.session_state["page"] = "budgets"
            app.run()
            self.assertFalse(app.exception)
            self.assertIn("Save budget", [button.label for button in app.button])
            app.session_state["page"] = "reports"
            app.run()
            self.assertFalse(app.exception)
            app.text_input[0].set_value("10.25")
            app.text_input[1].set_value("UI purchase")
            next(button for button in app.button if button.label == "Save Record").click().run()
            self.assertFalse(app.exception)
            rows = self.finance.entries(self.alice[0], "1900-01-01", "2200-12-31")
            self.assertEqual([(row["cents"], row["description"]) for row in rows], [(1025, "UI purchase")])
            next(box for box in app.selectbox if box.label == "Transaction to edit or delete").select_index(1).run()
            self.assertFalse(app.exception)
            [field for field in app.text_input if field.label == "Amount (PKR)"][-1].set_value("12.50")
            [button for button in app.button if button.label == "Save Record"][-1].click().run()
            self.assertFalse(app.exception)
            self.assertEqual(self.finance.entries(self.alice[0], "1900-01-01", "2200-12-31")[0]["cents"], 1250)
            app.session_state["page"] = "statistics"
            app.run()
            self.assertFalse(app.exception)

if __name__ == "__main__":
    unittest.main()
