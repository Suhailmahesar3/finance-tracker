"""Authenticated adapter between the recovered React view and the SQLite ledger."""
import hashlib
import json
from datetime import datetime
from finance import iso, minor

SCHEMA = """
CREATE TABLE IF NOT EXISTS tracker_state (
    owner INTEGER PRIMARY KEY REFERENCES users(id), payload TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS tracker_links (
    owner INTEGER NOT NULL REFERENCES users(id),
    external_id TEXT NOT NULL, entry_id INTEGER UNIQUE REFERENCES entries(id) ON DELETE CASCADE,
    method TEXT NOT NULL, PRIMARY KEY(owner, external_id)
);
"""

def digest(snapshot):
    raw = json.dumps(snapshot, sort_keys=True, ensure_ascii=False).encode()
    return hashlib.sha256(raw).hexdigest()

def clean_string(value, maximum=300):
    if not isinstance(value, str) or not value.strip() or len(value) > maximum:
        raise ValueError("Check the name, category or description.")
    return value.strip()

def unique_records(items):
    records = {}
    if not isinstance(items, list):
        raise ValueError("Invalid list.")
    for item in items:
        if not isinstance(item, dict):
            raise ValueError("Invalid record.")
        key = clean_string(item.get("id"), 100)
        if key in records:
            raise ValueError("Duplicate record.")
        records[key] = item
    return records

def amount(value, zero=False):
    # JavaScript sometimes sends a few extra digits after subtraction.
    if isinstance(value, float) and abs(value-round(value, 2)) < 1e-8:
        value = round(value, 2)
    return minor(value, allow_zero=zero)

def validate(data):
    clean_string(data["displayName"], 100)
    buckets = unique_records(data["buckets"])
    for item in buckets.values():
        clean_string(item["name"])
        if item["type"] not in ("debt", "saving", "debit"):
            raise ValueError("Invalid account type.")
        item["target"] = amount(item["target"], True) / 100
        if item.get("startDate"):
            iso(item["startDate"])
    for item in unique_records(data["recurring"]).values():
        clean_string(item["name"])
        item["amount"] = amount(item["amount"]) / 100
        datetime.fromisoformat(item["targetDateTime"])
        if item["nature"] not in ("loan_repayment", "bills", "expense"):
            raise ValueError("Invalid schedule.")
        if item.get("bucketId") and buckets.get(item["bucketId"], {}).get("type") != "debt":
            raise ValueError("Invalid scheduled account.")
    links = {"debt_received":"debt", "debt_payment":"debt", "saving":"saving", "debit_recovery":"debit"}
    for item in unique_records(data["transactions"]).values():
        kind = item["type"]
        if kind in links:
            if buckets.get(item.get("bucketId"), {}).get("type") != links[kind]:
                raise ValueError("Invalid linked account.")
            item["bucketName"] = buckets[item["bucketId"]]["name"]
        elif kind not in ("income","expense") or item.get("bucketId"):
            raise ValueError("Invalid transaction type.")
        item["amount"] = amount(item["amount"]) / 100
        iso(item["date"][:10])
        datetime.fromisoformat(item["date"])
        if item["storageType"] not in ("cash", "digital"):
            raise ValueError("Invalid payment method.")
        item["category"] = clean_string(item["category"], 60)
        if not isinstance(item["description"], str) or len(item["description"]) > 300:
            raise ValueError("Invalid description.")

class Tracker:
    def __init__(self, auth):
        self.auth = auth
        with auth.db.connect() as conn:
            conn.executescript(SCHEMA)

    def _read(self, conn, owner):
        name = conn.execute("SELECT username FROM users WHERE id=?", (owner,)).fetchone()[0]
        row = conn.execute("SELECT payload FROM tracker_state WHERE owner=?", (owner,)).fetchone()
        data = json.loads(row[0]) if row else dict(displayName=name,buckets=[],recurring=[],transactions=[])
        ids = {}
        for row in conn.execute("""SELECT e.*, c.name, l.external_id, l.method FROM entries e
            JOIN categories c ON c.id=e.category AND c.owner=e.owner
            LEFT JOIN tracker_links l ON l.entry_id=e.id AND l.owner=e.owner
            WHERE e.owner=? ORDER BY e.id DESC""", (owner,)):
            key = row["external_id"] or f'legacy-{row["id"]}'
            ids[key] = row["id"]
            data["transactions"].append(dict(id=key, type=row["kind"].lower(), amount=row["cents"]/100,
                storageType=row["method"] or "digital", category=row["name"], date=row["day"]+"T00:00:00.000Z",
                description=row["description"], bucketId=None,bucketName=None))
        data["transactions"].sort(key=lambda item:item["date"], reverse=True)
        return data, ids

    def load(self, token):
        with self.auth.db.connect() as conn:
            conn.execute("BEGIN")
            owner = self.auth.owner(conn,token)
            data, _ = self._read(conn,owner)
            return data, digest(data)

    def save(self, token, version, data):
        with self.auth.db.connect() as conn:
            conn.execute("BEGIN IMMEDIATE")
            owner = self.auth.owner(conn,token)
            old, ids = self._read(conn,owner)
            if digest(old) != version:
                raise ValueError("Another view changed the ledger. Reload it before editing.")
            validate(data)
            normal = {r["id"]:r for r in data["transactions"] if r["type"] in ("income","expense")}
            for key in ids.keys() - normal.keys():
                conn.execute("DELETE FROM entries WHERE owner=? AND id=?", (owner, ids[key]))
            for key, item in reversed(list(normal.items())):
                conn.execute("INSERT OR IGNORE INTO categories(owner,name) VALUES (?,?)", (owner,item["category"]))
                category = conn.execute("SELECT id FROM categories WHERE owner=? AND name=?",
                                        (owner,item["category"])).fetchone()[0]
                fields = (category,item["type"].title(),amount(item["amount"]),item["date"][:10],item["description"])
                if key in ids:
                    entry = ids[key]
                    conn.execute("UPDATE entries SET category=?, kind=?, cents=?, day=?, description=? WHERE owner=? AND id=?",
                                 (*fields,owner,entry))
                else:
                    entry = conn.execute("INSERT INTO entries(owner,category,kind,cents,day,description) VALUES(?,?,?,?,?,?)",
                                         (owner,*fields)).lastrowid
                conn.execute("INSERT OR REPLACE INTO tracker_links VALUES(?,?,?,?)",
                             (owner,key,entry,item["storageType"]))
            state = {key:data[key] for key in ("displayName","buckets","recurring")}
            state["transactions"] = [r for r in data["transactions"] if r["id"] not in normal]
            conn.execute("INSERT OR REPLACE INTO tracker_state VALUES (?,?)", (owner,json.dumps(state)))
