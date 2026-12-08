import sqlite3
from contextlib import contextmanager

SCHEMA = """
CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY, username TEXT NOT NULL UNIQUE, password TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS sessions (
    id TEXT PRIMARY KEY, owner INTEGER NOT NULL REFERENCES users(id), expires INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS categories (
    id INTEGER PRIMARY KEY, owner INTEGER NOT NULL REFERENCES users(id),
    name TEXT NOT NULL COLLATE NOCASE, UNIQUE(owner, name), UNIQUE(owner, id)
);
CREATE TABLE IF NOT EXISTS entries (
    id INTEGER PRIMARY KEY, owner INTEGER NOT NULL REFERENCES users(id),
    category INTEGER NOT NULL, kind TEXT NOT NULL CHECK(kind IN ('Income','Expense')),
    cents INTEGER NOT NULL CHECK(cents > 0), day TEXT NOT NULL, description TEXT NOT NULL,
    FOREIGN KEY(owner, category) REFERENCES categories(owner, id)
);
CREATE INDEX IF NOT EXISTS entries_by_period ON entries(owner, day);
CREATE TABLE IF NOT EXISTS budgets (
    owner INTEGER NOT NULL REFERENCES users(id), scope TEXT NOT NULL,
    first TEXT NOT NULL, last TEXT NOT NULL, category INTEGER,
    cents INTEGER NOT NULL CHECK(cents > 0),
    savings INTEGER NOT NULL CHECK(savings >= 0),
    PRIMARY KEY(owner, scope, first, last),
    FOREIGN KEY(owner, category) REFERENCES categories(owner, id)
);
"""

class Database:
    def __init__(self, path):
        self.path = path
        with self.connect() as conn:
            conn.executescript(SCHEMA)

    @contextmanager
    def connect(self):
        conn = sqlite3.connect(self.path, timeout=10)
        conn.row_factory = sqlite3.Row
        try:
            conn.execute("PRAGMA foreign_keys = ON")
            with conn:
                yield conn
        finally:
            conn.close()
