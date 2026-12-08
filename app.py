import calendar
import sqlite3
from datetime import date, timedelta
from pathlib import Path

import pandas as pd
import streamlit as st
import streamlit.components.v1 as components
from backend import Tracker
import secrets

react_tracker = components.declare_component("financial_tracker", path=str(Path(__file__).with_name("frontend")))

from finance import money, summarize
from runtime import services

st.set_page_config(page_title="Finance Vault", page_icon="📒", layout="wide")
st.html(f"<style>{Path(__file__).with_name('vault.css').read_text()}</style>")
auth, finance = services()

def show_error(error):
    if isinstance(error, PermissionError):
        st.session_state.clear()
        st.session_state["notice"] = "Your session ended. Sign in again."
        st.rerun()
    st.error(str(error) if isinstance(error, ValueError) else "The database could not complete the operation. Try again.")

def submit(action, message):
    try:
        action()
    except (ValueError, PermissionError, sqlite3.Error) as error:
        show_error(error)
    else:
        st.session_state["mount"] = secrets.token_hex(12)
        st.session_state["notice"] = message
        st.rerun()

def notice():
    message = st.session_state.pop("notice", None)
    if message:
        st.success(message)

def sign_in():
    with st.container(key="login_card", border=True):
        st.html('<div class="vault-mark" aria-hidden="true">◇</div>')
        st.title("Financial Tracker Vault")
        st.caption("Secure local sign-in")
        notice()
        mode = st.radio("Account", ["Sign in", "Create account"], horizontal=True)
        with st.form("credentials", clear_on_submit=True):
            name = st.text_input("Username", max_chars=40)
            password = st.text_input("Password", type="password", max_chars=128)
            pressed = st.form_submit_button("Sign In to Vault" if mode == "Sign in" else mode, type="primary", width="stretch")
        if pressed:
            if mode == "Create account":
                submit(lambda: auth.register(name, password), "Account created. Select Sign in to continue.")
            else:
                try:
                    st.session_state["token"] = auth.login(name, password)
                    st.rerun()
                except (ValueError, sqlite3.Error) as error:
                    show_error(error)


def dates(key="report"):
    today = date.today()
    selected = st.selectbox("Period", ["This month", "This week", "Today", "Custom range", "All dates"], key=key)
    if selected == "Today":
        return today, today
    if selected == "This week":
        first = today - timedelta(days=today.weekday())
        return first, first + timedelta(days=6)
    if selected == "This month":
        return today.replace(day=1), today.replace(day=calendar.monthrange(today.year, today.month)[1])
    if selected == "All dates":
        return date.min, date.max
    left, right = st.columns(2)
    return left.date_input("From", today.replace(day=1), key=key+"_from"), right.date_input("Through", today, key=key+"_through")

def entry_form(token, categories, row=None):
    form_key = f'edit_{row["id"]}' if row else "new_transaction"
    with st.form(form_key, clear_on_submit=True):
        kinds = ["Income", "Expense"]
        kind = st.selectbox("Type", kinds, index=kinds.index(row["kind"]) if row else 1)
        amount = st.text_input("Amount (PKR)", value=money(row["cents"]).replace(",", "") if row else "")
        day = st.date_input("Transaction date", date.fromisoformat(row["day"]) if row else date.today(),
                              min_value=date(1900, 1, 1), max_value=date(2200, 12, 31))
        category = st.selectbox("Category", list(categories), format_func=categories.get,
                                  index=list(categories).index(row["category"]) if row else 0)
        description = st.text_input("Description", value=row["description"] if row else "", max_chars=300)
        if st.form_submit_button("Save Record", type="primary", width="stretch"):
            submit(lambda: finance.save_entry(token, kind, amount, day, category, description,
                                              row["id"] if row else None), "Transaction saved.")

def recent_transactions(token, categories):
    start, end = dates("ledger")
    rows = finance.entries(token, start, end)
    if not rows:
        st.info("No transactions in this period.")
        return
    st.dataframe([{"Date": r["day"], "Type": r["kind"], "Category": r["name"],
                   "Description": r["description"], "PKR": money(r["cents"])} for r in rows],
                 hide_index=True)
    edit = st.selectbox("Transaction to edit or delete", [None, *rows], key="entry_selection",
                        format_func=lambda r: "Choose a transaction" if r is None else
                        f'#{r["id"]} · {r["day"]} · {r["name"]} · PKR {money(r["cents"])}')
    if edit:
        entry_form(token, categories, edit)
        if st.checkbox("Confirm deletion", key=f'confirm_{edit["id"]}'):
            if st.button("Delete transaction"):
                submit(lambda: finance.delete_entry(token, edit["id"]), "Transaction deleted.")

def budget_rows(token, active_only=False):
    today = date.today().isoformat()
    rows = finance.budgets(token)
    if active_only:
        rows = [row for row in rows if row["first"] <= today <= row["last"]]
    if not rows:
        st.info("No budgets to show.")
        return
    for row in rows:
        with st.container(border=True):
            st.subheader(row["name"])
            st.caption(f'{row["first"]} through {row["last"]}')
            st.progress(min(1.0, row["spent"] / row["cents"]),
                        text=f'{row["utilization"]:.1f}% used · PKR {money(row["spent"])} of {money(row["cents"])}')
            label = f'{row["status"]} · PKR {money(row["remaining"])} remaining'
            if row["status"] != "Within budget":
                st.warning(label)
            else:
                st.write(label)
            if row["savings"]:
                st.caption(f'Period savings · PKR {money(max(0, row["net"]))} of {money(row["savings"])}')
            if not active_only:
                key = f'{row["scope"]}_{row["first"]}_{row["last"]}'
                if st.checkbox("Confirm budget deletion", key=f"confirm_{key}") and st.button("Delete budget", key=key):
                    submit(lambda: finance.delete_budget(token, row["scope"], row["first"], row["last"]), "Budget deleted.")

