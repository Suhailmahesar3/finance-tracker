"""Create a standalone fictional dataset. Existing files are never overwritten."""
import argparse
import os
import secrets
from datetime import date
from pathlib import Path
from tempfile import TemporaryDirectory

from auth import Auth
from database import Database
from finance import Finance

def seed(destination):
    destination = Path(destination).resolve()
    destination.parent.mkdir(parents=True, exist_ok=True)
    if destination.exists():
        raise FileExistsError(f"Demo database already exists at {destination}")
    with TemporaryDirectory(dir=destination.parent) as folder:
        source = Path(folder) / "demo.sqlite3"
        db = Database(source)
        auth = Auth(db, secrets.token_bytes(32))
        finance = Finance(db, auth)
        today = date.today()
        this_month = today.year * 12 + today.month - 1
        for username, multiplier in [("demo_ayesha", 1), ("demo_bilal", 2)]:
            password = "VaultDemo-2026"
            auth.register(username, password)
            token = auth.login(username, password)
            categories = {name: key for key, name in finance.categories(token).items()}
            for delta in (2, 1, 0):
                year, month = divmod(this_month - delta, 12)
                first = date(year, month + 1, 1)
                next_year, next_month = divmod(this_month - delta + 1, 12)
                last = date.fromordinal(date(next_year, next_month + 1, 1).toordinal() - 1)
                cap = 18000 * multiplier
                for kind, name, amount, day in [
                    ("Income", "Salary", 65000 * multiplier, 1),
                    ("Expense", "Groceries", (9000 + delta * 600) * multiplier, 3),
                    ("Expense", "Transport", 3500 * multiplier, 7),
                    ("Expense", "Utilities", 5500 * multiplier, 12),
                ]:
                    actual_day = min(day, today.day) if delta == 0 else day
                    finance.save_entry(token, kind, amount, first.replace(day=actual_day),
                                       categories[name], f"Fictional demo · {name}")
                finance.save_budget(token, first, last, cap, savings=30000 * multiplier)
                finance.save_budget(token, first, last, 12000 * multiplier, categories["Groceries"])
            auth.logout(token)
        os.link(source, destination)

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("path", nargs="?", default="data/demo.sqlite3")
    try:
        seed(parser.parse_args().path)
    except FileExistsError as error:
        parser.exit(1, f"{error}\n")
