// DashboardPage.jsx - totals, chart and budget warnings (FR8, FR10)
import { useState } from 'react';
import { naira, currentMonth } from '../utils/format';
import { inMonth, totals, spentByCategory } from '../utils/summary';
import { budgetStatus } from '../services/budgetService';

export default function DashboardPage({ data }) {
  const { transactions, categories, budgets } = data;
  const [month, setMonth] = useState(currentMonth());

  const list = inMonth(transactions, month);
  const sum = totals(list);
  const spent = spentByCategory(list);
  const names = Object.fromEntries(categories.map((c) => [c.id, c.name]));

  const rows = Object.entries(spent)
    .map(([id, amount]) => ({ id, name: names[id] || 'Unknown', amount }))
    .sort((a, b) => b.amount - a.amount);
  const max = rows.length ? rows[0].amount : 0;

  const warnings = budgets
    .filter((b) => b.month === month)
    .map((b) => ({ id: b.id, name: names[b.categoryId] || 'Unknown', status: budgetStatus(spent[b.categoryId] || 0, b.limitAmount) }))
    .filter((w) => w.status.level !== 'ok');

  return (
    <section>
      <label className="month">Month
        <input type="month" value={month} onChange={(e) => e.target.value && setMonth(e.target.value)} />
      </label>

      <div className="cards">
        <div className="card"><span>Income</span><strong>{naira(sum.income)}</strong></div>
        <div className="card"><span>Expenses</span><strong>{naira(sum.expense)}</strong></div>
        <div className="card"><span>Balance</span><strong className={sum.balance < 0 ? 'neg' : ''}>{naira(sum.balance)}</strong></div>
      </div>

      {warnings.map((w) => (
        <p key={w.id} className={'msg ' + (w.status.level === 'exceeded' ? 'error' : 'warn')}>
          {w.status.level === 'exceeded'
            ? `${w.name} budget exceeded (${w.status.percent}% used).`
            : `${w.name} budget is at ${w.status.percent}%.`}
        </p>
      ))}

      <h3>Spending by category</h3>
      {rows.length === 0 && <p className="muted">No expenses recorded for this month yet.</p>}
      {rows.map((r) => (
        <div key={r.id} className="bar-row">
          <div className="bar-label"><span>{r.name}</span><span>{naira(r.amount)}</span></div>
          <div className="bar"><div style={{ width: (r.amount / max) * 100 + '%' }} /></div>
        </div>
      ))}
    </section>
  );
}