def budget_page(token):
    categories = finance.categories(token)
    with st.expander("Set or update a budget", expanded=True):
        with st.form("budget"):
            left, right = st.columns(2)
            mode = left.selectbox("Budget period", ["Monthly", "Weekly"])
            day = right.date_input("Date within the budget period")
            category = left.selectbox("Budget scope", [None, *categories],
                                      format_func=lambda key: "Overall" if key is None else categories[key])
            amount = right.text_input("Spending limit (PKR)")
            savings = st.text_input("Optional savings target (PKR)", value="0")
            if st.form_submit_button("Save budget", type="primary"):
                if mode == "Monthly":
                    first = day.replace(day=1)
                    last = day.replace(day=calendar.monthrange(day.year, day.month)[1])
                else:
                    first = day - timedelta(days=day.weekday())
                    last = first + timedelta(days=6)
                submit(lambda: finance.save_budget(token, first, last, amount, category, savings), "Budget saved.")
    budget_rows(token)

def metric_cards(report):
    labels = [("income", "Total Income"), ("expenses", "Total Expenses"),
              ("net", "Net Balance"), ("savings", "Total Savings")]
    cards = "".join(
        f'<div class="vault-metric {key}"><span>{label}</span>'
        f'<strong>PKR {money(report[key])}</strong></div>'
        for key, label in labels
    )
    st.html(f'<div class="vault-metrics">{cards}</div>')

def reports_page(token, analytics=False):
    start, end = dates()
    rows = finance.entries(token, start, end)
    report = summarize(rows)
    metric_cards(report)
    if analytics:
        with st.container(key="vault_panel_category", border=True):
            st.subheader("Income and expenses by transaction date")
            if rows:
                st.line_chart(pd.DataFrame.from_dict(report["days"], orient="index").div(100),
                              x_label="Date", y_label="PKR")
            else:
                st.info("Add transactions to see spending trends.")
        with st.container(key="vault_panel_report", border=True):
            st.subheader("Expenses by category")
            if report["categories"]:
                st.bar_chart(pd.Series(report["categories"]).div(100).rename("PKR"), horizontal=True)
            else:
                st.info("No expenses in this period.")
    else:
        with st.container(key="vault_panel_budget", border=True):
            st.subheader("Filtered Ledger Preview")
            if rows:
                st.dataframe([{"Date": row["day"], "Category": row["name"], "Description": row["description"],
                               "Type": row["kind"], "PKR": money(row["cents"])} for row in rows], hide_index=True)
            else:
                st.info("No transactions in this period.")
            st.download_button("Download period CSV", finance.export(token, start, end),
                               "finance-period.csv", "text/csv")

token = st.session_state.get("token")
if not token:
    sign_in()
else:
    try:
        with auth.db.connect() as conn:
            owner = auth.owner(conn, token)
            username = conn.execute("SELECT username FROM users WHERE id=?", (owner,)).fetchone()["username"]
        tracker = Tracker(auth)
        snapshot, version = tracker.load(token)
        mount = st.session_state.setdefault("mount", secrets.token_hex(12))
        page = st.session_state.setdefault("page", "dashboard")
        event = react_tracker(snapshot=snapshot, username=username, version=version, page=page,
                              ack=st.session_state.get("ack"), key=mount, default=None)
        if event and event.get("id") != st.session_state.get("ack"):
            if event.get("action") == "logout":
                auth.logout(token)
                st.session_state.clear()
                st.rerun()
            try:
                if event["action"] == "navigate":
                    if event["data"] not in ("dashboard", "accounts", "budgets", "recurring",
                                              "statistics", "chart_of_accounts", "reports"):
                        raise ValueError("Unknown tracker page.")
                    st.session_state["page"] = event["data"]
                elif event["action"] == "save":
                    tracker.save(token, event["revision"], event["data"])
                st.session_state["ack"] = event["id"]
            except (ValueError, KeyError, TypeError, OverflowError, sqlite3.Error) as error:
                st.session_state["mount"] = secrets.token_hex(12)
                st.session_state["save_error"] = str(error) if isinstance(error, ValueError) else "Check the record fields."
            st.rerun()
        if "save_error" in st.session_state:
            st.error("Save rejected. Restored the last saved records. " + st.session_state.pop("save_error"))
        notice()
        if page == "budgets":
            with st.container(border=True, key="vault_panel_budget"):
                budget_page(token)
            with st.expander("Add category"):
                with st.form("category", clear_on_submit=True):
                    name = st.text_input("Category name", max_chars=60)
                    if st.form_submit_button("Add category"):
                        submit(lambda: finance.add_category(token, name), "Category added.")
        elif page == "dashboard" and finance.budgets(token):
            with st.container(border=True, key="vault_panel_active"):
                st.subheader("Active Budgets")
                budget_rows(token, active_only=True)
        elif page == "statistics":
            st.subheader("Period trends")
            reports_page(token, analytics=True)
        elif page == "reports":
            with st.expander("Period summary and CSV export"):
                reports_page(token)
            with st.expander("Edit income and expense details"):
                categories = finance.categories(token)
                entry_form(token, categories)
                recent_transactions(token, categories)
    except (PermissionError, ValueError, sqlite3.Error) as error:
        show_error(error)
