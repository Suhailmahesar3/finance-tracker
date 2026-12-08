import csv
import io
import sqlite3
from collections import defaultdict
from datetime import date
from decimal import Decimal, InvalidOperation

def minor(amount, allow_zero=False):
    try:
        value = Decimal(str(amount).strip())
        if not value.is_finite() or not (0 if allow_zero else Decimal("0.01")) <= value <= 1_000_000_000:
            raise ValueError
        rounded = value.quantize(Decimal("0.01"))
        if value != rounded:
            raise ValueError
        return int(rounded * 100)
    except (InvalidOperation, ValueError):
        raise ValueError("Enter a valid PKR amount with at most two decimal places.") from None

def money(cents):
    return f"{Decimal(cents) / 100:,.2f}"

def iso(value):
    if type(value) is date:
        return value.isoformat()
    try:
        result = date.fromisoformat(value)
        if result.isoformat() == value:
            return value
    except (TypeError, ValueError):
        pass
    raise ValueError("Enter a valid date.")

def period(start, end):
    first, last = iso(start), iso(end)
    if first > last:
        raise ValueError("The end date must be on or after the start date.")
    return first, last

def summarize(rows):
    totals = {"Income": 0, "Expense": 0}
    categories = defaultdict(int)
    days = defaultdict(lambda: {"Income": 0, "Expense": 0})
    for row in rows:
        kind = row["kind"]
        totals[kind] += row["cents"]
        days[row["day"]][kind] += row["cents"]
        if kind == "Expense":
            categories[row["name"]] += row["cents"]
    net = totals["Income"] - totals["Expense"]
    return dict(income=totals["Income"], expenses=totals["Expense"], net=net, savings=max(0, net),
                categories=dict(categories), days=dict(sorted(days.items())))

class Finance:
    def __init__(self, db, auth):
        self.db, self.auth = db, auth

    def categories(self, token):
        with self.db.connect() as conn:
            owner = self.auth.owner(conn, token)
            return dict(conn.execute("SELECT id,name FROM categories WHERE owner=? ORDER BY name", (owner,)))

    def add_category(self, token, name):
        name = name.strip()
        if not 1 <= len(name) <= 60:
            raise ValueError("Enter a category name of 1–60 characters.")
        with self.db.connect() as conn:
            owner = self.auth.owner(conn, token)
            try:
                return conn.execute("INSERT INTO categories(owner,name) VALUES (?,?)", (owner, name)).lastrowid
            except sqlite3.IntegrityError:
                raise ValueError("That category already exists.") from None

    def save_entry(self, token, kind, amount, day, category, description="", entry_id=None):
        if kind not in ("Income", "Expense") or len(description) > 300:
            raise ValueError("Select a transaction type and keep the description within 300 characters.")
        values = (category, kind, minor(amount), iso(day), description.strip())
        with self.db.connect() as conn:
            owner = self.auth.owner(conn, token)
            self._category(conn, owner, category)
            if entry_id is None:
                return conn.execute(
                    "INSERT INTO entries(owner,category,kind,cents,day,description) VALUES (?,?,?,?,?,?)",
                    (owner, *values)).lastrowid
            result = conn.execute(
                "UPDATE entries SET category=?,kind=?,cents=?,day=?,description=? WHERE owner=? AND id=?",
                (*values, owner, entry_id))
            if not result.rowcount:
                raise ValueError("Transaction unavailable.")
            return entry_id

    def delete_entry(self, token, entry_id):
        with self.db.connect() as conn:
            owner = self.auth.owner(conn, token)
            if not conn.execute("DELETE FROM entries WHERE owner=? AND id=?", (owner, entry_id)).rowcount:
                raise ValueError("Transaction unavailable.")

    def entries(self, token, start, end):
        bounds = period(start, end)
        with self.db.connect() as conn:
            owner = self.auth.owner(conn, token)
            return [dict(row) for row in conn.execute(
                """SELECT e.*, c.name FROM entries e JOIN categories c
                   ON c.id=e.category AND c.owner=e.owner
                   WHERE e.owner=? AND e.day BETWEEN ? AND ? ORDER BY e.day DESC,e.id DESC""",
                (owner, *bounds))]

    @staticmethod
    def _category(conn, owner, category):
        if not conn.execute("SELECT 1 FROM categories WHERE owner=? AND id=?", (owner, category)).fetchone():
            raise ValueError("Category unavailable.")

    def save_budget(self, token, start, end, amount, category=None, savings=0):
        first, last = period(start, end)
        scope = "overall" if category is None else str(category)
        cents, target = minor(amount), minor(savings, allow_zero=True)
        with self.db.connect() as conn:
            owner = self.auth.owner(conn, token)
            if category is not None:
                self._category(conn, owner, category)
            conn.execute(
                """INSERT INTO budgets VALUES (?,?,?,?,?,?,?)
                   ON CONFLICT(owner,scope,first,last) DO UPDATE SET cents=excluded.cents,savings=excluded.savings""",
                (owner, scope, first, last, category, cents, target))

    def delete_budget(self, token, scope, start, end):
        first, last = period(start, end)
        with self.db.connect() as conn:
            owner = self.auth.owner(conn, token)
            if not conn.execute("DELETE FROM budgets WHERE owner=? AND scope=? AND first=? AND last=?",
                                (owner, scope, first, last)).rowcount:
                raise ValueError("Budget unavailable.")

    def budgets(self, token):
        with self.db.connect() as conn:
            owner = self.auth.owner(conn, token)
            rows = conn.execute(
                """SELECT b.*, COALESCE(c.name,'Overall') AS name,
                   COALESCE(SUM(CASE WHEN e.kind='Expense' AND (b.category IS NULL OR e.category=b.category)
                       THEN e.cents ELSE 0 END),0) AS spent,
                   COALESCE(SUM(CASE WHEN e.kind='Income' THEN e.cents ELSE -e.cents END),0) AS net
                   FROM budgets b LEFT JOIN categories c ON c.id=b.category AND c.owner=b.owner
                   LEFT JOIN entries e ON e.owner=b.owner AND e.day BETWEEN b.first AND b.last
                   WHERE b.owner=? GROUP BY b.owner,b.scope,b.first,b.last ORDER BY b.first DESC,b.scope""",
                (owner,))
            return [dict(row, remaining=row["cents"] - row["spent"],
                         utilization=100 * row["spent"] / row["cents"],
                         status=("Over budget" if row["spent"] > row["cents"] else
                                 "At limit" if row["spent"] == row["cents"] else "Within budget")) for row in rows]

    def export(self, token, start, end):
        out = io.StringIO(newline="")
        writer = csv.writer(out)
        writer.writerow(["Date", "Type", "Category", "Description", "Amount (PKR)"])
        for row in self.entries(token, start, end):
            writer.writerow([row["day"], row["kind"], spreadsheet_text(row["name"]),
                             spreadsheet_text(row["description"]), money(row["cents"]).replace(",", "")])
        return out.getvalue()

def spreadsheet_text(value):
    return "'" + value if value.lstrip().startswith(("=", "+", "-", "@")) or value.startswith(("\t", "\r", "\n")) else value
