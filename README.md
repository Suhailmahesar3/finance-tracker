# Finance Tracker

[![Tests](https://github.com/Suhailmahesar3/finance-tracker/actions/workflows/tests.yml/badge.svg)](https://github.com/Suhailmahesar3/finance-tracker/actions/workflows/tests.yml)

A local personal finance app for the **SZABIST University Larkana hackathon**. Track cash and digital balances in Pakistani rupees, set category budgets, and trace a spending alert back to the transactions that triggered it.

[Download the narrated demo (MP4, 2:57, 12.4 MB)](https://github.com/Suhailmahesar3/finance-tracker/raw/main/docs/Finance-Tracker-Demo.mp4)

[Quick start](#quick-start) · [Demo](#try-the-fictional-demo) · [Backend](#how-a-save-works) · [Tests](#run-the-tests) · [Six-slide presentation](presentation.html)

## Quick start

Use Python 3.12. Download and extract the project or clone it into a writable folder.

```sh
git clone https://github.com/Suhailmahesar3/finance-tracker.git
cd finance-tracker
```

### Windows

| File | When to run it |
| --- | --- |
| `Setup.cmd` | Once after downloading. Creates a virtual environment and installs dependencies. |
| `Start.cmd` | Every normal launch. Opens the local app in your browser. |
| `Demo.cmd` | Launches a separate database with fictional records. |

Run setup again after a dependency change. Leave the terminal open during use and press Ctrl+C to stop the server. The launcher uses port 8501 when available and prints the address it selected.

### macOS and Linux

```sh
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
python launch.py
```

The React runtime is bundled. After setup, the app can run offline. Choose **Create account** on first use. Local accounts and records are independent of the hosted Firebase version.

## Try the fictional demo

Run `Demo.cmd` on Windows or `python launch.py --demo` in the activated environment. The first launch creates three months of sample activity for two users. Both fictional accounts use the demo password `VaultDemo-2026`.

1. Sign in as `demo_ayesha`. The current monthly limit is PKR 18,000. The seeded expenses total exactly PKR 18,000.
2. Add a PKR 500 digital grocery expense dated this month. The overall budget now shows **Over budget** with PKR 18,500 spent. For the category budget, use the existing name **Groceries**.
3. Open **Reports Hub** and download the period CSV. Edit or delete the new expense and compare the updated figures.
4. Sign out and switch to `demo_bilal`. This account has its own ledger and limits.

Demo edits persist between sessions. To view the slides, open `presentation.html` locally and use the arrow keys.

## Features and calculation rules

| View | What it does |
| --- | --- |
| Dashboard | Records income and expenses, separates cash and digital balances, and displays active budget alerts. |
| Accounts & Goals | Tracks debts, savings contributions, and money owed to the user. |
| Budgets | Sets weekly or monthly limits for all expenses or one category. Saving the same scope and dates updates that limit. |
| Recurring Expenses | Displays due reminders for bills, expenses, and loan repayments. Users confirm or reschedule each occurrence. |
| Statistics and Chart of Accounts | Shows spending trends, category breakdowns, and locally calculated summaries. |
| Reports Hub | Filters records by date, category, and type. Offers PDF reports and a separate income and expense CSV export. |

**Money and dates.** The Python ledger stores ordinary income, expenses, and budget limits as integer paisa. Amounts range from PKR 0.01 to 1 billion. Both date endpoints are inclusive. Weeks start on Monday. Budget utilization equals expense spending divided by the limit. Zero limits are rejected. Spending equal to the limit triggers **At limit** and higher spending triggers **Over budget**.

**Balances and savings.** Period net balance equals income less expenses. Period savings count positive net income. Dashboard savings count transfers into goals. Borrowing, repayments, recoveries, and savings transfers affect available funds separately. Entries added through the detailed ledger default to digital. React computes account totals and PDF previews, while Python calculates period summaries, budget warnings, and CSV exports.

**Reminders.** The dashboard checks due dates on load and when schedules change. A confirmed occurrence is marked for the current calendar month. The app must be open for prompts to appear.

## How a save works

```mermaid
sequenceDiagram
    participant UI as React dashboard
    participant App as Streamlit
    participant Service as Python services
    participant DB as SQLite
    UI->>App: Send edited records and previous revision
    App->>Service: Supply server-side session token
    Service->>DB: Verify session and load owned records
    alt Revision matches and records pass validation
        Service->>DB: Commit ledger and account changes together
        Service-->>App: Return updated records and revision
        App-->>UI: Acknowledge save
    else Invalid or stale edit
        Service-->>App: Reject write
        App-->>UI: Reload saved records and show error
    end
```

Streamlit hosts the React component and native budget and reporting forms in one local process. The component sends a snapshot of the user's tracker records through Streamlit messages. The backend checks the previous revision under a SQLite write transaction, preventing an older tab from silently replacing newer edits. Wait for **Saving…** to clear before closing the window.

| Source | Responsibility |
| --- | --- |
| [app.py](app.py) | Sign-in, navigation, component events, budget forms and reporting views |
| [frontend/tracker.js](frontend/tracker.js) and [bridge.js](frontend/bridge.js) | Adapted React dashboard, edit queue and save acknowledgements |
| [auth.py](auth.py) | Salted scrypt password hashes, signed JWTs and session revocation |
| [backend.py](backend.py) | Snapshot validation, revision checks and atomic writes |
| [finance.py](finance.py) | Ledger operations, category ownership, budget calculations and CSV exports |
| [database.py](database.py) and [runtime.py](runtime.py) | Schema, foreign keys, database location and service initialization |

### Data and authentication

- `users` and `sessions` store account details and revocable session IDs. The server validates the HS256 signature, issuer, subject, issue time, expiry and active session. JWTs expire after one hour. Sign-out revokes the session.
- `entries`, `categories` and `budgets` store the owner-scoped ledger. Composite foreign keys bind transactions and budgets to categories belonging to that user.
- `tracker_links` connects React IDs and payment methods to ledger rows. `tracker_state` stores each user's account movements, goals and schedules as JSON.
- The normal database is `data/vault.sqlite3`. Demo mode uses `data/demo.sqlite3`. Stop the app before copying the data folder for backup or migration. People with filesystem access can read SQLite files directly.
- `VAULT_DB` selects a different database path. A random signing key is generated at startup by default. Set `VAULT_JWT_SECRET` privately to supply your own key of at least 32 bytes. Keep personal databases and signing keys out of Git.

## Run the tests

From an activated environment, run the full suite or a single boundary test.

```sh
python -m unittest discover -v
python -m unittest test_finance.FinanceTest.test_budget_boundaries_and_update -v
```

On Windows after setup, use `.venv\Scripts\python.exe -m unittest discover -v`. The [GitHub Actions workflow](.github/workflows/tests.yml) runs on pushes and pull requests with a test-only secret. Tests use temporary SQLite databases. [View CI runs](https://github.com/Suhailmahesar3/finance-tracker/actions).

| Hackathon requirements | Coverage in [test_finance.py](test_finance.py) |
| --- | --- |
| FR-01–02 | Registration, duplicate accounts, password verification, invalid and expired tokens, logout |
| FR-03–04 | Transaction creation, editing, deletion, category validation and cross-user access |
| FR-05–07 | Exact totals, date boundaries, zero limits, and spending below, at and above budget |
| FR-08 and FR-11 | Category aggregation, date filtering, scoped CSV output and spreadsheet cell safeguards |
| FR-09 | Account and schedule persistence, including invalid loan references |
| FR-10 | Streamlit sign-in and views, ownership checks and conflicting tracker edits |

The automated tests cover Python services and Streamlit views. For a browser check of the embedded React dashboard, follow the demo above.
