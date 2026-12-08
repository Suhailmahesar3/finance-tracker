function qE() {
  let [e, t] = (0, _.useState)(null),
    [n, r] = (0, _.useState)(!0),
    [i, a] = (0, _.useState)(!1),
    [o, s] = (0, _.useState)(`login`),
    [c, l] = (0, _.useState)(localVault.page),
    [u, d] = (0, _.useState)(null),
    [f, p] = (0, _.useState)(!1),
    [m, h] = (0, _.useState)(``),
    [g, v] = (0, _.useState)(``),
    [y, b] = (0, _.useState)(``),
    [x, S] = (0, _.useState)(``),
    [C, w] = (0, _.useState)(``),
    [T, E] = (0, _.useState)(``),
    [D, O] = (0, _.useState)(``),
    [k, A] = (0, _.useState)(!1),
    [j, M] = (0, _.useState)(!1),
    [N, F] = (0, _.useState)(Math.floor(Math.random() * 10)),
    [L, te] = (0, _.useState)(Math.floor(Math.random() * 10)),
    [z, ne] = (0, _.useState)(``),
    [V, ae] = (0, _.useState)(!1),
    [se, le] = (0, _.useState)(``),
    [de, pe] = (0, _.useState)(``),
    [he, _e] = (0, _.useState)([]),
    [ye, xe] = (0, _.useState)([]),
    [Se, we] = (0, _.useState)([]),
    [Ee, Oe] = (0, _.useState)(``),
    [Ae, Me] = (0, _.useState)(``),
    [Pe, Ie] = (0, _.useState)(`expense`),
    [Re, Be] = (0, _.useState)(`digital`),
    [He, We] = (0, _.useState)(``),
    [Ke, Je] = (0, _.useState)(`General`),
    [Xe, Qe] = (0, _.useState)(``),
    [et, nt] = (0, _.useState)(``),
    [it, ot] = (0, _.useState)(localDay()),
    [ct, ut] = (0, _.useState)(``),
    [ft, pt] = (0, _.useState)(``),
    [mt, ht] = (0, _.useState)(``),
    [gt, _t] = (0, _.useState)(`ALL`),
    [vt, yt] = (0, _.useState)(`ALL`),
    [bt, xt] = (0, _.useState)(null),
    [St, Ct] = (0, _.useState)(``),
    [wt, Tt] = (0, _.useState)(``),
    [Et, Dt] = (0, _.useState)(``),
    [Ot, kt] = (0, _.useState)(``),
    [At, jt] = (0, _.useState)(`expense`),
    [Mt, Nt] = (0, _.useState)(``),
    [Pt, Ft] = (0, _.useState)(``),
    [It, Lt] = (0, _.useState)(null),
    [Rt, zt] = (0, _.useState)(``),
    [Bt, Vt] = (0, _.useState)(``),
    [Ht, Ut] = (0, _.useState)(`debt`),
    [Wt, Gt] = (0, _.useState)(``),
    [Kt, qt] = (0, _.useState)(localDay()),
    [Jt, Yt] = (0, _.useState)(null),
    [Xt, Zt] = (0, _.useState)(``),
    [Qt, $t] = (0, _.useState)(``),
    [en, tn] = (0, _.useState)(``),
    [nn, rn] = (0, _.useState)(null),
    [an, on] = (0, _.useState)(!1),
    [sn, cn] = (0, _.useState)(null),
    [ln, un] = (0, _.useState)(!1),
    [dn, fn] = (0, _.useState)(!1),
    [pn, mn] = (0, _.useState)(!1),
    [hn, gn] = (0, _.useState)(!1),
    _n = (0, _.useRef)(null),
    vn = (0, _.useRef)(null),
    yn = (0, _.useRef)(null);
  let bn = () => p(false);
  (0, _.useEffect)(() => {
    t(localVault.user);
    _e(localVault.buckets);
    xe(localVault.transactions);
    we(localVault.recurring);
    le(localVault.user.displayName);
    a(true);
    r(false);
  }, []);
  (0, _.useEffect)(() => {
    navigateTracker(c);
  }, [c]);
  let xn = (0, _.useMemo)(() => {
      let e = 0,
        t = 0,
        n = 0,
        r = 0,
        i = 0,
        a = 0,
        o = 0,
        s = 0,
        c = 0,
        l = he
          .filter((e) => e.type === `debt`)
          .reduce((e, t) => e + t.target, 0),
        u = {};
      (he.forEach((e) => {
        u[e.id] = 0;
      }),
        ye.forEach((o) => {
          (o.type === `income` &&
            ((e += o.amount),
            (c += o.amount),
            o.storageType === `cash` ? (t += o.amount) : (n += o.amount)),
            o.type === `debt_received` &&
              ((e += o.amount),
              o.storageType === `cash` ? (t += o.amount) : (n += o.amount)),
            o.type === `expense` &&
              ((e -= o.amount),
              (s += o.amount),
              o.storageType === `cash` ? (t -= o.amount) : (n -= o.amount)),
            o.type === `debt_payment` &&
              ((e -= o.amount),
              (i += o.amount),
              o.storageType === `cash` ? (t -= o.amount) : (n -= o.amount),
              o.bucketId &&
                u[o.bucketId] !== void 0 &&
                (u[o.bucketId] += o.amount)),
            o.type === `saving` &&
              ((e -= o.amount),
              (r += o.amount),
              o.storageType === `cash` ? (t -= o.amount) : (n -= o.amount),
              o.bucketId &&
                u[o.bucketId] !== void 0 &&
                (u[o.bucketId] += o.amount)),
            o.type === `debit_recovery` &&
              ((a += o.amount),
              (e += o.amount),
              o.storageType === `cash` ? (t += o.amount) : (n += o.amount),
              o.bucketId &&
                u[o.bucketId] !== void 0 &&
                (u[o.bucketId] += o.amount)));
        }),
        he
          .filter((e) => e.type === `debit`)
          .forEach((e) => {
            let t = u[e.id] || 0;
            o += Math.max(0, e.target - t);
          }));
      let d = Math.max(
          1,
          new Date(
            new Date().getFullYear(),
            new Date().getMonth() + 1,
            0,
          ).getDate() - new Date().getDate(),
        ),
        f = Math.round(Math.max(0, e) / d);
      return {
        availableCash: e,
        cashBalance: t,
        digitalBalance: n,
        totalSavings: r,
        totalDebtPaid: i,
        totalDebitRecovered: a,
        totalDebtTarget: l,
        remainingDebt: Math.max(0, l - i),
        totalDebitOutstanding: o,
        totalPureExpenses: s,
        totalExpenses: s + i,
        totalPureExpensesOnly: s,
        totalIncome: c,
        bucketBalances: u,
        safeToSpendDaily: f,
      };
    }, [ye, he]),
    Sn = (0, _.useMemo)(
      () =>
        ye.filter((e) => {
          let t = new Date(e.date).toISOString().split(`T`)[0],
            n = !ft || t >= ft,
            r = !mt || t <= mt,
            i = gt === `ALL` || e.category === gt,
            a = vt === `ALL` || e.type === vt;
          return n && r && i && a;
        }),
      [ye, ft, mt, gt, vt],
    ),
    Cn = (0, _.useMemo)(() => {
      let e = 0,
        t = 0,
        n = 0,
        r = 0,
        i = 0,
        a = 0;
      return (
        Sn.forEach((a) => {
          (a.type === `income` && (e += a.amount),
            a.type === `expense` && (t += a.amount),
            a.type === `debt_payment` && (n += a.amount),
            a.type === `debit_recovery` && (r += a.amount),
            a.type === `saving` && (i += a.amount));
        }),
        he.forEach((e) => {
          if (e.startDate) {
            let t = e.startDate;
            (!ft || t >= ft) &&
              (!mt || t <= mt) &&
              e.type === `debt` &&
              (a += e.target);
          }
        }),
        {
          periodIncome: e,
          periodExpenses: t,
          periodRepaidDebt: n,
          periodRecoveredDebt: r,
          periodSavings: i,
          periodTotalDebtsIncurred: a,
          count: Sn.length,
        }
      );
    }, [Sn, he, ft, mt]),
    wn = (0, _.useMemo)(() => {
      let e = new Set();
      return (
        ye.forEach((t) => {
          t.category && e.add(t.category);
        }),
        Array.from(e)
      );
    }, [ye]),
    Tn = (e) => {
      if (!e) return `Date not specified`;
      let t = new Date(e),
        n = Math.abs(new Date().getTime() - t.getTime()),
        r = Math.ceil(n / 864e5);
      if (r === 0) return `Started today`;
      if (r < 30) return `${r} days ago`;
      let i = Math.floor(r / 30);
      return i < 12 ? `${i} months ago` : `${(i / 12).toFixed(1)} years ago`;
    };
  (0, _.useEffect)(() => {
    if (!e || !i || Se.length === 0) return;
    let t = new Date(),
      n = `${t.getFullYear()}-${t.getMonth() + 1}`,
      r = !1,
      a = Se.map((e) => {
        let i = new Date(e.targetDateTime);
        return e.lastProcessedMonth &&
          e.lastProcessedMonth !== n &&
          e.pendingPrompt
          ? ((r = !0), { ...e, pendingPrompt: !1 })
          : t >= i && !e.pendingPrompt && e.lastProcessedMonth !== n
            ? ((r = !0), { ...e, pendingPrompt: !0 })
            : e;
      });
    r && we(a);
  }, [e, i, Se]);
  let En = (e) => {
      let t = xn.digitalBalance;
      if (t <= 0) {
        E(`Bank / Digital has 0 amount currently, Change your payment method.`);
        return;
      }
      if (e.amount > t) {
        E(
          `Bank / Digital only has ${t} remaining. Change your payment method or lower the amount.`,
        );
        return;
      }
      if (xn.availableCash >= e.amount) {
        let t =
            e.nature === `loan_repayment` && e.bucketId
              ? he.find((t) => t.id === e.bucketId)
              : null,
          n = [],
          r = new Date(),
          i = `${r.getFullYear()}-${r.getMonth() + 1}`;
        if (e.nature === `loan_repayment` && t) {
          let i = xn.bucketBalances[t.id] || 0,
            a = Math.max(0, t.target - i);
          if (e.amount > a) {
            let i = a,
              o = e.amount - a;
            i > 0 &&
              n.push({
                id: crypto.randomUUID(),
                amount: i,
                description: `Recurring Loan Repayment: ${e.name} (Cleared)`,
                type: `debt_payment`,
                storageType: `digital`,
                bucketId: t.id,
                bucketName: t.name,
                category: `Loan Repayment`,
                date: r.toISOString(),
              });
            let s = {
              id: crypto.randomUUID(),
              name: `${t.name} (Owed to You)`,
              type: `debit`,
              target: o,
              startDate: r.toISOString().split(`T`)[0],
            };
            _e((e) => [...e, s]);
          } else
            n.push({
              id: crypto.randomUUID(),
              amount: e.amount,
              description: `Recurring Loan Repayment: ${e.name}`,
              type: `debt_payment`,
              storageType: `digital`,
              bucketId: t.id,
              bucketName: t.name,
              category: `Loan Repayment`,
              date: r.toISOString(),
            });
        } else
          n.push({
            id: crypto.randomUUID(),
            amount: e.amount,
            description: `Recurring ${e.nature === `bills` ? `Bill` : `Expense`}: ${e.name}`,
            type: `expense`,
            storageType: `digital`,
            bucketId: null,
            bucketName: null,
            category: e.nature === `bills` ? `Bills` : `Expense`,
            date: r.toISOString(),
          });
        (xe((e) => [...n, ...e]),
          we((t) =>
            t.map((t) =>
              t.id === e.id
                ? { ...t, lastProcessedMonth: i, pendingPrompt: !1 }
                : t,
            ),
          ),
          O(`Successfully executed recurring payment for "${e.name}"!`));
      } else
        E(
          `Cannot execute "${e.name}": Insufficient available cash (Rs. ${xn.availableCash.toLocaleString()}).`,
        );
    },
    Dn = (e) => {
      En(e);
    },
    On = (e) => {
      (Lt(e), zt(``));
    },
    kn = (e) => {
      (e.preventDefault(),
        It &&
          Rt &&
          (we((e) =>
            e.map((e) =>
              e.id === It.id
                ? {
                    ...e,
                    targetDateTime: new Date(Rt).toISOString(),
                    pendingPrompt: !1,
                  }
                : e,
            ),
          ),
          Lt(null),
          zt(``),
          O(`Recurring item rescheduled to new due date.`)));
    },
    An = () => {
      (Oe(``),
        Me(``),
        Je(`General`),
        Ie(`expense`),
        Be(`digital`),
        We(``),
        Qe(``),
        nt(``),
        ot(localDay()),
        ut(``),
        E(``));
    },
    jn = (e) => {
      if (!confirm("Delete this account and all linked records?")) return;
      we((rows) => rows.filter((row) => row.bucketId !== e));
      (_e((t) => t.filter((t) => t.id !== e)),
        xe((t) => t.filter((t) => t.bucketId !== e)),
        O(
          `Account deleted and associated transaction records cleaned up successfully.`,
        ));
    },
    Mn = (e) => {
      if (!confirm("Delete this transaction?")) return;
      let t = ye.find((t) => t.id === e);
      t &&
        (t.type === `debt_received` &&
          t.bucketId &&
          _e((e) =>
            e.map((e) =>
              e.id === t.bucketId
                ? { ...e, target: Math.max(0, e.target - t.amount) }
                : e,
            ),
          ),
        xe((t) => t.filter((t) => t.id !== e)),
        O(`Transaction deleted successfully and account liability updated.`));
    },
    Nn = (e) => {
      (Yt(e.id),
        Zt(e.name),
        $t(e.target.toString()),
        tn(e.startDate || localDay()));
    },
    Pn = (e) => {
      let t = parseFloat(Qt);
      !Xt.trim() ||
        !t ||
        isNaN(t) ||
        t <= 0 ||
        (_e(
          he.map((n) =>
            n.id === e
              ? { ...n, name: Xt.trim(), target: t, startDate: en }
              : n,
          ),
        ),
        Yt(null),
        O(`Account updated successfully!`));
    },
    Fn = () => location.reload(),
    In = () => {
      cn({
        recommendedMonthlySavings: Math.max(0, xn.availableCash * 0.3),
        debtPayoffSpeedMonths: xn.totalDebtPaid
          ? Math.ceil(xn.remainingDebt / xn.totalDebtPaid)
          : "—",
        emergencyFundScore: xn.totalExpenses
          ? Math.min(
              100,
              Math.round((100 * xn.availableCash) / (3 * xn.totalExpenses)),
            )
          : 0,
        allocationMilestones: [],
        aiSummary:
          "Illustration using 30% of available cash. Debt duration assumes recorded repayments repeat monthly. Coverage compares cash with three times recorded expenses.",
      });
    },
    Ln = () => {
      const days = new Set(ye.map((row) => row.date.slice(0, 10))).size || 1;
      const total = ye.reduce((sum, row) => sum + row.amount, 0);
      const inflows = xn.totalIncome,
        share = inflows
          ? Math.round((100 * xn.totalPureExpenses) / inflows)
          : null;
      rn({
        meanTransactionAmount: ye.length ? total / ye.length : 0,
        averageDailyBurn: xn.totalPureExpenses / days,
        solvencyProbability: share === null ? "—" : 100 - share,
        deficitPossibility: share ?? "—",
        visualMetrics: [],
        strategicInsights: [
          "Calculated locally across all recorded dates. Daily spending uses days with activity.",
        ],
      });
    };
  (0, _.useEffect)(() => {
    if (c === "statistics") Ln();
    if (c === "chart_of_accounts") In();
  }, [c, he, ye]);
  (0, _.useEffect)(() => {
    if (i)
      queueVault({
        buckets: he,
        transactions: ye,
        recurring: Se,
        displayName: e.displayName,
      });
  }, [he, ye, Se, e, i]);
  let Vn = (n) => {
      n.preventDefault();
      t({ ...e, displayName: (se + " " + de).trim() || e.email });
      ae(false);
    },
    Hn = () => postAction("logout"),
    Un = (e) =>
      "Rs. " + e.toLocaleString("en-PK", { maximumFractionDigits: 2 }),
    Wn = () => {
      if (!_n.current) return;
      fn(!0);
      let t = _n.current;
      t.style.display = `block`;
      let n = {
        margin: 10,
        filename: `financial_report_${e?.email || `user`}.pdf`,
        image: { type: `jpeg`, quality: 0.98 },
        html2canvas: { scale: 2, useCORS: !0, letterRendering: !0 },
        jsPDF: { unit: `mm`, format: `a4`, orientation: `portrait` },
      };
      (0, GE.default)()
        .from(t)
        .set(n)
        .save()
        .then(() => {
          ((t.style.display = `none`), fn(!1));
        })
        .catch((e) => {
          (console.error(e), (t.style.display = `none`), fn(!1));
        });
    },
    Gn = () => {
      if (!vn.current) return;
      mn(!0);
      let e = vn.current;
      e.style.display = `block`;
      let t = {
        margin: 10,
        filename: `custom_report_${ft || `start`}_to_${mt || `end`}.pdf`,
        image: { type: `jpeg`, quality: 0.98 },
        html2canvas: { scale: 2, useCORS: !0, letterRendering: !0 },
        jsPDF: { unit: `mm`, format: `a4`, orientation: `portrait` },
      };
      (0, GE.default)()
        .from(e)
        .set(t)
        .save()
        .then(() => {
          ((e.style.display = `none`), mn(!1));
        })
        .catch((t) => {
          (console.error(t), (e.style.display = `none`), mn(!1));
        });
    },
    Kn = () => {
      if (!yn.current) return;
      gn(!0);
      let e = yn.current;
      ((e.style.display = `block`),
        (0, GE.default)()
          .from(e)
          .set({
            margin: 10,
            filename: `account_ledger_report.pdf`,
            image: { type: `jpeg`, quality: 0.98 },
            html2canvas: { scale: 2, useCORS: !0, letterRendering: !0 },
            jsPDF: { unit: `mm`, format: `a4`, orientation: `portrait` },
          })
          .save()
          .then(() => {
            ((e.style.display = `none`), gn(!1));
          })
          .catch((t) => {
            (console.error(t), (e.style.display = `none`), gn(!1));
          }));
    },
    qn = (e) => {
      e.preventDefault();
      let t = parseFloat(Ee);
      if (!t || isNaN(t) || t <= 0) return;
      if (Pe === `debt_received`) {
        if (!Xe.trim() || !et.trim()) return;
        let e = ct,
          n = ``;
        if (e) {
          _e((n) =>
            n.map((n) => (n.id === e ? { ...n, target: n.target + t } : n)),
          );
          let r = he.find((t) => t.id === e);
          n = r ? r.name : ``;
        } else {
          ((e = crypto.randomUUID()), (n = `${Xe.trim()} — ${et.trim()}`));
          let r = {
            id: e,
            name: n,
            type: `debt`,
            target: t,
            startDate: it || localDay(),
          };
          _e((e) => [...e, r]);
        }
        let r = {
          id: crypto.randomUUID(),
          amount: t,
          description: `Debt received from ${Xe.trim()} for ${et.trim()}`,
          type: `debt_received`,
          storageType: Re,
          bucketId: e,
          bucketName: n,
          category: `Debt Borrowed`,
          date: new Date(it).toISOString(),
        };
        (xe((e) => [r, ...e]),
          An(),
          O(
            `Debt borrowed logged successfully and account liability updated!`,
          ));
        return;
      }
      if (
        !Ae.trim() ||
        ((Pe === `debt_payment` ||
          Pe === `saving` ||
          Pe === `debit_recovery`) &&
          !He)
      )
        return;
      let n = Re === `cash` ? `Cash in Hand` : `Bank / Digital`,
        r = Re === `cash` ? xn.cashBalance : xn.digitalBalance,
        i = Pe === `expense` || Pe === `debt_payment` || Pe === `saving`;
      if (i && r <= 0) {
        E(`${n} has 0 amount currently, Change your payment method.`);
        return;
      }
      if (i && t > r) {
        E(
          `${n} only has ${r} remaining. Change your payment method or lower the amount.`,
        );
        return;
      }
      E(``);
      let a = he.find((e) => e.id === He),
        o = [];
      if (Pe === `debt_payment` && a && a.type === `debt`) {
        let e = xn.bucketBalances[a.id] || 0,
          n = Math.max(0, a.target - e);
        if (t > n) {
          let e = n,
            r = t - n;
          e > 0 &&
            o.push({
              id: crypto.randomUUID(),
              amount: e,
              description: `${Ae.trim()} (Debt Cleared)`,
              type: `debt_payment`,
              storageType: Re,
              bucketId: a.id,
              bucketName: a.name,
              category: Ke,
              date: it + "T00:00:00.000Z",
            });
          let i = {
            id: crypto.randomUUID(),
            name: `${a.name} (Owed to You)`,
            type: `debit`,
            target: r,
            startDate: localDay(),
          };
          _e((e) => [...e, i]);
        } else
          o.push({
            id: crypto.randomUUID(),
            amount: t,
            description: Ae.trim(),
            type: Pe,
            storageType: Re,
            bucketId: He || null,
            bucketName: a ? a.name : null,
            category: Ke,
            date: it + "T00:00:00.000Z",
          });
      } else
        o.push({
          id: crypto.randomUUID(),
          amount: t,
          description: Ae.trim(),
          type: Pe,
          storageType: Re,
          bucketId: He || null,
          bucketName: a ? a.name : null,
          category: Ke,
          date: it + "T00:00:00.000Z",
        });
      (xe([...o, ...ye]), Oe(``), Me(``), We(``));
    },
    Jn = (e) => {
      (xt(e.id), Ct(e.amount.toString()), Tt(e.description));
    },
    Yn = (e) => {
      let t = parseFloat(St);
      !t ||
        isNaN(t) ||
        t <= 0 ||
        !wt.trim() ||
        (xe(
          ye.map((n) =>
            n.id === e ? { ...n, amount: t, description: wt.trim() } : n,
          ),
        ),
        xt(null),
        O(`Transaction record successfully updated!`));
    };
  return n
    ? (0, $.jsxs)(`div`, {
        className: `min-h-screen bg-gradient-to-br from-slate-100 via-zinc-100 to-gray-200 flex flex-col items-center justify-center p-4`,
        children: [
          (0, $.jsx)(`div`, {
            className: `w-10 h-10 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mb-3`,
          }),
          (0, $.jsx)(`p`, {
            className: `text-xs font-semibold text-slate-600`,
            children: `Loading Financial Vault session...`,
          }),
        ],
      })
    : e
      ? (0, $.jsxs)(`div`, {
          className: `min-h-screen bg-gradient-to-br from-slate-100 via-zinc-100 to-gray-200 text-slate-800 p-4 md:p-6 font-sans selection:bg-indigo-600 selection:text-white cursor-default flex flex-col justify-between`,
          children: [
            (0, $.jsx)(`div`, {
              style: { display: `none` },
              children: (0, $.jsxs)(`div`, {
                ref: _n,
                style: {
                  background: `#ffffff`,
                  padding: `40px`,
                  color: `#1e293b`,
                  fontFamily: `sans-serif`,
                  width: `700px`,
                },
                children: [
                  (0, $.jsxs)(`div`, {
                    style: {
                      display: `flex`,
                      justifyContent: `space-between`,
                      alignItems: `center`,
                      borderBottom: `2px solid #e2e8f0`,
                      paddingBottom: `16px`,
                      marginBottom: `20px`,
                    },
                    children: [
                      (0, $.jsxs)(`div`, {
                        children: [
                          (0, $.jsx)(`h2`, {
                            style: {
                              fontSize: `20px`,
                              fontWeight: `800`,
                              color: `#0f172a`,
                              margin: 0,
                            },
                            children: `Financial Vault Report`,
                          }),
                          (0, $.jsxs)(`p`, {
                            style: {
                              fontSize: `11px`,
                              color: `#64748b`,
                              margin: `4px 0 0 0`,
                            },
                            children: [
                              `Owner: `,
                              (0, $.jsx)(`strong`, {
                                children: e?.displayName || e?.email,
                              }),
                              ` • Generated: `,
                              new Date().toLocaleString(),
                            ],
                          }),
                        ],
                      }),
                      (0, $.jsxs)(`div`, {
                        style: {
                          fontSize: `12px`,
                          fontWeight: `bold`,
                          color: `#059669`,
                        },
                        children: [`Available Cash: `, Un(xn.availableCash)],
                      }),
                    ],
                  }),
                  (0, $.jsxs)(`table`, {
                    style: {
                      width: `100%`,
                      borderCollapse: `collapse`,
                      fontSize: `11px`,
                    },
                    children: [
                      (0, $.jsx)(`thead`, {
                        children: (0, $.jsxs)(`tr`, {
                          style: { background: `#0f172a`, color: `white` },
                          children: [
                            (0, $.jsx)(`th`, {
                              style: { padding: `6px`, textAlign: `left` },
                              children: `Date`,
                            }),
                            (0, $.jsx)(`th`, {
                              style: { padding: `6px`, textAlign: `left` },
                              children: `Type`,
                            }),
                            (0, $.jsx)(`th`, {
                              style: { padding: `6px`, textAlign: `left` },
                              children: `Description`,
                            }),
                            (0, $.jsx)(`th`, {
                              style: { padding: `6px`, textAlign: `right` },
                              children: `Amount`,
                            }),
                          ],
                        }),
                      }),
                      (0, $.jsx)(`tbody`, {
                        children: ye.map((e) =>
                          (0, $.jsxs)(
                            `tr`,
                            {
                              style: { borderBottom: `1px solid #e2e8f0` },
                              children: [
                                (0, $.jsx)(`td`, {
                                  style: { padding: `6px` },
                                  children: new Date(
                                    e.date,
                                  ).toLocaleDateString(),
                                }),
                                (0, $.jsx)(`td`, {
                                  style: {
                                    padding: `6px`,
                                    textTransform: `capitalize`,
                                  },
                                  children: e.type.replace(`_`, ` `),
                                }),
                                (0, $.jsx)(`td`, {
                                  style: { padding: `6px` },
                                  children: e.description,
                                }),
                                (0, $.jsx)(`td`, {
                                  style: {
                                    padding: `6px`,
                                    textAlign: `right`,
                                    fontWeight: `bold`,
                                  },
                                  children: Un(e.amount),
                                }),
                              ],
                            },
                            e.id,
                          ),
                        ),
                      }),
                    ],
                  }),
                ],
              }),
            }),
            (0, $.jsx)(`div`, {
              style: { display: `none` },
              children: (0, $.jsxs)(`div`, {
                ref: vn,
                style: {
                  background: `#ffffff`,
                  padding: `40px`,
                  color: `#1e293b`,
                  fontFamily: `sans-serif`,
                  width: `700px`,
                },
                children: [
                  (0, $.jsxs)(`div`, {
                    style: {
                      display: `flex`,
                      justifyContent: `space-between`,
                      alignItems: `center`,
                      borderBottom: `2px solid #e2e8f0`,
                      paddingBottom: `16px`,
                      marginBottom: `20px`,
                    },
                    children: [
                      (0, $.jsxs)(`div`, {
                        children: [
                          (0, $.jsx)(`h2`, {
                            style: {
                              fontSize: `20px`,
                              fontWeight: `800`,
                              color: `#0f172a`,
                              margin: 0,
                            },
                            children: `Custom Period Financial Report`,
                          }),
                          (0, $.jsxs)(`p`, {
                            style: {
                              fontSize: `11px`,
                              color: `#64748b`,
                              margin: `4px 0 0 0`,
                            },
                            children: [
                              `Owner: `,
                              (0, $.jsx)(`strong`, {
                                children: e?.displayName || e?.email,
                              }),
                            ],
                          }),
                          (0, $.jsxs)(`p`, {
                            style: {
                              fontSize: `11px`,
                              color: `#4f46e5`,
                              margin: `2px 0 0 0`,
                              fontWeight: `bold`,
                            },
                            children: [
                              `Period: `,
                              ft || `Inception`,
                              ` to `,
                              mt || `Present`,
                            ],
                          }),
                        ],
                      }),
                      (0, $.jsxs)(`div`, {
                        style: { textAlign: `right`, fontSize: `10px` },
                        children: [
                          (0, $.jsxs)(`div`, {
                            children: [
                              `Total Income: `,
                              (0, $.jsx)(`strong`, {
                                style: { color: `#059669` },
                                children: Un(Cn.periodIncome),
                              }),
                            ],
                          }),
                          (0, $.jsxs)(`div`, {
                            children: [
                              `Total Expenses: `,
                              (0, $.jsx)(`strong`, {
                                style: { color: `#d97706` },
                                children: Un(Cn.periodExpenses),
                              }),
                            ],
                          }),
                          (0, $.jsxs)(`div`, {
                            children: [
                              `Debt Repaid: `,
                              (0, $.jsx)(`strong`, {
                                style: { color: `#e11d48` },
                                children: Un(Cn.periodRepaidDebt),
                              }),
                            ],
                          }),
                          (0, $.jsxs)(`div`, {
                            children: [
                              `Debit Recovered: `,
                              (0, $.jsx)(`strong`, {
                                style: { color: `#0284c7` },
                                children: Un(Cn.periodRecoveredDebt),
                              }),
                            ],
                          }),
                          (0, $.jsxs)(`div`, {
                            children: [
                              `Savings Added: `,
                              (0, $.jsx)(`strong`, {
                                style: { color: `#4f46e5` },
                                children: Un(Cn.periodSavings),
                              }),
                            ],
                          }),
                          (0, $.jsxs)(`div`, {
                            children: [
                              `Debts Incurred: `,
                              (0, $.jsx)(`strong`, {
                                style: { color: `#be123c` },
                                children: Un(Cn.periodTotalDebtsIncurred),
                              }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                  (0, $.jsxs)(`table`, {
                    style: {
                      width: `100%`,
                      borderCollapse: `collapse`,
                      fontSize: `11px`,
                    },
                    children: [
                      (0, $.jsx)(`thead`, {
                        children: (0, $.jsxs)(`tr`, {
                          style: { background: `#4f46e5`, color: `white` },
                          children: [
                            (0, $.jsx)(`th`, {
                              style: { padding: `6px`, textAlign: `left` },
                              children: `Date`,
                            }),
                            (0, $.jsx)(`th`, {
                              style: { padding: `6px`, textAlign: `left` },
                              children: `Category`,
                            }),
                            (0, $.jsx)(`th`, {
                              style: { padding: `6px`, textAlign: `left` },
                              children: `Description`,
                            }),
                            (0, $.jsx)(`th`, {
                              style: { padding: `6px`, textAlign: `left` },
                              children: `Type`,
                            }),
                            (0, $.jsx)(`th`, {
                              style: { padding: `6px`, textAlign: `right` },
                              children: `Amount`,
                            }),
                          ],
                        }),
                      }),
                      (0, $.jsx)(`tbody`, {
                        children: Sn.map((e) =>
                          (0, $.jsxs)(
                            `tr`,
                            {
                              style: { borderBottom: `1px solid #e2e8f0` },
                              children: [
                                (0, $.jsx)(`td`, {
                                  style: { padding: `6px` },
                                  children: new Date(
                                    e.date,
                                  ).toLocaleDateString(),
                                }),
                                (0, $.jsx)(`td`, {
                                  style: { padding: `6px` },
                                  children: e.category || `General`,
                                }),
                                (0, $.jsx)(`td`, {
                                  style: { padding: `6px` },
                                  children: e.description,
                                }),
                                (0, $.jsx)(`td`, {
                                  style: {
                                    padding: `6px`,
                                    textTransform: `capitalize`,
                                  },
                                  children: e.type.replace(`_`, ` `),
                                }),
                                (0, $.jsx)(`td`, {
                                  style: {
                                    padding: `6px`,
                                    textAlign: `right`,
                                    fontWeight: `bold`,
                                  },
                                  children: Un(e.amount),
                                }),
                              ],
                            },
                            e.id,
                          ),
                        ),
                      }),
                    ],
                  }),
                ],
              }),
            }),
            u &&
              (() => {
                let e = he.find((e) => e.id === u),
                  t = ye.filter((e) => e.bucketId === u),
                  n = xn.bucketBalances[u] || 0;
                return (0, $.jsx)(`div`, {
                  style: { display: `none` },
                  children: (0, $.jsxs)(`div`, {
                    ref: yn,
                    style: {
                      background: `#ffffff`,
                      padding: `40px`,
                      color: `#1e293b`,
                      fontFamily: `sans-serif`,
                      width: `700px`,
                    },
                    children: [
                      (0, $.jsxs)(`div`, {
                        style: {
                          display: `flex`,
                          justifyContent: `space-between`,
                          alignItems: `center`,
                          borderBottom: `2px solid #e2e8f0`,
                          paddingBottom: `16px`,
                          marginBottom: `20px`,
                        },
                        children: [
                          (0, $.jsxs)(`div`, {
                            children: [
                              (0, $.jsxs)(`h2`, {
                                style: {
                                  fontSize: `20px`,
                                  fontWeight: `800`,
                                  color: `#0f172a`,
                                  margin: 0,
                                },
                                children: [`Account Ledger: `, e?.name],
                              }),
                              (0, $.jsxs)(`p`, {
                                style: {
                                  fontSize: `11px`,
                                  color: `#64748b`,
                                  margin: `4px 0 0 0`,
                                },
                                children: [
                                  `Type: `,
                                  (0, $.jsx)(`strong`, {
                                    style: { textTransform: `uppercase` },
                                    children: e?.type,
                                  }),
                                  ` • Total Debt (Target): `,
                                  Un(e?.target || 0),
                                ],
                              }),
                            ],
                          }),
                          (0, $.jsxs)(`div`, {
                            style: {
                              textAlign: `right`,
                              fontSize: `12px`,
                              fontWeight: `bold`,
                              color: `#e11d48`,
                            },
                            children: [`Paid Back: `, Un(n)],
                          }),
                        ],
                      }),
                      (0, $.jsxs)(`table`, {
                        style: {
                          width: `100%`,
                          borderCollapse: `collapse`,
                          fontSize: `11px`,
                        },
                        children: [
                          (0, $.jsx)(`thead`, {
                            children: (0, $.jsxs)(`tr`, {
                              style: { background: `#4f46e5`, color: `white` },
                              children: [
                                (0, $.jsx)(`th`, {
                                  style: { padding: `6px`, textAlign: `left` },
                                  children: `Date`,
                                }),
                                (0, $.jsx)(`th`, {
                                  style: { padding: `6px`, textAlign: `left` },
                                  children: `Type`,
                                }),
                                (0, $.jsx)(`th`, {
                                  style: { padding: `6px`, textAlign: `left` },
                                  children: `Description`,
                                }),
                                (0, $.jsx)(`th`, {
                                  style: { padding: `6px`, textAlign: `right` },
                                  children: `Amount`,
                                }),
                              ],
                            }),
                          }),
                          (0, $.jsx)(`tbody`, {
                            children: t.map((e) =>
                              (0, $.jsxs)(
                                `tr`,
                                {
                                  style: { borderBottom: `1px solid #e2e8f0` },
                                  children: [
                                    (0, $.jsx)(`td`, {
                                      style: { padding: `6px` },
                                      children: new Date(
                                        e.date,
                                      ).toLocaleDateString(),
                                    }),
                                    (0, $.jsx)(`td`, {
                                      style: {
                                        padding: `6px`,
                                        textTransform: `capitalize`,
                                      },
                                      children: e.type.replace(`_`, ` `),
                                    }),
                                    (0, $.jsx)(`td`, {
                                      style: { padding: `6px` },
                                      children: e.description,
                                    }),
                                    (0, $.jsx)(`td`, {
                                      style: {
                                        padding: `6px`,
                                        textAlign: `right`,
                                        fontWeight: `bold`,
                                      },
                                      children: Un(e.amount),
                                    }),
                                  ],
                                },
                                e.id,
                              ),
                            ),
                          }),
                        ],
                      }),
                    ],
                  }),
                });
              })(),
            f &&
              (0, $.jsx)(`div`, {
                className: `fixed inset-0 z-50 flex items-center justify-center p-4 animate-[fadeInScale_0.2s_ease-out_forwards]`,
                children: (0, $.jsxs)(`div`, {
                  className: `bg-white/95 backdrop-blur-3xl border border-white/85 max-w-md w-full p-7 rounded-3xl shadow-[0_30px_70px_rgba(0,0,0,0.2)] space-y-5`,
                  children: [
                    (0, $.jsx)(`div`, {
                      className: `p-3.5 bg-indigo-50 text-indigo-600 rounded-2xl w-14 h-14 mx-auto flex items-center justify-center shadow-inner`,
                      children: (0, $.jsx)(Ye, {
                        className: `w-7 h-7 animate-bounce`,
                      }),
                    }),
                    (0, $.jsxs)(`div`, {
                      className: `text-center space-y-1.5`,
                      children: [
                        (0, $.jsxs)(`span`, {
                          className: `text-[10px] font-bold px-2.5 py-1 bg-indigo-100 text-indigo-800 rounded-full font-mono uppercase tracking-wider`,
                          children: [`Version `, KE, ` Release`],
                        }),
                        (0, $.jsx)(`h3`, {
                          className: `text-lg font-bold text-slate-900 tracking-wide`,
                          children: `What's New in Financial Vault`,
                        }),
                        (0, $.jsx)(`p`, {
                          className: `text-xs text-slate-500 leading-relaxed`,
                          children: `Here are the latest specific enhancements and features added to your vault:`,
                        }),
                      ],
                    }),
                    (0, $.jsxs)(`div`, {
                      className: `space-y-2.5 bg-slate-50/80 p-4 rounded-2xl border border-slate-200/80 text-xs text-slate-700`,
                      children: [
                        (0, $.jsxs)(`div`, {
                          className: `flex items-start gap-2`,
                          children: [
                            (0, $.jsx)(ie, {
                              className: `w-4 h-4 text-emerald-600 shrink-0 mt-0.5`,
                            }),
                            (0, $.jsxs)(`span`, {
                              children: [
                                (0, $.jsx)(`strong`, {
                                  children: `Direct Debt Borrowing & Auto-Account Creation:`,
                                }),
                                ` Log borrowed money instantly from Log Transaction, and optionally link or create debt accounts.`,
                              ],
                            }),
                          ],
                        }),
                        (0, $.jsxs)(`div`, {
                          className: `flex items-start gap-2`,
                          children: [
                            (0, $.jsx)(ie, {
                              className: `w-4 h-4 text-emerald-600 shrink-0 mt-0.5`,
                            }),
                            (0, $.jsxs)(`span`, {
                              children: [
                                (0, $.jsx)(`strong`, {
                                  children: `Account Creation Dates & Elapsed Time:`,
                                }),
                                ` Track precise starting timestamps and relative age for all accounts and goals.`,
                              ],
                            }),
                          ],
                        }),
                        (0, $.jsxs)(`div`, {
                          className: `flex items-start gap-2`,
                          children: [
                            (0, $.jsx)(ie, {
                              className: `w-4 h-4 text-emerald-600 shrink-0 mt-0.5`,
                            }),
                            (0, $.jsxs)(`span`, {
                              children: [
                                (0, $.jsx)(`strong`, {
                                  children: `Ledger PDF Auditing & Exports:`,
                                }),
                                ` Export itemized account ledgers directly to clean PDF files for offline auditing.`,
                              ],
                            }),
                          ],
                        }),
                        (0, $.jsxs)(`div`, {
                          className: `flex items-start gap-2`,
                          children: [
                            (0, $.jsx)(ie, {
                              className: `w-4 h-4 text-emerald-600 shrink-0 mt-0.5`,
                            }),
                            (0, $.jsxs)(`span`, {
                              children: [
                                (0, $.jsx)(`strong`, {
                                  children: `Reports Hub:`,
                                }),
                                ` Filter comprehensive transactions by any custom date window and export professional audits.`,
                              ],
                            }),
                          ],
                        }),
                        (0, $.jsxs)(`div`, {
                          className: `flex items-start gap-2`,
                          children: [
                            (0, $.jsx)(ie, {
                              className: `w-4 h-4 text-emerald-600 shrink-0 mt-0.5`,
                            }),
                            (0, $.jsxs)(`span`, {
                              children: [
                                (0, $.jsx)(`strong`, {
                                  children: `Enhanced Design Motions:`,
                                }),
                                ` Smooth glassmorphism transitions, hover micro-interactions, and modal backdrop cleanups.`,
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                    (0, $.jsx)(`button`, {
                      onClick: bn,
                      className: `w-full bg-slate-900 hover:bg-slate-800 text-white font-semibold py-3.5 rounded-2xl text-xs shadow-md transition-all active:scale-[0.98]`,
                      children: `Got it, let's explore!`,
                    }),
                  ],
                }),
              }),
            (0, $.jsxs)(`div`, {
              className: `max-w-6xl mx-auto space-y-4 animate-[slideUp_0.3s_cubic-bezier(0.16,1,0.3,1)_forwards] flex-1 w-full`,
              children: [
                (0, $.jsxs)(`header`, {
                  className: `flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white/85 backdrop-blur-2xl px-6 py-4 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.06)] border border-white/50 relative overflow-hidden transition-all duration-300 hover:shadow-xl`,
                  children: [
                    (0, $.jsx)(`div`, {
                      className: `absolute top-0 right-0 w-96 h-96 bg-indigo-200/20 rounded-full blur-[100px] pointer-events-none animate-pulse`,
                    }),
                    (0, $.jsxs)(`div`, {
                      className: `flex items-center gap-4 relative z-10`,
                      children: [
                        (0, $.jsx)(`div`, {
                          className: `p-3 bg-gradient-to-br from-indigo-50 to-indigo-100 text-indigo-600 rounded-2xl border border-indigo-200 shadow-inner transition-transform duration-300 hover:scale-105`,
                          children: (0, $.jsx)(Te, { className: `w-6 h-6` }),
                        }),
                        (0, $.jsxs)(`div`, {
                          children: [
                            (0, $.jsx)(`h1`, {
                              className: `text-lg font-semibold tracking-wide text-slate-900`,
                              children: `Financial Tracker`,
                            }),
                            (0, $.jsxs)(`p`, {
                              className: `text-slate-500 text-xs mt-0.5 flex items-center gap-2 font-medium`,
                              children: [
                                (0, $.jsx)(at, {
                                  className: `w-3.5 h-3.5 text-indigo-600`,
                                }),
                                ` Vault Owner: `,
                                (0, $.jsx)(`span`, {
                                  className: `font-semibold text-slate-800`,
                                  children: e.displayName || e.email,
                                }),
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                    (0, $.jsxs)(`div`, {
                      className: `flex items-center gap-2.5 relative z-10 flex-wrap`,
                      children: [
                        (0, $.jsxs)(`button`, {
                          onClick: () => p(!0),
                          className: `flex items-center gap-1 px-3 py-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-xl transition-all text-xs font-semibold border border-indigo-200 shadow-sm`,
                          title: `What's New`,
                          children: [
                            (0, $.jsx)(Ce, { className: `w-3.5 h-3.5` }),
                            ` What's New`,
                          ],
                        }),
                        (0, $.jsxs)(`button`, {
                          onClick: Wn,
                          disabled: dn,
                          className: `flex items-center gap-1.5 px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl transition-all duration-200 text-xs font-semibold shadow-sm active:scale-[0.98] hover:shadow-md`,
                          title: `Download PDF Report`,
                          children: [
                            (0, $.jsx)(be, {
                              className: `w-3.5 h-3.5 text-emerald-400`,
                            }),
                            ` `,
                            dn ? `Generating PDF...` : `Download PDF Report`,
                          ],
                        }),
                        (0, $.jsxs)(`div`, {
                          className: `flex items-center gap-2.5 bg-slate-900 text-white px-4 py-2 rounded-xl border border-slate-800 shadow-inner transition-transform duration-200 hover:scale-[1.02]`,
                          children: [
                            (0, $.jsx)(lt, {
                              className: `text-emerald-400 w-4 h-4`,
                            }),
                            (0, $.jsxs)(`div`, {
                              children: [
                                (0, $.jsx)(`p`, {
                                  className: `text-[9px] text-emerald-400 font-bold uppercase tracking-wider`,
                                  children: `Available Cash`,
                                }),
                                (0, $.jsx)(`p`, {
                                  className: `text-sm font-bold ${xn.availableCash < 0 ? `text-rose-400` : `text-emerald-400`}`,
                                  children: Un(xn.availableCash),
                                }),
                              ],
                            }),
                          ],
                        }),
                        (0, $.jsx)(`button`, {
                          onClick: () => ae(!0),
                          className: `p-2.5 bg-white/80 hover:bg-white text-slate-700 rounded-xl transition-all duration-200 border border-slate-200 shadow-sm active:scale-[0.98] hover:shadow-md hover:border-slate-300`,
                          title: `Account Settings`,
                          children: (0, $.jsx)(qe, { className: `w-4 h-4` }),
                        }),
                        (0, $.jsx)(`button`, {
                          onClick: Hn,
                          className: `p-2.5 bg-white/80 hover:bg-rose-50 hover:text-rose-600 text-slate-700 rounded-xl transition-all duration-200 border border-slate-200 shadow-sm active:scale-[0.98] hover:shadow-md hover:border-rose-200`,
                          title: `Logout`,
                          children: (0, $.jsx)(je, { className: `w-4 h-4` }),
                        }),
                      ],
                    }),
                  ],
                }),
                (0, $.jsxs)(`nav`, {
                  className: `flex items-center gap-2 flex-wrap pb-1 bg-white/50 backdrop-blur-md p-2.5 rounded-2xl border border-white/60 shadow-sm`,
                  children: [
                    (0, $.jsxs)(`button`, {
                      onClick: () => l(`dashboard`),
                      className: `flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 ${c === `dashboard` ? `bg-slate-900 text-white shadow-lg scale-[1.02]` : `bg-white/80 text-slate-700 hover:bg-white border border-slate-200/80`}`,
                      children: [
                        (0, $.jsx)(De, {
                          className: `w-4 h-4 ${c === `dashboard` ? `text-indigo-400` : `text-slate-500`}`,
                        }),
                        ` Dashboard`,
                      ],
                    }),
                    (0, $.jsxs)(`button`, {
                      onClick: () => l(`accounts`),
                      className: `flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 ${c === `accounts` ? `bg-slate-900 text-white shadow-lg scale-[1.02]` : `bg-white/80 text-slate-700 hover:bg-white border border-slate-200/80`}`,
                      children: [
                        (0, $.jsx)(lt, {
                          className: `w-4 h-4 ${c === `accounts` ? `text-emerald-400` : `text-slate-500`}`,
                        }),
                        ` Accounts & Goals`,
                      ],
                    }),
                    (0, $.jsxs)(`button`, {
                      onClick: () => l(`budgets`),
                      className: `flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 ${c === `budgets` ? `bg-slate-900 text-white shadow-lg scale-[1.02]` : `bg-white/80 text-slate-700 hover:bg-white border border-slate-200/80`}`,
                      children: [
                        (0, $.jsx)(Ye, {
                          className: `w-4 h-4 ${c === `budgets` ? `text-emerald-400` : `text-slate-500`}`,
                        }),
                        ` Budgets`,
                      ],
                    }),
                    (0, $.jsxs)(`button`, {
                      onClick: () => l(`recurring`),
                      className: `flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 ${c === `recurring` ? `bg-slate-900 text-white shadow-lg scale-[1.02]` : `bg-white/80 text-slate-700 hover:bg-white border border-slate-200/80`}`,
                      children: [
                        (0, $.jsx)(ue, {
                          className: `w-4 h-4 ${c === `recurring` ? `text-cyan-400` : `text-slate-500`}`,
                        }),
                        ` Recurring Expenses`,
                      ],
                    }),
                    (0, $.jsxs)(`button`, {
                      onClick: () => l(`statistics`),
                      className: `flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 ${c === `statistics` ? `bg-slate-900 text-white shadow-lg scale-[1.02]` : `bg-white/80 text-slate-700 hover:bg-white border border-slate-200/80`}`,
                      children: [
                        (0, $.jsx)(B, {
                          className: `w-4 h-4 ${c === `statistics` ? `text-amber-400` : `text-slate-500`}`,
                        }),
                        ` Stats & Probabilities`,
                      ],
                    }),
                    (0, $.jsxs)(`button`, {
                      onClick: () => l(`chart_of_accounts`),
                      className: `flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 ${c === `chart_of_accounts` ? `bg-slate-900 text-white shadow-lg scale-[1.02]` : `bg-white/80 text-slate-700 hover:bg-white border border-slate-200/80`}`,
                      children: [
                        (0, $.jsx)(re, {
                          className: `w-4 h-4 ${c === `chart_of_accounts` ? `text-rose-400` : `text-slate-500`}`,
                        }),
                        ` Chart of Accounts`,
                      ],
                    }),
                    (0, $.jsxs)(`button`, {
                      onClick: () => l(`reports`),
                      className: `flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 ${c === `reports` ? `bg-slate-900 text-white shadow-lg scale-[1.02]` : `bg-white/80 text-slate-700 hover:bg-white border border-slate-200/80`}`,
                      children: [
                        (0, $.jsx)(R, {
                          className: `w-4 h-4 ${c === `reports` ? `text-violet-400` : `text-slate-500`}`,
                        }),
                        ` Reports Hub`,
                      ],
                    }),
                  ],
                }),
                V &&
                  (0, $.jsx)(`div`, {
                    className: `fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none animate-[fadeInScale_0.2s_ease-out_forwards]`,
                    children: (0, $.jsxs)(`div`, {
                      className: `bg-white/95 backdrop-blur-2xl border border-white/85 max-w-md w-full p-6 rounded-3xl shadow-[0_25px_60px_rgba(0,0,0,0.15)] space-y-4 pointer-events-auto`,
                      children: [
                        (0, $.jsxs)(`div`, {
                          className: `flex justify-between items-center pb-2 border-b border-slate-100`,
                          children: [
                            (0, $.jsx)(`h3`, {
                              className: `text-sm font-semibold text-slate-900 tracking-wide`,
                              children: `Manage Account Peripherals`,
                            }),
                            (0, $.jsx)(`button`, {
                              onClick: () => ae(!1),
                              className: `text-slate-400 hover:text-slate-700 transition-colors`,
                              children: (0, $.jsx)(dt, {
                                className: `w-4 h-4`,
                              }),
                            }),
                          ],
                        }),
                        (0, $.jsxs)(`form`, {
                          onSubmit: Vn,
                          className: `space-y-3.5`,
                          children: [
                            (0, $.jsxs)(`div`, {
                              children: [
                                (0, $.jsx)(`label`, {
                                  className: `block text-[10px] font-medium text-slate-500 uppercase tracking-wider mb-1`,
                                  children: `First Name`,
                                }),
                                (0, $.jsx)(`input`, {
                                  type: `text`,
                                  value: se,
                                  onChange: (e) => le(e.target.value),
                                  className: `w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs text-slate-800 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition-all`,
                                  required: !0,
                                }),
                              ],
                            }),
                            (0, $.jsxs)(`div`, {
                              children: [
                                (0, $.jsx)(`label`, {
                                  className: `block text-[10px] font-medium text-slate-500 uppercase tracking-wider mb-1`,
                                  children: `Last Name`,
                                }),
                                (0, $.jsx)(`input`, {
                                  type: `text`,
                                  value: de,
                                  onChange: (e) => pe(e.target.value),
                                  className: `w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs text-slate-800 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition-all`,
                                  required: !0,
                                }),
                              ],
                            }),
                            (0, $.jsxs)(`div`, {
                              children: [
                                (0, $.jsx)(`label`, {
                                  className: `block text-[10px] font-medium text-slate-500 uppercase tracking-wider mb-1`,
                                  children: `Local username`,
                                }),
                                (0, $.jsx)(`input`, {
                                  type: `email`,
                                  value: e.email || ``,
                                  disabled: !0,
                                  className: `w-full bg-slate-100 border border-slate-200 rounded-xl px-4 py-2.5 text-xs text-slate-400 cursor-not-allowed`,
                                }),
                              ],
                            }),
                            (0, $.jsx)(`div`, {
                              className: `pt-2 border-t border-slate-100`,
                              children: (0, $.jsxs)(`button`, {
                                type: `button`,
                                onClick: Fn,
                                className: `w-full bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200/80 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all duration-200 active:scale-[0.98]`,
                                children: [
                                  (0, $.jsx)(Ue, {
                                    className: `w-3.5 h-3.5 animate-spin-slow`,
                                  }),
                                  ` Reload local records`,
                                ],
                              }),
                            }),
                            (0, $.jsxs)(`div`, {
                              className: `flex gap-2.5 pt-2`,
                              children: [
                                (0, $.jsx)(`button`, {
                                  type: `button`,
                                  onClick: () => ae(!1),
                                  className: `flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 py-2.5 rounded-xl text-xs font-semibold transition-colors`,
                                  children: `Cancel`,
                                }),
                                (0, $.jsx)(`button`, {
                                  type: `submit`,
                                  className: `flex-1 bg-slate-900 hover:bg-slate-800 text-white py-2.5 rounded-xl text-xs font-semibold shadow-md transition-all duration-200 active:scale-[0.98]`,
                                  children: `Save Changes`,
                                }),
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                  }),
                u &&
                  (() => {
                    let e = he.find((e) => e.id === u),
                      t = ye.filter((e) => e.bucketId === u),
                      n = xn.bucketBalances[u] || 0;
                    return (0, $.jsx)(`div`, {
                      className: `fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none animate-[fadeInScale_0.2s_ease-out_forwards]`,
                      children: (0, $.jsxs)(`div`, {
                        className: `bg-white/95 backdrop-blur-3xl border border-white/80 max-w-2xl w-full p-6 rounded-3xl shadow-[0_25px_60px_rgba(0,0,0,0.15)] space-y-5 max-h-[85vh] overflow-y-auto pointer-events-auto`,
                        children: [
                          (0, $.jsxs)(`div`, {
                            className: `flex justify-between items-center pb-3 border-b border-slate-100`,
                            children: [
                              (0, $.jsxs)(`div`, {
                                children: [
                                  (0, $.jsxs)(`h3`, {
                                    className: `text-base font-bold text-slate-900 tracking-wide flex items-center gap-2`,
                                    children: [
                                      (0, $.jsx)(lt, {
                                        className: `w-5 h-5 text-indigo-600`,
                                      }),
                                      ` `,
                                      e?.name,
                                      ` — Ledger Detail`,
                                    ],
                                  }),
                                  (0, $.jsxs)(`p`, {
                                    className: `text-xs text-slate-500 uppercase tracking-wider font-semibold mt-0.5`,
                                    children: [
                                      `Type: `,
                                      e?.type,
                                      ` • Total Debt (Target): `,
                                      Un(e?.target || 0),
                                      ` • Paid Back: `,
                                      Un(n),
                                    ],
                                  }),
                                ],
                              }),
                              (0, $.jsxs)(`div`, {
                                className: `flex items-center gap-2`,
                                children: [
                                  (0, $.jsxs)(`button`, {
                                    onClick: Kn,
                                    disabled: hn,
                                    className: `flex items-center gap-1.5 px-3 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-semibold shadow-sm transition-all active:scale-[0.98]`,
                                    title: `Export Ledger PDF`,
                                    children: [
                                      (0, $.jsx)(me, {
                                        className: `w-3.5 h-3.5 text-emerald-400`,
                                      }),
                                      ` `,
                                      hn ? `Exporting...` : `Download PDF`,
                                    ],
                                  }),
                                  (0, $.jsx)(`button`, {
                                    onClick: () => d(null),
                                    className: `p-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl transition-colors`,
                                    children: (0, $.jsx)(dt, {
                                      className: `w-4 h-4`,
                                    }),
                                  }),
                                ],
                              }),
                            ],
                          }),
                          (0, $.jsxs)(`div`, {
                            className: `space-y-3`,
                            children: [
                              (0, $.jsx)(`h4`, {
                                className: `text-xs font-bold text-slate-700 uppercase tracking-wider`,
                                children: `Associated Transactions`,
                              }),
                              t.length === 0
                                ? (0, $.jsx)(`div`, {
                                    className: `p-8 text-center bg-slate-50 rounded-2xl border border-dashed border-slate-200 text-slate-400 text-xs`,
                                    children: `No transactions recorded against this account yet.`,
                                  })
                                : (0, $.jsx)(`div`, {
                                    className: `space-y-2 max-h-[300px] overflow-y-auto pr-1`,
                                    children: t.map((e) =>
                                      (0, $.jsxs)(
                                        `div`,
                                        {
                                          className: `p-3 bg-slate-50/80 border border-slate-200/80 rounded-2xl flex justify-between items-center text-xs`,
                                          children: [
                                            (0, $.jsxs)(`div`, {
                                              children: [
                                                (0, $.jsx)(`p`, {
                                                  className: `font-bold text-slate-900`,
                                                  children: e.description,
                                                }),
                                                (0, $.jsxs)(`p`, {
                                                  className: `text-[10px] text-slate-500 mt-0.5`,
                                                  children: [
                                                    new Date(
                                                      e.date,
                                                    ).toLocaleDateString(),
                                                    ` • `,
                                                    (0, $.jsx)(`span`, {
                                                      className: `capitalize font-semibold text-slate-700`,
                                                      children: e.type.replace(
                                                        `_`,
                                                        ` `,
                                                      ),
                                                    }),
                                                  ],
                                                }),
                                              ],
                                            }),
                                            (0, $.jsx)(`span`, {
                                              className: `font-mono font-bold text-indigo-600`,
                                              children: Un(e.amount),
                                            }),
                                          ],
                                        },
                                        e.id,
                                      ),
                                    ),
                                  }),
                            ],
                          }),
                          (0, $.jsx)(`div`, {
                            className: `pt-2 flex justify-end`,
                            children: (0, $.jsx)(`button`, {
                              onClick: () => d(null),
                              className: `px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-semibold shadow-md transition-all active:scale-[0.98]`,
                              children: `Close Ledger`,
                            }),
                          }),
                        ],
                      }),
                    });
                  })(),
                Se.some((e) => e.pendingPrompt) &&
                  (0, $.jsx)(`div`, {
                    className: `fixed inset-0 bg-slate-900/60 backdrop-blur-md z-50 flex items-center justify-center p-4 animate-[fadeInScale_0.2s_ease-out_forwards]`,
                    children: (0, $.jsxs)(`div`, {
                      className: `bg-white/95 backdrop-blur-2xl border border-white/50 max-w-md w-full p-7 rounded-3xl shadow-2xl space-y-4 text-center relative`,
                      children: [
                        (0, $.jsx)(`div`, {
                          className: `p-3 bg-indigo-50 text-indigo-600 rounded-2xl w-12 h-12 mx-auto flex items-center justify-center shadow-inner`,
                          children: (0, $.jsx)(ee, {
                            className: `w-6 h-6 animate-bounce`,
                          }),
                        }),
                        (0, $.jsx)(`h3`, {
                          className: `text-base font-bold text-slate-900`,
                          children: `Recurring Expense Due!`,
                        }),
                        Se.filter((e) => e.pendingPrompt).map((e) =>
                          (0, $.jsxs)(
                            `div`,
                            {
                              className: `p-4 bg-slate-50/80 rounded-2xl border border-slate-200/80 text-left space-y-2`,
                              children: [
                                (0, $.jsxs)(`p`, {
                                  className: `text-xs font-bold text-slate-900`,
                                  children: [
                                    e.name,
                                    ` — `,
                                    (0, $.jsx)(`span`, {
                                      className: `font-mono text-indigo-600`,
                                      children: Un(e.amount),
                                    }),
                                  ],
                                }),
                                (0, $.jsxs)(`p`, {
                                  className: `text-[11px] text-slate-500`,
                                  children: [
                                    `Nature: `,
                                    (0, $.jsx)(`strong`, {
                                      className: `capitalize text-slate-700`,
                                      children: e.nature,
                                    }),
                                    ` • Due: `,
                                    new Date(e.targetDateTime).toLocaleString(),
                                  ],
                                }),
                                (0, $.jsx)(`p`, {
                                  className: `text-xs font-medium text-slate-700 pt-1`,
                                  children: `Do you want to recur this expense now?`,
                                }),
                                (0, $.jsxs)(`div`, {
                                  className: `flex gap-2 pt-2`,
                                  children: [
                                    (0, $.jsx)(`button`, {
                                      onClick: () => Dn(e),
                                      className: `flex-1 bg-emerald-600 hover:bg-emerald-500 text-white py-2.5 rounded-xl text-xs font-bold transition-all duration-200 active:scale-[0.98]`,
                                      children: `Yes, Recur Now`,
                                    }),
                                    (0, $.jsx)(`button`, {
                                      onClick: () => On(e),
                                      className: `flex-1 bg-slate-200 hover:bg-slate-300 text-slate-700 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 active:scale-[0.98]`,
                                      children: `No, Pick Another Date`,
                                    }),
                                  ],
                                }),
                              ],
                            },
                            e.id,
                          ),
                        ),
                      ],
                    }),
                  }),
                It &&
                  (0, $.jsx)(`div`, {
                    className: `fixed inset-0 bg-slate-900/60 backdrop-blur-md z-50 flex items-center justify-center p-4 animate-[fadeInScale_0.2s_ease-out_forwards]`,
                    children: (0, $.jsxs)(`div`, {
                      className: `bg-white/95 backdrop-blur-2xl border border-white/50 max-w-sm w-full p-6 rounded-3xl shadow-2xl space-y-4 text-center`,
                      children: [
                        (0, $.jsx)(`h3`, {
                          className: `text-sm font-bold text-slate-900`,
                          children: `Select New Due Date & Time`,
                        }),
                        (0, $.jsxs)(`p`, {
                          className: `text-xs text-slate-500`,
                          children: [
                            `Pick a future date and time for "`,
                            It.name,
                            `":`,
                          ],
                        }),
                        (0, $.jsxs)(`form`, {
                          onSubmit: kn,
                          className: `space-y-3`,
                          children: [
                            (0, $.jsx)(`input`, {
                              type: `datetime-local`,
                              value: Rt,
                              onChange: (e) => zt(e.target.value),
                              className: `w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 outline-none focus:border-indigo-500`,
                              required: !0,
                            }),
                            (0, $.jsxs)(`div`, {
                              className: `flex gap-2`,
                              children: [
                                (0, $.jsx)(`button`, {
                                  type: `submit`,
                                  className: `flex-1 bg-indigo-600 hover:bg-indigo-500 text-white py-2.5 rounded-xl text-xs font-bold transition-all active:scale-[0.98]`,
                                  children: `Save New Date`,
                                }),
                                (0, $.jsx)(`button`, {
                                  type: `button`,
                                  onClick: () => Lt(null),
                                  className: `bg-slate-200 hover:bg-slate-300 text-slate-700 px-3 py-2.5 rounded-xl text-xs font-bold transition-all`,
                                  children: `Cancel`,
                                }),
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                  }),
                c === `dashboard` &&
                  (0, $.jsxs)(`div`, {
                    className: `space-y-4 animate-[slideUp_0.3s_cubic-bezier(0.16,1,0.3,1)_forwards]`,
                    children: [
                      (0, $.jsxs)(`div`, {
                        className: `grid grid-cols-1 md:grid-cols-6 gap-3`,
                        children: [
                          (0, $.jsxs)(`div`, {
                            className: `bg-white/80 backdrop-blur-2xl p-4 rounded-2xl shadow-[0_8px_25px_rgba(0,0,0,0.03)] border border-white/50 transition-all duration-300 hover:scale-[1.02] hover:shadow-md`,
                            children: [
                              (0, $.jsx)(`p`, {
                                className: `text-[10px] text-emerald-600 font-bold uppercase tracking-wider mb-1`,
                                children: `Cash in Hand`,
                              }),
                              (0, $.jsx)(`p`, {
                                className: `text-base font-bold ${xn.cashBalance < 0 ? `text-rose-600` : `text-emerald-600`}`,
                                children: Un(xn.cashBalance),
                              }),
                            ],
                          }),
                          (0, $.jsxs)(`div`, {
                            className: `bg-white/80 backdrop-blur-2xl p-4 rounded-2xl shadow-[0_8px_25px_rgba(0,0,0,0.03)] border border-white/50 transition-all duration-300 hover:scale-[1.02] hover:shadow-md`,
                            children: [
                              (0, $.jsx)(`p`, {
                                className: `text-[10px] text-cyan-600 font-bold uppercase tracking-wider mb-1`,
                                children: `Bank / Digital`,
                              }),
                              (0, $.jsx)(`p`, {
                                className: `text-base font-bold ${xn.digitalBalance < 0 ? `text-rose-600` : `text-cyan-600`}`,
                                children: Un(xn.digitalBalance),
                              }),
                            ],
                          }),
                          (0, $.jsxs)(`div`, {
                            className: `bg-white/80 backdrop-blur-2xl p-4 rounded-2xl shadow-[0_8px_25px_rgba(0,0,0,0.03)] border border-white/50 transition-all duration-300 hover:scale-[1.02] hover:shadow-md`,
                            children: [
                              (0, $.jsx)(`p`, {
                                className: `text-[10px] text-indigo-600 font-bold uppercase tracking-wider mb-1`,
                                children: `Total Savings`,
                              }),
                              (0, $.jsx)(`p`, {
                                className: `text-base font-bold text-indigo-600`,
                                children: Un(xn.totalSavings),
                              }),
                            ],
                          }),
                          (0, $.jsxs)(`div`, {
                            className: `bg-white/80 backdrop-blur-2xl p-4 rounded-2xl shadow-[0_8px_25px_rgba(0,0,0,0.03)] border border-white/50 transition-all duration-300 hover:scale-[1.02] hover:shadow-md`,
                            children: [
                              (0, $.jsx)(`p`, {
                                className: `text-[10px] text-rose-600 font-bold uppercase tracking-wider mb-1`,
                                children: `Remaining Debt`,
                              }),
                              (0, $.jsx)(`p`, {
                                className: `text-base font-bold text-rose-600`,
                                children: Un(xn.remainingDebt),
                              }),
                            ],
                          }),
                          (0, $.jsxs)(`div`, {
                            className: `bg-white/80 backdrop-blur-2xl p-4 rounded-2xl shadow-[0_8px_25px_rgba(0,0,0,0.03)] border border-white/50 transition-all duration-300 hover:scale-[1.02] hover:shadow-md`,
                            children: [
                              (0, $.jsxs)(`p`, {
                                className: `text-[10px] text-amber-600 font-bold uppercase tracking-wider mb-1 flex items-center gap-1`,
                                children: [
                                  (0, $.jsx)(st, { className: `w-3 h-3` }),
                                  ` Debit (Owed)`,
                                ],
                              }),
                              (0, $.jsx)(`p`, {
                                className: `text-base font-bold text-amber-600`,
                                children: Un(xn.totalDebitOutstanding),
                              }),
                            ],
                          }),
                          (0, $.jsxs)(`div`, {
                            className: `bg-white/80 backdrop-blur-2xl p-4 rounded-2xl shadow-[0_8px_25px_rgba(0,0,0,0.03)] border border-white/50 transition-all duration-300 hover:scale-[1.02] hover:shadow-md bg-gradient-to-br from-white/90 to-slate-100/50`,
                            children: [
                              (0, $.jsxs)(`p`, {
                                className: `text-[10px] text-slate-600 font-bold uppercase tracking-wider mb-1 flex items-center gap-1`,
                                children: [
                                  (0, $.jsx)(P, { className: `w-3 h-3` }),
                                  ` Safe Daily`,
                                ],
                              }),
                              (0, $.jsx)(`p`, {
                                className: `text-base font-bold text-slate-900`,
                                children: Un(xn.safeToSpendDaily),
                              }),
                            ],
                          }),
                        ],
                      }),
                      (0, $.jsxs)(`div`, {
                        className: `grid grid-cols-1 lg:grid-cols-3 gap-4`,
                        children: [
                          (0, $.jsx)(`div`, {
                            className: `lg:col-span-1 space-y-4`,
                            children: (0, $.jsxs)(`div`, {
                              className: `bg-white/80 backdrop-blur-2xl p-6 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.04)] border border-white/50 transition-all duration-300 hover:shadow-xl`,
                              children: [
                                (0, $.jsxs)(`div`, {
                                  className: `flex justify-between items-center mb-4`,
                                  children: [
                                    (0, $.jsx)(`h2`, {
                                      className: `text-sm font-bold text-slate-900 tracking-wide`,
                                      children: `Log Transaction`,
                                    }),
                                    (0, $.jsxs)(`button`, {
                                      type: `button`,
                                      onClick: An,
                                      className: `flex items-center gap-1 text-[11px] font-semibold text-slate-500 hover:text-rose-600 bg-slate-100 hover:bg-rose-50 px-2.5 py-1 rounded-xl transition-all active:scale-[0.98]`,
                                      title: `Clear fields and notifications`,
                                      children: [
                                        (0, $.jsx)(Ge, {
                                          className: `w-3 h-3`,
                                        }),
                                        ` Clear`,
                                      ],
                                    }),
                                  ],
                                }),
                                T &&
                                  (0, $.jsxs)(`div`, {
                                    className: `mb-4 p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-600 flex items-center gap-2 shadow-sm animate-[slideUp_0.2s_ease-out_forwards]`,
                                    children: [
                                      (0, $.jsx)(ce, {
                                        className: `w-4 h-4 shrink-0 text-rose-500`,
                                      }),
                                      (0, $.jsx)(`span`, { children: T }),
                                    ],
                                  }),
                                (0, $.jsxs)(`form`, {
                                  onSubmit: qn,
                                  className: `space-y-3.5`,
                                  children: [
                                    (0, $.jsxs)(`div`, {
                                      children: [
                                        (0, $.jsx)(`label`, {
                                          className: `block text-[10px] font-semibold text-slate-500 uppercase tracking-wider mb-1`,
                                          children: `Transaction Type`,
                                        }),
                                        (0, $.jsxs)(`select`, {
                                          value: Pe,
                                          onChange: (e) => Ie(e.target.value),
                                          className: `w-full bg-slate-50/80 border border-slate-200 rounded-2xl p-3 text-xs text-slate-800 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 shadow-inner transition-all`,
                                          children: [
                                            (0, $.jsx)(`option`, {
                                              value: `income`,
                                              className: `bg-white`,
                                              children: `Income / Allowance (+)`,
                                            }),
                                            (0, $.jsx)(`option`, {
                                              value: `expense`,
                                              className: `bg-white`,
                                              children: `General Expense (-)`,
                                            }),
                                            (0, $.jsx)(`option`, {
                                              value: `debt_payment`,
                                              className: `bg-white`,
                                              children: `Debt Repayment (-)`,
                                            }),
                                            (0, $.jsx)(`option`, {
                                              value: `saving`,
                                              className: `bg-white`,
                                              children: `Add to Savings Goal (-)`,
                                            }),
                                            (0, $.jsx)(`option`, {
                                              value: `debit_recovery`,
                                              className: `bg-white`,
                                              children: `Debit Recovery / Loan Paid Back (+)`,
                                            }),
                                            (0, $.jsx)(`option`, {
                                              value: `debt_received`,
                                              className: `bg-white`,
                                              children: `Debt Received / Borrowed (+)`,
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                    (0, $.jsxs)(`div`, {
                                      children: [
                                        (0, $.jsx)(`label`, {
                                          className: `block text-[10px] font-semibold text-slate-500 uppercase tracking-wider mb-1`,
                                          children: `Payment Method`,
                                        }),
                                        (0, $.jsxs)(`select`, {
                                          value: Re,
                                          onChange: (e) => Be(e.target.value),
                                          className: `w-full bg-slate-50/80 border border-slate-200 rounded-2xl p-3 text-xs text-slate-800 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 shadow-inner transition-all`,
                                          children: [
                                            (0, $.jsx)(`option`, {
                                              value: `digital`,
                                              className: `bg-white`,
                                              children: `Digital / Bank`,
                                            }),
                                            (0, $.jsx)(`option`, {
                                              value: `cash`,
                                              className: `bg-white`,
                                              children: `Cash in Hand`,
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                    Pe === `debt_received`
                                      ? (0, $.jsxs)($.Fragment, {
                                          children: [
                                            (0, $.jsxs)(`div`, {
                                              children: [
                                                (0, $.jsx)(`label`, {
                                                  className: `block text-[10px] font-semibold text-slate-500 uppercase tracking-wider mb-1`,
                                                  children: `Link to Existing Debt Account (Optional)`,
                                                }),
                                                (0, $.jsxs)(`select`, {
                                                  value: ct,
                                                  onChange: (e) => {
                                                    let t = e.target.value;
                                                    if ((ut(t), t)) {
                                                      let e = he.find(
                                                        (e) => e.id === t,
                                                      );
                                                      if (e) {
                                                        let t =
                                                          e.name.split(`—`);
                                                        (Qe(
                                                          t[0]?.trim() ||
                                                            e.name,
                                                        ),
                                                          nt(
                                                            t[1]?.trim() ||
                                                              `Loan`,
                                                          ));
                                                      }
                                                    } else (Qe(``), nt(``));
                                                  },
                                                  className: `w-full bg-slate-50/80 border border-slate-200 rounded-2xl p-3 text-xs text-slate-800 outline-none focus:border-indigo-500`,
                                                  children: [
                                                    (0, $.jsx)(`option`, {
                                                      value: ``,
                                                      children: `-- Create New Debt Account --`,
                                                    }),
                                                    he
                                                      .filter(
                                                        (e) =>
                                                          e.type === `debt`,
                                                      )
                                                      .map((e) =>
                                                        (0, $.jsxs)(
                                                          `option`,
                                                          {
                                                            value: e.id,
                                                            children: [
                                                              e.name,
                                                              ` (Total Debt: `,
                                                              Un(e.target),
                                                              `)`,
                                                            ],
                                                          },
                                                          e.id,
                                                        ),
                                                      ),
                                                  ],
                                                }),
                                              ],
                                            }),
                                            (0, $.jsxs)(`div`, {
                                              children: [
                                                (0, $.jsx)(`label`, {
                                                  className: `block text-[10px] font-semibold text-slate-500 uppercase tracking-wider mb-1`,
                                                  children: `Person Name (Debt From)`,
                                                }),
                                                (0, $.jsx)(`input`, {
                                                  type: `text`,
                                                  value: Xe,
                                                  onChange: (e) =>
                                                    Qe(e.target.value),
                                                  placeholder: `e.g. John Doe`,
                                                  className: `w-full bg-slate-50/80 border border-slate-200 rounded-2xl p-3 text-xs text-slate-800 outline-none focus:border-indigo-500`,
                                                  required: !0,
                                                }),
                                              ],
                                            }),
                                            (0, $.jsxs)(`div`, {
                                              children: [
                                                (0, $.jsx)(`label`, {
                                                  className: `block text-[10px] font-semibold text-slate-500 uppercase tracking-wider mb-1`,
                                                  children: `Purpose of Debt`,
                                                }),
                                                (0, $.jsx)(`input`, {
                                                  type: `text`,
                                                  value: et,
                                                  onChange: (e) =>
                                                    nt(e.target.value),
                                                  placeholder: `e.g. Emergency medical bills`,
                                                  className: `w-full bg-slate-50/80 border border-slate-200 rounded-2xl p-3 text-xs text-slate-800 outline-none focus:border-indigo-500`,
                                                  required: !0,
                                                }),
                                              ],
                                            }),
                                            (0, $.jsxs)(`div`, {
                                              children: [
                                                (0, $.jsx)(`label`, {
                                                  className: `block text-[10px] font-semibold text-slate-500 uppercase tracking-wider mb-1`,
                                                  children: `Date`,
                                                }),
                                                (0, $.jsx)(`input`, {
                                                  type: `date`,
                                                  value: it,
                                                  onChange: (e) =>
                                                    ot(e.target.value),
                                                  className: `w-full bg-slate-50/80 border border-slate-200 rounded-2xl p-3 text-xs text-slate-800 outline-none focus:border-indigo-500`,
                                                  required: !0,
                                                }),
                                              ],
                                            }),
                                          ],
                                        })
                                      : (0, $.jsxs)($.Fragment, {
                                          children: [
                                            (0, $.jsxs)(`div`, {
                                              children: [
                                                (0, $.jsx)(`label`, {
                                                  className: `block text-[10px] font-semibold text-slate-500 uppercase tracking-wider mb-1`,
                                                  children: `Date`,
                                                }),
                                                (0, $.jsx)(`input`, {
                                                  type: "date",
                                                  required: true,
                                                  value: it,
                                                  onChange: (ev) =>
                                                    ot(ev.target.value),
                                                  className:
                                                    "w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs",
                                                }),
                                                (0, $.jsx)("label", {
                                                  className:
                                                    "block text-xs mt-2",
                                                  children: "Category",
                                                }),
                                                (0, $.jsx)(`input`, {
                                                  type: `text`,
                                                  value: Ke,
                                                  onChange: (e) =>
                                                    Je(e.target.value),
                                                  placeholder: `e.g. Food, Utilities...`,
                                                  className: `w-full bg-slate-50/80 border border-slate-200 rounded-2xl p-3 text-xs text-slate-800 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 shadow-inner transition-all`,
                                                  required: !0,
                                                }),
                                              ],
                                            }),
                                            (Pe === `debt_payment` ||
                                              Pe === `saving` ||
                                              Pe === `debit_recovery`) &&
                                              (0, $.jsxs)(`div`, {
                                                children: [
                                                  (0, $.jsx)(`label`, {
                                                    className: `block text-[10px] font-semibold text-slate-500 uppercase tracking-wider mb-1`,
                                                    children: `Select Account`,
                                                  }),
                                                  (0, $.jsxs)(`select`, {
                                                    value: He,
                                                    onChange: (e) =>
                                                      We(e.target.value),
                                                    className: `w-full bg-slate-50/80 border border-slate-200 rounded-2xl p-3 text-xs text-slate-800 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 shadow-inner transition-all`,
                                                    required: !0,
                                                    children: [
                                                      (0, $.jsx)(`option`, {
                                                        value: ``,
                                                        className: `bg-white`,
                                                        children: `-- Choose Account --`,
                                                      }),
                                                      he
                                                        .filter((e) =>
                                                          Pe === `debt_payment`
                                                            ? e.type === `debt`
                                                            : Pe === `saving`
                                                              ? e.type ===
                                                                `saving`
                                                              : Pe ===
                                                                  `debit_recovery` &&
                                                                e.type ===
                                                                  `debit`,
                                                        )
                                                        .map((e) =>
                                                          (0, $.jsx)(
                                                            `option`,
                                                            {
                                                              value: e.id,
                                                              className: `bg-white`,
                                                              children: e.name,
                                                            },
                                                            e.id,
                                                          ),
                                                        ),
                                                    ],
                                                  }),
                                                ],
                                              }),
                                          ],
                                        }),
                                    (0, $.jsxs)(`div`, {
                                      children: [
                                        (0, $.jsx)(`label`, {
                                          className: `block text-[10px] font-semibold text-slate-500 uppercase tracking-wider mb-1`,
                                          children: `Amount (Rs.)`,
                                        }),
                                        (0, $.jsx)(`input`, {
                                          type: `number`, step: "0.01",
                                          min: `1`,
                                          value: Ee,
                                          onChange: (e) => Oe(e.target.value),
                                          placeholder: `e.g. 1000`,
                                          className: `w-full bg-slate-50/80 border border-slate-200 rounded-2xl p-3 text-xs text-slate-800 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 shadow-inner transition-all`,
                                          required: !0,
                                        }),
                                      ],
                                    }),
                                    Pe !== `debt_received` &&
                                      (0, $.jsxs)(`div`, {
                                        children: [
                                          (0, $.jsx)(`label`, {
                                            className: `block text-[10px] font-semibold text-slate-500 uppercase tracking-wider mb-1`,
                                            children: `Description`,
                                          }),
                                          (0, $.jsx)(`input`, {
                                            type: `text`,
                                            value: Ae,
                                            onChange: (e) => Me(e.target.value),
                                            placeholder: `Description...`,
                                            className: `w-full bg-slate-50/80 border border-slate-200 rounded-2xl p-3 text-xs text-slate-800 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 shadow-inner transition-all`,
                                            required: !0,
                                          }),
                                        ],
                                      }),
                                    (0, $.jsxs)(`button`, {
                                      type: `submit`,
                                      className: `w-full bg-slate-900 hover:bg-slate-800 text-white font-semibold py-3.5 rounded-2xl text-xs flex items-center justify-center gap-2 shadow-md transition-all duration-200 active:scale-[0.98] hover:shadow-lg`,
                                      children: [
                                        (0, $.jsx)(Ve, {
                                          className: `w-4 h-4`,
                                        }),
                                        ` Save Record`,
                                      ],
                                    }),
                                  ],
                                }),
                              ],
                            }),
                          }),
                          (0, $.jsx)(`div`, {
                            className: `lg:col-span-2`,
                            children: (0, $.jsxs)(`div`, {
                              className: `bg-white/80 backdrop-blur-2xl p-6 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.04)] border border-white/50 h-full flex flex-col transition-all duration-300 hover:shadow-xl`,
                              children: [
                                (0, $.jsxs)(`div`, {
                                  className: `flex justify-between items-center mb-4`,
                                  children: [
                                    (0, $.jsx)(`h2`, {
                                      className: `text-sm font-bold text-slate-900 tracking-wide`,
                                      children: `Recent Transactions (Editable)`,
                                    }),
                                    (0, $.jsxs)(`span`, {
                                      className: `text-xs text-slate-500 font-semibold`,
                                      children: [`Total: `, ye.length],
                                    }),
                                  ],
                                }),
                                ye.length === 0
                                  ? (0, $.jsxs)(`div`, {
                                      className: `flex flex-col items-center justify-center flex-1 h-64 text-slate-400 text-center text-xs border border-dashed border-slate-200 rounded-3xl bg-slate-50/30`,
                                      children: [
                                        (0, $.jsx)(lt, {
                                          className: `w-8 h-8 mb-2 opacity-30 text-indigo-600 animate-pulse`,
                                        }),
                                        (0, $.jsx)(`p`, {
                                          children: `No transactions logged yet.`,
                                        }),
                                      ],
                                    })
                                  : (0, $.jsx)(`div`, {
                                      className: `space-y-2.5 max-h-[450px] overflow-y-auto pr-1 flex-1`,
                                      children: ye.map((e) => {
                                        let t = bt === e.id;
                                        return (0, $.jsx)(
                                          `div`,
                                          {
                                            className: `p-3.5 rounded-2xl bg-white/60 border border-slate-100 shadow-sm transition-all duration-200 hover:bg-white hover:shadow-md hover:border-slate-200`,
                                            children: t
                                              ? (0, $.jsxs)(`div`, {
                                                  className: `space-y-2.5`,
                                                  children: [
                                                    (0, $.jsxs)(`div`, {
                                                      className: `grid grid-cols-2 gap-2`,
                                                      children: [
                                                        (0, $.jsx)(`input`, {
                                                          type: `text`,
                                                          value: wt,
                                                          onChange: (e) =>
                                                            Tt(e.target.value),
                                                          placeholder: `Description`,
                                                          className: `bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 text-xs text-slate-800`,
                                                        }),
                                                        (0, $.jsx)(`input`, {
                                                          type: `number`, step: "0.01",
                                                          value: St,
                                                          onChange: (e) =>
                                                            Ct(e.target.value),
                                                          placeholder: `Amount`,
                                                          className: `bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 text-xs text-slate-800`,
                                                        }),
                                                      ],
                                                    }),
                                                    (0, $.jsxs)(`div`, {
                                                      className: `flex gap-2`,
                                                      children: [
                                                        (0, $.jsxs)(`button`, {
                                                          onClick: () =>
                                                            Yn(e.id),
                                                          className: `flex-1 bg-emerald-600 hover:bg-emerald-500 text-white py-1.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-1 transition-all`,
                                                          children: [
                                                            (0, $.jsx)(ie, {
                                                              className: `w-3 h-3`,
                                                            }),
                                                            ` Save`,
                                                          ],
                                                        }),
                                                        (0, $.jsxs)(`button`, {
                                                          onClick: () =>
                                                            xt(null),
                                                          className: `flex-1 bg-slate-200 hover:bg-slate-300 text-slate-700 py-1.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-1 transition-all`,
                                                          children: [
                                                            (0, $.jsx)(dt, {
                                                              className: `w-3 h-3`,
                                                            }),
                                                            ` Cancel`,
                                                          ],
                                                        }),
                                                      ],
                                                    }),
                                                  ],
                                                })
                                              : (0, $.jsxs)(`div`, {
                                                  className: `flex items-center justify-between`,
                                                  children: [
                                                    (0, $.jsxs)(`div`, {
                                                      className: `flex items-center gap-3`,
                                                      children: [
                                                        (0, $.jsx)(`div`, {
                                                          className: `p-2.5 rounded-xl transition-transform duration-200 hover:scale-110 ${e.type === `income` || e.type === `debit_recovery` || e.type === `debt_received` ? `bg-emerald-50 text-emerald-600 border border-emerald-100` : e.type === `expense` ? `bg-amber-50 text-amber-600 border border-amber-100` : e.type === `debt_payment` ? `bg-rose-50 text-rose-600 border border-rose-100` : `bg-indigo-50 text-indigo-600 border border-indigo-100`}`,
                                                          children:
                                                            e.type ===
                                                              `income` ||
                                                            e.type ===
                                                              `debit_recovery` ||
                                                            e.type ===
                                                              `debt_received`
                                                              ? (0, $.jsx)(rt, {
                                                                  className: `w-4 h-4`,
                                                                })
                                                              : e.type ===
                                                                  `expense`
                                                                ? (0, $.jsx)(
                                                                    tt,
                                                                    {
                                                                      className: `w-4 h-4`,
                                                                    },
                                                                  )
                                                                : (0, $.jsx)(
                                                                    Ze,
                                                                    {
                                                                      className: `w-4 h-4`,
                                                                    },
                                                                  ),
                                                        }),
                                                        (0, $.jsxs)(`div`, {
                                                          children: [
                                                            (0, $.jsx)(`p`, {
                                                              className: `font-bold text-slate-900 text-xs tracking-wide`,
                                                              children:
                                                                e.description,
                                                            }),
                                                            (0, $.jsxs)(`p`, {
                                                              className: `text-[10px] text-slate-500 mt-0.5 font-medium`,
                                                              children: [
                                                                new Date(
                                                                  e.date,
                                                                ).toLocaleDateString(),
                                                                ` • `,
                                                                (0, $.jsx)(
                                                                  `span`,
                                                                  {
                                                                    className: `capitalize font-semibold text-slate-700`,
                                                                    children:
                                                                      e.type.replace(
                                                                        `_`,
                                                                        ` `,
                                                                      ),
                                                                  },
                                                                ),
                                                              ],
                                                            }),
                                                          ],
                                                        }),
                                                      ],
                                                    }),
                                                    (0, $.jsxs)(`div`, {
                                                      className: `flex items-center gap-3`,
                                                      children: [
                                                        (0, $.jsxs)(`span`, {
                                                          className: `font-bold text-xs ${e.type === `income` || e.type === `debit_recovery` || e.type === `debt_received` ? `text-emerald-600` : `text-slate-800`}`,
                                                          children: [
                                                            e.type ===
                                                              `income` ||
                                                            e.type ===
                                                              `debit_recovery` ||
                                                            e.type ===
                                                              `debt_received`
                                                              ? `+`
                                                              : `-`,
                                                            Un(e.amount),
                                                          ],
                                                        }),
                                                        (0, $.jsx)(`button`, {
                                                          onClick: () => Jn(e),
                                                          className: `text-slate-400 hover:text-indigo-600 transition-colors p-1`,
                                                          title: `Edit transaction`,
                                                          children: (0, $.jsx)(
                                                            Fe,
                                                            {
                                                              className: `w-3.5 h-3.5`,
                                                            },
                                                          ),
                                                        }),
                                                        (0, $.jsx)(`button`, {
                                                          onClick: () =>
                                                            Mn(e.id),
                                                          className: `text-slate-400 hover:text-rose-600 transition-colors p-1`,
                                                          title: `Delete transaction`,
                                                          children: (0, $.jsx)(
                                                            $e,
                                                            {
                                                              className: `w-3.5 h-3.5`,
                                                            },
                                                          ),
                                                        }),
                                                      ],
                                                    }),
                                                  ],
                                                }),
                                          },
                                          e.id,
                                        );
                                      }),
                                    }),
                              ],
                            }),
                          }),
                        ],
                      }),
                    ],
                  }),
                c === `accounts` &&
                  (0, $.jsxs)(`div`, {
                    className: `bg-white/80 backdrop-blur-2xl p-6 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.04)] border border-white/50 space-y-6 animate-[slideUp_0.3s_cubic-bezier(0.16,1,0.3,1)_forwards]`,
                    children: [
                      (0, $.jsxs)(`div`, {
                        className: `flex flex-col md:flex-row justify-between items-start md:items-center gap-4`,
                        children: [
                          (0, $.jsxs)(`div`, {
                            children: [
                              (0, $.jsx)(`h2`, {
                                className: `text-sm font-bold text-slate-900 tracking-wide`,
                                children: `Your Accounts, Goals & Debit Ledger`,
                              }),
                              (0, $.jsx)(`p`, {
                                className: `text-xs text-slate-500`,
                                children: `Manage debt accounts, savings goals, and money others owe to you`,
                              }),
                            ],
                          }),
                          (0, $.jsxs)(`form`, {
                            onSubmit: (e) => {
                              e.preventDefault();
                              let t = parseFloat(Wt);
                              if (!Bt.trim() || !t || isNaN(t) || t <= 0)
                                return;
                              let n = {
                                id: crypto.randomUUID(),
                                name: Bt.trim(),
                                type: Ht,
                                target: t,
                                startDate: Kt || localDay(),
                              };
                              (_e([...he, n]), Vt(``), Gt(``), qt(localDay()));
                            },
                            className: `flex flex-wrap gap-2.5 w-full md:w-auto items-end`,
                            children: [
                              (0, $.jsxs)(`div`, {
                                children: [
                                  (0, $.jsx)(`label`, {
                                    className: `block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1`,
                                    children: `Name`,
                                  }),
                                  (0, $.jsx)(`input`, {
                                    type: `text`,
                                    placeholder: `Account Name`,
                                    value: Bt,
                                    onChange: (e) => Vt(e.target.value),
                                    className: `bg-slate-50/80 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 outline-none focus:border-indigo-500 shadow-inner`,
                                    required: !0,
                                  }),
                                ],
                              }),
                              (0, $.jsxs)(`div`, {
                                children: [
                                  (0, $.jsx)(`label`, {
                                    className: `block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1`,
                                    children: `Type`,
                                  }),
                                  (0, $.jsxs)(`select`, {
                                    value: Ht,
                                    onChange: (e) => Ut(e.target.value),
                                    className: `bg-slate-50/80 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 outline-none focus:border-indigo-500 shadow-inner`,
                                    children: [
                                      (0, $.jsx)(`option`, {
                                        value: `debt`,
                                        children: `Debt (You Owe)`,
                                      }),
                                      (0, $.jsx)(`option`, {
                                        value: `saving`,
                                        children: `Saving Goal`,
                                      }),
                                      (0, $.jsx)(`option`, {
                                        value: `debit`,
                                        children: `Debit (Owed to You)`,
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                              (0, $.jsxs)(`div`, {
                                children: [
                                  (0, $.jsx)(`label`, {
                                    className: `block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1`,
                                    children: `Target (Rs.)`,
                                  }),
                                  (0, $.jsx)(`input`, {
                                    type: `number`, step: "0.01",
                                    placeholder: `Amount`,
                                    value: Wt,
                                    onChange: (e) => Gt(e.target.value),
                                    className: `bg-slate-50/80 border border-slate-200 rounded-xl px-3 py-2 text-xs w-28 text-slate-800 outline-none focus:border-indigo-500 shadow-inner`,
                                    required: !0,
                                  }),
                                ],
                              }),
                              (0, $.jsxs)(`div`, {
                                children: [
                                  (0, $.jsx)(`label`, {
                                    className: `block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1`,
                                    children: `Start Date`,
                                  }),
                                  (0, $.jsx)(`input`, {
                                    type: `date`,
                                    value: Kt,
                                    onChange: (e) => qt(e.target.value),
                                    className: `bg-slate-50/80 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 outline-none focus:border-indigo-500 shadow-inner`,
                                    required: !0,
                                  }),
                                ],
                              }),
                              (0, $.jsx)(`button`, {
                                type: `submit`,
                                className: `bg-slate-900 hover:bg-slate-800 text-white px-5 py-2 rounded-xl text-xs font-semibold transition-all duration-200 shadow-sm active:scale-[0.98]`,
                                children: `Add Account`,
                              }),
                            ],
                          }),
                        ],
                      }),
                      he.length === 0
                        ? (0, $.jsx)(`div`, {
                            className: `p-12 text-center bg-slate-50/30 rounded-2xl border border-dashed border-slate-200 text-slate-400 text-xs`,
                            children: `No accounts configured yet. Use the form above to add your first account!`,
                          })
                        : (0, $.jsx)(`div`, {
                            className: `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4`,
                            children: he.map((e) => {
                              let t = xn.bucketBalances[e.id] || 0,
                                n =
                                  e.target > 0
                                    ? Math.min(
                                        100,
                                        Math.round((t / e.target) * 100),
                                      )
                                    : 0,
                                r = Jt === e.id,
                                i =
                                  (e.type === `debt` && t >= e.target) ||
                                  (e.type === `debit` && t >= e.target);
                              return (0, $.jsx)(
                                `div`,
                                {
                                  className: `p-5 rounded-2xl bg-white/70 backdrop-blur-md border border-white/60 flex flex-col justify-between shadow-sm relative overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:shadow-md`,
                                  children: r
                                    ? (0, $.jsxs)(`div`, {
                                        className: `space-y-2.5 mb-2`,
                                        children: [
                                          (0, $.jsxs)(`div`, {
                                            children: [
                                              (0, $.jsx)(`label`, {
                                                className: `block text-[9px] font-bold text-slate-500 uppercase`,
                                                children: `Name`,
                                              }),
                                              (0, $.jsx)(`input`, {
                                                type: `text`,
                                                value: Xt,
                                                onChange: (e) =>
                                                  Zt(e.target.value),
                                                className: `w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 text-xs text-slate-800`,
                                              }),
                                            ],
                                          }),
                                          (0, $.jsxs)(`div`, {
                                            children: [
                                              (0, $.jsx)(`label`, {
                                                className: `block text-[9px] font-bold text-slate-500 uppercase`,
                                                children: `Target (Rs.)`,
                                              }),
                                              (0, $.jsx)(`input`, {
                                                type: `number`, step: "0.01",
                                                value: Qt,
                                                onChange: (e) =>
                                                  $t(e.target.value),
                                                className: `w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 text-xs text-slate-800`,
                                              }),
                                            ],
                                          }),
                                          (0, $.jsxs)(`div`, {
                                            children: [
                                              (0, $.jsx)(`label`, {
                                                className: `block text-[9px] font-bold text-slate-500 uppercase`,
                                                children: `Start Date`,
                                              }),
                                              (0, $.jsx)(`input`, {
                                                type: `date`,
                                                value: en,
                                                onChange: (e) =>
                                                  tn(e.target.value),
                                                className: `w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 text-xs text-slate-800`,
                                              }),
                                            ],
                                          }),
                                          (0, $.jsxs)(`div`, {
                                            className: `flex gap-2 pt-1`,
                                            children: [
                                              (0, $.jsxs)(`button`, {
                                                onClick: () => Pn(e.id),
                                                className: `flex-1 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl py-1.5 text-xs font-medium flex justify-center items-center gap-1`,
                                                children: [
                                                  (0, $.jsx)(ie, {
                                                    className: `w-3 h-3`,
                                                  }),
                                                  ` Save`,
                                                ],
                                              }),
                                              (0, $.jsxs)(`button`, {
                                                onClick: () => Yt(null),
                                                className: `flex-1 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-xl py-1.5 text-xs font-medium flex justify-center items-center gap-1`,
                                                children: [
                                                  (0, $.jsx)(dt, {
                                                    className: `w-3 h-3`,
                                                  }),
                                                  ` Cancel`,
                                                ],
                                              }),
                                            ],
                                          }),
                                        ],
                                      })
                                    : (0, $.jsxs)($.Fragment, {
                                        children: [
                                          (0, $.jsxs)(`div`, {
                                            className: `flex justify-between items-start mb-3`,
                                            children: [
                                              (0, $.jsxs)(`div`, {
                                                className: `flex items-center gap-2.5`,
                                                children: [
                                                  (0, $.jsx)(`div`, {
                                                    className: `p-2.5 rounded-xl transition-transform duration-200 hover:scale-110 ${i ? `bg-emerald-50 text-emerald-600 border border-emerald-100` : e.type === `debt` ? `bg-rose-50 text-rose-600 border border-rose-100` : e.type === `saving` ? `bg-emerald-50 text-emerald-600 border border-emerald-100` : `bg-amber-50 text-amber-600 border border-amber-100`}`,
                                                    children:
                                                      e.type === `debt`
                                                        ? (0, $.jsx)(Ze, {
                                                            className: `w-4 h-4`,
                                                          })
                                                        : e.type === `saving`
                                                          ? (0, $.jsx)(Le, {
                                                              className: `w-4 h-4`,
                                                            })
                                                          : (0, $.jsx)(st, {
                                                              className: `w-4 h-4`,
                                                            }),
                                                  }),
                                                  (0, $.jsxs)(`div`, {
                                                    children: [
                                                      (0, $.jsxs)(`h3`, {
                                                        className: `font-bold text-slate-900 text-xs tracking-tight flex items-center gap-1.5`,
                                                        children: [
                                                          e.name,
                                                          i &&
                                                            (0, $.jsx)(`span`, {
                                                              className: `px-1.5 py-0.2 bg-emerald-100 text-emerald-700 text-[9px] rounded uppercase font-bold animate-pulse`,
                                                              children: `Cleared`,
                                                            }),
                                                        ],
                                                      }),
                                                      (0, $.jsx)(`span`, {
                                                        className: `text-[9px] uppercase font-bold tracking-wider text-slate-400 block`,
                                                        children:
                                                          e.type === `debt`
                                                            ? `Debt (You Owe)`
                                                            : e.type ===
                                                                `saving`
                                                              ? `Savings Goal`
                                                              : `Debit (Owed to You)`,
                                                      }),
                                                      (0, $.jsxs)(`span`, {
                                                        className: `text-[10px] text-indigo-600 font-medium block mt-0.5`,
                                                        children: [
                                                          `Started: `,
                                                          e.startDate || `N/A`,
                                                          ` (`,
                                                          Tn(e.startDate),
                                                          `)`,
                                                        ],
                                                      }),
                                                    ],
                                                  }),
                                                ],
                                              }),
                                              (0, $.jsxs)(`div`, {
                                                className: `flex items-center gap-1`,
                                                children: [
                                                  (0, $.jsx)(`button`, {
                                                    onClick: () => Nn(e),
                                                    className: `text-slate-400 hover:text-indigo-600 p-1 transition-colors`,
                                                    title: `Edit account & date`,
                                                    children: (0, $.jsx)(Fe, {
                                                      className: `w-3.5 h-3.5`,
                                                    }),
                                                  }),
                                                  (0, $.jsx)(`button`, {
                                                    onClick: () => jn(e.id),
                                                    className: `text-slate-400 hover:text-rose-600 p-1 transition-colors`,
                                                    title: `Delete account`,
                                                    children: (0, $.jsx)($e, {
                                                      className: `w-3.5 h-3.5`,
                                                    }),
                                                  }),
                                                ],
                                              }),
                                            ],
                                          }),
                                          (0, $.jsxs)(`div`, {
                                            className: `space-y-2 my-1`,
                                            children: [
                                              (0, $.jsxs)(`div`, {
                                                className: `flex justify-between text-[11px] font-medium`,
                                                children: [
                                                  (0, $.jsxs)(`span`, {
                                                    className: `text-slate-500`,
                                                    children: [`Paid: `, Un(t)],
                                                  }),
                                                  (0, $.jsxs)(`span`, {
                                                    className: `text-slate-700`,
                                                    children: [
                                                      `Target (Debt): `,
                                                      Un(e.target),
                                                    ],
                                                  }),
                                                ],
                                              }),
                                              (0, $.jsx)(`div`, {
                                                className: `w-full bg-slate-100 h-2 rounded-full overflow-hidden p-0.5 border border-slate-200`,
                                                children: (0, $.jsx)(`div`, {
                                                  className: `h-full rounded-full transition-all duration-700 ease-out ${i ? `bg-emerald-500` : e.type === `debt` ? `bg-gradient-to-r from-rose-500 to-pink-500` : e.type === `saving` ? `bg-gradient-to-r from-emerald-500 to-teal-400` : `bg-gradient-to-r from-amber-500 to-yellow-400`}`,
                                                  style: { width: `${n}%` },
                                                }),
                                              }),
                                              (0, $.jsx)(`div`, {
                                                className: `pt-2 flex justify-end`,
                                                children: (0, $.jsxs)(
                                                  `button`,
                                                  {
                                                    onClick: () => d(e.id),
                                                    className: `px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-[11px] font-semibold flex items-center gap-1 transition-all active:scale-[0.98]`,
                                                    children: [
                                                      `View Ledger `,
                                                      (0, $.jsx)(oe, {
                                                        className: `w-3 h-3`,
                                                      }),
                                                    ],
                                                  },
                                                ),
                                              }),
                                            ],
                                          }),
                                        ],
                                      }),
                                },
                                e.id,
                              );
                            }),
                          }),
                    ],
                  }),
                c === `recurring` &&
                  (0, $.jsxs)(`div`, {
                    className: `bg-white/80 backdrop-blur-2xl p-6 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.04)] border border-white/50 space-y-6 animate-[slideUp_0.3s_cubic-bezier(0.16,1,0.3,1)_forwards]`,
                    children: [
                      (0, $.jsxs)(`div`, {
                        children: [
                          (0, $.jsx)(`h2`, {
                            className: `text-sm font-bold text-slate-900 tracking-wide`,
                            children: `Automated Recurring Expenses`,
                          }),
                          (0, $.jsx)(`p`, {
                            className: `text-xs text-slate-500`,
                            children: `Schedule recurring bills or loan repayments. Each auto-disables monthly once executed.`,
                          }),
                        ],
                      }),
                      (0, $.jsxs)(`form`, {
                        onSubmit: (e) => {
                          e.preventDefault();
                          let t = parseFloat(Ot);
                          if (
                            !Et.trim() ||
                            !t ||
                            isNaN(t) ||
                            t <= 0 ||
                            !Pt ||
                            (At === `loan_repayment` && !Mt)
                          )
                            return;
                          let n = {
                            id: crypto.randomUUID(),
                            name: Et.trim(),
                            amount: t,
                            nature: At,
                            bucketId: At === `loan_repayment` ? Mt : null,
                            targetDateTime: new Date(Pt).toISOString(),
                          };
                          (we([...Se, n]), Dt(``), kt(``), Ft(``), Nt(``));
                        },
                        className: `flex flex-wrap gap-3 bg-slate-50/80 p-4 rounded-2xl border border-slate-200`,
                        children: [
                          (0, $.jsx)(`input`, {
                            type: `text`,
                            placeholder: `Name (e.g. Netflix, Loan)`,
                            value: Et,
                            onChange: (e) => Dt(e.target.value),
                            className: `bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-800 flex-1 outline-none focus:border-indigo-500 transition-all`,
                            required: !0,
                          }),
                          (0, $.jsx)(`input`, {
                            type: `number`, step: "0.01",
                            placeholder: `Amount (Rs.)`,
                            value: Ot,
                            onChange: (e) => kt(e.target.value),
                            className: `bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs w-32 text-slate-800 outline-none focus:border-indigo-500 transition-all`,
                            required: !0,
                          }),
                          (0, $.jsxs)(`select`, {
                            value: At,
                            onChange: (e) => jt(e.target.value),
                            className: `bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-800 outline-none focus:border-indigo-500 font-semibold transition-all`,
                            children: [
                              (0, $.jsx)(`option`, {
                                value: `expense`,
                                children: `Expense`,
                              }),
                              (0, $.jsx)(`option`, {
                                value: `loan_repayment`,
                                children: `Loan Repayment`,
                              }),
                              (0, $.jsx)(`option`, {
                                value: `bills`,
                                children: `Bills`,
                              }),
                            ],
                          }),
                          At === `loan_repayment` &&
                            (0, $.jsxs)(`select`, {
                              value: Mt,
                              onChange: (e) => Nt(e.target.value),
                              className: `bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-800 outline-none focus:border-indigo-500 font-semibold transition-all`,
                              required: !0,
                              children: [
                                (0, $.jsx)(`option`, {
                                  value: ``,
                                  children: `-- Select Debt Account --`,
                                }),
                                he
                                  .filter((e) => e.type === `debt`)
                                  .map((e) =>
                                    (0, $.jsx)(
                                      `option`,
                                      { value: e.id, children: e.name },
                                      e.id,
                                    ),
                                  ),
                              ],
                            }),
                          (0, $.jsxs)(`div`, {
                            className: `flex items-center gap-1 bg-white border border-slate-200 rounded-xl px-3.5 py-2 text-xs text-slate-700`,
                            children: [
                              (0, $.jsx)(ue, {
                                className: `w-3.5 h-3.5 text-slate-400`,
                              }),
                              (0, $.jsx)(`input`, {
                                type: `datetime-local`,
                                value: Pt,
                                onChange: (e) => Ft(e.target.value),
                                className: `bg-transparent text-xs text-slate-800 outline-none`,
                                required: !0,
                              }),
                            ],
                          }),
                          (0, $.jsx)(`button`, {
                            type: `submit`,
                            className: `bg-emerald-600 hover:bg-emerald-500 text-white px-5 py-2.5 rounded-xl text-xs font-semibold shadow-sm transition-all active:scale-[0.98]`,
                            children: `Schedule Expense`,
                          }),
                        ],
                      }),
                      Se.length === 0
                        ? (0, $.jsx)(`div`, {
                            className: `p-12 text-center bg-slate-50/30 rounded-2xl border border-dashed border-slate-200 text-slate-400 text-xs`,
                            children: `No recurring expenses scheduled.`,
                          })
                        : (0, $.jsx)(`div`, {
                            className: `grid grid-cols-1 md:grid-cols-2 gap-3.5`,
                            children: Se.map((e) => {
                              let t = `${new Date().getFullYear()}-${new Date().getMonth() + 1}`,
                                n = e.lastProcessedMonth === t;
                              return (0, $.jsxs)(
                                `div`,
                                {
                                  className: `flex justify-between items-center p-4 bg-white/70 backdrop-blur-md rounded-2xl border border-white/60 shadow-sm text-xs transition-all duration-300 hover:scale-[1.01] hover:shadow-md`,
                                  children: [
                                    (0, $.jsxs)(`div`, {
                                      children: [
                                        (0, $.jsxs)(`p`, {
                                          className: `font-bold text-slate-900 text-sm`,
                                          children: [
                                            e.name,
                                            ` `,
                                            (0, $.jsx)(`span`, {
                                              className: `text-[9px] uppercase px-2 py-0.5 bg-indigo-100 text-indigo-700 rounded-md ml-1 font-mono`,
                                              children: e.nature,
                                            }),
                                          ],
                                        }),
                                        (0, $.jsxs)(`p`, {
                                          className: `text-slate-500 mt-1`,
                                          children: [
                                            `Due: `,
                                            new Date(
                                              e.targetDateTime,
                                            ).toLocaleString(),
                                          ],
                                        }),
                                      ],
                                    }),
                                    (0, $.jsxs)(`div`, {
                                      className: `flex items-center gap-3`,
                                      children: [
                                        (0, $.jsx)(`span`, {
                                          className: `font-mono font-bold text-slate-800 text-sm`,
                                          children: Un(e.amount),
                                        }),
                                        (0, $.jsxs)(`button`, {
                                          onClick: () => En(e),
                                          disabled: n,
                                          className: `px-3 py-2 rounded-xl shadow-sm font-semibold flex items-center gap-1.5 transition-all duration-200 ${n ? `bg-slate-200 text-slate-400 cursor-not-allowed` : `bg-indigo-600 hover:bg-indigo-500 text-white active:scale-[0.98]`}`,
                                          title: n
                                            ? `Already executed for this month`
                                            : `Pay now`,
                                          children: [
                                            (0, $.jsx)(ze, {
                                              className: `w-3 h-3`,
                                            }),
                                            ` `,
                                            n ? `Done` : `Pay Now`,
                                          ],
                                        }),
                                        (0, $.jsx)(`button`, {
                                          onClick: () =>
                                            we(Se.filter((t) => t.id !== e.id)),
                                          className: `p-2 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-xl transition-colors`,
                                          title: `Delete recurring schedule`,
                                          children: (0, $.jsx)($e, {
                                            className: `w-4 h-4`,
                                          }),
                                        }),
                                      ],
                                    }),
                                  ],
                                },
                                e.id,
                              );
                            }),
                          }),
                    ],
                  }),
                c === `statistics` &&
                  (0, $.jsxs)(`div`, {
                    className: `space-y-6 animate-[slideUp_0.3s_cubic-bezier(0.16,1,0.3,1)_forwards]`,
                    children: [
                      (0, $.jsxs)(`div`, {
                        className: `bg-white/80 backdrop-blur-2xl px-6 py-4 rounded-3xl shadow-[0_15px_40px_rgba(0,0,0,0.04)] border border-white/50 flex items-center justify-between`,
                        children: [
                          (0, $.jsxs)(`h1`, {
                            className: `text-sm font-bold tracking-wide text-slate-900 flex items-center gap-2`,
                            children: [
                              (0, $.jsx)(fe, {
                                className: `w-4 h-4 text-indigo-600 animate-pulse`,
                              }),
                              ` Spending statistics`,
                            ],
                          }),
                          (0, $.jsxs)(`button`, {
                            onClick: Ln,
                            disabled: an,
                            className: `px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-md transition-all duration-200 active:scale-[0.98]`,
                            children: [
                              (0, $.jsx)(Ye, { className: `w-3.5 h-3.5` }),
                              ` `,
                              an ? `Synthesizing AI...` : `Refresh statistics`,
                            ],
                          }),
                        ],
                      }),
                      an
                        ? (0, $.jsxs)(`div`, {
                            className: `py-24 flex flex-col items-center justify-center gap-3 bg-white/80 rounded-3xl shadow-xl border border-white/40`,
                            children: [
                              (0, $.jsx)(`div`, {
                                className: `w-10 h-10 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin`,
                              }),
                              (0, $.jsx)(`p`, {
                                className: `text-xs text-slate-500 font-semibold`,
                                children: `Finance Vault is computing exact statistics, cash burn velocity, and solvency probabilities...`,
                              }),
                            ],
                          })
                        : nn
                          ? (0, $.jsxs)(`div`, {
                              className: `space-y-6`,
                              children: [
                                (0, $.jsxs)(`div`, {
                                  className: `grid grid-cols-1 md:grid-cols-4 gap-4`,
                                  children: [
                                    (0, $.jsxs)(`div`, {
                                      className: `bg-white/80 backdrop-blur-2xl p-6 rounded-3xl shadow-xl border border-white/50 bg-gradient-to-br from-white/90 to-indigo-50/40 space-y-1 transition-all duration-300 hover:scale-[1.02]`,
                                      children: [
                                        (0, $.jsx)(`p`, {
                                          className: `text-[10px] text-indigo-600 font-bold uppercase tracking-widest`,
                                          children: `Mean Transaction`,
                                        }),
                                        (0, $.jsx)(`p`, {
                                          className: `text-3xl font-black text-indigo-900 font-mono`,
                                          children: Un(
                                            nn.meanTransactionAmount,
                                          ),
                                        }),
                                        (0, $.jsx)(`p`, {
                                          className: `text-xs text-slate-500 font-medium`,
                                          children: `Statistical central tendency`,
                                        }),
                                      ],
                                    }),
                                    (0, $.jsxs)(`div`, {
                                      className: `bg-white/80 backdrop-blur-2xl p-6 rounded-3xl shadow-xl border border-white/50 bg-gradient-to-br from-white/90 to-cyan-50/40 space-y-1 transition-all duration-300 hover:scale-[1.02]`,
                                      children: [
                                        (0, $.jsx)(`p`, {
                                          className: `text-[10px] text-cyan-600 font-bold uppercase tracking-widest`,
                                          children: `Average Daily Burn`,
                                        }),
                                        (0, $.jsx)(`p`, {
                                          className: `text-3xl font-black text-cyan-900 font-mono`,
                                          children: Un(nn.averageDailyBurn),
                                        }),
                                        (0, $.jsx)(`p`, {
                                          className: `text-xs text-slate-500 font-medium`,
                                          children: `Mean daily outflow velocity`,
                                        }),
                                      ],
                                    }),
                                    (0, $.jsxs)(`div`, {
                                      className: `bg-white/80 backdrop-blur-2xl p-6 rounded-3xl shadow-xl border border-white/50 bg-gradient-to-br from-white/90 to-emerald-50/40 space-y-1 transition-all duration-300 hover:scale-[1.02]`,
                                      children: [
                                        (0, $.jsx)(`p`, {
                                          className: `text-[10px] text-emerald-600 font-bold uppercase tracking-widest`,
                                          children: `Income retained`,
                                        }),
                                        (0, $.jsxs)(`p`, {
                                          className: `text-3xl font-black text-emerald-900 font-mono`,
                                          children: [
                                            nn.solvencyProbability,
                                            `%`,
                                          ],
                                        }),
                                        (0, $.jsx)(`p`, {
                                          className: `text-xs text-slate-500 font-medium`,
                                          children: `Income less spending`,
                                        }),
                                      ],
                                    }),
                                    (0, $.jsxs)(`div`, {
                                      className: `bg-white/80 backdrop-blur-2xl p-6 rounded-3xl shadow-xl border border-white/50 bg-gradient-to-br from-white/90 to-rose-50/40 space-y-1 transition-all duration-300 hover:scale-[1.02]`,
                                      children: [
                                        (0, $.jsx)(`p`, {
                                          className: `text-[10px] text-rose-600 font-bold uppercase tracking-widest`,
                                          children: `Expense share`,
                                        }),
                                        (0, $.jsxs)(`p`, {
                                          className: `text-3xl font-black text-rose-900 font-mono`,
                                          children: [
                                            nn.deficitPossibility,
                                            `%`,
                                          ],
                                        }),
                                        (0, $.jsx)(`p`, {
                                          className: `text-xs text-slate-500 font-medium`,
                                          children: `Expenses as a share of income`,
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                                (0, $.jsxs)(`div`, {
                                  className: `bg-white/80 backdrop-blur-2xl p-8 rounded-3xl shadow-xl border border-white/50 space-y-6`,
                                  children: [
                                    (0, $.jsxs)(`h3`, {
                                      className: `text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2`,
                                      children: [
                                        (0, $.jsx)(B, {
                                          className: `w-4 h-4 text-indigo-600`,
                                        }),
                                        ` Visualized Statistical Probability Indicators`,
                                      ],
                                    }),
                                    (0, $.jsx)(`div`, {
                                      className: `space-y-4`,
                                      children: nn.visualMetrics?.map((e, t) =>
                                        (0, $.jsxs)(
                                          `div`,
                                          {
                                            className: `space-y-1.5`,
                                            children: [
                                              (0, $.jsxs)(`div`, {
                                                className: `flex justify-between text-xs font-bold`,
                                                children: [
                                                  (0, $.jsxs)(`span`, {
                                                    className: `text-slate-700`,
                                                    children: [
                                                      e.label,
                                                      ` `,
                                                      (0, $.jsx)(`span`, {
                                                        className: `text-[10px] px-2 py-0.5 bg-slate-100 rounded text-slate-500 ml-1 font-mono`,
                                                        children: e.category,
                                                      }),
                                                    ],
                                                  }),
                                                  (0, $.jsxs)(`span`, {
                                                    className: `text-indigo-600 font-mono`,
                                                    children: [e.value, `%`],
                                                  }),
                                                ],
                                              }),
                                              (0, $.jsx)(`div`, {
                                                className: `w-full bg-slate-100 h-3 rounded-full overflow-hidden p-0.5 border border-slate-200`,
                                                children: (0, $.jsx)(`div`, {
                                                  className: `h-full rounded-full bg-gradient-to-r from-indigo-600 to-cyan-500 transition-all duration-1000 ease-out`,
                                                  style: {
                                                    width: `${Math.min(100, Math.max(0, e.value))}%`,
                                                  },
                                                }),
                                              }),
                                            ],
                                          },
                                          t,
                                        ),
                                      ),
                                    }),
                                  ],
                                }),
                                (0, $.jsxs)(`div`, {
                                  className: `bg-white/80 backdrop-blur-2xl p-8 rounded-3xl shadow-xl border border-white/50 space-y-4`,
                                  children: [
                                    (0, $.jsxs)(`h3`, {
                                      className: `text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2`,
                                      children: [
                                        (0, $.jsx)(Ye, {
                                          className: `w-4 h-4 text-emerald-600`,
                                        }),
                                        ` Strategic Statistical Insights`,
                                      ],
                                    }),
                                    (0, $.jsx)(`div`, {
                                      className: `grid grid-cols-1 md:grid-cols-3 gap-4`,
                                      children: nn.strategicInsights?.map(
                                        (e, t) =>
                                          (0, $.jsxs)(
                                            `div`,
                                            {
                                              className: `p-4 bg-slate-50/80 border border-slate-200/80 rounded-2xl space-y-1 shadow-sm transition-all duration-300 hover:bg-white hover:shadow-md`,
                                              children: [
                                                (0, $.jsxs)(`span`, {
                                                  className: `text-[10px] font-bold px-2 py-0.5 bg-indigo-100 text-indigo-700 rounded-md font-mono`,
                                                  children: [
                                                    `Insight 0`,
                                                    t + 1,
                                                  ],
                                                }),
                                                (0, $.jsx)(`p`, {
                                                  className: `text-xs text-slate-700 font-semibold pt-1`,
                                                  children: e,
                                                }),
                                              ],
                                            },
                                            t,
                                          ),
                                      ),
                                    }),
                                  ],
                                }),
                              ],
                            })
                          : (0, $.jsx)(`div`, {
                              className: `py-20 text-center bg-white/80 rounded-3xl shadow-xl border border-white/40 text-slate-400 text-xs`,
                              children: `Click refresh to load statistics.`,
                            }),
                    ],
                  }),
                c === `chart_of_accounts` &&
                  (() => {
                    let e =
                        Math.max(0, xn.availableCash) +
                        Math.max(0, xn.totalSavings),
                      t = e - xn.remainingDebt,
                      n =
                        e > 0
                          ? Math.round(
                              (Math.max(0, xn.availableCash) / e) * 100,
                            )
                          : 50,
                      r =
                        e > 0
                          ? Math.round((Math.max(0, xn.totalSavings) / e) * 100)
                          : 50;
                    return (0, $.jsxs)(`div`, {
                      className: `bg-white/80 backdrop-blur-2xl p-8 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.04)] border border-white/50 space-y-6 animate-[slideUp_0.3s_cubic-bezier(0.16,1,0.3,1)_forwards]`,
                      children: [
                        (0, $.jsxs)(`div`, {
                          className: `flex justify-between items-center pb-4 border-b border-slate-100`,
                          children: [
                            (0, $.jsxs)(`div`, {
                              children: [
                                (0, $.jsxs)(`h2`, {
                                  className: `text-base font-bold text-slate-900 tracking-wide flex items-center gap-2`,
                                  children: [
                                    (0, $.jsx)(re, {
                                      className: `w-5 h-5 text-indigo-600 animate-spin-slow`,
                                    }),
                                    ` Chart of Accounts & Savings Illustration`,
                                  ],
                                }),
                                (0, $.jsx)(`p`, {
                                  className: `text-xs text-slate-500 mt-0.5`,
                                  children: `Asset distribution, pure expenses, debt repayments, and savings breakdown`,
                                }),
                              ],
                            }),
                            (0, $.jsxs)(`button`, {
                              onClick: In,
                              disabled: ln,
                              className: `px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-md transition-all duration-200 active:scale-[0.98]`,
                              children: [
                                (0, $.jsx)(Ye, { className: `w-3.5 h-3.5` }),
                                ` `,
                                ln ? `Analyzing AI...` : `Refresh plan`,
                              ],
                            }),
                          ],
                        }),
                        (0, $.jsxs)(`div`, {
                          className: `grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3`,
                          children: [
                            (0, $.jsxs)(`div`, {
                              className: `bg-white/80 backdrop-blur-2xl p-3.5 rounded-2xl shadow-[0_8px_25px_rgba(0,0,0,0.03)] border border-white/50`,
                              children: [
                                (0, $.jsx)(`p`, {
                                  className: `text-[9px] text-slate-500 font-bold uppercase tracking-wider mb-1`,
                                  children: `Liquid Cash`,
                                }),
                                (0, $.jsx)(`p`, {
                                  className: `text-sm font-bold text-slate-900`,
                                  children: Un(xn.availableCash),
                                }),
                              ],
                            }),
                            (0, $.jsxs)(`div`, {
                              className: `bg-white/80 backdrop-blur-2xl p-3.5 rounded-2xl shadow-[0_8px_25px_rgba(0,0,0,0.03)] border border-white/50`,
                              children: [
                                (0, $.jsx)(`p`, {
                                  className: `text-[9px] text-indigo-600 font-bold uppercase tracking-wider mb-1`,
                                  children: `Savings`,
                                }),
                                (0, $.jsx)(`p`, {
                                  className: `text-sm font-bold text-indigo-600`,
                                  children: Un(xn.totalSavings),
                                }),
                              ],
                            }),
                            (0, $.jsxs)(`div`, {
                              className: `bg-white/80 backdrop-blur-2xl p-3.5 rounded-2xl shadow-[0_8px_25px_rgba(0,0,0,0.03)] border border-white/50`,
                              children: [
                                (0, $.jsx)(`p`, {
                                  className: `text-[9px] text-amber-600 font-bold uppercase tracking-wider mb-1`,
                                  children: `Pure Expenses`,
                                }),
                                (0, $.jsx)(`p`, {
                                  className: `text-sm font-bold text-amber-600`,
                                  children: Un(xn.totalPureExpensesOnly),
                                }),
                              ],
                            }),
                            (0, $.jsxs)(`div`, {
                              className: `bg-white/80 backdrop-blur-2xl p-3.5 rounded-2xl shadow-[0_8px_25px_rgba(0,0,0,0.03)] border border-white/50`,
                              children: [
                                (0, $.jsx)(`p`, {
                                  className: `text-[9px] text-rose-600 font-bold uppercase tracking-wider mb-1`,
                                  children: `Debt Repaid`,
                                }),
                                (0, $.jsx)(`p`, {
                                  className: `text-sm font-bold text-rose-600`,
                                  children: Un(xn.totalDebtPaid),
                                }),
                              ],
                            }),
                            (0, $.jsxs)(`div`, {
                              className: `bg-white/80 backdrop-blur-2xl p-3.5 rounded-2xl shadow-[0_8px_25px_rgba(0,0,0,0.03)] border border-white/50`,
                              children: [
                                (0, $.jsx)(`p`, {
                                  className: `text-[9px] text-cyan-600 font-bold uppercase tracking-wider mb-1`,
                                  children: `Debit Recovered`,
                                }),
                                (0, $.jsx)(`p`, {
                                  className: `text-sm font-bold text-cyan-600`,
                                  children: Un(xn.totalDebitRecovered),
                                }),
                              ],
                            }),
                            (0, $.jsxs)(`div`, {
                              className: `bg-white/80 backdrop-blur-2xl p-3.5 rounded-2xl shadow-[0_8px_25px_rgba(0,0,0,0.03)] border border-white/50`,
                              children: [
                                (0, $.jsx)(`p`, {
                                  className: `text-[9px] text-rose-700 font-bold uppercase tracking-wider mb-1`,
                                  children: `Liabilities / Debt`,
                                }),
                                (0, $.jsx)(`p`, {
                                  className: `text-sm font-bold text-rose-700`,
                                  children: Un(xn.remainingDebt),
                                }),
                              ],
                            }),
                            (0, $.jsxs)(`div`, {
                              className: `bg-white/80 backdrop-blur-2xl p-3.5 rounded-2xl shadow-[0_8px_25px_rgba(0,0,0,0.03)] border border-white/50 bg-gradient-to-br from-white to-indigo-50/50`,
                              children: [
                                (0, $.jsx)(`p`, {
                                  className: `text-[9px] text-indigo-600 font-bold uppercase tracking-wider mb-1`,
                                  children: `Net Worth`,
                                }),
                                (0, $.jsx)(`p`, {
                                  className: `text-sm font-bold text-indigo-600`,
                                  children: Un(t),
                                }),
                              ],
                            }),
                          ],
                        }),
                        (0, $.jsxs)(`div`, {
                          className: `p-6 bg-slate-50/80 border border-slate-200/80 rounded-3xl space-y-5`,
                          children: [
                            (0, $.jsx)(`h3`, {
                              className: `text-xs font-bold text-slate-900 uppercase tracking-wider`,
                              children: `Visual Portfolio Asset Distribution`,
                            }),
                            (0, $.jsxs)(`div`, {
                              className: `space-y-3`,
                              children: [
                                (0, $.jsxs)(`div`, {
                                  children: [
                                    (0, $.jsxs)(`div`, {
                                      className: `flex justify-between text-xs font-bold mb-1`,
                                      children: [
                                        (0, $.jsx)(`span`, {
                                          className: `text-slate-700`,
                                          children: `Liquid Cash & Bank Reserves`,
                                        }),
                                        (0, $.jsxs)(`span`, {
                                          className: `text-cyan-600 font-mono`,
                                          children: [
                                            n,
                                            `% (`,
                                            Un(xn.availableCash),
                                            `)`,
                                          ],
                                        }),
                                      ],
                                    }),
                                    (0, $.jsx)(`div`, {
                                      className: `w-full bg-slate-200 h-3 rounded-full overflow-hidden p-0.5`,
                                      children: (0, $.jsx)(`div`, {
                                        className: `h-full rounded-full bg-cyan-500 transition-all duration-1000 ease-out`,
                                        style: {
                                          width: `${Math.min(100, Math.max(0, n))}%`,
                                        },
                                      }),
                                    }),
                                  ],
                                }),
                                (0, $.jsxs)(`div`, {
                                  children: [
                                    (0, $.jsxs)(`div`, {
                                      className: `flex justify-between text-xs font-bold mb-1`,
                                      children: [
                                        (0, $.jsx)(`span`, {
                                          className: `text-slate-700`,
                                          children: `Savings Allocation`,
                                        }),
                                        (0, $.jsxs)(`span`, {
                                          className: `text-emerald-600 font-mono`,
                                          children: [
                                            r,
                                            `% (`,
                                            Un(xn.totalSavings),
                                            `)`,
                                          ],
                                        }),
                                      ],
                                    }),
                                    (0, $.jsx)(`div`, {
                                      className: `w-full bg-slate-200 h-3 rounded-full overflow-hidden p-0.5`,
                                      children: (0, $.jsx)(`div`, {
                                        className: `h-full rounded-full bg-emerald-500 transition-all duration-1000 ease-out`,
                                        style: {
                                          width: `${Math.min(100, Math.max(0, r))}%`,
                                        },
                                      }),
                                    }),
                                  ],
                                }),
                              ],
                            }),
                          ],
                        }),
                        (0, $.jsxs)(`div`, {
                          className: `space-y-4 pt-2`,
                          children: [
                            (0, $.jsx)(`div`, {
                              className: `flex items-center justify-between`,
                              children: (0, $.jsxs)(`h3`, {
                                className: `text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5`,
                                children: [
                                  (0, $.jsx)(Ye, {
                                    className: `w-4 h-4 text-indigo-600`,
                                  }),
                                  ` Savings illustration`,
                                ],
                              }),
                            }),
                            ln
                              ? (0, $.jsxs)(`div`, {
                                  className: `py-20 flex flex-col items-center justify-center gap-3 bg-slate-50/80 rounded-2xl border border-slate-200`,
                                  children: [
                                    (0, $.jsx)(`div`, {
                                      className: `w-8 h-8 border-3 border-indigo-600 border-t-transparent rounded-full animate-spin`,
                                    }),
                                    (0, $.jsx)(`p`, {
                                      className: `text-xs text-slate-500 font-semibold`,
                                      children: `Finance Vault is synthesizing your custom visual savings plan...`,
                                    }),
                                  ],
                                })
                              : sn
                                ? (0, $.jsxs)(`div`, {
                                    className: `space-y-4`,
                                    children: [
                                      (0, $.jsxs)(`div`, {
                                        className: `p-5 bg-gradient-to-r from-indigo-900 to-slate-900 text-white rounded-2xl shadow-md space-y-1`,
                                        children: [
                                          (0, $.jsx)(`span`, {
                                            className: `text-[10px] font-bold px-2 py-0.5 bg-indigo-500/30 text-indigo-300 rounded uppercase font-mono`,
                                            children: `Local calculation`,
                                          }),
                                          (0, $.jsx)(`p`, {
                                            className: `text-xs font-medium pt-1 text-slate-200`,
                                            children: sn.aiSummary,
                                          }),
                                          (0, $.jsxs)(`div`, {
                                            className: `flex gap-6 pt-2 text-[11px] font-mono text-indigo-300`,
                                            children: [
                                              (0, $.jsxs)(`span`, {
                                                children: [
                                                  `Rec. Monthly Savings: `,
                                                  (0, $.jsx)(`strong`, {
                                                    className: `text-white`,
                                                    children: Un(
                                                      sn.recommendedMonthlySavings,
                                                    ),
                                                  }),
                                                ],
                                              }),
                                              (0, $.jsxs)(`span`, {
                                                children: [
                                                  `Est. Debt Payoff: `,
                                                  (0, $.jsxs)(`strong`, {
                                                    className: `text-white`,
                                                    children: [
                                                      sn.debtPayoffSpeedMonths,
                                                      ` Months`,
                                                    ],
                                                  }),
                                                ],
                                              }),
                                              (0, $.jsxs)(`span`, {
                                                children: [
                                                  `Emergency Score: `,
                                                  (0, $.jsxs)(`strong`, {
                                                    className: `text-emerald-400`,
                                                    children: [
                                                      sn.emergencyFundScore,
                                                      `/100`,
                                                    ],
                                                  }),
                                                ],
                                              }),
                                            ],
                                          }),
                                        ],
                                      }),
                                      (0, $.jsx)(`div`, {
                                        className: `grid grid-cols-1 md:grid-cols-3 gap-4`,
                                        children: sn.allocationMilestones?.map(
                                          (e, t) =>
                                            (0, $.jsxs)(
                                              `div`,
                                              {
                                                className: `p-5 bg-white/70 backdrop-blur-md border border-white/60 rounded-2xl space-y-3 shadow-sm flex flex-col justify-between transition-all duration-300 hover:scale-[1.02] hover:shadow-md`,
                                                children: [
                                                  (0, $.jsxs)(`div`, {
                                                    className: `space-y-1.5`,
                                                    children: [
                                                      (0, $.jsxs)(`div`, {
                                                        className: `flex justify-between items-center`,
                                                        children: [
                                                          (0, $.jsx)(`span`, {
                                                            className: `px-2 py-0.5 bg-indigo-100 text-indigo-800 text-[10px] font-bold rounded-md font-mono`,
                                                            children: e.phase,
                                                          }),
                                                          (0, $.jsxs)(`span`, {
                                                            className: `text-xs font-bold font-mono text-indigo-600`,
                                                            children: [
                                                              e.targetPercentage,
                                                              `% Target`,
                                                            ],
                                                          }),
                                                        ],
                                                      }),
                                                      (0, $.jsx)(`h4`, {
                                                        className: `font-bold text-slate-900 text-xs pt-1`,
                                                        children: e.title,
                                                      }),
                                                      (0, $.jsx)(`p`, {
                                                        className: `text-xs text-slate-600 leading-relaxed`,
                                                        children: e.description,
                                                      }),
                                                    ],
                                                  }),
                                                  (0, $.jsx)(`div`, {
                                                    className: `w-full bg-slate-100 h-2 rounded-full overflow-hidden p-0.5 mt-2`,
                                                    children: (0, $.jsx)(
                                                      `div`,
                                                      {
                                                        className: `h-full rounded-full bg-indigo-600 transition-all duration-700 ease-out`,
                                                        style: {
                                                          width: `${e.targetPercentage}%`,
                                                        },
                                                      },
                                                    ),
                                                  }),
                                                ],
                                              },
                                              t,
                                            ),
                                        ),
                                      }),
                                    ],
                                  })
                                : (0, $.jsx)(`div`, {
                                    className: `py-12 text-center bg-slate-50/80 rounded-2xl border border-dashed border-slate-200 text-slate-400 text-xs`,
                                    children: `Click refresh to load savings illustration.`,
                                  }),
                          ],
                        }),
                      ],
                    });
                  })(),
                c === `reports` &&
                  (0, $.jsxs)(`div`, {
                    className: `bg-white/80 backdrop-blur-2xl p-8 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.04)] border border-white/50 space-y-6 animate-[slideUp_0.3s_cubic-bezier(0.16,1,0.3,1)_forwards]`,
                    children: [
                      (0, $.jsxs)(`div`, {
                        className: `flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-4 border-b border-slate-100`,
                        children: [
                          (0, $.jsxs)(`div`, {
                            children: [
                              (0, $.jsxs)(`h2`, {
                                className: `text-base font-bold text-slate-900 tracking-wide flex items-center gap-2`,
                                children: [
                                  (0, $.jsx)(R, {
                                    className: `w-5 h-5 text-violet-600 animate-pulse`,
                                  }),
                                  ` Custom Period & Monthly Reports Hub`,
                                ],
                              }),
                              (0, $.jsx)(`p`, {
                                className: `text-xs text-slate-500 mt-0.5`,
                                children: `Filter comprehensive metrics and transactions by date window and export professional PDF audits.`,
                              }),
                            ],
                          }),
                          (0, $.jsxs)(`button`, {
                            onClick: Gn,
                            disabled: pn || Sn.length === 0,
                            className: `px-4 py-2.5 bg-violet-600 hover:bg-violet-500 disabled:bg-slate-300 text-white rounded-xl text-xs font-semibold flex items-center gap-2 shadow-md transition-all duration-200 active:scale-[0.98]`,
                            children: [
                              (0, $.jsx)(me, { className: `w-4 h-4` }),
                              ` `,
                              pn
                                ? `Generating PDF...`
                                : `Export Period PDF Report`,
                            ],
                          }),
                        ],
                      }),
                      (0, $.jsxs)(`div`, {
                        className: `grid grid-cols-1 md:grid-cols-4 gap-3 bg-slate-50/80 p-4 rounded-2xl border border-slate-200/80`,
                        children: [
                          (0, $.jsxs)(`div`, {
                            children: [
                              (0, $.jsx)(`label`, {
                                className: `block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1`,
                                children: `Start Date`,
                              }),
                              (0, $.jsx)(`input`, {
                                type: `date`,
                                value: ft,
                                onChange: (e) => pt(e.target.value),
                                className: `w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 outline-none focus:border-violet-500`,
                              }),
                            ],
                          }),
                          (0, $.jsxs)(`div`, {
                            children: [
                              (0, $.jsx)(`label`, {
                                className: `block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1`,
                                children: `End Date`,
                              }),
                              (0, $.jsx)(`input`, {
                                type: `date`,
                                value: mt,
                                onChange: (e) => ht(e.target.value),
                                className: `w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 outline-none focus:border-violet-500`,
                              }),
                            ],
                          }),
                          (0, $.jsxs)(`div`, {
                            children: [
                              (0, $.jsx)(`label`, {
                                className: `block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1`,
                                children: `Category Filter`,
                              }),
                              (0, $.jsxs)(`select`, {
                                value: gt,
                                onChange: (e) => _t(e.target.value),
                                className: `w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 outline-none focus:border-violet-500 font-medium`,
                                children: [
                                  (0, $.jsx)(`option`, {
                                    value: `ALL`,
                                    children: `All Categories`,
                                  }),
                                  wn.map((e) =>
                                    (0, $.jsx)(
                                      `option`,
                                      { value: e, children: e },
                                      e,
                                    ),
                                  ),
                                ],
                              }),
                            ],
                          }),
                          (0, $.jsxs)(`div`, {
                            children: [
                              (0, $.jsx)(`label`, {
                                className: `block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1`,
                                children: `Type Filter`,
                              }),
                              (0, $.jsxs)(`select`, {
                                value: vt,
                                onChange: (e) => yt(e.target.value),
                                className: `w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 outline-none focus:border-violet-500 font-medium`,
                                children: [
                                  (0, $.jsx)(`option`, {
                                    value: `ALL`,
                                    children: `All Types`,
                                  }),
                                  (0, $.jsx)(`option`, {
                                    value: `income`,
                                    children: `Income`,
                                  }),
                                  (0, $.jsx)(`option`, {
                                    value: `expense`,
                                    children: `Expense`,
                                  }),
                                  (0, $.jsx)(`option`, {
                                    value: `debt_payment`,
                                    children: `Debt Payment`,
                                  }),
                                  (0, $.jsx)(`option`, {
                                    value: `saving`,
                                    children: `Saving`,
                                  }),
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),
                      (0, $.jsxs)(`div`, {
                        className: `grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3`,
                        children: [
                          (0, $.jsxs)(`div`, {
                            className: `bg-gradient-to-br from-white to-emerald-50/50 p-4 rounded-2xl border border-emerald-100 shadow-sm`,
                            children: [
                              (0, $.jsx)(`p`, {
                                className: `text-[10px] font-bold text-emerald-600 uppercase tracking-wider mb-1`,
                                children: `Total Income`,
                              }),
                              (0, $.jsx)(`p`, {
                                className: `text-lg font-black text-emerald-900 font-mono`,
                                children: Un(Cn.periodIncome),
                              }),
                            ],
                          }),
                          (0, $.jsxs)(`div`, {
                            className: `bg-gradient-to-br from-white to-amber-50/50 p-4 rounded-2xl border border-amber-100 shadow-sm`,
                            children: [
                              (0, $.jsx)(`p`, {
                                className: `text-[10px] font-bold text-amber-600 uppercase tracking-wider mb-1`,
                                children: `Total Expenses`,
                              }),
                              (0, $.jsx)(`p`, {
                                className: `text-lg font-black text-amber-900 font-mono`,
                                children: Un(Cn.periodExpenses),
                              }),
                            ],
                          }),
                          (0, $.jsxs)(`div`, {
                            className: `bg-gradient-to-br from-white to-rose-50/50 p-4 rounded-2xl border border-rose-100 shadow-sm`,
                            children: [
                              (0, $.jsx)(`p`, {
                                className: `text-[10px] font-bold text-rose-600 uppercase tracking-wider mb-1`,
                                children: `Debt Repaid`,
                              }),
                              (0, $.jsx)(`p`, {
                                className: `text-lg font-black text-rose-900 font-mono`,
                                children: Un(Cn.periodRepaidDebt),
                              }),
                            ],
                          }),
                          (0, $.jsxs)(`div`, {
                            className: `bg-gradient-to-br from-white to-cyan-50/50 p-4 rounded-2xl border border-cyan-100 shadow-sm`,
                            children: [
                              (0, $.jsx)(`p`, {
                                className: `text-[10px] font-bold text-cyan-600 uppercase tracking-wider mb-1`,
                                children: `Debit Recovered`,
                              }),
                              (0, $.jsx)(`p`, {
                                className: `text-lg font-black text-cyan-900 font-mono`,
                                children: Un(Cn.periodRecoveredDebt),
                              }),
                            ],
                          }),
                          (0, $.jsxs)(`div`, {
                            className: `bg-gradient-to-br from-white to-indigo-50/50 p-4 rounded-2xl border border-indigo-100 shadow-sm`,
                            children: [
                              (0, $.jsx)(`p`, {
                                className: `text-[10px] font-bold text-indigo-600 uppercase tracking-wider mb-1`,
                                children: `Total Savings`,
                              }),
                              (0, $.jsx)(`p`, {
                                className: `text-lg font-black text-indigo-900 font-mono`,
                                children: Un(Cn.periodSavings),
                              }),
                            ],
                          }),
                          (0, $.jsxs)(`div`, {
                            className: `bg-gradient-to-br from-white to-purple-50/50 p-4 rounded-2xl border border-purple-100 shadow-sm`,
                            children: [
                              (0, $.jsx)(`p`, {
                                className: `text-[10px] font-bold text-purple-600 uppercase tracking-wider mb-1`,
                                children: `Debts Incurred`,
                              }),
                              (0, $.jsx)(`p`, {
                                className: `text-lg font-black text-purple-900 font-mono`,
                                children: Un(Cn.periodTotalDebtsIncurred),
                              }),
                            ],
                          }),
                        ],
                      }),
                      (0, $.jsxs)(`div`, {
                        className: `bg-white/60 backdrop-blur-md rounded-2xl border border-slate-200 overflow-hidden shadow-sm`,
                        children: [
                          (0, $.jsxs)(`div`, {
                            className: `px-5 py-3 bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-700 uppercase tracking-wider flex justify-between items-center`,
                            children: [
                              (0, $.jsx)(`span`, {
                                children: `Filtered Ledger Preview`,
                              }),
                              (0, $.jsxs)(`span`, {
                                className: `text-[11px] font-mono text-slate-500`,
                                children: [Cn.count, ` records found`],
                              }),
                            ],
                          }),
                          Sn.length === 0
                            ? (0, $.jsx)(`div`, {
                                className: `p-12 text-center text-slate-400 text-xs font-semibold`,
                                children: `No transactions match the selected date window or filter criteria.`,
                              })
                            : (0, $.jsx)(`div`, {
                                className: `max-h-[350px] overflow-y-auto`,
                                children: (0, $.jsxs)(`table`, {
                                  className: `w-full text-left border-collapse text-xs`,
                                  children: [
                                    (0, $.jsx)(`thead`, {
                                      children: (0, $.jsxs)(`tr`, {
                                        className: `bg-slate-100/80 text-slate-600 font-bold border-b border-slate-200`,
                                        children: [
                                          (0, $.jsx)(`th`, {
                                            className: `p-3`,
                                            children: `Date`,
                                          }),
                                          (0, $.jsx)(`th`, {
                                            className: `p-3`,
                                            children: `Category`,
                                          }),
                                          (0, $.jsx)(`th`, {
                                            className: `p-3`,
                                            children: `Description`,
                                          }),
                                          (0, $.jsx)(`th`, {
                                            className: `p-3`,
                                            children: `Type`,
                                          }),
                                          (0, $.jsx)(`th`, {
                                            className: `p-3 text-right`,
                                            children: `Amount`,
                                          }),
                                        ],
                                      }),
                                    }),
                                    (0, $.jsx)(`tbody`, {
                                      children: Sn.map((e) =>
                                        (0, $.jsxs)(
                                          `tr`,
                                          {
                                            className: `border-b border-slate-100 hover:bg-white/80 transition-colors`,
                                            children: [
                                              (0, $.jsx)(`td`, {
                                                className: `p-3 text-slate-500 font-mono`,
                                                children: new Date(
                                                  e.date,
                                                ).toLocaleDateString(),
                                              }),
                                              (0, $.jsx)(`td`, {
                                                className: `p-3 font-semibold text-slate-700`,
                                                children:
                                                  e.category || `General`,
                                              }),
                                              (0, $.jsx)(`td`, {
                                                className: `p-3 font-bold text-slate-900`,
                                                children: e.description,
                                              }),
                                              (0, $.jsx)(`td`, {
                                                className: `p-3 capitalize text-slate-600`,
                                                children: e.type.replace(
                                                  `_`,
                                                  ` `,
                                                ),
                                              }),
                                              (0, $.jsxs)(`td`, {
                                                className: `p-3 text-right font-mono font-bold ${e.type === `income` || e.type === `debit_recovery` || e.type === `debt_received` ? `text-emerald-600` : `text-slate-800`}`,
                                                children: [
                                                  e.type === `income` ||
                                                  e.type === `debit_recovery` ||
                                                  e.type === `debt_received`
                                                    ? `+`
                                                    : `-`,
                                                  Un(e.amount),
                                                ],
                                              }),
                                            ],
                                          },
                                          e.id,
                                        ),
                                      ),
                                    }),
                                  ],
                                }),
                              }),
                        ],
                      }),
                    ],
                  }),
              ],
            }),
            (0, $.jsx)(`footer`, {
              className: `w-full flex justify-end px-2 pt-6`,
              children: (0, $.jsxs)(`span`, {
                className: `text-[10px] text-slate-400 font-mono tracking-wide opacity-80`,
                children: [`v`, KE],
              }),
            }),
          ],
        })
      : null;
}
