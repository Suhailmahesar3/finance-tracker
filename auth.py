import hashlib
import hmac
import re
import secrets
import sqlite3
import time

import jwt

def hash_password(password, salt=None):
    salt = salt or secrets.token_hex(16)
    digest = hashlib.scrypt(password.encode(), salt=bytes.fromhex(salt), n=16384, r=8, p=1)
    return f"{salt}:{digest.hex()}"

class Auth:
    def __init__(self, db, secret):
        if not isinstance(secret, bytes) or len(secret) < 32:
            raise ValueError("JWT signing key must be at least 32 bytes.")
        self.db = db
        self.secret = secret
        self.dummy = hash_password(secrets.token_hex(20))

    def register(self, username, password):
        username = username.strip().lower()
        if not re.fullmatch(r"[a-z0-9][a-z0-9_.-]{2,39}", username):
            raise ValueError("Use 3–40 letters, numbers, dots, underscores or hyphens.")
        if not 10 <= len(password) <= 128:
            raise ValueError("Use a password of 10–128 characters.")
        try:
            with self.db.connect() as conn:
                owner = conn.execute("INSERT INTO users(username,password) VALUES (?,?)",
                                     (username, hash_password(password))).lastrowid
                conn.executemany("INSERT INTO categories(owner,name) VALUES (?,?)",
                                 [(owner, name) for name in ("Salary", "Groceries", "Transport", "Utilities", "Other")])
        except sqlite3.IntegrityError:
            raise ValueError("That username is already in use.") from None

    def login(self, username, password):
        if len(password) > 128:
            raise ValueError("Invalid username or password.")
        with self.db.connect() as conn:
            row = conn.execute("SELECT id, password FROM users WHERE username=?",
                               (username.strip().lower(),)).fetchone()
            stored = row["password"] if row else self.dummy
            valid = hmac.compare_digest(stored, hash_password(password, stored.split(":")[0]))
            if not valid or row is None:
                raise ValueError("Invalid username or password.")
            now = int(time.time())
            token_id = secrets.token_urlsafe(24)
            expiry = now + 3600
            conn.execute("DELETE FROM sessions WHERE expires <= ?", (now,))
            conn.execute("INSERT INTO sessions VALUES (?,?,?)", (token_id, row["id"], expiry))
            return jwt.encode({"sub": str(row["id"]), "iat": now, "exp": expiry,
                               "jti": token_id, "iss": "finance-vault"}, self.secret, algorithm="HS256")

    def owner(self, conn, token):
        try:
            claims = jwt.decode(token, self.secret, algorithms=["HS256"], issuer="finance-vault",
                                options={"require": ["sub", "iat", "exp", "jti", "iss"]})
            owner = int(claims["sub"])
        except (jwt.InvalidTokenError, ValueError, TypeError):
            raise PermissionError("Sign in to continue.") from None
        active = conn.execute("SELECT 1 FROM sessions WHERE id=? AND owner=? AND expires>?",
                              (claims["jti"], owner, int(time.time()))).fetchone()
        if active is None:
            raise PermissionError("Sign in to continue.")
        return owner

    def logout(self, token):
        with self.db.connect() as conn:
            self.owner(conn, token)
            claims = jwt.decode(token, self.secret, algorithms=["HS256"], issuer="finance-vault")
            conn.execute("DELETE FROM sessions WHERE id=?", (claims["jti"],))
