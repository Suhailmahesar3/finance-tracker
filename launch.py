"""Bootstrap the local app from its project directory."""
from importlib.util import find_spec
import os
from pathlib import Path
import socket
import subprocess
import sys
import time
import urllib.request
import webbrowser

def start():
    os.chdir(Path(__file__).resolve().parent)
    if any(find_spec(name) is None for name in ("streamlit", "pandas", "jwt")):
        print("Dependencies are missing. Run Setup.cmd once, then reopen Start.cmd.")
        return 1
    if "--demo" in sys.argv:
        from seed_demo import seed
        path = Path("data/demo.sqlite3")
        if not path.exists():
            seed(path)
        os.environ["VAULT_DB"] = str(path.resolve())
        print("Fictional demo - demo_ayesha or demo_bilal - password VaultDemo-2026")
    with socket.socket() as sock:
        try:
            sock.bind(("127.0.0.1",8501))
        except OSError:
            sock.bind(("127.0.0.1",0))
        port = sock.getsockname()[1]
    url = f"http://127.0.0.1:{port}"
    print("Opening",url,flush=True)
    server = subprocess.Popen([sys.executable,"-m","streamlit","run","app.py",
                               "--server.address=127.0.0.1",f"--server.port={port}","--server.headless=true"])
    try:
        for _ in range(120):
            if server.poll() is not None:
                return server.returncode
            try:
                with urllib.request.urlopen(url+"/_stcore/health",timeout=1) as check:
                    if check.status == 200:
                        webbrowser.open(url)
                        break
            except OSError:
                time.sleep(.25)
        return server.wait()
    except KeyboardInterrupt:
        server.terminate()
        server.wait()
        return 0

if __name__ == "__main__":
    sys.exit(start())
