import os
import secrets
from functools import lru_cache
from pathlib import Path

from auth import Auth
from database import Database
from finance import Finance

@lru_cache
def services():
    path = Path(os.environ.get("VAULT_DB", Path(__file__).parent / "data" / "vault.sqlite3"))
    path.parent.mkdir(parents=True, exist_ok=True)
    configured = os.environ.get("VAULT_JWT_SECRET")
    secret = configured.encode() if configured else secrets.token_bytes(32)
    db = Database(path)
    auth = Auth(db, secret)
    return auth, Finance(db, auth)
