// DashboardPage.jsx - totals, spending chart, warnings and recent activity (FR8, FR10)
import { useState } from 'react';
import { naira, currentMonth } from '../utils/format';
import { inMonth, totals, spentByCategory } from '../utils/summary';
import { budgetStatus } from '../services/budgetService';
import ActivityRow from '../components/ActivityRow';
import { CardIcon } from '../components/Icons';

const COLORS = ['#3ddc97', '#ff9dc6', '#ffcf70', '#8ab4ff', '#c4a7ff', '#a1a1aa'];

export default function DashboardPage({ data, onNavigate }) {
  const { transactions, categories, budgets } = data;
  const [month, setMonth] = useState(currentMonth());

  const list = inMonth(transactions, month);
  const sum = totals(list);
  const spent = spentByCategory(list);
  const names = Object.fromEntries(categories.map((c) => [c.id, c.name]));

  const totalSpent = Object.values(spent).reduce((a, b) => a + b, 0);
  const rows = Object.entries(spent)
    .map(([id, amount]) => ({ id, name: names[id] || 'Unknown', amount }))
    .sort((a, b) => b.amount - a.amount)
    .map((r, i) => ({ ...r, color: COLORS[i % COLORS.length], share: Math.round((r.amount / totalSpent) * 100) }));

  const warnings = budgets
    .filter((b) => b.month === month)
    .map((b) => ({ id: b.id, name: names[b.categoryId] || 'Unknown', status: budgetStatus(spent[b.categoryId] || 0, b.limitAmount) }))
    .filter((w) => w.status.level !== 'ok');

  const recent = transactions
    .filter((t) => t.date)
    .sort((a, b) => b.date.toMillis() - a.date.toMillis())
    .slice(0, 5);

  if (transactions.length === 0) {
    return (
      <section className="empty">
        <CardIcon />
        <h3>Add your first transaction!</h3>
        <p className="muted">Start managing your money today with these simple and effective steps.</p>
        <button className="primary" onClick={() => onNavigate('add')}>Add a transaction</button>
      </section>
    );
  }

  return (
    <section>
      <label className="month-pill">
        <input type="month" value={month} onChange={(e) => e.target.value && setMonth(e.target.value)} />
      </label>

      <div className="hero">
        <p className="muted">Balance</p>
        <p className={'hero-amount' + (sum.balance < 0 ? ' neg' : '')}>{naira(sum.balance)}</p>
        <div className="stats">
          <div className="stat"><span>Income</span><strong>{naira(sum.income)}</strong></div>
          <div className="stat"><span>Expenses</span><strong>{naira(sum.expense)}</strong></div>
        </div>
      </div>

      {warnings.map((w) => (
        <p key={w.id} className={'msg ' + (w.status.level === 'exceeded' ? 'error' : 'warn')}>
          {w.status.level === 'exceeded'
            ? `${w.name} budget exceeded (${w.status.percent}% used).`
            : `${w.name} budget is at ${w.status.percent}%.`}
        </p>
      ))}

      <div className="block">
        <h3>Spending by category</h3>
        {rows.length === 0 && <p className="muted">No expenses recorded for this month yet.</p>}
        {rows.length > 0 && (
          <>
            <div className="stack">
              {rows.map((r) => <span key={r.id} style={{ flex: r.amount, background: r.color }} title={r.name} />)}
            </div>
            {rows.map((r) => (
              <div key={r.id} className="legend-row">
                <span className="dot" style={{ background: r.color }} />
                <span className="grow">{r.name}</span>
                <span className="muted">{naira(r.amount)}</span>
                <strong className="pct">{r.share}%</strong>
              </div>
            ))}
          </>
        )}
      </div>

      <div className="block">
        <div className="block-head">
          <h3>Recent activity</h3>
          <button className="link" onClick={() => onNavigate('history')}>View all</button>
        </div>
        {recent.map((t) => <ActivityRow key={t.id} t={t} names={names} />)}
      </div>
    </section>
  );
}
